import assert from "node:assert/strict";
import { test } from "node:test";
import type { Item } from "@shared/schema";
import { getPrerequisiteSatisfiedIds } from "../server/prerequisites";
import { items as hostTakeoverItems } from "../server/data/host_takeover_tasks";
import { storage } from "../server/storage";

const testCategory = "Prerequisite Test";

function makeItem(
  id: string,
  type: "task" | "rule",
  overrides: Partial<Item> = {},
): Item {
  return {
    id,
    type,
    title: id,
    description: "",
    category: testCategory,
    categories: [testCategory],
    difficulty: "easy",
    points: { [testCategory]: 1 },
    prerequisites: [],
    derequisites: [],
    husbandHidden: false,
    wifeHidden: false,
    ...overrides,
  };
}

test("a derequisite-blocked item satisfies downstream prerequisites", () => {
  const items = [
    { id: "rp-r01" },
    { id: "swp-r01", derequisites: ["rp-r01"] },
    { id: "dependent-task", derequisites: [] },
  ];

  const completedIds = new Set(["rp-r01"]);
  const satisfiedIds = getPrerequisiteSatisfiedIds(items, completedIds);
  const dependentTaskPrerequisites = ["swp-r01"];

  assert.equal(satisfiedIds.has("swp-r01"), true);
  assert.equal(satisfiedIds.has("rp-r01"), true);
  assert.equal(
    dependentTaskPrerequisites.every((id) => satisfiedIds.has(id)),
    true,
  );
  assert.deepEqual([...completedIds], ["rp-r01"]);
});

test("items with unmet prerequisites are not treated as completed", () => {
  const items = [
    { id: "swp-r01", derequisites: ["rp-r01"] },
    { id: "dependent-task", derequisites: [] },
  ];

  const satisfiedIds = getPrerequisiteSatisfiedIds(items, new Set());

  assert.equal(satisfiedIds.has("swp-r01"), false);
  assert.equal(satisfiedIds.has("dependent-task"), false);
});

test("regular draws unlock tasks when their prerequisite rule is derequisite-blocked", async () => {
  const originalGetItems = storage.getItems;
  storage.getItems = async () => [
    makeItem("rp-r01", "rule"),
    makeItem("swp-r01", "rule", { derequisites: ["rp-r01"] }),
    makeItem("dependent-task", "task", { prerequisites: ["swp-r01"] }),
  ];

  try {
    await storage.updateState({
      selectedCategories: [testCategory],
      completedItemIds: ["rp-r01"],
      activeRules: [],
      taskProbability: 2 / 3,
    });

    const drawn = await storage.drawItem(testCategory);
    assert.equal(drawn?.id, "dependent-task");
    assert.deepEqual((await storage.getState()).completedItemIds, [
      "rp-r01",
      "dependent-task",
    ]);
  } finally {
    storage.getItems = originalGetItems;
    await storage.resetState();
  }
});

test("Host Takeover draws use the same derequisite completion rule", async () => {
  const originalGetItems = storage.getItems;
  const existingHostIds = hostTakeoverItems.map((item) => item.id);
  const dependentHostTask = makeItem("host-dependent-task", "task", {
    category: "Host Takeover",
    categories: ["Host Takeover"],
    points: { "Host Takeover": 1 },
    prerequisites: ["swp-r01"],
  });
  hostTakeoverItems.push(dependentHostTask);
  storage.getItems = async () => [
    makeItem("rp-r01", "rule"),
    makeItem("swp-r01", "rule", { derequisites: ["rp-r01"] }),
  ];

  try {
    await storage.updateState({
      completedItemIds: [...existingHostIds, "rp-r01"],
      activeRules: [],
      taskProbability: 2 / 3,
      hostTakeoverCategory: "Host Takeover",
    });

    const drawn = await storage.drawHostTakeoverItem();
    assert.equal(drawn?.id, "host-dependent-task");
    assert.deepEqual((await storage.getState()).completedItemIds, [
      ...existingHostIds,
      "rp-r01",
      "host-dependent-task",
    ]);
  } finally {
    hostTakeoverItems.pop();
    storage.getItems = originalGetItems;
    await storage.resetState();
  }
});

test("rp-r01 can be drawn in Roleplay Slave after rp-t01 is completed", async () => {
  try {
    const allItems = await storage.getItems();
    const completedRoleplayItems = allItems
      .filter(
        (item) =>
          item.id !== "rp-r01" &&
          item.id !== "rp-t01" &&
          (item.category === "Roleplay Slave" ||
            item.categories?.includes("Roleplay Slave")),
      )
      .map((item) => item.id);

    await storage.updateState({
      selectedCategories: ["Roleplay Slave"],
      completedItemIds: ["rp-t01", ...completedRoleplayItems],
      activeRules: [],
    });

    const drawn = await storage.drawItem("Roleplay Slave");
    assert.equal(drawn?.id, "rp-r01");
  } finally {
    await storage.resetState();
  }
});