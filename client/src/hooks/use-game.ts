import { gameFetch } from "@/lib/gameTransport";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type {
  HostChatRequest,
  HostImageRequest,
  HostImageResponse,
} from "@shared/routes";
import { GameState, gameStateSchema, itemSchema } from "@shared/schema";
import { z } from "zod";

// Helper to fetch and parse with logging
async function fetchApi<S extends z.ZodTypeAny>(
  url: string,
  method: string,
  schema: S,
  body?: unknown,
): Promise<z.output<S>> {
  const res = await gameFetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    throw new Error(`API Error ${res.status}`);
  }
  const data = await res.json();
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    console.error(`Validation failed for ${url}:`, parsed.error);
    throw new Error("Invalid response format");
  }
  return parsed.data;
}

export function useGameState(options?: { refetchInterval?: number | false }) {
  return useQuery({
    queryKey: [api.state.get.path],
    queryFn: () => fetchApi(api.state.get.path, api.state.get.method, api.state.get.responses[200]),
    refetchInterval: options?.refetchInterval,
  });
}

export function useUpdateState() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (updates: Partial<GameState>) => 
      fetchApi(api.state.update.path, api.state.update.method, api.state.update.responses[200], updates),
    onSuccess: (newData) => {
      queryClient.setQueryData([api.state.get.path], newData);
    },
  });
}

export function useResetGame() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => 
      fetchApi(api.state.reset.path, api.state.reset.method, api.state.reset.responses[200]),
    onSuccess: (newData) => {
      queryClient.setQueryData([api.state.get.path], newData);
    },
  });
}

export function useCompleteTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { taskId: string; wifeInput: string; category: string; tip?: number }) =>
      fetchApi("/api/task/complete", "POST", z.object({ state: gameStateSchema, hostResponse: z.string().optional() }), data),
    onSuccess: (res) => {
      queryClient.setQueryData([api.state.get.path], res.state);
    },
  });
}

export function useFailRule() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (ruleId: string) =>
      fetchApi(
        api.rules.fail.path,
        api.rules.fail.method,
        api.rules.fail.responses[200],
        { ruleId },
      ),
    onSuccess: (state) => {
      queryClient.setQueryData([api.state.get.path], state);
    },
  });
}

export function useHostChat() {
  return useMutation({
    mutationFn: async (data: HostChatRequest) => {
      const response = await gameFetch(api.hostChat.send.path, {
        method: api.hostChat.send.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(
          typeof payload?.message === "string"
            ? payload.message
            : "The Host couldn't answer just now. Try again.",
        );
      }
      return api.hostChat.send.responses[200].parse(payload);
    },
  });
}

export function useGenerateHostImage() {
  return useMutation({
    mutationFn: async (data: HostImageRequest): Promise<HostImageResponse> => {
      const response = await gameFetch(api.hostChat.generateImage.path, {
        method: api.hostChat.generateImage.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(
          typeof payload?.message === "string"
            ? payload.message
            : "The Host's image could not be created just now. Try again.",
        );
      }
      return api.hostChat.generateImage.responses[200].parse(payload);
    },
  });
}

export function useAcceptHostChatItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (itemId: string) => {
      const response = await gameFetch(api.hostChat.acceptItem.path, {
        method: api.hostChat.acceptItem.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(
          typeof payload?.message === "string"
            ? payload.message
            : "The Host suggestion couldn't be added. Try again.",
        );
      }
      return api.hostChat.acceptItem.responses[200].parse(payload);
    },
    onSuccess: (result) => {
      queryClient.setQueryData([api.state.get.path], result.state);
      queryClient.invalidateQueries({ queryKey: ["/api/items"] });
    },
  });
}

export function useCategories() {
  return useQuery({
    queryKey: [api.categories.list.path],
    queryFn: () => fetchApi(api.categories.list.path, api.categories.list.method, api.categories.list.responses[200]),
  });
}

export function useCompleteFinale() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { wifeInput: "pass" | "fail" }) =>
      fetchApi("/api/finale/complete", "POST", z.object({ state: gameStateSchema }), data),
    onSuccess: (res) => {
      queryClient.setQueryData([api.state.get.path], res.state);
    },
  });
}

export function useCompleteBargain() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { choice: number }) =>
      fetchApi("/api/bargain/complete", "POST", z.object({ state: gameStateSchema }), data),
    onSuccess: (res) => {
      queryClient.setQueryData([api.state.get.path], res.state);
    },
  });
}

export function useSaveGame() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (_?: undefined) =>
      gameFetch("/api/save", { method: "POST", headers: { "Content-Type": "application/json" } })
        .then((r) => { if (!r.ok) throw new Error("Save failed"); return r.json(); })
        .then((d): { saveCode: string } => d),
    onSuccess: (data) => {
      // Update cached state with the new save code
      queryClient.setQueryData([api.state.get.path], (old: GameState | undefined) =>
        old ? { ...old, saveCode: data.saveCode } : old
      );
    },
  });
}

export function useLoadGame() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (saveCode: string) =>
      fetchApi("/api/load", "POST", z.object({ state: gameStateSchema }), { saveCode }),
    onSuccess: (res) => {
      queryClient.setQueryData([api.state.get.path], res.state);
    },
  });
}

export function useAllItems() {
  return useQuery({
    queryKey: ['/api/items'],
    queryFn: () => fetchApi('/api/items', 'GET', z.array(itemSchema)),
    staleTime: Infinity,
  });
}

// Draw is technically a GET, but we treat it as an imperative action that shouldn't be cached aggressively
export function useDrawItem() {
  return useMutation({
    mutationFn: async (category: string) => {
      const url = buildUrl(api.draw.get.path, { category });
      return fetchApi(url, api.draw.get.method, api.draw.get.responses[200]);
    }
  });
}

// AI-generated draw — used when hostControlMode is active
export function useDrawAIItem() {
  return useMutation({
    mutationFn: async (category: string) => {
      const encoded = encodeURIComponent(category);
      return fetchApi(`/api/draw/ai/${encoded}`, "GET", api.draw.get.responses[200]);
    }
  });
}

// Host Takeover draw — draws from the dedicated host_takeover_tasks pool
export function useDrawHostTakeoverItem() {
  return useMutation({
    mutationFn: async () => {
      return fetchApi("/api/draw/host-takeover", "GET", api.draw.get.responses[200]);
    }
  });
}

export function useQueenAgendaReroll() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { itemId: string; category: string }) => {
      const response = await gameFetch(api.queenAgenda.reroll.path, {
        method: api.queenAgenda.reroll.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(
          typeof payload?.message === "string"
            ? payload.message
            : "Could not reroll this task. Try again.",
        );
      }
      return api.queenAgenda.reroll.responses[200].parse(payload);
    },
    onSuccess: (result) => {
      queryClient.setQueryData([api.state.get.path], result.state);
    },
  });
}

export function useBedtimeInfraction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (kind: "boob" | "ass") =>
      fetchApi(
        "/api/bedtime/infraction",
        "POST",
        gameStateSchema,
        { kind },
      ),
    onSuccess: (state) => {
      queryClient.setQueryData([api.state.get.path], state);
    },
  });
}

export function useBedtimeBreak() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () =>
      fetchApi("/api/bedtime/broken", "POST", gameStateSchema),
    onSuccess: (state) => {
      queryClient.setQueryData([api.state.get.path], state);
    },
  });
}
