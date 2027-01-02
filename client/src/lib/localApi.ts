import { api } from "@shared/routes";
import { itemSchema, type GameState, type Item } from "@shared/schema";
import { z } from "zod";
import { createLocalState } from "./localState";
import { CATEGORIES, ITEMS } from "../../../server/data";
import { items as hostTakeoverItems } from "../../../server/data/host_takeover_tasks";
import { getPrerequisiteSatisfiedIds } from "../../../server/prerequisites";
import { selectCard } from "./cardSelection";
import { FINALE_TASKS } from "../../../server/data/finale_tasks";
import { getBargainChoiceFlags, FINALE_REWARDS, bargainChoiceSchema } from "../../../server/bargain";
import { getQueenAgendaAwardUpdates } from "../../../shared/queen-agenda";

export function createLocalApi(storage: Storage, defaults: () => GameState) {
  const state = createLocalState(storage, defaults);
  const catalog = (current: GameState): Item[] => Array.from(new Map<string, Item>(
    [...ITEMS, ...hostTakeoverItems, ...(current.aiGeneratedTasks ?? [])]
      .map(item => [item.id, item] as [string, Item])
  ).values());
  const awardAgenda = (current: GameState): GameState => {
    const updates = getQueenAgendaAwardUpdates(current, catalog(current));
    return updates ? { ...current, ...updates } : current;
  };
  const draw = (forcedCategory?: string, takeover = false): Item | null => {
    const current = state.get();
    const all = catalog(current);
    const completed = new Set(current.completedItemIds);
    const satisfied = getPrerequisiteSatisfiedIds(all, completed);
    const selectionState = takeover
      ? { ...current, selectedCategories: ["Host Takeover"], disabledCategories: [] }
      : current;
    const selected = selectCard(
      takeover ? hostTakeoverItems : [...ITEMS.filter(item => !hostTakeoverItems.some(host => host.id === item.id)), ...(current.aiGeneratedTasks ?? [])],
      selectionState,
      takeover ? "Host Takeover" : forcedCategory,
      Math.random,
      satisfied,
    );
    if (!selected) return null;
    const {card, category, taskProbability} = selected;
    const points = card.points[category] ?? card.points[card.category] ?? Object.values(card.points)[0] ?? 0;
    const item = itemSchema.parse(card.category === category
      ? card
      : {...card, category, points: {[category]: points}});
    const next: GameState = {
      ...current,
      completedItemIds: [...current.completedItemIds, item.id],
      activeRules: item.type === "rule" ? [...current.activeRules, item] : current.activeRules,
      taskProbability,
      lastType: item.type,
      ...(takeover ? {hostTakeoverCategory: current.hostTakeoverCategory ?? current.selectedCategories[0] ?? "Host Takeover"} : {}),
    };
    if (item.timer && item.timerType === "bedtime" && !next.bedtimeTimer) {
      const now = Date.now();
      next.bedtimeTimer = {active:true, bedtimeMinutes:1320, startedAt:new Date(now).toISOString(),
        expiresAt:new Date(now+7*86400000).toISOString(), boobPervCount:0, assPervCount:0, spankingDue:false};
    }
    state.put(awardAgenda(next));
    return item;
  };
  return async (url: string, init?: RequestInit): Promise<Response> => {
    const path = new URL(url, "https://local.invalid").pathname;
    const method = (init?.method ?? "GET").toUpperCase();
    const json = (value: unknown, status = 200) => new Response(JSON.stringify(value), {
      status, headers: {"Content-Type":"application/json"}
    });
    try {
      if (method === "GET" && path === api.categories.list.path) return json(Array.from(new Set(CATEGORIES)));
      if (method === "GET" && path === "/api/items") return json(catalog(state.get()).map(item => itemSchema.parse(item)));
      if (method === "GET" && path === "/api/draw/host-takeover") {
        if (!state.get().hostControlMode) return json({message:"Host takeover has not been accepted"},409);
        const card = draw(undefined,true);
        return card ? json(card) : json({message:"No host takeover tasks available"},404);
      }
      if (method === "GET" && path.startsWith("/api/draw/ai/")) {
        const category = decodeURIComponent(path.slice("/api/draw/ai/".length));
        const card = state.get().hostControlMode ? draw(undefined,true) : draw(category);
        return card ? json(card) : json({message:"No available local cards in this category"},404);
      }
      if (method === "GET" && path.startsWith("/api/draw/")) {
        const category = decodeURIComponent(path.slice("/api/draw/".length));
        const card = state.get().hostControlMode ? draw(undefined,true) : draw(category === "undefined" ? undefined : category);
        return card ? json(card) : json({message:"No tasks or rules available in this category"},404);
      }
      if (method === "GET" && path === api.state.get.path) return json(state.get());
      if (method === "POST" && path === api.state.reset.path) return json(state.reset());
      if (method === "POST" && path === "/api/save") return json({saveCode:state.save()});
      if (method === "POST" && path === api.state.update.path) {
        const parsed = api.state.update.input.safeParse(JSON.parse(String(init?.body ?? "{}")));
        if (!parsed.success) return json({message:"Invalid state update"},400);
        return json(state.update(parsed.data));
      }
      if (method === "POST" && path === "/api/load") {
        const body = JSON.parse(String(init?.body ?? "{}"));
        if (typeof body.saveCode !== "string" || !/^[a-z0-9]{4,12}$/i.test(body.saveCode.trim())) return json({message:"Invalid save code"},400);
        const loaded = state.load(body.saveCode);
        return loaded ? json({state:loaded}) : json({message:"Save code not found"},404);
      }
      if (method === "POST" && path === "/api/task/complete") {
        const parsed = z.object({
          taskId:z.string().min(1), wifeInput:z.string(), category:z.string().min(1),
          tip:z.number().finite().optional().default(0)
        }).safeParse(JSON.parse(String(init?.body ?? "{}")));
        if (!parsed.success) return json({message:"Invalid task completion"},400);
        const {taskId,wifeInput,category,tip} = parsed.data;
        const current = state.get();
        const item = catalog(current).find(candidate=>candidate.id===taskId);
        if (!item) return json({message:"Task not found"},404);
        if (!current.completedItemIds.includes(taskId)) return json({message:"Task has not been drawn"},409);
        if (current.itemRatings.some(r=>r.itemId===taskId && r.source==="task")) return json({message:"Task already rated"},409);
        const isTakeover = item.category==="Host Takeover";
        const scoringCategory = isTakeover ? current.hostTakeoverCategory ?? current.selectedCategories[0] ?? category : category;
        if (!isTakeover && !(item.categories?.includes(category) || item.category===category)) return json({message:"Incorrect task category"},400);
        const earned = item.points[scoringCategory] ?? item.points[item.category] ?? Object.values(item.points)[0] ?? 0;
        const prior = current.points[scoringCategory] ?? 0;
        const newScore = isTakeover ? prior : Math.max(0,prior+(wifeInput==="pass"?earned:-earned)+tip);
        const points = isTakeover ? current.points : {...current.points,[scoringCategory]:newScore};
        const total = Object.values(points).reduce((sum,value)=>sum+value,0);
        let next: GameState = {
          ...current, points,
          itemRatings:[...current.itemRatings,{
            itemId:taskId,title:item.title,source:item.type,rating:wifeInput==="pass"?"pass":"fail",
            category:scoringCategory,pointsDelta:newScore-prior,ratedAt:new Date().toISOString()
          }],
        };
        if (current.hostControlMode) {
          if (taskId==="ht-t10") {
            if (wifeInput==="pass") next={...next,phase:"victory",victoryCategory:scoringCategory,hostTakeoverPending:false,finaleTask:null,finaleCategory:null};
            else next={...next,completedItemIds:next.completedItemIds.filter(id=>id!==taskId)};
          }
        } else if (total>=60 && !current.bargainTriggered && !current.bargainPending) {
          next.bargainPending=true;
          next.bargainTriggerCategory=scoringCategory;
        } else if (total>=100 && !current.hostTakeoverTriggered && !current.hostTakeoverPending && newScore<current.victoryPoints && !current.bargainPending) {
          next.hostTakeoverPending=true;
          next.hostTakeoverTriggered=true;
          next.hostTakeoverCategory=scoringCategory;
        } else if (newScore>=current.victoryPoints && current.phase!=="finale" && current.phase!=="victory" && !current.bargainPending) {
          next.phase="finale";
          next.victoryCategory=scoringCategory;
          next.finaleCategory=scoringCategory;
          next.finaleTask=FINALE_TASKS[scoringCategory] ?? null;
        }
        next=awardAgenda(next);
        state.put(next);
        return json({state:next,hostResponse:""});
      }
      if (method === "POST" && path === api.rules.fail.path) {
        const parsed = api.rules.fail.input.safeParse(JSON.parse(String(init?.body ?? "{}")));
        if (!parsed.success) return json({message:"Invalid rule ID"},400);
        const current=state.get();
        const rule=current.activeRules.find(item=>item.id===parsed.data.ruleId);
        if (!rule) return json({message:"Active rule not found"},404);
        const category=rule.category;
        const prior=current.points[category] ?? 0;
        const penalty=rule.points[category] ?? Object.values(rule.points)[0] ?? 0;
        const updated=Math.max(0,prior-penalty);
        return json(state.put(awardAgenda({...current,
          points:{...current.points,[category]:updated},
          itemRatings:[...current.itemRatings,{itemId:rule.id,title:rule.title,source:"rule",rating:"fail",category,
            pointsDelta:updated-prior,ratedAt:new Date().toISOString()}]
        })));
      }
      if (method === "POST" && path === "/api/finale/complete") {
        const parsed=z.object({wifeInput:z.enum(["pass","fail"])}).safeParse(JSON.parse(String(init?.body ?? "{}")));
        if (!parsed.success) return json({message:"Invalid finale result"},400);
        const current=state.get();
        if (current.phase!=="finale") return json({message:"Finale is not active"},409);
        const category=current.finaleCategory ?? current.victoryCategory ?? "";
        const task=current.finaleTask;
        const bonus=parsed.data.wifeInput==="pass" && task
          ? task.points[category] ?? Object.values(task.points)[0] ?? 0 : 0;
        const next=state.put({...current,phase:"victory",points:{...current.points,[category]:(current.points[category]??0)+bonus}});
        return json({state:next});
      }
      if (method === "POST" && path === "/api/bargain/complete") {
        const parsed=bargainChoiceSchema.safeParse(JSON.parse(String(init?.body ?? "{}")));
        if (!parsed.success) return json({message:"Bargain choice must be an integer from 1 to 5"},400);
        const current=state.get();
        if (!current.bargainPending) return json({message:"Bargain is not pending"},409);
        const category=current.bargainTriggerCategory ?? current.selectedCategories[0] ?? "";
        const points={...current.points,[category]:(current.points[category]??0)+10};
        const total=Object.values(points).reduce((sum,value)=>sum+value,0);
        let next:GameState={...current,points,bargainPending:false,bargainTriggered:true,bargainChoice:parsed.data.choice,
          ...getBargainChoiceFlags(parsed.data.choice),finaleReward:FINALE_REWARDS[parsed.data.choice] ?? ""};
        if (points[category]>=current.victoryPoints) {
          next={...next,phase:"finale",victoryCategory:category,finaleCategory:category,finaleTask:FINALE_TASKS[category]??null};
        } else if (total>=100 && !current.hostTakeoverTriggered) {
          next={...next,hostTakeoverPending:true,hostTakeoverTriggered:true,hostTakeoverCategory:category};
        }
        return json({state:state.put(awardAgenda(next))});
      }
      if (method === "POST" && path === api.queenAgenda.reroll.path) {
        const parsed=api.queenAgenda.reroll.input.safeParse(JSON.parse(String(init?.body ?? "{}")));
        if (!parsed.success) return json({message:"Invalid reroll request"},400);
        const current=state.get();
        if (current.queenAgendaFavors<1 || current.queenAgendaGoals.length===0 || current.phase!=="playing"
          || current.bargainPending || current.hostTakeoverPending) return json({message:"Reroll is unavailable"},409);
        const previous=catalog(current).find(item=>item.id===parsed.data.itemId);
        if (!previous || previous.type!=="task" || current.completedItemIds.at(-1)!==previous.id ||
          current.itemRatings.some(r=>r.itemId===previous.id)) return json({message:"Only the current unrated task can be rerolled"},400);
        const category=parsed.data.category;
        if (current.hostControlMode ? category!=="Host Takeover" : !current.selectedCategories.includes(category))
          return json({message:"Category is not active"},400);
        if (!current.hostControlMode && !(previous.category===category || previous.categories.includes(category)))
          return json({message:"Task is not in the requested category"},400);
        const replacement=draw(category,current.hostControlMode);
        if (!replacement) return json({message:"No alternate eligible card is available"},404);
        const after=state.get();
        const updated=state.put(awardAgenda({...after,queenAgendaFavors:Math.max(0,current.queenAgendaFavors-1)}));
        return json({state:updated,item:replacement});
      }
      if (method === "GET" && path === "/api/finale/ai-task") {
        const current=state.get();
        const category=current.finaleCategory ?? current.victoryCategory ?? current.selectedCategories[0];
        const item=current.finaleTask ?? (category ? FINALE_TASKS[category] : undefined);
        return item ? json(itemSchema.parse(item)) : json({message:"No local finale available"},404);
      }
      if (method === "POST" && path === "/api/commentary/rule") {
        return json({state:state.get(),hostResponse:""});
      }
      if (method === "POST" && path === "/api/bedtime/infraction") {
        const parsed=z.object({kind:z.enum(["boob","ass"])}).safeParse(JSON.parse(String(init?.body ?? "{}")));
        if (!parsed.success) return json({message:"Invalid infraction"},400);
        const current=state.get(),timer=current.bedtimeTimer;
        if (!timer?.active || Date.parse(timer.expiresAt)<=Date.now()) return json({message:"Bedtime timer is not active"},409);
        return json(state.put({...current,bedtimeTimer:{...timer,bedtimeMinutes:Math.max(0,timer.bedtimeMinutes-15),
          boobPervCount:timer.boobPervCount+(parsed.data.kind==="boob"?1:0),
          assPervCount:timer.assPervCount+(parsed.data.kind==="ass"?1:0)}}));
      }
      if (method === "POST" && path === "/api/bedtime/broken") {
        const current=state.get(),timer=current.bedtimeTimer;
        if (!timer?.active || Date.parse(timer.expiresAt)<=Date.now()) return json({message:"Bedtime timer is not active"},409);
        return json(state.put({...current,bedtimeTimer:{...timer,expiresAt:new Date(Date.parse(timer.expiresAt)+7*86400000).toISOString(),spankingDue:true}}));
      }
      return json({message:"Local endpoint not implemented"},501);
    } catch (error) {
      return json({message:error instanceof SyntaxError?"Invalid JSON":"Local storage operation failed"},error instanceof SyntaxError?400:500);
    }
  };
}
