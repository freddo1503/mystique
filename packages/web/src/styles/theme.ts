import { css } from 'lit';
import { cssTokens } from './tokens.js';

export const dashboardStyles = css`
  :host {
    --mystique-bg: #ffffff;
    --mystique-text: #1a1a2e;
    --mystique-border: #e2e8f0;
    --mystique-gap: ${cssTokens.gap};
    --mystique-radius: ${cssTokens.borderRadius};
    --mystique-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    --mystique-card-bg: var(--mystique-bg);
    --mystique-border-width: 1px;
    --mystique-chart-color: #5470c6;
    --mystique-chart-text: #666;
    --mystique-chart-line: #e2e8f0;
    --mystique-text-glow: none;
    --mystique-font: system-ui, -apple-system, sans-serif;

    display: block;
    width: 100%;
    background: var(--mystique-bg);
    color: var(--mystique-text);
    font-family: var(--mystique-font);
  }

  :host([theme='dark']) {
    --mystique-bg: #1a1a2e;
    --mystique-text: #e2e8f0;
    --mystique-border: #2d3748;
    --mystique-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    --mystique-card-bg: #16213e;
    --mystique-chart-color: #5470c6;
    --mystique-chart-text: #a0aec0;
    --mystique-chart-line: #2d3748;
  }
`;

export const chartStyles = css`
  :host {
    display: block;
    width: 100%;
    height: 100%;
    min-height: ${cssTokens.chartMinHeight};
  }

  .chart-wrapper {
    background: var(--mystique-card-bg, var(--mystique-bg, #ffffff));
    border: var(--mystique-border-width, 1px) solid var(--mystique-border, #e2e8f0);
    border-radius: var(--mystique-radius, ${cssTokens.borderRadius});
    box-shadow: var(--mystique-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
    padding: ${cssTokens.cardPadding};
    height: 100%;
    box-sizing: border-box;
  }

  .chart-container {
    width: 100%;
    height: 100%;
    min-height: ${cssTokens.chartMinHeight};
  }

  .chart-error {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: #e53e3e;
    font-size: ${cssTokens.fontSizeBody};
  }

  .chart-loading {
    width: 100%;
    height: 100%;
    min-height: 200px;
    border-radius: var(--mystique-radius, 8px);
    background: linear-gradient(
      90deg,
      var(--mystique-border, #e2e8f0) 25%,
      transparent 50%,
      var(--mystique-border, #e2e8f0) 75%
    );
    background-size: 200% 100%;
    animation: mystique-shimmer 1.5s ease-in-out infinite;
  }

  @keyframes mystique-shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  .chart-fetch-error {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    min-height: 200px;
    color: #e53e3e;
    font-size: 13px;
    padding: 16px;
    text-align: center;
    opacity: 0.8;
  }
`;
