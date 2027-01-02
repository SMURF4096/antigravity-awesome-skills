import { expect, test } from 'vitest';
import groups from '../../../../docs/contributors/catalog-groups.json';
import { browseEntries } from '../utils/catalogGroups';

test('browse groups keep each primary and leave the searchable inventory intact', () => {
  const primary = Object.keys(groups);
  const children = Object.values(groups).flat();
  expect(new Set(children).size).toBe(67);
  expect(children).toHaveLength(67);
  const skills = [...children, 'unrelated', ...primary].map(id => ({ id }));
  expect(browseEntries(skills).map(s => s.id)).toEqual(['unrelated', ...primary]);
  expect(skills).toHaveLength(68 + primary.length);
  const partial = skills.slice(0, 67);
  expect(browseEntries(partial)).toEqual(partial);
});
