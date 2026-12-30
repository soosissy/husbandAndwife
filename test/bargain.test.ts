import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import { test, before, after, beforeEach, describe } from "node:test";
import express from "express";
import { registerRoutes } from "../server/routes";
import { storage } from "../server/storage";
import {
  bargainChoiceInputSchema,
  FINALE_REWARDS,
  getBargainRewardState,
} from "../server/bargain";
import {
  pickRandomChoices,
  BARGAIN_CHOICE_IDS,
} from "../client/src/lib/bargain";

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
  await storage.updateState({
    phase: "playing",
    selectedCategories: ["chastity"],
    points: { chastity: 10 },
    bargainTriggerCategory: "chastity",
    bargainPending: true,
    victoryPoints: 999,
  });
});

describe("bargain choice contract", () => {
  test("accepts every configured choice and awards its reward and flags", async () => {
    const expectedFlags = {
      1: {
        longTermChastityActive: true,
        ballSlapPenaltyActive: false,
        deepAnalTrainingActive: false,
        pantyBoyMandateActive: false,
      },
      2: {
        longTermChastityActive: false,
        ballSlapPenaltyActive: true,
        deepAnalTrainingActive: false,
        pantyBoyMandateActive: false,
      },
      3: {
        longTermChastityActive: false,
        ballSlapPenaltyActive: false,
        deepAnalTrainingActive: false,
        pantyBoyMandateActive: true,
      },
      4: {
        longTermChastityActive: false,
        ballSlapPenaltyActive: false,
        deepAnalTrainingActive: false,
        pantyBoyMandateActive: false,
      },
      5: {
        longTermChastityActive: false,
        ballSlapPenaltyActive: false,
        deepAnalTrainingActive: false,
        pantyBoyMandateActive: false,
      },
    } as const;

    for (const choice of BARGAIN_CHOICE_IDS) {
      const response = await fetch(`${baseUrl}/api/bargain/complete`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ choice }),
      });

      assert.equal(response.status, 200);
      const body = (await response.json()) as { state: Record<string, unknown> };
      assert.equal(body.state.bargainChoice, choice);
      assert.equal(body.state.finaleReward, FINALE_REWARDS[choice]);
      assert.deepEqual(
        {
          longTermChastityActive: body.state.longTermChastityActive,
          ballSlapPenaltyActive: body.state.ballSlapPenaltyActive,
          deepAnalTrainingActive: body.state.deepAnalTrainingActive,
          pantyBoyMandateActive: body.state.pantyBoyMandateActive,
        },
        expectedFlags[choice],
      );
      assert.deepEqual(body.state.points, { chastity: 20 });

      await storage.resetState();
      await storage.updateState({
        phase: "playing",
        selectedCategories: ["chastity"],
        points: { chastity: 10 },
        bargainTriggerCategory: "chastity",
        bargainPending: true,
        victoryPoints: 999,
      });
    }
  });

  test("rejects invalid, fractional, and out-of-range choices with HTTP 400", async () => {
    for (const choice of [0, -1, 6, 1.5, 2.25, "1", null]) {
      const response = await fetch(`${baseUrl}/api/bargain/complete`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ choice }),
      });

      assert.equal(response.status, 400, `choice ${String(choice)}`);
    }
  });
});

test("bargain choice validation and reward mapping cover all five IDs", () => {
  for (const choice of BARGAIN_CHOICE_IDS) {
    assert.equal(bargainChoiceInputSchema.parse({ choice }).choice, choice);
    assert.equal(getBargainRewardState(choice).finaleReward, FINALE_REWARDS[choice]);
  }
});

test("random bargain picker returns three distinct choices from the five configured options", () => {
  for (let attempt = 0; attempt < 100; attempt++) {
    const picked = pickRandomChoices(BARGAIN_CHOICE_IDS, 3);
    assert.equal(picked.length, 3);
    assert.equal(new Set(picked).size, 3);
    assert.ok(picked.every((choice) => BARGAIN_CHOICE_IDS.includes(choice)));
  }
});