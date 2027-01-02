import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { projects, visibleProjects } from './profile';

/**
 * Demos that aren't online yet are marked `unpublished` and must never reach the site,
 * so a visitor never lands on a broken link.
 */
describe('project visibility', () => {
  it('hides every project marked as unpublished', () => {
    const hidden = projects.filter((p) => p.unpublished).map((p) => p.id);
    visibleProjects.forEach((p) => expect(hidden).not.toContain(p.id));
    expect(visibleProjects.length).toBe(projects.length - hidden.length);
  });

  it('keeps the order of the curated list', () => {
    const order = projects.filter((p) => !p.unpublished).map((p) => p.id);
    expect(visibleProjects.map((p) => p.id)).toEqual(order);
  });

  it('has unique ids', () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('serves every project image from this repo', () => {
    projects.forEach((p) => {
      expect(p.image.startsWith('projects/')).toBe(true);
      const file = resolve(__dirname, '../../public', p.image.split('?')[0]);
      expect(existsSync(file), `missing ${file}`).toBe(true);
    });
  });
});
