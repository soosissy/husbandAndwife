import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import { after, before, beforeEach, test } from "node:test";
import express from "express";
import {
  getQueenAgendaAwardUpdates,
  getQueenAgendaProgress,
  QUEEN_AGENDA_OPTIONS,
} from "@shared/queen-agenda";
import { gameStateSchema, type Item } from "@shared/schema";
import { registerRoutes } from "../server/routes";
import { storage } from "../server/storage";

let httpServer: Server;
let baseUrl: string;

before(async () => {
  const app = express();
  app.use(express.json());
  httpServer = createServer(app);
  await registerRoutes(httpServer, app);
  await new Promise<void>((resolve) => {
    httpServer.listen(0, "127.0.0.1", resolve);
  });
  const address = httpServer.address();
  assert.ok(address && typeof address === "object");
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await new Promise<void>((resolve, reject) => {
    httpServer.close((error) => (error ? reject(error) : resolve()));
  });
});

beforeEach(async () => {
  await storage.resetState();
});

test("agenda offers many goals with a distinct reward for each", () => {
  assert.equal(QUEEN_AGENDA_OPTIONS.length, 15);
  assert.equal(
    new Set(QUEEN_AGENDA_OPTIONS.map((goal) => goal.reward)).size,
    QUEEN_AGENDA_OPTIONS.length,
  );
  assert.ok(QUEEN_AGENDA_OPTIONS.every((goal) => goal.rewardCategory.length > 0));
});

test("agenda progress includes the unlocked reward for completed goals", () => {
  const easyTask: Item = {
    id: "easy-task",
    type: "task",
    title: "Easy task",
    description: "",
    category: "Chastity Slave",
    categories: [],
    difficulty: "easy",
    points: {},
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  };
  const mediumTask: Item = {
    ...easyTask,
    id: "medium-task",
    title: "Medium task",
    difficulty: "medium",
  };
  const rule: Item = {
    ...easyTask,
    id: "rule-a",
    type: "rule",
    title: "Rule A",
  };
  const state = gameStateSchema.parse({
    wifeName: "Wife",
    husbandName: "Husband",
    phase: "playing",
    selectedCategories: ["Chastity Slave"],
    points: { "Chastity Slave": 30 },
    activeRules: [],
    victoryCategory: null,
    queenAgendaGoals: ["reach-thirty-points", "pass-two-difficulties"],
    itemRatings: [
      { itemId: "easy-task", title: "Easy", source: "task", rating: "pass", category: "Chastity Slave", pointsDelta: 10, ratedAt: "2026-01-01T00:00:00Z" },
      { itemId: "medium-task", title: "Medium", source: "task", rating: "pass", category: "Chastity Slave", pointsDelta: 10, ratedAt: "2026-01-01T00:01:00Z" },
    ],
    completedItemIds: ["rule-a"],
  });

  const progress = getQueenAgendaProgress(state, [easyTask, mediumTask, rule]);
  assert.ok(progress.every((goal) => goal.completed));
  assert.ok(progress.every((goal) => goal.reward.length > 0));
  assert.deepEqual(progress.map((goal) => goal.current), [30, 2]);
  const comboProgress = getQueenAgendaProgress(
    { ...state, queenAgendaGoals: ["task-rule-combo"] },
    [easyTask, mediumTask, rule],
  );
  assert.equal(comboProgress[0].current, 2);
  assert.equal(comboProgress[0].completed, true);
});

test("completing selected goals awards one favor each, only once", () => {
  const rule: Item = {
    id: "rule-a",
    type: "rule",
    title: "Rule A",
    description: "",
    category: "Chastity Slave",
    categories: [],
    difficulty: "easy",
    points: {},
    prerequisites: [],
    husbandHidden: false,
    wifeHidden: false,
  };
  const secondRule: Item = { ...rule, id: "rule-b", title: "Rule B" };
  const state = gameStateSchema.parse({
    wifeName: "Wife",
    husbandName: "Husband",
    phase: "playing",
    selectedCategories: [],
    points: {},
    activeRules: [],
    victoryCategory: null,
    queenAgendaGoals: ["pass-three-categories", "enact-two-rules"],
    itemRatings: [
      { itemId: "task-a", title: "A", source: "task", rating: "pass", category: "Chastity Slave", pointsDelta: 1, ratedAt: "2026-01-01T00:00:00Z" },
      { itemId: "task-b", title: "B", source: "task", rating: "pass", category: "Pet Slave", pointsDelta: 1, ratedAt: "2026-01-01T00:01:00Z" },
      { itemId: "task-c", title: "C", source: "task", rating: "pass", category: "Roleplay Slave", pointsDelta: 1, ratedAt: "2026-01-01T00:02:00Z" },
    ],
    completedItemIds: ["rule-a", "rule-b"],
  });

  const updates = getQueenAgendaAwardUpdates(state, [rule, secondRule]);
  assert.ok(updates);
  assert.equal(updates.queenAgendaFavors, 2);
  assert.deepEqual(updates.queenAgendaCompletedGoals, [
    "pass-three-categories",
    "enact-two-rules",
  ]);

  assert.equal(
    getQueenAgendaAwardUpdates({ ...state, ...updates }, [rule, secondRule]),
    null,
  );
});

