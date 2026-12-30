import assert from "node:assert/strict";
import { test } from "node:test";
import { parsePaginatedTextSegments } from "../client/src/components/PaginatedText";
import { items as hostTakeoverItems } from "../server/data/host_takeover_tasks";

test("Little Boy Bedtime choices open four matching branches and rejoin shared ending", () => {
  const task = hostTakeoverItems.find((item) => item.id === "ht-t02c");
  assert.ok(task);

  const pages = parsePaginatedTextSegments(task.description);
  const choicePageIndex = pages.findIndex((page) => page.choices?.length);
  assert.notEqual(choicePageIndex, -1);

  const choices = pages[choicePageIndex].choices ?? [];
  const branchTitles = [
    "Message from James",
    "Message from DeShawn",
    "Message from Raphiel",
    "Message from Tyrone",
  ];
  const branchStartIndexes = branchTitles.map((title) =>
    pages.findIndex((page) => page.text.includes(title)),
  );
  const sharedEndingIndex = pages.findIndex((page) =>
    page.text.includes("Whatever challenge you chose"),
  );

  assert.deepEqual(
    choices.map((choice) => choice.targetPage),
    branchStartIndexes,
  );
  assert.deepEqual(
    choices.map((choice) => choice.label),
    ["James F.", "DeShawn C.", "Raphiel F.", "Tyrone C."],
  );
  assert.ok(sharedEndingIndex > Math.max(...branchStartIndexes));
  assert.equal(
    pages[branchStartIndexes[0]].transition,
    "manual",
    "James's challenge should have a Continue button instead of auto-advancing",
  );
  assert.ok(pages[branchStartIndexes[3]].text.includes("{image_4}"));
  assert.equal(task.images?.[3], "/images/tasks/ht-t02c-man-4.jpeg");

  for (const branchIndex of branchStartIndexes) {
    let currentIndex = branchIndex;
    const visitedPages = new Set<number>();

    while (
      currentIndex !== sharedEndingIndex &&
      !visitedPages.has(currentIndex)
    ) {
      visitedPages.add(currentIndex);
      currentIndex =
        pages[currentIndex].skipTo ??
        Math.min(currentIndex + 1, pages.length - 1);
    }

    assert.equal(
      currentIndex,
      sharedEndingIndex,
      `branch at page ${branchIndex} should rejoin at the shared ending`,
    );
    assert.ok(
      branchStartIndexes
        .filter((otherBranchIndex) => otherBranchIndex !== branchIndex)
        .every((otherBranchIndex) => !visitedPages.has(otherBranchIndex)),
      `branch at page ${branchIndex} should not pass through another portrait`,
    );
  }

  assert.ok(
    pages.every(
      (page) =>
        !page.text.includes("{choice_") && !page.text.includes("{choice_end}"),
    ),
    "choice control markers should not appear in rendered page text",
  );
});
