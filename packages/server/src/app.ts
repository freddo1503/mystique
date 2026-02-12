import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { dashboardRoutes } from './api/dashboards.js';
import { chatRoutes } from './api/chat.js';
import { healthRoutes } from './api/health.js';

export const app = new Hono();

app.use('*', cors());
app.use('*', logger());

app.route('/api/dashboards', dashboardRoutes);
app.route('/api/chat', chatRoutes);
app.route('/api/health', healthRoutes);

app.get('/', (c) => {
  return c.json({
    name: 'Mystique',
    description: 'AI-native dashboard generator',
    docs: {
      chat: 'POST /api/chat { "prompt": "..." }',
      dashboards: 'GET /api/dashboards',
      health: 'GET /api/health',
    },
  });
});
