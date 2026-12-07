const WORDS_PER_MINUTE = 200;

/** Reading time in whole minutes, rounded up. 0 words gives 0. */
export function readingMinutes(words: number): number {
  return Math.ceil(words / WORDS_PER_MINUTE);
}
