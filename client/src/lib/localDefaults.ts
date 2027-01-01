import { gameStateSchema, type GameState } from "@shared/schema";
export function localDefaults(): GameState {
  return gameStateSchema.parse({
    wifeName:"", husbandName:"", phase:"setup", selectedCategories:[],
    points:{}, activeRules:[], completedItemIds:[], itemRatings:[],
    victoryCategory:null, disabledCategories:[], aiCommentary:"Welcome to the game.",
    taskProbability:2/3, categoryWeights:{}, aiGeneratedTasks:[],
    finaleTask:null, finaleCategory:null, victoryPoints:120,
    bargainTriggered:false, bargainPending:false, bargainChoice:0,
    finaleReward:"", hostTakeoverPending:false, hostTakeoverTriggered:false,
    hostControlMode:false, queenAgendaGoals:[], queenAgendaCompletedGoals:[],
    queenAgendaFavors:0, bedtimeTimer:null
  });
}
