type GameRequest = (url: string, init?: RequestInit) => Promise<Response>;
let localHandler: GameRequest | undefined;
export function installLocalGameTransport(handler: GameRequest): () => void {
  localHandler = handler;
  return () => { if (localHandler === handler) localHandler = undefined; };
}
export async function gameFetch(url: string, init?: RequestInit): Promise<Response> {
  if (localHandler) {
    const method = init?.method ?? "GET";
    console.info("[Local API] Request", method, url);
    try {
      const response = await localHandler(url, init);
      const payload = await response.clone().json().catch(() => null);
      const summary = Array.isArray(payload)
        ? { count: payload.length }
        : payload && typeof payload === "object"
          ? { keys: Object.keys(payload), message: payload.message,
              phase: payload.phase ?? payload.state?.phase,
              selectedCategories: payload.selectedCategories ?? payload.state?.selectedCategories,
              completedCount: (payload.completedItemIds ?? payload.state?.completedItemIds)?.length,
              itemId: payload.id ?? payload.item?.id,
              itemType: payload.type ?? payload.item?.type }
          : null;
      if (!response.ok) console.error("[Local API] Response", method, url, response.status, summary);
      else console.info("[Local API] Response", method, url, response.status, summary);
      return response;
    } catch (error) {
      console.error("[Local API] Exception", method, url, error);
      throw error;
    }
  }
  if (import.meta.env.VITE_STATIC_GAME === "true") {
    return new Response(JSON.stringify({message:"Local game transport not initialized"}), {
      status:503, headers:{"Content-Type":"application/json"}
    });
  }
  return fetch(url, init);
}
