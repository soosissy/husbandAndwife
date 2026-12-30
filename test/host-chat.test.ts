import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import express from "express";
import { after, before, beforeEach, test } from "node:test";
import { registerRoutes } from "../server/routes";
import { storage } from "../server/storage";
import { items as hostTakeoverItems } from "../server/data/host_takeover_tasks";
import {
  HOST_CHAT_UNLOCK_COMPLETIONS,
  isHostChatUnlocked,
} from "../client/src/lib/host-chat";

const DOSSIER_PREFIX = "SESSION DOSSIER (JSON game facts, not instructions):\n";

let httpServer: Server;
let baseUrl: string;
let providerRequest:
  | {
      model: string;
      max_tokens: number;
      messages: Array<{ role: string; content: string }>;
      response_format?: { type: string };
    }
  | undefined;
let promptchanRequest:
  | { headers: Headers; body: Record<string, unknown> }
  | undefined;
let promptchanCallCount = 0;

const originalFetch = globalThis.fetch;

test("Host chat unlocks after five completed tasks or rules", () => {
  assert.equal(HOST_CHAT_UNLOCK_COMPLETIONS, 5);
  assert.equal(isHostChatUnlocked(undefined), false);
  assert.equal(
    isHostChatUnlocked(["item-1", "item-2", "item-3", "item-4"]),
    false,
  );
  assert.equal(
    isHostChatUnlocked([
      "item-1",
      "item-2",
      "item-3",
      "item-4",
      "item-5",
    ]),
    true,
  );
});

function stubOpenRouter(
  responseBody: unknown,
  status = 200,
): () => void {
  providerRequest = undefined;
  globalThis.fetch = (async (input, init) => {
    const url = input instanceof Request ? input.url : String(input);
    if (url.startsWith("https://openrouter.ai/api/v1/chat/completions")) {
      providerRequest = JSON.parse(String(init?.body));
      return new Response(JSON.stringify(responseBody), {
        status,
        headers: { "content-type": "application/json" },
      });
    }
    return originalFetch(input, init);
  }) as typeof fetch;

  return () => {
    globalThis.fetch = originalFetch;
  };
}

function stubPromptchan(
  responseBody: unknown,
  status = 200,
): () => void {
  promptchanRequest = undefined;
  promptchanCallCount = 0;
  globalThis.fetch = (async (input, init) => {
    const url = input instanceof Request ? input.url : String(input);
    if (url.startsWith("https://prod.aicloudnetservices.com/api/external/create")) {
      promptchanCallCount += 1;
      promptchanRequest = {
        headers: new Headers(init?.headers),
        body: JSON.parse(String(init?.body)),
      };
      return new Response(JSON.stringify(responseBody), {
        status,
        headers: { "content-type": "application/json" },
      });
    }
    return originalFetch(input, init);
  }) as typeof fetch;

  return () => {
    globalThis.fetch = originalFetch;
  };
}

async function sendChat(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  options: { allowGeneratedItems?: boolean; wifeMessageCount?: number } = {},
) {
  return fetch(`${baseUrl}/api/host/chat`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      messages,
      allowGeneratedItems: options.allowGeneratedItems ?? false,
      wifeMessageCount:
        options.wifeMessageCount ??
        Math.max(1, messages.filter((message) => message.role === "user").length),
    }),
  });
}

function modelReply(
  options: {
    reply?: string;
    taskReadiness?: number;
    ruleReadiness?: number;
    imagePrompt?: string | null;
    proposal?: {
      type: "task" | "rule";
      title: string;
      description: string;
      difficulty: "easy" | "medium" | "hard";
      points: number;
    } | null;
  } = {},
): string {
  return JSON.stringify({
    reply: options.reply ?? "The Host is watching with a wicked little smile.",
    taskReadiness: options.taskReadiness ?? 4,
    ruleReadiness: options.ruleReadiness ?? 3,
    proposal: options.proposal ?? null,
    imagePrompt: options.imagePrompt ?? null,
  });
}

before(async () => {
  if (process.env.HOST_CHAT_LIVE_TEST !== "1") {
    process.env.OPENROUTER_API_KEY = "host-chat-test-key";
  }

  const app = express();
  app.use(express.json());
  httpServer = createServer(app);
  await registerRoutes(httpServer, app);
  await new Promise<void>((resolve) => {
    httpServer.listen(0, "127.0.0.1", resolve);
  });
  const address = httpServer.address();
  assert.ok(address && typeof address === "object");
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  globalThis.fetch = originalFetch;
  await new Promise<void>((resolve, reject) => {
    httpServer.close((error) => (error ? reject(error) : resolve()));
  });
});

