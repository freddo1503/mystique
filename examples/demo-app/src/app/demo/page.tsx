'use client';

import { useEffect } from 'react';
import { LAYOUT_DEFAULTS } from '@mystique/core';
import { CollapsibleCodeBlock } from '@/components/code-block';
import { useTheme } from '@/components/theme-provider';
import styles from './demo.module.css';

const SAMPLE_CONFIG = {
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
      type: 'line',
      title: 'Monthly Revenue',
      dataSourceId: 'sales-data',
      dataMapping: { xField: 'month', yField: 'revenue' },
    },
    {
      id: 'orders-comparison',
      type: 'bar',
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
  theme: 'dark',
};

export default function DemoPage() {
  const { theme } = useTheme();

  useEffect(() => {
    import('@mystique/web').catch(() => {
      console.warn('Could not load @mystique/web - web components may not render');
    });
  }, []);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Demo Dashboard</h1>
      <p className={styles.subtitle}>Rendered with web components.</p>

      <div className={styles.dashboardFrame}>
        {/* Custom element loads via dynamic import — not yet registered on first render.
            React 19 falls back to attribute for unregistered elements, so we must
            pass JSON string (Lit's @property({ type: Object }) will JSON.parse it). */}
        {/* @ts-expect-error - custom element not in JSX types */}
        <mystique-dashboard key={theme} config={JSON.stringify(SAMPLE_CONFIG)} />
      </div>

      <div className={styles.configSection}>
        <CollapsibleCodeBlock label="View config JSON" filename="config.json">
          {JSON.stringify(SAMPLE_CONFIG, null, 2)}
        </CollapsibleCodeBlock>
      </div>
    </div>
  );
}
