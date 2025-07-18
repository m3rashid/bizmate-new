import Sqids from "sqids";

export const uniqueIdPrefixes = {
  user: ["u", 1],
  workspace: ["ws", 2],
  role: ["r", 3],
} as const;

export type UniqueIdPrefix = keyof typeof uniqueIdPrefixes;
const uniquePrefixKeys = Object.keys(uniqueIdPrefixes);

const prefixToTypeMap = uniquePrefixKeys.reduce(
  (acc, key) => {
    acc[uniqueIdPrefixes[key as UniqueIdPrefix][0]] = key as UniqueIdPrefix;
    return acc;
  },
  {} as Record<string, UniqueIdPrefix>,
);

export function generateUniqueSlug(type: UniqueIdPrefix, id: number) {
  const sqids = new Sqids({ minLength: 8 });
  const [prefix, uniqueId] = uniqueIdPrefixes[type];
  const slug = sqids.encode([uniqueId, id]);
  return `${prefix}-${slug}`;
}

export function parseUniqueSlug(slug: string) {
  try {
    const [prefix, uniqueId] = slug.split("-");
    if (!prefixToTypeMap[prefix]) throw new Error("Invalid slug");

    const sqids = new Sqids({ minLength: 8 });
    const [type, id] = sqids.decode(uniqueId);

    if (!type || !id) throw new Error("Invalid slug");

    return { type, id };
  } catch {
    return null;
  }
}
