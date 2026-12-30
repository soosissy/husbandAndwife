import { Item } from "@shared/schema";
import { items as chastity_slaveItems } from "./data/chastity_slave.ts";
import { items as sissy_slaveItems } from "./data/sissy_slave.ts";
import { items as sexual_service_slaveItems } from "./data/sexual_service_slave.ts";
import { items as pet_slaveItems } from "./data/pet_slave.ts";
import { items as pain___discipline_slaveItems } from "./data/pain___discipline_slave.ts";
import { items as humiliation_slaveItems } from "./data/humiliation_slave.ts";
import { items as bullied_boyfriend_slaveItems } from "./data/bullied_boyfriend_slave.ts";
import { items as body_worship_slaveItems } from "./data/body_worship_slave.ts";
import { items as newTasks } from "./data/new_tasks.ts";
import { items as hostTakeoverItems } from "./data/host_takeover_tasks.ts";
import { items as roleplay_slaveItems } from "./data/roleplay_slave.ts";
import { applyTaskTimerDefaults } from "./data/task_timers.ts";

export const CATEGORIES = [
  "Chastity Slave",
  "Fucktoy Sex Slave",
  "Man-Doll Slave",
  "Pet Slave",
  "Pain & Discipline Slave",
  "Humiliation Slave",
  "Roleplay Slave",
  "She Wears the Pants",
  "Body Worship Slave",
];

const SHARED_CATEGORY_ALIASES: Readonly<Record<string, string>> = {
  "Man-Doll Maid Slave": "Man-Doll Slave",
  "Permanent Shaved Slave": "Man-Doll Slave",
  "Submissive Student Slave": "Man-Doll Slave",
  "Pegged Hole Slave": "Fucktoy Sex Slave",
};

function normalizeSharedCategoryItems(items: Item[]): Item[] {
  return items.map((item) => {
    const points: Record<string, number> = {};

    for (const [sourceCategory, value] of Object.entries(item.points)) {
      const category =
        SHARED_CATEGORY_ALIASES[sourceCategory] ?? sourceCategory;
      if (!CATEGORIES.includes(category)) continue;

      if (
        points[category] === undefined ||
        CATEGORIES.includes(sourceCategory)
      ) {
        points[category] = value;
      }
    }

    const categories = Object.keys(points);
    const itemCategory =
      SHARED_CATEGORY_ALIASES[item.category] ?? item.category;
    const category = categories.includes(itemCategory)
      ? itemCategory
      : categories[0];

    if (!category || categories.length === 0) {
      throw new Error(`Shared item ${item.id} has no active category mapping`);
    }

    return { ...item, category, categories, points };
  });
}

const RAW_ITEMS: Item[] = [
  ...chastity_slaveItems,
  ...sissy_slaveItems,
  ...sexual_service_slaveItems,
  ...pet_slaveItems,
  ...pain___discipline_slaveItems,
  ...humiliation_slaveItems,
  ...bullied_boyfriend_slaveItems,
  ...body_worship_slaveItems,
  ...roleplay_slaveItems,
  ...normalizeSharedCategoryItems(newTasks),
  ...hostTakeoverItems,
];

const TASK_POINT_TARGET = 120;
const TASK_POINT_CAP = 16;

type TaskPointEntry = {
  itemIndex: number;
  category: string;
  original: number;
};

/**
 * Keep each playable category's task pool aligned with the 120-point win target.
 * This also prevents legacy 1000-point finale values from ending a category in
 * one draw. Rules and the separate Host Takeover pool are intentionally left
 * unchanged.
 */
function rebalanceTaskPoints(items: Item[]): Item[] {
  const entriesByCategory = new Map<string, TaskPointEntry[]>();

  items.forEach((item, itemIndex) => {
    if (item.type !== "task") return;

    const itemCategories = Array.from(
      new Set([...(item.categories ?? []), item.category]),
    );

    for (const category of itemCategories) {
      if (!CATEGORIES.includes(category)) continue;

      const pointValue =
        item.points[category] ??
        (item.category === category ? Object.values(item.points)[0] : undefined);
      if (typeof pointValue !== "number" || pointValue <= 0) continue;

      const categoryEntries = entriesByCategory.get(category) ?? [];
      categoryEntries.push({ itemIndex, category, original: pointValue });
      entriesByCategory.set(category, categoryEntries);
    }
  });

  const normalizedItems = items.map((item) => ({
    ...item,
    points: { ...item.points },
  }));

  entriesByCategory.forEach((entries) => {
    const originalTotal = entries.reduce((sum, entry) => sum + entry.original, 0);
    const values = entries.map((entry) =>
      Math.max(
        1,
        Math.min(
          TASK_POINT_CAP,
          Math.round((entry.original / originalTotal) * TASK_POINT_TARGET),
        ),
      ),
    );

    let currentTotal = values.reduce((sum, value) => sum + value, 0);

    while (currentTotal < TASK_POINT_TARGET) {
      let candidate = -1;
      let candidateScore = -Infinity;

      values.forEach((value, index) => {
        if (value >= TASK_POINT_CAP) return;
        const score = entries[index].original / value;
        if (score > candidateScore) {
          candidate = index;
          candidateScore = score;
        }
      });

      if (candidate === -1) break;
      values[candidate] += 1;
      currentTotal += 1;
    }

    while (currentTotal > TASK_POINT_TARGET) {
      let candidate = -1;
      let candidateScore = Infinity;

      values.forEach((value, index) => {
        if (value <= 1) return;
        const score = entries[index].original / value;
        if (score < candidateScore) {
          candidate = index;
          candidateScore = score;
        }
      });

      if (candidate === -1) break;
      values[candidate] -= 1;
      currentTotal -= 1;
    }

    entries.forEach((entry: TaskPointEntry, index: number) => {
      normalizedItems[entry.itemIndex].points[entry.category] = values[index];
    });
  });

  return normalizedItems;
}

export const ITEMS: Item[] = rebalanceTaskPoints(
  applyTaskTimerDefaults(RAW_ITEMS),
);
