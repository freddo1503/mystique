import { Hono } from 'hono';
import { generateDashboardConfig } from '@mystique/ai';
import { DashboardConfigSchema } from '@mystique/core';
import { createDashboard } from '../services/dashboard-service.js';

export const chatRoutes = new Hono();

chatRoutes.post('/', async (c) => {
  try {
    const { prompt, save } = await c.req.json();

    if (!prompt || typeof prompt !== 'string') {
      return c.json({ error: 'Missing required field: prompt' }, 400);
    }

    const config = await generateDashboardConfig(prompt);
    const validated = DashboardConfigSchema.parse(config);

    let dashboard = null;
    if (save) {
      dashboard = createDashboard(validated);
    }

    return c.json({
      config: validated,
      dashboard,
    });
  } catch (error) {
    return c.json({ error: `Failed to generate dashboard: ${error}` }, 500);
  }
});
