import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { ChartConfig } from '@mystique/core';
import { buildChartOption } from '../charts/adapter.js';
import { chartStyles } from '../styles/theme.js';

@customElement('mystique-chart')
export class MystiqueChart extends LitElement {
  static override styles = chartStyles;

  @property({ type: Object })
  config?: ChartConfig;

  @property({ type: Array })
  data: unknown[] = [];

  @property({ type: Boolean })
  loading = false;

  @property({ type: String, attribute: false })
  fetchError: string | null = null;

  @state()
  private error: string | null = null;

  private chartInstance: any = null;
  private resizeObserver: ResizeObserver | null = null;

  override firstUpdated() {
    this.initChart();
  }

  override updated(changedProperties: Map<string, unknown>) {
    if (changedProperties.has('config') || changedProperties.has('data')) {
      this.updateChart();
    }
  }

  private async initChart() {
    try {
      const echarts = await import('echarts/core');
      const { LineChart } = await import('echarts/charts');
      const { BarChart } = await import('echarts/charts');
      const { PieChart } = await import('echarts/charts');
      const { ScatterChart } = await import('echarts/charts');
      const { GaugeChart } = await import('echarts/charts');
      const { GridComponent, TitleComponent, TooltipComponent } = await import('echarts/components');
      const { LegendComponent } = await import('echarts/components');
      const { CanvasRenderer } = await import('echarts/renderers');

      echarts.use([
        LineChart,
        BarChart,
        PieChart,
        ScatterChart,
        GaugeChart,
        GridComponent,
        TitleComponent,
        TooltipComponent,
        LegendComponent,
        CanvasRenderer,
      ]);

      const container = this.shadowRoot!.querySelector('.chart-container') as HTMLElement;
      if (!container) return;

      this.chartInstance = echarts.init(container, null, { renderer: 'canvas' });

      this.resizeObserver = new ResizeObserver(() => {
        this.chartInstance?.resize();
      });
      this.resizeObserver.observe(container);

      this.updateChart();
    } catch (err) {
      this.error = `Failed to initialize chart: ${err}`;
    }
  }

  private updateChart() {
    if (!this.chartInstance || !this.config) return;

    try {
      const option = buildChartOption(this.config, this.data);
      this.applyThemeColors(option);
      this.chartInstance.setOption(option, true);
      this.error = null;
    } catch (err) {
      this.error = `Failed to render chart: ${err}`;
    }
  }

  private applyThemeColors(option: Record<string, unknown>): void {
    const style = getComputedStyle(this);
    const color = style.getPropertyValue('--mystique-chart-color').trim();
    const text = style.getPropertyValue('--mystique-chart-text').trim();
    const line = style.getPropertyValue('--mystique-chart-line').trim();

    const isPie =
      Array.isArray(option.series) &&
      (option.series as Record<string, unknown>[])[0]?.type === 'pie';

    if (isPie && color) {
      option.color = [
        '#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de',
        '#3ba272', '#fc8452', '#9a60b4', '#ea7ccc',
      ];
    } else if (color) {
      option.color = [color];
    }

    if (text) {
      option.textStyle = { color: text };
      const title = option.title as Record<string, unknown> | undefined;
      if (title) {
        title.textStyle = { color: text };
      }
    }

    const applyAxisTheme = (axis: unknown): void => {
      if (!axis || typeof axis !== 'object') return;
      const a = axis as Record<string, unknown>;
      if (line) {
        a.axisLine = { lineStyle: { color: line } };
        a.splitLine = { lineStyle: { color: line } };
      }
      if (text) {
        a.axisLabel = { color: text };
      }
    };

    applyAxisTheme(option.xAxis);
    applyAxisTheme(option.yAxis);

    if (text || line) {
      option.tooltip = {
        ...(option.tooltip as Record<string, unknown> | undefined),
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        borderColor: line || 'transparent',
        textStyle: { color: '#e2e8f0' },
      };
    }
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.resizeObserver?.disconnect();
    this.chartInstance?.dispose();
    this.chartInstance = null;
  }

  override render() {
    if (this.loading) {
      return html`<div class="chart-wrapper"><div class="chart-loading"></div></div>`;
    }
    if (this.fetchError) {
      return html`<div class="chart-wrapper"><div class="chart-fetch-error">Failed to load data: ${this.fetchError}</div></div>`;
    }
    if (this.error) {
      return html`<div class="chart-wrapper"><div class="chart-error">${this.error}</div></div>`;
    }
    return html`<div class="chart-wrapper"><div class="chart-container"></div></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mystique-chart': MystiqueChart;
  }
}
