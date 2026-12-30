import assert from "node:assert/strict";
import test from "node:test";
import {
  bargainChoiceSchema,
  FINALE_REWARDS,
  getBargainChoiceFlags,
} from "../server/bargain";
import { pickRandomChoices } from "../client/src/lib/bargain";

test("accepts every configured bargain choice", () => {
  for (const choice of [1, 2, 3, 4, 5]) {
    assert.deepEqual(bargainChoiceSchema.parse({ choice }), { choice });
    assert.ok(FINALE_REWARDS[choice]);
  }
});

test("rejects invalid bargain choices", () => {
  for (const choice of [0, 6, 1.5, -1]) {
    assert.throws(() => bargainChoiceSchema.parse({ choice }));
  }
});

test("maps each bargain choice to the expected gameplay flags", () => {
  assert.deepEqual(getBargainChoiceFlags(1), {
    longTermChastityActive: true,
    ballSlapPenaltyActive: false,
    deepAnalTrainingActive: false,
    pantyBoyMandateActive: false,
  });
  assert.deepEqual(getBargainChoiceFlags(2), {
    longTermChastityActive: false,
    ballSlapPenaltyActive: true,
    deepAnalTrainingActive: false,
    pantyBoyMandateActive: false,
  });
  assert.deepEqual(getBargainChoiceFlags(3), {
    longTermChastityActive: false,
    ballSlapPenaltyActive: false,
    deepAnalTrainingActive: false,
    pantyBoyMandateActive: true,
  });
  for (const choice of [4, 5]) {
    assert.deepEqual(getBargainChoiceFlags(choice), {
      longTermChastityActive: false,
      ballSlapPenaltyActive: false,
      deepAnalTrainingActive: false,
      pantyBoyMandateActive: false,
    });
  }
});

test("presents exactly three distinct choices from the five configured options", () => {
  const choices = [1, 2, 3, 4, 5];
  for (let attempt = 0; attempt < 25; attempt++) {
    const presented = pickRandomChoices(choices, 3);
    assert.equal(presented.length, 3);
    assert.equal(new Set(presented).size, 3);
    assert.ok(presented.every((choice) => choices.includes(choice)));
  }
});