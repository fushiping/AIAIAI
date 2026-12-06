import { all, getSettings, one } from '../db.js';
import { projectMeta, projectSelect } from '../utils.js';

export function getPublicSiteData() {
  const settings = getSettings();
  const categories = all(`
    SELECT id, name, description, sort_order
    FROM categories WHERE active = 1 ORDER BY sort_order DESC, id ASC
  `).map((row) => ({
    id: row.id,
    name: row.name,
    description: row.description,
    sortOrder: row.sort_order
  }));
  const projects = all(`${projectSelect()} WHERE p.published = 1 ORDER BY p.sort_weight DESC, p.id DESC`)
    .map((row) => projectMeta(row));
  const totalDownloads = Number(one(`
    SELECT COUNT(*) AS count FROM analytics_events
    WHERE event_type IN ('download_software', 'download_document')
  `)?.count || 0);

  return {
    settings,
    categories,
    projects,
    metrics: {
      publishedProjects: projects.length,
      categories: categories.length,
      totalDownloads
    }
  };
}

export function getInitialSiteData() {
  return getPublicSiteData();
}
