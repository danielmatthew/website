export const CATEGORIES = ["note", "link", "weeknote"] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  note: "Notes",
  link: "Links",
  weeknote: "Weeknotes",
};

export function slugifyTag(tag: string | number): string {
  return String(tag).trim().toLowerCase().replace(/\s+/g, "-");
}

// Posts not marked evergreen show a "may be out of date" notice after this age
export const OUTDATED_AFTER_YEARS = 2;

// Tags whose name isn't just the slug with a capital letter
const TAG_LABELS: Record<string, string> = {
  aria: "ARIA",
  aws: "AWS",
  ci: "CI",
  circleci: "CircleCI",
  cms: "CMS",
  css: "CSS",
  dom: "DOM",
  es6: "ES6",
  github: "GitHub",
  html: "HTML",
  http2: "HTTP/2",
  javascript: "JavaScript",
  jquery: "jQuery",
  npm: "npm",
  "travis-ci": "Travis CI",
  tv: "TV",
  typescript: "TypeScript",
  voiceover: "VoiceOver",
  wcag: "WCAG",
};

export function tagLabel(tag: string): string {
  return (
    TAG_LABELS[tag] ??
    (tag.charAt(0).toUpperCase() + tag.slice(1)).replaceAll("-", " ")
  );
}

// The one topic shown beside a note's date
export function noteTopic({
  category,
  tags = [],
}: {
  category: Category;
  tags?: string[];
}): string | undefined {
  if (category !== "note") return CATEGORY_LABELS[category];
  const tag = tags.includes("accessibility") ? "accessibility" : tags[0];
  return tag && tagLabel(tag);
}

// Notes up to and including this year are listed on /notes/archive/
export const ARCHIVE_UNTIL = 2015;
