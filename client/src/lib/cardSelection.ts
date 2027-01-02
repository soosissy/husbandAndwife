export interface SelectableCard {
  id: string;
  category: string;
  categories?: readonly string[];
  type: string;
  prerequisites?: readonly string[];
  derequisites?: readonly string[];
}
export interface SelectionState {
  selectedCategories: readonly string[];
  disabledCategories: readonly string[];
  completedItemIds: readonly string[];
  activeRules: readonly {id:string}[];
  categoryWeights: Record<string,number>;
  taskProbability: number;
}
export function selectCard<T extends SelectableCard>(
  cards: readonly T[], state: SelectionState, forcedCategory?: string,
  random: () => number = Math.random,
  satisfiedIds: ReadonlySet<string> = new Set(state.completedItemIds)
): {card:T; category:string; taskProbability:number} | null {
  const completed = new Set(state.completedItemIds);
  const active = new Set(state.activeRules.map(r=>r.id));
  const disabled = new Set(state.disabledCategories);
  const categories = (c:T) => c.categories?.length ? c.categories : [c.category];
  const eligible = Array.from(new Map(cards.map(c=>[c.id,c])).values()).filter(c =>
    !completed.has(c.id) && !active.has(c.id) &&
    !categories(c).some(x=>disabled.has(x)) &&
    (c.prerequisites ?? []).every(x=>satisfiedIds.has(x)) &&
    !(c.derequisites ?? []).some(x=>completed.has(x)) &&
    (c.type === "task" || c.type === "rule"));
  const pools = Array.from(new Set(state.selectedCategories)).filter(c=>!disabled.has(c))
    .map(category=>({category,cards:eligible.filter(c=>categories(c).includes(category))}))
    .filter(p=>p.cards.length && (forcedCategory===undefined || p.category===forcedCategory));
  if (!pools.length) return null;
  const weights = pools.map(p=>Math.max(0,state.categoryWeights[p.category] ?? 1));
  const total = weights.reduce((a,b)=>a+b,0);
  let index = 0;
  if (forcedCategory===undefined) {
    if (!total) index=Math.floor(random()*pools.length);
    else {
      let target=random()*total;
      index=weights.findIndex(w=>(target-=w)<0);
      if(index<0) index=pools.length-1;
    }
  }
  const pool=pools[index];
  const tasks=pool.cards.filter(c=>c.type==="task");
  const rules=pool.cards.filter(c=>c.type==="rule");
  const probability=Math.max(0,Math.min(1,state.taskProbability));
  const task=tasks.length>0 && (!rules.length || random()<probability);
  const candidates=task?tasks:rules;
  return {card:candidates[Math.floor(random()*candidates.length)],category:pool.category,
    taskProbability:task?probability/2:1-(1-probability)/2};
}