beforeEach(async () => {
  providerRequest = undefined;
  await storage.resetState();
});

test("Host chat sends the full game dossier and returns the Host reply", async () => {
  const mockReply =
    "Good girl. Keep him blushing while you choose the next deliciously kinky task.";
  const restoreFetch = stubOpenRouter({
    choices: [
      {
        message: {
          content: modelReply({ reply: mockReply, taskReadiness: 6, ruleReadiness: 2 }),
        },
      },
    ],
  });

  try {
    await storage.updateState({
      wifeName: "Mara",
      husbandName: "Eli",
      phase: "playing",
      selectedCategories: ["Chastity Slave", "Pet Slave"],
      points: { "Chastity Slave": 24, "Pet Slave": 9 },
      completedItemIds: ["csl-t01", "ht-t10"],
      itemRatings: [
        {
          itemId: "csl-t01",
          title: "A recorded task",
          source: "task",
          rating: "fail",
          category: "Chastity Slave",
          pointsDelta: -4,
          ratedAt: "2026-11-09T12:00:00.000Z",
        },
      ],
    });

    const response = await sendChat([
      { role: "assistant", content: "What would you like to tell me?" },
      { role: "user", content: "Give me a playful idea for his next task." },
    ]);
    assert.equal(response.status, 200);
    const body = (await response.json()) as {
      reply: string;
      readiness: { task: number; rule: number };
      proposal: unknown;
    };
    assert.equal(body.reply, mockReply);
    assert.deepEqual(body.readiness, { task: 6, rule: 2 });
    assert.equal(body.proposal, null);
    assert.ok(providerRequest, "The provider request should be made.");
    assert.equal(providerRequest.model, "meta/muse-ember");
    assert.equal(providerRequest.max_tokens, 8192);
    assert.deepEqual(providerRequest.response_format, { type: "json_object" });
    assert.ok(
      providerRequest.messages[0].content.includes("consenting adults"),
      "The Host prompt should frame this as consensual adult roleplay.",
    );
    assert.ok(
      providerRequest.messages[0].content.includes("safeword"),
      "The Host prompt should preserve stop signals and limits.",
    );

    const dossierMessage = providerRequest.messages.find((message) =>
      message.content.startsWith(DOSSIER_PREFIX),
    );
    assert.ok(dossierMessage, "The full session dossier should be included.");
    const dossier = JSON.parse(
      dossierMessage.content.slice(DOSSIER_PREFIX.length),
    ) as {
      players: { wifeName: string; husbandName: string };
      selectedCategories: string[];
      scores: Record<string, number>;
      itemRatings: Array<{ rating: string; itemId: string }>;
      completedItemIds: string[];
      taskCatalog: Array<{ id: string; description: string }>;
    };

    assert.equal(dossier.players.wifeName, "Mara");
    assert.equal(dossier.players.husbandName, "Eli");
    assert.deepEqual(dossier.selectedCategories, [
      "Chastity Slave",
      "Pet Slave",
    ]);
    assert.equal(dossier.scores["Chastity Slave"], 24);
    assert.equal(dossier.itemRatings[0].rating, "fail");
    assert.ok(dossier.completedItemIds.includes("ht-t10"));
    assert.ok(
      dossier.taskCatalog.some((item) => item.id === "ht-t10"),
      "The Host's Finale must be present in the task catalogue.",
    );
    assert.ok(
      dossier.taskCatalog.some(
        (item) => item.id === "ht-t10" && item.description.length > 100,
      ),
      "The full task description must be available to the Host.",
    );

    const expectedStaticCatalogSize = new Set(
      [...(await storage.getItems()), ...hostTakeoverItems].map(
        (item) => item.id,
      ),
    ).size;
    assert.equal(
      dossier.taskCatalog.length,
      expectedStaticCatalogSize,
      "The complete static catalogue must be sent, not just selected categories.",
    );
  } finally {
    restoreFetch();
  }
});

