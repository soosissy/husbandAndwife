interface PrerequisiteItem {
  id: string;
  derequisites?: string[];
}

/**
 * Items blocked by an already-completed derequisite are treated as satisfied
 * only for downstream prerequisite checks. They are not added to game history.
 */
export function getPrerequisiteSatisfiedIds(
  items: readonly PrerequisiteItem[],
  completedIds: ReadonlySet<string>,
): Set<string> {
  const satisfiedIds = new Set(completedIds);

  for (const item of items) {
    if (item.derequisites?.some((id) => completedIds.has(id))) {
      satisfiedIds.add(item.id);
    }
  }

  return satisfiedIds;
}