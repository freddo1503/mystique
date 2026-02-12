import { Hono } from 'hono';
import { DashboardConfigSchema } from '@mystique/core';
import {
  listDashboards,
  getDashboard,
  createDashboard,
  updateDashboard,
  deleteDashboard,
} from '../services/dashboard-service.js';

export const dashboardRoutes = new Hono();

dashboardRoutes.get('/', (c) => {
  const dashboards = listDashboards();
  return c.json(dashboards);
});

dashboardRoutes.get('/:id', (c) => {
  const id = parseInt(c.req.param('id'), 10);
  const dashboard = getDashboard(id);
  if (!dashboard) {
    return c.json({ error: 'Dashboard not found' }, 404);
  }
  return c.json(dashboard);
});

dashboardRoutes.post('/', async (c) => {
  try {
    const body = await c.req.json();
    const config = DashboardConfigSchema.parse(body);
    const dashboard = createDashboard(config);
    return c.json(dashboard, 201);
  } catch (error) {
    return c.json({ error: `Invalid dashboard config: ${error}` }, 400);
  }
});

dashboardRoutes.put('/:id', async (c) => {
  try {
    const id = parseInt(c.req.param('id'), 10);
    const body = await c.req.json();
    const config = DashboardConfigSchema.parse(body);
    const dashboard = updateDashboard(id, config);
    if (!dashboard) {
      return c.json({ error: 'Dashboard not found' }, 404);
    }
    return c.json(dashboard);
  } catch (error) {
    return c.json({ error: `Invalid dashboard config: ${error}` }, 400);
  }
});

dashboardRoutes.delete('/:id', (c) => {
  const id = parseInt(c.req.param('id'), 10);
  const deleted = deleteDashboard(id);
  if (!deleted) {
    return c.json({ error: 'Dashboard not found' }, 404);
  }
  return c.json({ success: true });
});
