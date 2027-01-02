import { gameStateSchema, type GameState } from "@shared/schema";

export function createLocalState(storage: Storage, defaults: () => GameState, prefix = "husbandAndWife.v1") {
  const currentKey = prefix + ".current";
  const slotKey = (code: string) => prefix + ".slot." + code.toUpperCase();
  const decode = (raw: string): GameState => gameStateSchema.parse(JSON.parse(raw));
  function get(): GameState {
    const raw = storage.getItem(currentKey);
    return raw === null ? gameStateSchema.parse(defaults()) : decode(raw);
  }
  function put(value: GameState): GameState {
    const next = gameStateSchema.parse(value);
    storage.setItem(currentKey, JSON.stringify(next));
    return next;
  }
  function update(patch: Partial<GameState>): GameState {
    return put({...get(), ...patch});
  }
  function reset(): GameState { return put(defaults()); }
  function save(): string {
    const state = get();
    let code = state.saveCode;
    if (!code) {
      do {
        const bytes = crypto.getRandomValues(new Uint8Array(4));
        code = Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
      }
      while (storage.getItem(slotKey(code)) !== null);
    }
    const next = gameStateSchema.parse({...state, saveCode: code});
    storage.setItem(slotKey(code), JSON.stringify(next));
    put(next);
    return code;
  }
  function load(code: string): GameState | null {
    const raw = storage.getItem(slotKey(code.trim()));
    if (raw === null) return null;
    return put({...decode(raw), saveCode: code.trim().toUpperCase()});
  }
  return {get, put, update, reset, save, load};
}
