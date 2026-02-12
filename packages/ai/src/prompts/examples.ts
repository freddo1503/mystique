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
  {
    prompt: 'Show me a recipe overview with cuisine types and cooking times',
    config: {
      version: '1.0.0' as const,
      metadata: {
        title: 'Recipe Overview',
        description: 'Cuisine ratings and cooking time comparison',
      },
      dataSources: [
        {
          id: 'recipes',
          type: 'rest' as const,
          config: {
            url: 'https://dummyjson.com/recipes?limit=10&select=name,cuisine,cookTimeMinutes,rating',
            dataPath: 'recipes',
          },
        },
      ],
      charts: [
        {
          id: 'cuisine-breakdown',
          type: 'pie' as const,
          title: 'Recipes by Cuisine',
          dataSourceId: 'recipes',
          dataMapping: { labelField: 'cuisine', valueField: 'rating' },
        },
        {
          id: 'cook-times',
          type: 'bar' as const,
          title: 'Cooking Times',
          dataSourceId: 'recipes',
          dataMapping: { xField: 'name', yField: 'cookTimeMinutes' },
        },
      ],
      layout: { ...LAYOUT_DEFAULTS },
      positions: [
        { chartId: 'cuisine-breakdown', col: 1, row: 1, width: 5, height: 4 },
        { chartId: 'cook-times', col: 6, row: 1, width: 7, height: 4 },
      ],
      theme: 'light' as const,
    },
  },
  {
    prompt: 'Analyze product price vs. rating correlation',
    config: {
      version: '1.0.0' as const,
      metadata: {
        title: 'Product Price-Rating Analysis',
        description: 'Correlation between product prices and customer ratings',
      },
      dataSources: [
        {
          id: 'products-scatter',
          type: 'rest' as const,
          config: {
            url: 'https://dummyjson.com/products?limit=20&select=title,price,rating',
            dataPath: 'products',
          },
        },
        {
          id: 'top-product',
          type: 'rest' as const,
          config: {
            url: 'https://dummyjson.com/products?limit=1&sortBy=rating&order=desc&select=title,rating',
            dataPath: 'products',
          },
        },
      ],
      charts: [
        {
          id: 'price-vs-rating',
          type: 'scatter' as const,
          title: 'Price vs. Rating',
          dataSourceId: 'products-scatter',
          dataMapping: { xField: 'price', yField: 'rating' },
        },
        {
          id: 'top-rating-gauge',
          type: 'gauge' as const,
          title: 'Top Product Rating',
          dataSourceId: 'top-product',
          dataMapping: { valueField: 'rating', labelField: 'title' },
        },
      ],
      layout: { ...LAYOUT_DEFAULTS },
      positions: [
        { chartId: 'price-vs-rating', col: 1, row: 1, width: 8, height: 4 },
        { chartId: 'top-rating-gauge', col: 9, row: 1, width: 4, height: 4 },
      ],
      theme: 'dark' as const,
    },
  },
  {
    prompt: 'Show user demographics with age, weight, and height data',
    config: {
      version: '1.0.0' as const,
      metadata: {
        title: 'User Demographics',
        description: 'Age distribution, body metrics, and weight trends',
      },
      dataSources: [
        {
          id: 'users',
          type: 'rest' as const,
          config: {
            url: 'https://dummyjson.com/users?limit=12&select=firstName,age,weight,height',
            dataPath: 'users',
          },
        },
      ],
      charts: [
        {
          id: 'age-dist',
          type: 'bar' as const,
          title: 'Age Distribution',
          dataSourceId: 'users',
          dataMapping: { xField: 'firstName', yField: 'age' },
        },
        {
          id: 'height-weight',
          type: 'scatter' as const,
          title: 'Height vs. Weight',
          dataSourceId: 'users',
          dataMapping: { xField: 'height', yField: 'weight' },
        },
        {
          id: 'weight-trend',
          type: 'line' as const,
          title: 'Weight by User',
          dataSourceId: 'users',
          dataMapping: { xField: 'firstName', yField: 'weight' },
        },
      ],
      layout: { ...LAYOUT_DEFAULTS },
      positions: [
        { chartId: 'age-dist', col: 1, row: 1, width: 6, height: 4 },
        { chartId: 'height-weight', col: 7, row: 1, width: 6, height: 4 },
        { chartId: 'weight-trend', col: 1, row: 5, width: 12, height: 4 },
      ],
      theme: 'light' as const,
    },
  },
];
