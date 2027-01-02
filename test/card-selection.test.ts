import { test } from "node:test";
import assert from "node:assert/strict";
import { selectCard, type SelectionState } from "../client/src/lib/cardSelection";

const state: SelectionState = {
  selectedCategories: ["Puzzle", "Trivia"],
  disabledCategories: [],
  completedItemIds: [],
  activeRules: [],
  categoryWeights: {},
  taskProbability: 0.5,
};
const cards = [
  { id: "a", category: "Puzzle", type: "task" },
  { id: "b", category: "Trivia", type: "rule" },
  { id: "c", category: "Puzzle", type: "task", prerequisites: ["a"] },
];

test("offline selection respects requested category and prerequisites", () => {
  assert.equal(selectCard(cards, state, "Puzzle", () => 0)?.card.id, "a");
  assert.equal(selectCard(cards, state, "Trivia", () => 0)?.card.id, "b");
  assert.equal(selectCard(cards, {...state, completedItemIds: ["a"]}, "Puzzle", () => 0)?.card.id, "c");
});

test("offline selection returns null for disabled or exhausted categories", () => {
  assert.equal(selectCard(cards, {...state, disabledCategories: ["Puzzle"]}, "Puzzle"), null);
  assert.equal(selectCard(cards, {...state, activeRules: [{id: "b"}]}, "Trivia"), null);
});
