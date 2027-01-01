type GameRequest = (url: string, init?: RequestInit) => Promise<Response>;
let localHandler: GameRequest | undefined;
export function installLocalGameTransport(handler: GameRequest): () => void {
  localHandler = handler;
  return () => { if (localHandler === handler) localHandler = undefined; };
}
export async function gameFetch(url: string, init?: RequestInit): Promise<Response> {
  if (localHandler) return localHandler(url, init);
  if (import.meta.env.VITE_STATIC_GAME === "true") {
    return new Response(JSON.stringify({message:"Local game transport not initialized"}), {
      status:503, headers:{"Content-Type":"application/json"}
    });
  }
  return fetch(url, init);
}
