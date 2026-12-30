export const HOST_CHAT_UNLOCK_COMPLETIONS = 5;

export function isHostChatUnlocked(
  completedItemIds: readonly string[] | null | undefined,
): boolean {
  return (completedItemIds?.length ?? 0) >= HOST_CHAT_UNLOCK_COMPLETIONS;
}
