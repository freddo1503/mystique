import { LAYOUT_DEFAULTS } from '@mystique/core';

export const FEW_SHOT_EXAMPLES = [
  {
    prompt: 'Create a sales dashboard with monthly revenue',
    config: {
      version: '1.0.0' as const,
      metadata: {
        title: 'Sales Dashboard',
        description: 'Monthly sales performance overview',
      },
      dataSources: [
        {
          id: 'sales-data',
          type: 'static',
          config: {
            data: [
              { month: 'Jan', revenue: 45000, orders: 320 },
              { month: 'Feb', revenue: 52000, orders: 380 },
              { month: 'Mar', revenue: 49000, orders: 350 },
              { month: 'Apr', revenue: 63000, orders: 420 },
              { month: 'May', revenue: 58000, orders: 390 },
              { month: 'Jun', revenue: 71000, orders: 460 },
            ],
          },
        },
      ],
      charts: [
        {
          id: 'revenue-trend',
          type: 'line' as const,
          title: 'Monthly Revenue',
          dataSourceId: 'sales-data',
          dataMapping: { xField: 'month', yField: 'revenue' },
        },
        {
          id: 'orders-comparison',
          type: 'bar' as const,
          title: 'Orders by Month',
          dataSourceId: 'sales-data',
          dataMapping: { xField: 'month', yField: 'orders' },
        },
      ],
      layout: { ...LAYOUT_DEFAULTS },
      positions: [
        { chartId: 'revenue-trend', col: 1, row: 1, width: 6, height: 4 },
        { chartId: 'orders-comparison', col: 7, row: 1, width: 6, height: 4 },
      ],
      theme: 'light' as const,
    },
  },
];
