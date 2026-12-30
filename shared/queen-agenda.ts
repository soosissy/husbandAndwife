import type { GameState, Item, QueenAgendaGoal } from "./schema";

export const QUEEN_AGENDA_OPTIONS: {
  id: QueenAgendaGoal;
  title: string;
  description: string;
  target: number;
  rewardCategory: string;
  reward: string;
}[] = [
  {
    id: "pass-two-tasks",
    title: "Quick Start",
    description: "Pass 2 tasks.",
    target: 2,
    rewardCategory: "Home & chores",
    reward: "He handles the dishes after dinner for the next seven days.",
  },
  {
    id: "pass-three-tasks",
    title: "A Winning Streak",
    description: "Pass 3 tasks.",
    target: 3,
    rewardCategory: "Routine",
    reward:
      "You set his bedtime for the next 14 days. If he misses it, the 14-day count restarts.",
  },
  {
    id: "pass-five-tasks",
    title: "The Long Game",
    description: "Pass 5 tasks.",
    target: 5,
    rewardCategory: "Care & comfort",
    reward:
      "He offers you at least one massage during each of the next two weeks.",
  },
  {
    id: "pass-two-categories",
    title: "First Impressions",
    description: "Pass tasks in 2 different categories.",
    target: 2,
    rewardCategory: "Thoughtful service",
    reward:
      "He brings you a snack or drink of your choice whenever you ask on one evening this week.",
  },
  {
    id: "pass-three-categories",
    title: "Show Your Range",
    description: "Pass tasks in 3 different categories.",
    target: 3,
    rewardCategory: "Time together",
    reward:
      "He plans three screen-free evenings together, each at least 30 minutes, within the next seven days.",
  },
  {
    id: "pass-four-categories",
    title: "Queen of the Arenas",
    description: "Pass a task in all 4 active categories.",
    target: 4,
    rewardCategory: "Home & chores",
    reward:
      "He takes over one complete laundry cycle you choose, from washing through folding, within seven days.",
  },
  {
    id: "pass-three-same-category",
    title: "Devoted Specialist",
    description: "Pass 3 tasks in the same category.",
    target: 3,
    rewardCategory: "Care & comfort",
    reward:
      "He gives you a 20-minute massage on one evening you choose this week.",
  },
  {
    id: "pass-two-difficulties",
    title: "Changing the Pace",
    description: "Pass tasks at 2 different difficulty levels.",
    target: 2,
    rewardCategory: "Planning & treats",
    reward:
      "He plans next week's dinners and makes the grocery list, then checks it with you before shopping.",
  },
  {
    id: "pass-three-difficulties",
    title: "Master of Every Level",
    description: "Pass an easy, medium, and hard task.",
    target: 3,
    rewardCategory: "Thoughtful service",
    reward: "He makes you breakfast on two mornings you choose during the next week.",
  },
  {
    id: "enact-one-rule",
    title: "First Decree",
    description: "Enact 1 rule.",
    target: 1,
    rewardCategory: "Home & chores",
    reward:
      "You get one chore-free evening this week; he handles dinner and cleanup.",
  },
  {
    id: "enact-two-rules",
    title: "Set the House Rules",
    description: "Enact 2 rules.",
    target: 2,
    rewardCategory: "Appreciation",
    reward:
      "He writes you a short, specific appreciation note on three days you choose this week.",
  },
  {
    id: "enact-three-rules",
    title: "The Rulemaker",
    description: "Enact 3 rules.",
    target: 3,
    rewardCategory: "Time together",
    reward:
      "He plans one date night at home by next weekend; you choose the date.",
  },
  {
    id: "reach-thirty-points",
    title: "First Milestone",
    description: "Reach 30 total points.",
    target: 30,
    rewardCategory: "Morning routine",
    reward:
      "He brings you your preferred morning drink for five consecutive mornings.",
  },
  {
    id: "reach-sixty-points",
    title: "High Score",
    description: "Reach 60 total points.",
    target: 60,
    rewardCategory: "Home & chores",
    reward:
      "He takes over one recurring household chore of your choice for the next 14 days.",
  },
  {
    id: "task-rule-combo",
    title: "Judge and Ruler",
    description: "Pass 2 tasks and enact 1 rule.",
    target: 2,
    rewardCategory: "Little surprises",
    reward:
      "He chooses and prepares a small treat for you on one evening within the next seven days.",
  },
];

