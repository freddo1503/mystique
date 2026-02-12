import { LAYOUT_DEFAULTS } from '@mystique/core';

export const FEW_SHOT_EXAMPLES = [
  {
    prompt: 'Show me a product price comparison',
    config: {
      version: '1.0.0' as const,
      metadata: {
        title: 'Product Price Comparison',
        description: 'Prices and ratings for top products',
      },
      dataSources: [
        {
          id: 'products',
          type: 'rest' as const,
          config: {
            url: 'https://dummyjson.com/products?limit=10&select=title,price,rating',
            dataPath: 'products',
          },
        },
      ],
      charts: [
        {
          id: 'price-chart',
          type: 'bar' as const,
          title: 'Product Prices',
          dataSourceId: 'products',
          dataMapping: { xField: 'title', yField: 'price' },
        },
        {
          id: 'rating-chart',
          type: 'line' as const,
          title: 'Product Ratings',
          dataSourceId: 'products',
          dataMapping: { xField: 'title', yField: 'rating' },
        },
      ],
      layout: { ...LAYOUT_DEFAULTS },
      positions: [
        { chartId: 'price-chart', col: 1, row: 1, width: 6, height: 4 },
        { chartId: 'rating-chart', col: 7, row: 1, width: 6, height: 4 },
      ],
      theme: 'dark' as const,
    },
  },
];