test("passing the third task awards a favor through the task completion route", async () => {
  await storage.updateState({
    phase: "playing",
    selectedCategories: ["Chastity Slave"],
    points: { "Chastity Slave": 0 },
    completedItemIds: ["csl-t01", "csl-t02"],
    itemRatings: [
      { itemId: "csl-t01", title: "Task one", source: "task", rating: "pass", category: "Chastity Slave", pointsDelta: 5, ratedAt: "2026-01-01T00:00:00Z" },
      { itemId: "csl-t02", title: "Task two", source: "task", rating: "pass", category: "Chastity Slave", pointsDelta: 5, ratedAt: "2026-01-01T00:01:00Z" },
    ],
    queenAgendaGoals: ["pass-three-tasks"],
    queenAgendaCompletedGoals: [],
    queenAgendaFavors: 0,
    bargainTriggered: true,
    hostTakeoverTriggered: true,
    victoryPoints: 500,
  });

  const response = await fetch(`${baseUrl}/api/task/complete`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      taskId: "csl-t03",
      wifeInput: "pass",
      category: "Chastity Slave",
      tip: 0,
    }),
  });

  assert.equal(response.status, 200);
  const body = (await response.json()) as { state: Record<string, unknown> };
  assert.equal(body.state.queenAgendaFavors, 1);
  assert.deepEqual(body.state.queenAgendaCompletedGoals, ["pass-three-tasks"]);
});

test("reroll spends one favor and returns a different eligible card", async () => {
  await storage.updateState({
    phase: "playing",
    selectedCategories: ["Chastity Slave"],
    points: { "Chastity Slave": 0 },
    completedItemIds: ["csl-r01", "csl-t01"],
    itemRatings: [],
    activeRules: [],
    queenAgendaGoals: ["pass-three-tasks"],
    queenAgendaCompletedGoals: [],
    queenAgendaFavors: 1,
    bargainTriggered: true,
    hostTakeoverTriggered: true,
    victoryPoints: 500,
  });

  const response = await fetch(`${baseUrl}/api/queen-agenda/reroll`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ itemId: "csl-t01", category: "Chastity Slave" }),
  });

  assert.equal(response.status, 200);
  const body = (await response.json()) as {
    state: Record<string, unknown>;
    item: Item;
  };
  assert.notEqual(body.item.id, "csl-t01");
  assert.equal(body.state.queenAgendaFavors, 0);
  assert.ok((body.state.completedItemIds as string[]).includes("csl-t01"));
  assert.ok((body.state.completedItemIds as string[]).includes(body.item.id));
  assert.deepEqual(body.state.itemRatings, []);
});

test("reroll without a favor is rejected without drawing another card", async () => {
  await storage.updateState({
    phase: "playing",
    selectedCategories: ["Chastity Slave"],
    points: { "Chastity Slave": 0 },
    completedItemIds: ["csl-r01", "csl-t01"],
    itemRatings: [],
    queenAgendaGoals: ["pass-three-tasks"],
    queenAgendaCompletedGoals: [],
    queenAgendaFavors: 0,
    bargainTriggered: true,
    hostTakeoverTriggered: true,
    victoryPoints: 500,
  });

  const response = await fetch(`${baseUrl}/api/queen-agenda/reroll`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ itemId: "csl-t01", category: "Chastity Slave" }),
  });
  assert.equal(response.status, 409);
  assert.deepEqual((await storage.getState()).completedItemIds, [
    "csl-r01",
    "csl-t01",
  ]);
});