export interface QueenAgendaProgress {
  id: QueenAgendaGoal;
  title: string;
  description: string;
  target: number;
  rewardCategory: string;
  reward: string;
  current: number;
  completed: boolean;
}

export function getQueenAgendaProgress(
  state: GameState,
  items: Item[],
): QueenAgendaProgress[] {
  const passedRatingsById = new Map(
    (state.itemRatings ?? [])
      .filter((rating) => rating.source === "task" && rating.rating === "pass")
      .map((rating) => [rating.itemId, rating]),
  );
  const passedTaskRatings = Array.from(passedRatingsById.values());
  const passedTaskIds = new Set(passedTaskRatings.map((rating) => rating.itemId));
  const passedCategories = new Set(
    passedTaskRatings.map((rating) => rating.category),
  );
  const passedTasksByCategory = new Map<string, number>();
  for (const rating of passedTaskRatings) {
    passedTasksByCategory.set(
      rating.category,
      (passedTasksByCategory.get(rating.category) ?? 0) + 1,
    );
  }

  const knownItems = [
    ...items,
    ...(state.activeRules ?? []),
    ...(state.aiGeneratedTasks ?? []),
  ];
  const itemById = new Map(knownItems.map((item) => [item.id, item]));
  const ruleItemIds = new Set(
    knownItems.filter((item) => item.type === "rule").map((item) => item.id),
  );
  const enactedRules = new Set(
    (state.completedItemIds ?? []).filter((id) => ruleItemIds.has(id)),
  );
  const passedDifficulties = new Set(
    Array.from(passedTaskIds)
      .map((id) => itemById.get(id))
      .filter((item): item is Item => Boolean(item?.type === "task"))
      .map((item) => item.difficulty),
  );
  const totalPoints = Math.max(
    0,
    Math.floor(
      Object.values(state.points ?? {}).reduce((sum, points) => sum + points, 0),
    ),
  );
  const passedAndRuled =
    Number(passedTaskIds.size >= 2) + Number(enactedRules.size >= 1);
  const maxSameCategoryCount = Math.max(
    0,
    ...Array.from(passedTasksByCategory.values()),
  );

  const progressById: Record<QueenAgendaGoal, number> = {
    "pass-two-tasks": passedTaskIds.size,
    "pass-three-tasks": passedTaskIds.size,
    "pass-five-tasks": passedTaskIds.size,
    "pass-two-categories": passedCategories.size,
    "pass-three-categories": passedCategories.size,
    "pass-four-categories": passedCategories.size,
    "pass-three-same-category": maxSameCategoryCount,
    "pass-two-difficulties": passedDifficulties.size,
    "pass-three-difficulties": passedDifficulties.size,
    "enact-one-rule": enactedRules.size,
    "enact-two-rules": enactedRules.size,
    "enact-three-rules": enactedRules.size,
    "reach-thirty-points": totalPoints,
    "reach-sixty-points": totalPoints,
    "task-rule-combo": passedAndRuled,
  };
  const completedGoals = new Set(state.queenAgendaCompletedGoals ?? []);

  return (state.queenAgendaGoals ?? []).map((id) => {
    const option = QUEEN_AGENDA_OPTIONS.find((candidate) => candidate.id === id)!;
    const current = Math.max(0, Math.min(option.target, progressById[id]));
    return {
      ...option,
      id,
      current,
      completed:
        completedGoals.has(id) || progressById[id] >= option.target,
    };
  });
}

export function getQueenAgendaAwardUpdates(
  state: GameState,
  items: Item[],
): Pick<GameState, "queenAgendaCompletedGoals" | "queenAgendaFavors"> | null {
  const progress = getQueenAgendaProgress(state, items);
  const completedGoals = new Set(state.queenAgendaCompletedGoals ?? []);
  const newlyCompleted = progress.filter(
    (goal) => goal.current >= goal.target && !completedGoals.has(goal.id),
  );

  if (newlyCompleted.length === 0) return null;

  return {
    queenAgendaCompletedGoals: [
      ...(state.queenAgendaCompletedGoals ?? []),
      ...newlyCompleted.map((goal) => goal.id),
    ],
    queenAgendaFavors:
      (state.queenAgendaFavors ?? 0) + newlyCompleted.length,
  };
}
