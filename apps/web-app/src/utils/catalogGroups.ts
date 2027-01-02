import groups from '../../../../docs/contributors/catalog-groups.json';

// Keep the full index for direct links, filters, saved selections and search.
export function browseEntries<T extends { id: string }>(skills: readonly T[]): T[] {
  const available = new Set(skills.map(({ id }) => id));
  const children = new Set(Object.entries(groups)
    .filter(([primary]) => available.has(primary))
    .flatMap(([, ids]) => ids));
  return skills.filter(({ id }) => !children.has(id));
}
