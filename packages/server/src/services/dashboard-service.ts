import { getDb } from '../db/client.js';
import { parseDashboardConfig, validateReferences, type DashboardConfig } from '@mystique/core';

export interface StoredDashboard {
  id: number;
  title: string;
  description: string | null;
  config: DashboardConfig;
  created_at: string;
  updated_at: string;
}

interface DashboardRow {
  id: number;
  title: string;
  description: string | null;
  config: string;
  created_at: string;
  updated_at: string;
}

export function listDashboards(): StoredDashboard[] {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM dashboards ORDER BY updated_at DESC').all() as DashboardRow[];
  return rows.map(rowToStoredDashboard);
}

export function getDashboard(id: number): StoredDashboard | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM dashboards WHERE id = ?').get(id) as DashboardRow | undefined;
  return row ? rowToStoredDashboard(row) : null;
}

export function createDashboard(config: DashboardConfig): StoredDashboard {
  const validation = validateReferences(config);
  if (!validation.success) {
    throw new Error(`Invalid dashboard config: ${JSON.stringify(validation.errors)}`);
  }

  const db = getDb();
  const result = db.prepare(
    'INSERT INTO dashboards (title, description, config) VALUES (?, ?, ?)'
  ).run(
    config.metadata.title,
    config.metadata.description ?? null,
    JSON.stringify(config),
  );

  return getDashboard(result.lastInsertRowid as number)!;
}

export function updateDashboard(id: number, config: DashboardConfig): StoredDashboard | null {
  const validation = validateReferences(config);
  if (!validation.success) {
    throw new Error(`Invalid dashboard config: ${JSON.stringify(validation.errors)}`);
  }

  const db = getDb();
  const result = db.prepare(
    'UPDATE dashboards SET title = ?, description = ?, config = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
  ).run(
    config.metadata.title,
    config.metadata.description ?? null,
    JSON.stringify(config),
    id,
  );

  return result.changes > 0 ? getDashboard(id) : null;
}

export function deleteDashboard(id: number): boolean {
  const db = getDb();
  const result = db.prepare('DELETE FROM dashboards WHERE id = ?').run(id);
  return result.changes > 0;
}

function rowToStoredDashboard(row: DashboardRow): StoredDashboard {
  return {
    ...row,
    config: parseDashboardConfig(JSON.parse(row.config)),
  };
}
