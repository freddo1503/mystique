import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { DashboardConfig, ChartConfig, DataSource, ChartPosition } from '@mystique/core';
import { dashboardStyles } from '../styles/theme.js';
import { cssTokens, layoutColumns } from '../styles/tokens.js';
import './mystique-chart.js';

@customElement('mystique-dashboard')
export class MystiqueDashboard extends LitElement {
  static override styles = [
    dashboardStyles,
    css`
      .dashboard-header {
        padding: ${cssTokens.gap} 0;
      }

      .dashboard-title {
        margin: 0;
        font-size: ${cssTokens.fontSizeTitle};
        font-weight: 600;
        text-shadow: var(--mystique-text-glow, none);
      }

      .dashboard-description {
        margin: ${cssTokens.gapSmall} 0 0;
        font-size: ${cssTokens.fontSizeBody};
        opacity: 0.7;
      }

      .dashboard-grid {
        display: grid;
        gap: var(--mystique-gap, ${cssTokens.gap});
        grid-template-columns: repeat(var(--mystique-columns, ${layoutColumns}), 1fr);
      }

      .dashboard-empty {
        text-align: center;
        padding: ${cssTokens.emptyPadding};
        opacity: 0.5;
      }
    `,
  ];

  @property({ type: Object })
  config?: DashboardConfig;

  @state()
  private dataCache = new Map<string, unknown[]>();

  override updated(changedProperties: Map<string, unknown>) {
    if (changedProperties.has('config') && this.config) {
      this.style.setProperty('--mystique-columns', String(this.config.layout.columns));
      if (this.config.theme === 'dark') {
        this.setAttribute('theme', 'dark');
      } else {
        this.removeAttribute('theme');
      }
      this.fetchAllData();
    }
  }

  private async fetchAllData() {
    if (!this.config) return;

    for (const dataSource of this.config.dataSources) {
      try {
        const data = await this.fetchDataSource(dataSource);
        this.dataCache = new Map(this.dataCache).set(dataSource.id, data);
        this.requestUpdate();
      } catch (err) {
        console.error(`Failed to fetch data source "${dataSource.id}":`, err);
      }
    }
  }

  private async fetchDataSource(dataSource: DataSource): Promise<unknown[]> {
    if (dataSource.type === 'static' && dataSource.config.data) {
      return dataSource.config.data as unknown[];
    }

    if (dataSource.config.url) {
      const response = await fetch(dataSource.config.url as string);
      let data: unknown = await response.json();

      if (typeof dataSource.config.dataPath === 'string') {
        for (const key of dataSource.config.dataPath.split('.')) {
          data = (data as Record<string, unknown>)?.[key];
        }
      }

      return Array.isArray(data) ? data : [data];
    }

    return [];
  }

  private getChartPosition(chartId: string): ChartPosition | undefined {
    return this.config?.positions.find((p) => p.chartId === chartId);
  }

  override render() {
    if (!this.config) {
      return html`<div class="dashboard-empty">No dashboard configuration provided</div>`;
    }

    return html`
      <div class="dashboard-header">
        <h1 class="dashboard-title">${this.config.metadata.title}</h1>
        ${this.config.metadata.description
          ? html`<p class="dashboard-description">${this.config.metadata.description}</p>`
          : ''}
      </div>
      <div class="dashboard-grid">
        ${this.config.charts.map((chart) => {
          const position = this.getChartPosition(chart.id);
          const data = this.dataCache.get(chart.dataSourceId) ?? [];
          const style = position
            ? `grid-column: ${position.col} / span ${position.width}; grid-row: ${position.row} / span ${position.height};`
            : '';
          return html`
            <mystique-chart
              style=${style}
              .config=${chart}
              .data=${data}
            ></mystique-chart>
          `;
        })}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mystique-dashboard': MystiqueDashboard;
  }
}
