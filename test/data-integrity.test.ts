import assert from "node:assert/strict";
import { test } from "node:test";
import { CATEGORIES, ITEMS } from "../server/data";
import { items as sheWearsItems } from "../server/data/bullied_boyfriend_slave";
import { FINALE_TASKS } from "../server/data/finale_tasks";
import { items as hostTakeoverItems } from "../server/data/host_takeover_tasks";
import { items as manDollItems } from "../server/data/sissy_slave";
import { items as petItems } from "../server/data/pet_slave";
import { items as sexualServiceItems } from "../server/data/sexual_service_slave";
import { getPrerequisiteSatisfiedIds } from "../server/prerequisites";

const registeredItems = [...ITEMS, ...Object.values(FINALE_TASKS)];
const normalItems = ITEMS.filter((item) => item.category !== "Host Takeover");

function getCategorySelections(
  categories: readonly string[],
  selectionSize: number,
): string[][] {
  const selections: string[][] = [];

  function build(startIndex: number, current: string[]) {
    if (current.length === selectionSize) {
      selections.push([...current]);
      return;
    }

    for (
      let index = startIndex;
      index <= categories.length - (selectionSize - current.length);
      index += 1
    ) {
      current.push(categories[index]);
      build(index + 1, current);
      current.pop();
    }
  }

  build(0, []);
  return selections;
}

test("registered game items have unique IDs", () => {
  const occurrences = new Map<string, number>();
  for (const item of registeredItems) {
    occurrences.set(item.id, (occurrences.get(item.id) ?? 0) + 1);
  }

  const duplicates = [...occurrences]
    .filter(([, count]) => count > 1)
    .map(([id, count]) => `${id} (${count} entries)`);

  assert.deepEqual(duplicates, [], `Duplicate item IDs: ${duplicates.join(", ")}`);
});

test("active item copy does not direct the wife to giggle", () => {
  const directGigglePrompt =
    /(?:\b(?:you|wife|wife_name)\b[^.!?]{0,120}\bgiggle\w*|\bgiggle\w*[^.!?]{0,80}\b(?:you|wife|wife_name)\b)/i;
  const matches = registeredItems
    .filter((item) => directGigglePrompt.test(item.description))
    .map((item) => item.id);

  assert.deepEqual(matches, [], `Giggle prompts remain in: ${matches.join(", ")}`);
});

test("Pet and Man-Doll descriptions use direct Host dialogue", () => {
  const metaNarration = [...petItems, ...manDollItems, FINALE_TASKS["Man-Doll Slave"]]
    .filter((item) => /^\s*The Host\b/i.test(item.description))
    .map((item) => item.id);

  assert.deepEqual(
    metaNarration,
    [],
    `Descriptions starting as narration about the Host remain in: ${metaNarration.join(", ")}`,
  );
});

test("Sexual-Service descriptions speak directly without referring to the Host", () => {
  const metaNarration = sexualServiceItems
    .filter((item) => /\bThe Host\b/i.test(item.description))
    .map((item) => item.id);

  assert.deepEqual(
    metaNarration,
    [],
    `Descriptions narrating about the Host remain in: ${metaNarration.join(", ")}`,
  );
});

test("finales do not suppress stop signals or impose lasting penalties", () => {
  const unsafeFinaleCopy =
    /\bwithout (?:a )?safeword\b|do not beg for it to stop|remainder of the day|\b(?:7|14) more days\b|the video is kept|timer resets|repeat(?:s| the entire) (?:sequence|ritual)|you may not speak|you do not stop until/i;
  const matches = Object.values(FINALE_TASKS)
    .filter((item) => unsafeFinaleCopy.test(item.description))
    .map((item) => item.id);

  assert.deepEqual(
    matches,
    [],
    `Finale copy still suppresses stop signals or imposes lasting penalties: ${matches.join(", ")}`,
  );
});

test("all prerequisite and derequisite IDs resolve", () => {
  const knownIds = new Set(registeredItems.map((item) => item.id));
  const missingReferences = registeredItems.flatMap((item) => [
    ...(item.prerequisites ?? [])
      .filter((id) => !knownIds.has(id))
      .map((id) => `${item.id} prerequisite ${id}`),
    ...(item.derequisites ?? [])
      .filter((id) => !knownIds.has(id))
      .map((id) => `${item.id} derequisite ${id}`),
  ]);

  assert.deepEqual(
    missingReferences,
    [],
    `Unresolved item references: ${missingReferences.join(", ")}`,
  );
});

test("regular items only use active category names", () => {
  const invalidCategoryNames = ITEMS
    .filter((item) => item.category !== "Host Takeover")
    .flatMap((item) => {
      const itemCategories =
        item.categories && item.categories.length > 0
          ? item.categories
          : [item.category];
      return itemCategories
        .filter((category) => !CATEGORIES.includes(category))
        .map((category) => `${item.id}: ${category}`);
    });

  assert.deepEqual(
    invalidCategoryNames,
    [],
    `Regular items use inactive categories: ${invalidCategoryNames.join(", ")}`,
  );
});

