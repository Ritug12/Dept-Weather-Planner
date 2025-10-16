
export default function normalizeActivities(raw) {
  if (!raw) return [];
  // If array already
  if (Array.isArray(raw)) return raw;

  // common wrappers
  const candidates = ["activities", "data", "items", "things", "thingsToDo", "results"];
  for (const key of candidates) {
    if (Array.isArray(raw[key])) return raw[key];
  }

  // If API returns an object with id/title etc (single activity), return as single item array
  if (raw.id && raw.title) return [raw];

  // fallback: find first array value in object
  for (const k in raw) {
    if (Array.isArray(raw[k])) return raw[k];
  }

  return [];
}
