const SMALL_WORDS = new Set(["a", "an", "and", "for", "in", "of", "on", "or", "the", "to", "with"]);

// Names typed in the admin panel arrive in mixed styles, such as "Video creation"
// next to "Logo Designing". This only raises first letters, so brand names keep
// their own spelling.
export function titleCase(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .map((word, i) => (i > 0 && SMALL_WORDS.has(word) ? word : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(" ");
}

// "Dr.Patni" becomes "Dr. Patni".
export function personName(name = "") {
  return name.trim().replace(/^(Dr|Mr|Mrs|Ms)\.(?=\S)/, "$1. ");
}
