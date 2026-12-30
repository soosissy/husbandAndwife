export const BARGAIN_CHOICE_IDS = [1, 2, 3, 4, 5] as const;

export function pickRandomChoices<T>(choices: readonly T[], count: number): T[] {
  const shuffled = [...choices];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}