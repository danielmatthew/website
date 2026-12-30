const WORDS_PER_MINUTE = 220;

/** Whole minutes to read a Markdown body, never less than one. */
export function readingMinutes(body = ""): number {
  const words = body.replace(/<[^>]*>/g, " ").match(/\S+/g)?.length ?? 0;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