test("cross-category exclusions point to active branch items", () => {
  const itemById = new Map(registeredItems.map((item) => [item.id, item]));

  assert.deepEqual(itemById.get("rp-r01")?.derequisites, ["swp-r01"]);
  assert.deepEqual(itemById.get("swp-r01")?.derequisites, ["rp-r01"]);
  assert.deepEqual(itemById.get("ht-t02c")?.derequisites, ["swp-r01b"]);
  assert.deepEqual(
    hostTakeoverItems.find((item) => item.id === "swp-r01b")?.derequisites,
    ["ht-t02c"],
  );
  assert.equal(
    sheWearsItems.some((item) => item.id === "swp-r01b"),
    false,
    "the Host Takeover rule must not remain in the regular She Wears the Pants pool",
  );
});

test("Roleplay premises and title rules can start their own arcs", () => {
  const itemById = new Map(registeredItems.map((item) => [item.id, item]));
  const arcStarts = [
    "rp-t01",
    "rp-t04",
    "rp-t05",
    "rp-t07",
    "rp-r04",
    "rp-r05",
    "rp-r06",
    "rp-r07",
    "rp-r08",
  ];

  for (const id of arcStarts) {
    assert.deepEqual(
      itemById.get(id)?.prerequisites ?? [],
      [],
      `${id} should start its own Roleplay arc`,
    );
  }

  assert.deepEqual(itemById.get("rp-t06")?.prerequisites, ["rp-t05"]);
  assert.deepEqual(itemById.get("rp-t08")?.prerequisites, ["rp-t07"]);
  assert.deepEqual(itemById.get("rp-t09")?.prerequisites, ["rp-r04"]);
  assert.deepEqual(itemById.get("rp-t11")?.prerequisites, ["rp-r05"]);
});

test("the shared capstone is reachable with four selectable categories", () => {
  const selectedCategories = [
    "Man-Doll Slave",
    "Fucktoy Sex Slave",
    "Body Worship Slave",
    "Roleplay Slave",
  ];
  assert.equal(selectedCategories.length, 4);

  const selectedCategorySet = new Set(selectedCategories);
  const drawableItems = normalItems.filter((item) => {
    const itemCategories =
      item.categories && item.categories.length > 0
        ? item.categories
        : [item.category];
    return itemCategories.some((category) => selectedCategorySet.has(category));
  });
  const completedIds = new Set<string>();

  for (let pass = 0; pass <= drawableItems.length; pass += 1) {
    const satisfiedIds = getPrerequisiteSatisfiedIds(
      [...ITEMS, ...Object.values(FINALE_TASKS)],
      completedIds,
    );
    let madeProgress = false;

    for (const item of drawableItems) {
      if (completedIds.has(item.id)) continue;
      if (!(item.prerequisites ?? []).every((id) => satisfiedIds.has(id))) {
        continue;
      }
      if ((item.derequisites ?? []).some((id) => completedIds.has(id))) {
        continue;
      }

      completedIds.add(item.id);
      madeProgress = true;
    }

    if (!madeProgress) break;
  }

  assert.ok(
    completedIds.has("int-t15"),
    "int-t15 must be reachable without requiring a fifth category",
  );
});

test("every regular item is reachable in at least one legal four-category selection", () => {
  const reachableIds = new Set<string>();
  const selections = getCategorySelections(CATEGORIES, 4);

  assert.equal(selections.length, 126);

  for (const selectedCategories of selections) {
    const selectedCategorySet = new Set(selectedCategories);
    const drawableItems = normalItems.filter((item) => {
      const itemCategories =
        item.categories && item.categories.length > 0
          ? item.categories
          : [item.category];
      return itemCategories.some((category) => selectedCategorySet.has(category));
    });
    const completedIds = new Set<string>();

    for (let pass = 0; pass <= drawableItems.length; pass += 1) {
      const satisfiedIds = getPrerequisiteSatisfiedIds(registeredItems, completedIds);
      let madeProgress = false;

      for (const item of drawableItems) {
        if (completedIds.has(item.id)) continue;
        if (!(item.prerequisites ?? []).every((id) => satisfiedIds.has(id))) {
          continue;
        }
        if ((item.derequisites ?? []).some((id) => completedIds.has(id))) {
          continue;
        }

        completedIds.add(item.id);
        madeProgress = true;
      }

      if (!madeProgress) break;
    }

    for (const id of completedIds) reachableIds.add(id);
  }

  const unreachable = normalItems
    .filter((item) => !reachableIds.has(item.id))
    .map((item) => item.id);
  assert.deepEqual(unreachable, [], `Unreachable regular items: ${unreachable.join(", ")}`);
});
