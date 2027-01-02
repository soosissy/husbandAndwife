import { api } from "@shared/routes";
import { type GameState } from "@shared/schema";
import { createLocalState } from "./localState";
import { CATEGORIES } from "../../../server/data";

export function createLocalApi(storage: Storage, defaults: () => GameState) {
  const state = createLocalState(storage, defaults);
  return async (url: string, init?: RequestInit): Promise<Response> => {
    const path = new URL(url, "https://local.invalid").pathname;
    const method = (init?.method ?? "GET").toUpperCase();
    const json = (value: unknown, status = 200) => new Response(JSON.stringify(value), {
      status, headers: {"Content-Type":"application/json"}
    });
    try {
      if (method === "GET" && path === api.categories.list.path) return json(Array.from(new Set(CATEGORIES)));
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
      return json({message:"Local endpoint not implemented"},501);
    } catch (error) {
      return json({message:error instanceof SyntaxError?"Invalid JSON":"Local storage operation failed"},error instanceof SyntaxError?400:500);
    }
  };
}
