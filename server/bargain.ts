import { z } from "zod";

export const bargainChoiceSchema = z.object({
  choice: z.number().int().min(1).max(5),
});

export const FINALE_REWARDS: Readonly<Record<number, string>> = {
  1: "30-minute whole-body worship session",
  2: "3-week chore takeover",
  3: "3-week minimum 'Wife's Dirty Panties Only' rule + On-Demand Foot Worship & Hand Laundry Service",
  4: "Ongoing strap-on lessons with guaranteed service after every lesson",
  5: "3-week unlimited on-demand face-sitting with mandatory thank-you",
};

export function getBargainChoiceFlags(choice: number) {
  return {
    longTermChastityActive: choice === 1,
    ballSlapPenaltyActive: choice === 2,
    deepAnalTrainingActive: false,
    pantyBoyMandateActive: choice === 3,
  };
}

export const bargainChoiceInputSchema = bargainChoiceSchema;

export function getBargainRewardState(choice: number) {
  const reward = FINALE_REWARDS[choice];
  if (!reward) {
    throw new Error(`Unsupported bargain choice: ${choice}`);
  }

  return {
    ...getBargainChoiceFlags(choice),
    finaleReward: reward,
  };
}