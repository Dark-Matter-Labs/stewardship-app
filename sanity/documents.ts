/** Builders for the reference and slug shapes Sanity stores. */

export const reference = (id: string) => ({
  _type: "reference" as const,
  _ref: id,
});

/** References inside arrays need a unique key. */
export const keyedReference = (id: string) => ({
  ...reference(id),
  _key: crypto.randomUUID().replace(/-/g, "").slice(0, 12),
});

export const imageReference = (assetId: string) => ({
  _type: "image" as const,
  asset: reference(assetId),
});

/** Keeps non-Latin letters, so a name in any script still gets a slug. */
export const slug = (name: string) => ({
  _type: "slug" as const,
  current: name.trim().replace(/\s+/g, "-"),
});
