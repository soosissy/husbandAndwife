import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import { after, before, beforeEach, test } from "node:test";
import express from "express";
import { registerRoutes } from "../server/routes";
import { storage } from "../server/storage";
import { items as hostTakeoverItems } from "../server/data/host_takeover_tasks";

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

test("Host Takeover item IDs are unique", () => {
  const ids = hostTakeoverItems.map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("the legacy bedtime rule is available only from the Host Takeover pool", async () => {
  const completedItemIds = hostTakeoverItems
    .filter((item) => !["swp-r01b", "ht-t02c"].includes(item.id))
    .map((item) => item.id);
  await storage.updateState({
    completedItemIds,
    activeRules: [],
    taskProbability: 0,
    hostTakeoverCategory: "Chastity Slave",
  });

  const item = await storage.drawHostTakeoverItem();
  assert.equal(item?.id, "swp-r01b");
  assert.ok((await storage.getState()).bedtimeTimer);
  assert.equal(
    await storage.drawHostTakeoverItem(),
    null,
    "drawing one bedtime path must block the other",
  );
});

test("the bedtime rule blocks the competing bedtime challenge", async () => {
  const completedItemIds = hostTakeoverItems
    .filter((item) => item.id !== "ht-t02c")
    .map((item) => item.id);
  await storage.updateState({
    completedItemIds,
    activeRules: [],
    taskProbability: 1,
    hostTakeoverCategory: "Chastity Slave",
  });

  assert.equal(await storage.drawHostTakeoverItem(), null);
});

async function completeHostFinale(wifeInput: "pass" | "fail") {
  return fetch(`${baseUrl}/api/task/complete`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      taskId: "ht-t10",
      wifeInput,
      category: "Host Takeover",
      tip: 99,
    }),
  });
}

test("accepting takeover makes a successful Host's Finale the only win gate", async () => {
  await storage.updateState({
    phase: "playing",
    selectedCategories: ["Chastity Slave"],
    points: { "Chastity Slave": 80, "Host Takeover": 15 },
    hostTakeoverTriggered: true,
    hostTakeoverPending: false,
    hostControlMode: true,
    hostTakeoverCategory: "Chastity Slave",
    completedItemIds: ["ht-t10"],
    victoryPoints: 120,
  });

  const response = await completeHostFinale("pass");
  assert.equal(response.status, 200);
  const body = (await response.json()) as { state: Record<string, unknown> };

  assert.equal(body.state.phase, "victory");
  assert.equal(body.state.hostControlMode, true);
  assert.deepEqual(body.state.points, {
    "Chastity Slave": 80,
    "Host Takeover": 15,
  });
});

test("a failed Host's Finale stays in Host mode and can be retried", async () => {
  await storage.updateState({
    phase: "playing",
    selectedCategories: ["Chastity Slave"],
    points: { "Chastity Slave": 80 },
    hostTakeoverTriggered: true,
    hostTakeoverPending: false,
    hostControlMode: true,
    hostTakeoverCategory: "Chastity Slave",
    completedItemIds: ["ht-t10"],
    victoryPoints: 120,
  });

  const response = await completeHostFinale("fail");
  assert.equal(response.status, 200);
  const body = (await response.json()) as { state: Record<string, unknown> };

  assert.equal(body.state.phase, "playing");
  assert.equal(body.state.hostControlMode, true);
  assert.deepEqual(body.state.points, { "Chastity Slave": 80 });
  assert.deepEqual(body.state.completedItemIds, []);
});

test("declining takeover keeps normal draws available and blocks Host draws", async () => {
  await storage.updateState({
    phase: "playing",
    selectedCategories: ["Chastity Slave"],
    points: { "Chastity Slave": 95 },
    hostTakeoverTriggered: true,
    hostTakeoverPending: true,
    hostControlMode: false,
    hostTakeoverCategory: "Chastity Slave",
    victoryPoints: 120,
  });

  const declineResponse = await fetch(`${baseUrl}/api/state`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ hostTakeoverPending: false }),
  });
  assert.equal(declineResponse.status, 200);

  const state = await storage.getState();
  assert.equal(state.hostTakeoverTriggered, true);
  assert.equal(state.hostTakeoverPending, false);
  assert.equal(state.hostControlMode, false);

  const hostDrawResponse = await fetch(`${baseUrl}/api/draw/host-takeover`);
  assert.equal(hostDrawResponse.status, 409);

  const normalDrawResponse = await fetch(
    `${baseUrl}/api/draw/${encodeURIComponent("Chastity Slave")}`,
  );
  assert.equal(normalDrawResponse.status, 200);
});

test("the configured normal target still starts the normal finale after decline", async () => {
  await storage.updateState({
    phase: "playing",
    selectedCategories: ["Chastity Slave"],
    // csl-t01 is normalized to 4 points, so 116 is the pre-completion
    // score that reaches the configured 120-point finale target.
    points: { "Chastity Slave": 116 },
    completedItemIds: ["csl-r01"],
    bargainTriggered: true,
    hostTakeoverTriggered: true,
    hostTakeoverPending: false,
    hostControlMode: false,
    victoryPoints: 120,
  });

  const response = await fetch(`${baseUrl}/api/task/complete`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      taskId: "csl-t01",
      wifeInput: "pass",
      category: "Chastity Slave",
      tip: 0,
    }),
  });
  assert.equal(response.status, 200);
  const body = (await response.json()) as { state: Record<string, unknown> };

  assert.equal(body.state.phase, "finale");
  assert.equal(body.state.victoryCategory, "Chastity Slave");
  assert.equal(body.state.hostControlMode, false);
});