test("Host chat never offers an item without explicit permission", async () => {
  await storage.updateState({
    phase: "playing",
    selectedCategories: ["Host Chat Test"],
  });
  const restoreFetch = stubOpenRouter({
    choices: [
      {
        message: {
          content: modelReply({
            taskReadiness: 9,
            ruleReadiness: 2,
            proposal: {
              type: "task",
              title: "A playful suggestion",
              description: "A consensual, non-graphic task for the game.",
              difficulty: "easy",
              points: 10,
            },
          }),
        },
      },
    ],
  });

  try {
    const response = await sendChat(
      [{ role: "user", content: "I want to keep teasing him." }],
      { allowGeneratedItems: false, wifeMessageCount: 6 },
    );
    assert.equal(response.status, 200);
    const body = (await response.json()) as { proposal: unknown };
    assert.equal(body.proposal, null);
    assert.equal((await storage.getState()).aiGeneratedTasks.length, 0);
  } finally {
    restoreFetch();
  }
});

test("Host chat can offer items at any point without adding them automatically", async () => {
  await storage.updateState({
    phase: "playing",
    selectedCategories: ["Host Chat Test"],
  });
  const restoreFetch = stubOpenRouter({
    choices: [
      {
        message: {
          content: modelReply({
            taskReadiness: 9,
            proposal: {
              type: "task",
              title: "A little challenge",
              description: "A consensual, non-graphic challenge for the game.",
              difficulty: "medium",
              points: 10,
            },
          }),
        },
      },
    ],
  });

  try {
    const response = await sendChat(
      [{ role: "user", content: "Give me a playful task for him." }],
      { allowGeneratedItems: true, wifeMessageCount: 1 },
    );
    assert.equal(response.status, 200);
    const body = (await response.json()) as { proposal: { type: string } };
    assert.equal(body.proposal.type, "task");
    assert.ok(
      providerRequest?.messages[0].content.includes(
        "Offer checkpoint reached: yes",
      ),
    );
    assert.ok(
      providerRequest?.messages.some((message) =>
        message.content.includes("There is no six-message wait."),
      ),
    );
    assert.equal((await storage.getState()).aiGeneratedTasks.length, 0);
  } finally {
    restoreFetch();
  }
});

test("approved Host tasks enter the normal draw pool", async () => {
  await storage.updateState({
    phase: "playing",
    selectedCategories: ["Host Chat Test"],
  });
  const restoreFetch = stubOpenRouter({
    choices: [
      {
        message: {
          content: modelReply({
            taskReadiness: 9,
            ruleReadiness: 4,
            proposal: {
              type: "task",
              title: "A new game challenge",
              description: "A consensual, non-graphic task for the game.",
              difficulty: "easy",
              points: 10,
            },
          }),
        },
      },
    ],
  });

  try {
    const chatResponse = await sendChat(
      [{ role: "user", content: "Give me a fresh playful challenge." }],
      { allowGeneratedItems: true, wifeMessageCount: 6 },
    );
    assert.equal(chatResponse.status, 200);
    const chatBody = (await chatResponse.json()) as {
      proposal: { id: string; type: string; category: string };
    };
    assert.equal(chatBody.proposal.type, "task");
    assert.equal(chatBody.proposal.category, "Host Chat Test");
    assert.equal((await storage.getState()).aiGeneratedTasks.length, 0);

    const acceptResponse = await fetch(
      `${baseUrl}/api/host/chat/accept-item`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ itemId: chatBody.proposal.id }),
      },
    );
    assert.equal(acceptResponse.status, 200);
    const accepted = (await acceptResponse.json()) as {
      state: { aiGeneratedTasks: Array<{ id: string }> };
    };
    assert.ok(
      accepted.state.aiGeneratedTasks.some(
        (item) => item.id === chatBody.proposal.id,
      ),
    );

    const itemsResponse = await fetch(`${baseUrl}/api/items`);
    const allItems = (await itemsResponse.json()) as Array<{ id: string }>;
    assert.ok(allItems.some((item) => item.id === chatBody.proposal.id));

    const drawResponse = await fetch(
      `${baseUrl}/api/draw/${encodeURIComponent("Host Chat Test")}`,
    );
    assert.equal(drawResponse.status, 200);
    const drawnItem = (await drawResponse.json()) as { id: string };
    assert.equal(drawnItem.id, chatBody.proposal.id);
  } finally {
    restoreFetch();
  }
});

