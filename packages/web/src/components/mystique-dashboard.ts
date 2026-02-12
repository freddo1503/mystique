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

  @property({
    converter: {
      fromAttribute(value: string | null): DashboardConfig | undefined {
        if (!value) return undefined;
        try {
          return JSON.parse(value) as DashboardConfig;
        } catch {
          return undefined;
        }
      },
      toAttribute(value: DashboardConfig | undefined): string | null {
        return value ? JSON.stringify(value) : null;
      },
    },
  })
  set config(value: DashboardConfig | string | undefined) {
    const old = this._config;
    if (typeof value === 'string') {
      try {
        this._config = JSON.parse(value) as DashboardConfig;
      } catch {
        this._config = undefined;
      }
    } else {
      this._config = value;
    }
    this.requestUpdate('config', old);
  }
  get config(): DashboardConfig | undefined {
    return this._config;
  }
  private _config?: DashboardConfig;

  @state()
  private dataCache = new Map<string, unknown[]>();

  @state()
  private loading = false;

  @state()
  private errors = new Map<string, string>();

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

    this.loading = true;
    const newErrors = new Map<string, string>();

    try {
      for (const dataSource of this.config.dataSources) {
        try {
          const data = await this.fetchDataSource(dataSource);
          this.dataCache = new Map(this.dataCache).set(dataSource.id, data);
          this.requestUpdate();
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          newErrors.set(dataSource.id, message);
          console.error(`Failed to fetch data source "${dataSource.id}":`, err);
        }
      }
    } finally {
      this.errors = newErrors;
      this.loading = false;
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
        ${this.loading && this.dataCache.size === 0
          ? this.config.charts.map((chart) => {
              const position = this.getChartPosition(chart.id);
              const style = position
                ? `grid-column: ${position.col} / span ${position.width}; grid-row: ${position.row} / span ${position.height};`
                : '';
              return html`
                <mystique-chart
                  style=${style}
                  .config=${chart}
                  .data=${[]}
                  .loading=${true}
                  .fetchError=${null}
                ></mystique-chart>
              `;
            })
          : this.config.charts.map((chart) => {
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
                  .loading=${this.loading && !this.dataCache.has(chart.dataSourceId)}
                  .fetchError=${this.errors.get(chart.dataSourceId) ?? null}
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
