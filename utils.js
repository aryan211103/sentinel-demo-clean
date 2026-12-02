function formatName(first, last) {
  return `${first} ${last}`.trim();
}

function toSlug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export { formatName, toSlug, clamp };
