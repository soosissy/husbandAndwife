import { pgTable, serial, text, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const savedGames = pgTable("saved_games", {
  saveCode: text("save_code").primaryKey(),
  stateJson: jsonb("state_json").notNull(),
  wifeName: text("wife_name"),
  husbandName: text("husband_name"),
  savedAt: timestamp("saved_at").defaultNow(),
});

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
});

export const items = pgTable("items", {
  id: text("id").primaryKey(),
  type: text("type", { enum: ["task", "rule"] }).notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  categories: text("categories").array().notNull().default([]),
  difficulty: text("difficulty", { enum: ["easy", "medium", "hard"] }).notNull(),
  points: jsonb("points").notNull().default({}),
  prerequisites: text("prerequisites").array().notNull().default([]),
  derequisites: text("derequisites").array().notNull().default([]),
});

export const insertCategorySchema = createInsertSchema(categories);
export type Category = typeof categories.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;

export const insertItemSchema = createInsertSchema(items);
export type SelectItem = typeof items.$inferSelect;
export type InsertItem = z.infer<typeof insertItemSchema>;

export const VICTORY_POINTS = 120;

export const QUEEN_AGENDA_GOAL_IDS = [
  "pass-two-tasks",
  "pass-three-tasks",
  "pass-five-tasks",
  "pass-two-categories",
  "pass-three-categories",
  "pass-four-categories",
  "pass-three-same-category",
  "pass-two-difficulties",
  "pass-three-difficulties",
  "enact-one-rule",
  "enact-two-rules",
  "enact-three-rules",
  "reach-thirty-points",
  "reach-sixty-points",
  "task-rule-combo",
] as const;

export const queenAgendaGoalSchema = z.enum(QUEEN_AGENDA_GOAL_IDS);
export type QueenAgendaGoal = z.infer<typeof queenAgendaGoalSchema>;

export const itemSchema = z.object({
  id: z.string(),
  type: z.enum(["task", "rule"]),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  categories: z.array(z.string()).optional().default([]), // For tasks that belong to multiple categories
  difficulty: z.enum(["easy", "medium", "hard"]),
  points: z.record(z.string(), z.number()).default({}),
  prerequisites: z.array(z.string()).optional().default([]),
  derequisites: z.array(z.string()).optional(),
  husbandHidden: z.boolean().default(false),
  wifeHidden: z.boolean().default(false),
  husbandDescription: z.string().optional(),
  // Optional authored images shown alongside the item's description.
  images: z.array(z.string().min(1)).optional(),
  // Optional timer metadata keeps ordinary tasks and rules unchanged.
  timer: z.boolean().optional(),
  timerType: z.enum(["bedtime", "compliment", "countdown"]).optional(),
  timerDurationSeconds: z.number().int().min(1).max(3600).optional(),
  // Optional floating metronome metadata. The mode controls which runtime
  // settings are shown: BPM, duration, or both.
  metronome: z.boolean().optional(),
  metronomeMode: z.enum(["bpm", "time", "both"]).optional(),
  metronomeBpm: z.number().int().min(1).max(300).optional(),
  metronomeDurationSeconds: z.number().int().min(1).max(3600).optional(),
  diceroll: z.boolean().optional(),
  dicetype: z.string().regex(/^[1-9]\d*d[2-9]\d*$/i).optional(),
});

export type Item = z.infer<typeof itemSchema>;

export const itemRatingSchema = z.object({
  itemId: z.string(),
  title: z.string(),
  source: z.enum(["task", "rule"]),
  rating: z.enum(["pass", "fail"]),
  category: z.string(),
  pointsDelta: z.number(),
  ratedAt: z.string(),
});

export type ItemRating = z.infer<typeof itemRatingSchema>;

export const bedtimeTimerSchema = z.object({
  active: z.boolean(),
  bedtimeMinutes: z.number().int().min(0).max(1439),
  startedAt: z.string(),
  expiresAt: z.string(),
  boobPervCount: z.number().int().min(0),
  assPervCount: z.number().int().min(0),
  spankingDue: z.boolean(),
});

export type BedtimeTimer = z.infer<typeof bedtimeTimerSchema>;

export const gameStateSchema = z.object({
  wifeName: z.string(),
  husbandName: z.string(),
  phase: z.enum(["setup", "intro", "category_selection", "playing", "finale", "victory"]),
  selectedCategories: z.array(z.string()),
  points: z.record(z.string(), z.number()),
  activeRules: z.array(itemSchema),
  completedItemIds: z.array(z.string()).default([]),
  itemRatings: z.array(itemRatingSchema).default([]),
  victoryCategory: z.string().nullable(),
  disabledCategories: z.array(z.string()).default([]),
  lastHostResponse: z.string().optional(),
  aiCommentary: z.string().optional(),
  aiCommentaryImage: z.string().optional(),
  lastType: z.enum(["task", "rule"]).optional(),
  taskProbability: z.number().default(2 / 3),
  categoryWeights: z.record(z.string(), z.number()).default({}),
  aiGeneratedTasks: z.array(itemSchema).default([]),
  finaleTask: itemSchema.nullable().optional(),
  finaleCategory: z.string().nullable().optional(),
  victoryPoints: z.number().default(120),
  // Bargain event (HOST_SECRET_BARGAIN_CHOICE)
  bargainTriggered: z.boolean().default(false),
  bargainPending: z.boolean().default(false),
  bargainChoice: z.number().default(0), // 0=none, 1-5 correspond to the displayed bargain choices
  longTermChastityActive: z.boolean().default(false),
  ballSlapPenaltyActive: z.boolean().default(false),
  deepAnalTrainingActive: z.boolean().default(false),
  pantyBoyMandateActive: z.boolean().default(false),
  finaleReward: z.string().default(""),
  bargainTriggerCategory: z.string().optional(),
  hostTakeoverPending: z.boolean().default(false),
  hostTakeoverTriggered: z.boolean().default(false),
  hostControlMode: z.boolean().default(false),
  hostTakeoverCategory: z.string().optional(),
  queenAgendaGoals: z.array(queenAgendaGoalSchema).max(2).default([]),
  queenAgendaCompletedGoals: z.array(queenAgendaGoalSchema).default([]),
  queenAgendaFavors: z.number().int().min(0).default(0),
  bedtimeTimer: bedtimeTimerSchema.nullable().default(null),
  saveCode: z.string().optional(),
});

export type GameState = z.infer<typeof gameStateSchema>;
