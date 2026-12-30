import { randomInt } from "node:crypto";
import {
  BedtimeTimer,
  GameState,
  Item,
  Category,
  categories,
  items,
  savedGames,
} from "@shared/schema";
import { ITEMS, CATEGORIES } from "./data";
import { items as hostTakeoverItems } from "./data/host_takeover_tasks";
import { applyTaskTimerDefaults } from "./data/task_timers";
import { getPrerequisiteSatisfiedIds } from "./prerequisites";
import { db } from "./db";
import { eq, sql } from "drizzle-orm";

function getHostTakeoverItems(): Item[] {
  return applyTaskTimerDefaults(hostTakeoverItems);
}

function generateSaveCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // omit I, O, 0, 1 (confusable)
  let code = "";
  for (let i = 0; i < 6; i++) code += chars[randomInt(chars.length)];
  return code;
}

export interface IStorage {
  getState(): Promise<GameState>;
  updateState(update: Partial<GameState>): Promise<GameState>;
  resetState(): Promise<GameState>;
  saveGame(): Promise<string>;
  loadGame(saveCode: string): Promise<GameState | null>;
  drawItem(forcedCategory?: string): Promise<Item | null>;
  drawHostTakeoverItem(): Promise<Item | null>;
  getCategories(): Promise<Category[]>;
  getItems(): Promise<Item[]>;
  seedData(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  private state: GameState;

  constructor() {
    this.state = this.getDefaultState();
  }

  async seedData(): Promise<void> {
    try {
      // Ensure tables exist by running a simple query
      await db.execute('CREATE TABLE IF NOT EXISTS categories (id SERIAL PRIMARY KEY, name TEXT NOT NULL UNIQUE)');
      await db.execute('CREATE TABLE IF NOT EXISTS items (id TEXT PRIMARY KEY, type TEXT NOT NULL, title TEXT NOT NULL, description TEXT NOT NULL, category TEXT NOT NULL, categories TEXT[] NOT NULL DEFAULT \'{}\', difficulty TEXT NOT NULL, points JSONB NOT NULL DEFAULT \'{}\', prerequisites TEXT[] NOT NULL DEFAULT \'{}\', derequisites TEXT[] NOT NULL DEFAULT \'{}\')');
      await db.execute(
        "ALTER TABLE items ADD COLUMN IF NOT EXISTS derequisites TEXT[] NOT NULL DEFAULT '{}'",
      );

      const existingCategories = await this.getCategories();
      if (existingCategories.length === 0) {
        for (const catName of CATEGORIES) {
          await db.insert(categories).values({ name: catName }).onConflictDoNothing();
        }
      }

      const existingItems = await this.getItems();
      if (existingItems.length === 0) {
        for (const item of ITEMS) {
          await db.insert(items).values(item).onConflictDoNothing();
        }
      }
    } catch (error) {
      console.error("Seeding error:", error);
    }
  }

  private getDefaultState(): GameState {
    return {
      wifeName: "",
      husbandName: "",
      phase: "setup",
      selectedCategories: [],
      points: {},
      activeRules: [],
      completedItemIds: [],
      itemRatings: [],
      victoryCategory: null,
      disabledCategories: [],
      aiCommentary: "Welcome to the game. I'll be watching your progress.",
      lastType: undefined,
      taskProbability: 2 / 3,
      categoryWeights: {},
      aiGeneratedTasks: [],
      finaleTask: null,
      finaleCategory: null,
      victoryPoints: 120,
      bargainTriggered: false,
      bargainPending: false,
      bargainChoice: 0,
      longTermChastityActive: false,
      ballSlapPenaltyActive: false,
      deepAnalTrainingActive: false,
      pantyBoyMandateActive: false,
      finaleReward: "",
      bargainTriggerCategory: undefined,
      hostTakeoverPending: false,
      hostTakeoverTriggered: false,
      hostControlMode: false,
      hostTakeoverCategory: undefined,
      queenAgendaGoals: [],
      queenAgendaCompletedGoals: [],
      queenAgendaFavors: 0,
      bedtimeTimer: null,
    };
  }

  async getState(): Promise<GameState> {
    this.expireBedtimeTimerIfNeeded();
    return this.state;
  }

  async updateState(update: Partial<GameState>): Promise<GameState> {
    this.state = { ...this.state, ...update };
    return this.state;
  }

  async resetState(): Promise<GameState> {
    this.state = this.getDefaultState();
    return this.state;
  }

  async saveGame(): Promise<string> {
    // Ensure saved_games table exists
    await db.execute(
      `CREATE TABLE IF NOT EXISTS saved_games (
        save_code TEXT PRIMARY KEY,
        state_json JSONB NOT NULL,
        wife_name TEXT,
        husband_name TEXT,
        saved_at TIMESTAMPTZ DEFAULT NOW()
      )`
    );

    // Reuse existing code or generate a new unique one
    let code = this.state.saveCode;
    if (!code) {
      // Generate a code that isn't already taken
      let attempts = 0;
      do {
        code = generateSaveCode();
        const existing = await db.execute(
          sql`SELECT save_code FROM saved_games WHERE save_code = ${code}`,
        );
        if ((existing as any).rows?.length === 0) break;
        attempts++;
      } while (attempts < 10);
    }

    // Persist state (with the save code embedded)
    const stateWithCode = { ...this.state, saveCode: code };
    await db.execute(sql`
      INSERT INTO saved_games (save_code, state_json, wife_name, husband_name, saved_at)
      VALUES (
        ${code},
        ${JSON.stringify(stateWithCode)},
        ${this.state.wifeName},
        ${this.state.husbandName},
        NOW()
      )
      ON CONFLICT (save_code) DO UPDATE SET
        state_json = EXCLUDED.state_json,
        wife_name  = EXCLUDED.wife_name,
        husband_name = EXCLUDED.husband_name,
        saved_at   = NOW()
    `);

    // Store code in live state so future saves overwrite same slot
    this.state = stateWithCode;
    return code!;
  }

  async loadGame(saveCode: string): Promise<GameState | null> {
    await db.execute(
      `CREATE TABLE IF NOT EXISTS saved_games (
        save_code TEXT PRIMARY KEY,
        state_json JSONB NOT NULL,
        wife_name TEXT,
        husband_name TEXT,
        saved_at TIMESTAMPTZ DEFAULT NOW()
      )`
    );

    const result = await db.execute(
      sql`SELECT state_json FROM saved_games WHERE save_code = ${saveCode.toUpperCase()}`,
    );

    const rows = (result as any).rows;
    if (!rows || rows.length === 0) return null;

    try {
      const parsed = rows[0].state_json as GameState;
      this.state = { ...parsed, saveCode: saveCode.toUpperCase() };
      return this.state;
    } catch {
      return null;
    }
  }

  async getCategories(): Promise<Category[]> {
    return CATEGORIES.map((name, id) => ({ id, name }));
  }

  async getItems(): Promise<Item[]> {
    return ITEMS as Item[];
  }

  async drawItem(forcedCategory?: string): Promise<Item | null> {
    const completedIds = new Set(this.state.completedItemIds);
    const activeRuleIds = new Set(this.state.activeRules.map(r => r.id));

    const allItems = Array.from(
      new Map(
        [
          ...(await this.getItems()),
          ...(this.state.aiGeneratedTasks ?? []),
        ].map((item) => [item.id, item]),
      ).values(),
    );
    const prerequisiteSatisfiedIds = getPrerequisiteSatisfiedIds(
      [...allItems, ...getHostTakeoverItems()],
      completedIds,
    );

    const isAvailable = (item: Item): boolean => {
      const itemCategories = item.categories && item.categories.length > 0
        ? item.categories
        : [item.category];

      if (!itemCategories.some(cat => this.state.selectedCategories.includes(cat))) return false;
      if (itemCategories.some(cat => (this.state.disabledCategories || []).includes(cat))) return false;
      if (completedIds.has(item.id)) return false;
      if (activeRuleIds.has(item.id)) return false;

      if (item.prerequisites && item.prerequisites.length > 0) {
        if (!item.prerequisites.every(preId => prerequisiteSatisfiedIds.has(preId))) {
          return false;
        }
      }

      return !(item.derequisites ?? []).some((derequisiteId) =>
        completedIds.has(derequisiteId),
      );
    };

    // Build a map of category -> available items so each category gets an equal draw chance
    const categoryItemMap = new Map<string, Item[]>();
    for (const cat of this.state.selectedCategories) {
      if ((this.state.disabledCategories || []).includes(cat)) continue;
      const catItems = allItems.filter(item => {
        if (!isAvailable(item)) return false;
        const itemCategories = item.categories && item.categories.length > 0
          ? item.categories
          : [item.category];
        return itemCategories.includes(cat);
      });
      if (catItems.length > 0) {
        categoryItemMap.set(cat, catItems);
      }
    }

    if (categoryItemMap.size === 0) return null;

    // Step 1: pick a category — use forced category if valid, otherwise weighted random
    let selectedCategory: string;
    if (forcedCategory) {
      // Wife explicitly chose a category — never fall back to random
      if (!categoryItemMap.has(forcedCategory)) return null;
      selectedCategory = forcedCategory;
    } else {
      const availableCategories = Array.from(categoryItemMap.keys());
      const catWeights = availableCategories.map(cat => this.state.categoryWeights[cat] ?? 1);
      const totalCatWeight = catWeights.reduce((a, b) => a + b, 0);
      let catRandom = Math.random() * totalCatWeight;
      selectedCategory = availableCategories[availableCategories.length - 1];
      for (let i = 0; i < availableCategories.length; i++) {
        catRandom -= catWeights[i];
        if (catRandom <= 0) {
          selectedCategory = availableCategories[i];
          break;
        }
      }
    }

    // Step 2: dynamic task/rule probability system
    // taskProbability starts at 2/3, halves when that type is drawn, freed amount goes to other
    const candidateItems = categoryItemMap.get(selectedCategory)!;
    const taskCandidates = candidateItems.filter(i => i.type === "task");
    const ruleCandidates = candidateItems.filter(i => i.type === "rule");

    if (taskCandidates.length === 0 && ruleCandidates.length === 0) return null;

    let selectedTypeItems: Item[];
    let drawnType: "task" | "rule";
    let newTaskProbability: number = this.state.taskProbability ?? 2 / 3;

    if (taskCandidates.length === 0) {
      drawnType = "rule";
      selectedTypeItems = ruleCandidates;
    } else if (ruleCandidates.length === 0) {
      drawnType = "task";
      selectedTypeItems = taskCandidates;
    } else {
      // Both available — use current probability to decide
      const taskProb = this.state.taskProbability ?? 2 / 3;
      drawnType = Math.random() < taskProb ? "task" : "rule";
      selectedTypeItems = drawnType === "task" ? taskCandidates : ruleCandidates;
    }

    // Always update probability after any draw: halve the drawn type's share, give the other half to the other type
    const taskProb = this.state.taskProbability ?? 2 / 3;
    if (drawnType === "task") {
      newTaskProbability = taskProb / 2;
    } else {
      const ruleProb = 1 - taskProb;
      newTaskProbability = taskProb + ruleProb / 2;
    }

    const selectedIndex = Math.floor(Math.random() * selectedTypeItems.length);
    const item = selectedTypeItems[selectedIndex];

    // If this is a cross-category item drawn from a different selected category,
    // normalise the displayed category and points key so the frontend shows the
    // correct category and points are awarded to the right bucket.
    const pointValue = (item.points as any)[selectedCategory]
      ?? (item.points as any)[item.category]
      ?? Object.values(item.points as any)[0]
      ?? 0;
    const normalisedItem = item.category !== selectedCategory
      ? { ...item, category: selectedCategory, points: { [selectedCategory]: pointValue } }
      : item;

    this.state = {
      ...this.state,
      completedItemIds: [...this.state.completedItemIds, normalisedItem.id],
      lastType: normalisedItem.type as "task" | "rule",
      taskProbability: newTaskProbability,
      activeRules: normalisedItem.type === "rule"
        ? [...this.state.activeRules, normalisedItem as any]
        : this.state.activeRules,
    };

    return normalisedItem;
  }

  async drawHostTakeoverItem(): Promise<Item | null> {
    const completedIds = new Set(this.state.completedItemIds);
    const activeRuleIds = new Set(this.state.activeRules.map(r => r.id));
    const prerequisiteSatisfiedIds = getPrerequisiteSatisfiedIds(
      [...(await this.getItems()), ...getHostTakeoverItems()],
      completedIds,
    );

    // Host Takeover must always come from the dedicated endgame pool. Do not
    // draw from the combined category database or the AI-generated pool here.
    const pool = getHostTakeoverItems().filter(item =>
      !completedIds.has(item.id) &&
      !activeRuleIds.has(item.id) &&
      item.prerequisites.every((prerequisiteId) =>
        prerequisiteSatisfiedIds.has(prerequisiteId),
      ) &&
      !(item.derequisites ?? []).some((derequisiteId) =>
        completedIds.has(derequisiteId),
      )
    );

    const tasks = pool.filter(i => i.type === "task");
    const rules = pool.filter(i => i.type === "rule");

    if (tasks.length === 0 && rules.length === 0) return null;

    const taskProb = this.state.taskProbability ?? 2 / 3;
    let drawnType: "task" | "rule";
    let candidates: Item[];

    if (tasks.length === 0) {
      drawnType = "rule";
      candidates = rules;
    } else if (rules.length === 0) {
      drawnType = "task";
      candidates = tasks;
    } else {
      drawnType = Math.random() < taskProb ? "task" : "rule";
      candidates = drawnType === "task" ? tasks : rules;
    }

    const newTaskProbability = drawnType === "task"
      ? taskProb / 2
      : taskProb + (1 - taskProb) / 2;

    const item = candidates[Math.floor(Math.random() * candidates.length)];
    const progressionCategory =
      this.state.hostTakeoverCategory ??
      this.state.bargainTriggerCategory ??
      this.state.selectedCategories.find(
        (category) => (this.state.points[category] ?? 0) > 0,
      ) ??
      this.state.selectedCategories[0] ??
      "Host Takeover";

    const bedtimeTimer =
      item.timer === true && item.timerType === "bedtime" && !this.state.bedtimeTimer
        ? this.createBedtimeTimer()
        : this.state.bedtimeTimer;

    this.state = {
      ...this.state,
      hostTakeoverCategory: progressionCategory,
      completedItemIds: [...this.state.completedItemIds, item.id],
      lastType: item.type as "task" | "rule",
      taskProbability: newTaskProbability,
      bedtimeTimer,
      activeRules: item.type === "rule"
        ? [...this.state.activeRules, item as any]
        : this.state.activeRules,
    };

    return item;
  }

  private createBedtimeTimer(): BedtimeTimer {
    const now = new Date();
    return {
      active: true,
      bedtimeMinutes: 22 * 60,
      startedAt: now.toISOString(),
      expiresAt: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      boobPervCount: 0,
      assPervCount: 0,
      spankingDue: false,
    };
  }

  async recordBedtimeInfraction(
    kind: "boob" | "ass",
  ): Promise<GameState> {
    const timer = this.state.bedtimeTimer;
    if (!this.isBedtimeTimerActive(timer)) {
      throw new Error("Bedtime timer is not active");
    }

    const nextTimer: BedtimeTimer = {
      ...timer,
      bedtimeMinutes: Math.max(0, timer.bedtimeMinutes - 15),
      boobPervCount: timer.boobPervCount + (kind === "boob" ? 1 : 0),
      assPervCount: timer.assPervCount + (kind === "ass" ? 1 : 0),
    };
    this.state = { ...this.state, bedtimeTimer: nextTimer };
    return this.state;
  }

  async recordBedtimeBreak(): Promise<GameState> {
    const timer = this.state.bedtimeTimer;
    if (!this.isBedtimeTimerActive(timer)) {
      throw new Error("Bedtime timer is not active");
    }

    const expiresAt = new Date(timer.expiresAt);
    expiresAt.setTime(expiresAt.getTime() + 7 * 24 * 60 * 60 * 1000);
    this.state = {
      ...this.state,
      bedtimeTimer: {
        ...timer,
        expiresAt: expiresAt.toISOString(),
        spankingDue: true,
      },
    };
    return this.state;
  }

  private isBedtimeTimerActive(timer: BedtimeTimer | null): timer is BedtimeTimer {
    if (!timer?.active) return false;
    if (new Date(timer.expiresAt).getTime() <= Date.now()) {
      this.state = {
        ...this.state,
        bedtimeTimer: { ...timer, active: false },
      };
      return false;
    }
    return true;
  }

  private expireBedtimeTimerIfNeeded() {
    const timer = this.state.bedtimeTimer;
    if (timer?.active && new Date(timer.expiresAt).getTime() <= Date.now()) {
      this.state = {
        ...this.state,
        bedtimeTimer: { ...timer, active: false },
      };
    }
  }
}

export const storage = new DatabaseStorage();
storage.seedData().catch(console.error);