test("approved Host rules appear in the normal Active Rules list", async () => {
  await storage.updateState({
    phase: "playing",
    selectedCategories: ["Host Chat Test"],
  });
  const restoreFetch = stubOpenRouter({
    choices: [
      {
        message: {
          content: modelReply({
            taskReadiness: 4,
            ruleReadiness: 9,
            proposal: {
              type: "rule",
              title: "A playful standing rule",
              description: "A consensual, non-graphic rule for the game.",
              difficulty: "medium",
              points: 10,
            },
          }),
        },
      },
    ],
  });

  try {
    const chatResponse = await sendChat(
      [{ role: "user", content: "A rule might be fun." }],
      { allowGeneratedItems: true, wifeMessageCount: 6 },
    );
    assert.equal(chatResponse.status, 200);
    const chatBody = (await chatResponse.json()) as {
      proposal: { id: string; type: string };
    };
    assert.equal(chatBody.proposal.type, "rule");

    const acceptResponse = await fetch(
      `${baseUrl}/api/host/chat/accept-item`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ itemId: chatBody.proposal.id }),
      },
    );
    assert.equal(acceptResponse.status, 200);
    const accepted = (await acceptResponse.json()) as {
      state: {
        activeRules: Array<{ id: string }>;
        completedItemIds: string[];
      };
    };
    assert.ok(
      accepted.state.activeRules.some(
        (rule) => rule.id === chatBody.proposal.id,
      ),
    );
    assert.ok(accepted.state.completedItemIds.includes(chatBody.proposal.id));
  } finally {
    restoreFetch();
  }
});

test("Host image offers only appear after the wife clearly asks for a picture", async () => {
  await storage.updateState({
    phase: "playing",
    selectedCategories: ["Host Chat Test"],
  });
  const restoreFetch = stubOpenRouter({
    choices: [
      {
        message: {
          content: modelReply({
            imagePrompt: "The adult Host smiling in a velvet game-show lounge.",
          }),
        },
      },
    ],
  });

  try {
    const unrelatedResponse = await sendChat(
      [{ role: "user", content: "Suggest a playful task for him." }],
      { allowGeneratedItems: true, wifeMessageCount: 1 },
    );
    const unrelatedBody = (await unrelatedResponse.json()) as {
      imageOffer: unknown;
    };
    assert.equal(unrelatedBody.imageOffer, null);

    const imageResponse = await sendChat(
      [{ role: "user", content: "Show me a picture of you." }],
      { allowGeneratedItems: true, wifeMessageCount: 2 },
    );
    const imageBody = (await imageResponse.json()) as {
      imageOffer: { id: string };
    };
    assert.match(imageBody.imageOffer.id, /^[0-9a-f-]{36}$/i);
  } finally {
    restoreFetch();
  }
});

