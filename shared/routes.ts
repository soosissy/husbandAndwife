import { z } from 'zod';
import { gameStateSchema, itemSchema } from './schema';

const hostChatMessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().trim().min(1).max(2000),
});

const hostChatRequestSchema = z.object({
  messages: z.array(hostChatMessageSchema).min(1).max(24).refine(
    (messages) => messages[messages.length - 1]?.role === 'user',
    'The latest chat message must be from the wife.',
  ),
  allowGeneratedItems: z.boolean().optional(),
  wifeMessageCount: z.number().int().min(1).max(1_000_000).optional(),
});

const hostChatResponseSchema = z.object({
  reply: z.string().min(1),
  readiness: z.object({
    task: z.number().int().min(0).max(10),
    rule: z.number().int().min(0).max(10),
  }),
  proposal: itemSchema.nullable(),
  imageOffer: z.object({ id: z.string().uuid() }).nullable(),
});

const hostImageRequestSchema = z.object({
  offerId: z.string().uuid(),
  characterImageId: z.string().trim().min(1).max(120).optional(),
});

const hostImageResponseSchema = z.object({
  imageUrl: z.string().url(),
  imageId: z.string().optional(),
  gemsCost: z.number().nonnegative().optional(),
});

export type HostChatRequest = z.infer<typeof hostChatRequestSchema>;
export type HostChatResponse = z.infer<typeof hostChatResponseSchema>;
export type HostImageRequest = z.infer<typeof hostImageRequestSchema>;
export type HostImageResponse = z.infer<typeof hostImageResponseSchema>;

export const api = {
  state: {
    get: {
      method: 'GET' as const,
      path: '/api/state' as const,
      responses: {
        200: gameStateSchema,
      }
    },
    update: {
      method: 'POST' as const,
      path: '/api/state' as const,
      input: gameStateSchema.partial(),
      responses: {
        200: gameStateSchema,
      }
    },
    reset: {
      method: 'POST' as const,
      path: '/api/state/reset' as const,
      responses: {
        200: gameStateSchema,
      }
    }
  },
  categories: {
    list: {
      method: 'GET' as const,
      path: '/api/categories' as const,
      responses: {
        200: z.array(z.string()),
      }
    }
  },
  rules: {
    fail: {
      method: 'POST' as const,
      path: '/api/rules/fail' as const,
      input: z.object({ ruleId: z.string().min(1) }),
      responses: {
        200: gameStateSchema,
        404: z.object({ message: z.string() }),
      },
    },
  },
  hostChat: {
    send: {
      method: 'POST' as const,
      path: '/api/host/chat' as const,
      input: hostChatRequestSchema,
      responses: {
        200: hostChatResponseSchema,
        400: z.object({ message: z.string() }),
        429: z.object({ message: z.string() }),
        502: z.object({ message: z.string() }),
        503: z.object({ message: z.string() }),
      },
    },
    generateImage: {
      method: 'POST' as const,
      path: '/api/host/chat/generate-image' as const,
      input: hostImageRequestSchema,
      responses: {
        200: hostImageResponseSchema,
        400: z.object({ message: z.string() }),
        429: z.object({ message: z.string() }),
        502: z.object({ message: z.string() }),
        503: z.object({ message: z.string() }),
      },
    },
    acceptItem: {
      method: 'POST' as const,
      path: '/api/host/chat/accept-item' as const,
      input: z.object({ itemId: z.string().min(1).max(160) }),
      responses: {
        200: z.object({ state: gameStateSchema, item: itemSchema }),
        400: z.object({ message: z.string() }),
        404: z.object({ message: z.string() }),
        409: z.object({ message: z.string() }),
      },
    },
  },
  draw: {
    get: {
      method: 'GET' as const,
      path: '/api/draw/:category' as const,
      responses: {
        200: itemSchema,
        404: z.object({ message: z.string() })
      }
    }
  },
  queenAgenda: {
    reroll: {
      method: 'POST' as const,
      path: '/api/queen-agenda/reroll' as const,
      input: z.object({
        itemId: z.string().min(1),
        category: z.string().min(1),
      }),
      responses: {
        200: z.object({ state: gameStateSchema, item: itemSchema }),
        400: z.object({ message: z.string() }),
        404: z.object({ message: z.string() }),
        409: z.object({ message: z.string() }),
      },
    },
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