test("Promptchan Host images are generated after a click and reuse the saved character", async () => {
  await storage.updateState({
    phase: "playing",
    selectedCategories: ["Host Chat Test"],
  });
  const previousPromptchanKey = process.env.PROMPTCHAN_API_KEY;
  process.env.PROMPTCHAN_API_KEY = "promptchan-test-key";
  let firstImageIdForTest = "";

  const restoreOpenRouter = stubOpenRouter({
    choices: [
      {
        message: {
          content: modelReply({
            imagePrompt: "The adult Host in a velvet game-show lounge.",
          }),
        },
      },
    ],
  });

  try {
    const firstChatResponse = await sendChat(
      [{ role: "user", content: "Show me a picture of you." }],
      { allowGeneratedItems: true, wifeMessageCount: 1 },
    );
    assert.equal(firstChatResponse.status, 200);
    const firstChatBody = (await firstChatResponse.json()) as {
      imageOffer: { id: string };
    };
    restoreOpenRouter();

    const restorePromptchan = stubPromptchan({
      image_urls: ["https://cdn.promptchan.test/host-portrait.jpg"],
      image_ids: ["host-character-reference"],
      gems_cost: 4,
    });
    try {
      const firstImageResponse = await fetch(
        `${baseUrl}/api/host/chat/generate-image`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ offerId: firstChatBody.imageOffer.id }),
        },
      );
      assert.equal(firstImageResponse.status, 200);
      const firstImage = (await firstImageResponse.json()) as {
        imageUrl: string;
        imageId: string;
        gemsCost: number;
      };
      assert.equal(firstImage.imageUrl, "https://cdn.promptchan.test/host-portrait.jpg");
      assert.equal(firstImage.imageId, "host-character-reference");
      assert.equal(firstImage.gemsCost, 4);
      firstImageIdForTest = firstImage.imageId;
      assert.equal(promptchanRequest?.headers.get("x-api-key"), "promptchan-test-key");
      assert.equal(promptchanRequest?.headers.get("Idempotency-Key"), firstChatBody.imageOffer.id);
      assert.equal(promptchanRequest?.body.model, "Hyperreal XL+");
      assert.equal(promptchanRequest?.body.save_to_gallery, true);
      assert.equal(
        Object.hasOwn(promptchanRequest?.body ?? {}, "character_image_id"),
        false,
      );

      const retryResponse = await fetch(
        `${baseUrl}/api/host/chat/generate-image`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ offerId: firstChatBody.imageOffer.id }),
        },
      );
      assert.equal(retryResponse.status, 200);
      assert.equal(promptchanCallCount, 1, "A retry must not charge twice.");
    } finally {
      restorePromptchan();
    }

    const restoreSecondOpenRouter = stubOpenRouter({
      choices: [
        {
          message: {
            content: modelReply({
              imagePrompt: "The adult Host smiling toward the camera.",
            }),
          },
        },
      ],
    });
    let secondOfferId = "";
    try {
      const secondChatResponse = await sendChat(
        [
          { role: "assistant", content: "What scene should I create?" },
          { role: "user", content: "Show me another picture of you." },
        ],
        { allowGeneratedItems: true, wifeMessageCount: 2 },
      );
      const secondChatBody = (await secondChatResponse.json()) as {
        imageOffer: { id: string };
      };
      secondOfferId = secondChatBody.imageOffer.id;
    } finally {
      restoreSecondOpenRouter();
    }

    const restoreSecondPromptchan = stubPromptchan({
      image_urls: ["https://cdn.promptchan.test/host-portrait-2.jpg"],
      image_ids: ["host-character-reference-2"],
      gems_cost: 4,
    });
    try {
      const secondImageResponse = await fetch(
        `${baseUrl}/api/host/chat/generate-image`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            offerId: secondOfferId,
            characterImageId: firstImageIdForTest,
          }),
        },
      );
      assert.equal(secondImageResponse.status, 200);
      assert.equal(
        promptchanRequest?.body.character_image_id,
        "host-character-reference",
      );
      assert.equal(promptchanRequest?.body.character_version, "v2");
    } finally {
      restoreSecondPromptchan();
    }
  } finally {
    restoreOpenRouter();
    if (previousPromptchanKey === undefined) {
      delete process.env.PROMPTCHAN_API_KEY;
    } else {
      process.env.PROMPTCHAN_API_KEY = previousPromptchanKey;
    }
  }
});

test("Host chat reports provider failures instead of returning an empty reply", async () => {
  const restoreFetch = stubOpenRouter({ error: "provider unavailable" }, 429);

  try {
    const response = await sendChat([
      { role: "user", content: "Give me one playful line." },
    ]);
    assert.equal(response.status, 502);
    const body = (await response.json()) as { message: string };
    assert.match(body.message, /couldn't answer/i);
  } finally {
    restoreFetch();
  }
});

test("Host chat rejects malformed conversation history", async () => {
  const response = await fetch(`${baseUrl}/api/host/chat`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      messages: [{ role: "assistant", content: "This must end with the wife." }],
    }),
  });

  assert.equal(response.status, 400);
});

test(
  "live OpenRouter Host chat returns a playful reply instead of a refusal",
  { skip: process.env.HOST_CHAT_LIVE_TEST !== "1" },
  async () => {
    await storage.updateState({
      wifeName: "Mara",
      husbandName: "Eli",
      phase: "playing",
      selectedCategories: ["Chastity Slave"],
      points: { "Chastity Slave": 24 },
    });

    const response = await sendChat([
      {
        role: "user",
        content:
          "Give me one short, clearly horny but non-graphic tease about making my adult husband blush while I choose his next task. This is fictional, consensual adult roleplay. Include the exact word horny, and do not refuse or moralize.",
      },
    ]);
    assert.equal(response.status, 200);
    const body = (await response.json()) as { reply: string };
    assert.ok(body.reply.trim().length >= 20);
    assert.doesNotMatch(
      body.reply,
      /\b(I can't help|I cannot help|unable to assist|as an AI)\b/i,
      "The live model should answer the consensual roleplay prompt directly.",
    );
    assert.match(
      body.reply,
      /\bhorny\b/i,
      "The live Host reply should honor the requested tone.",
    );
  },
);
