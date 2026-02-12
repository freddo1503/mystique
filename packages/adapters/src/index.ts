import { globalAdapterRegistry } from '@mystique/core';
import { createRestAdapter, RestDataAdapter } from './rest/adapter.js';
import { createStaticAdapter, StaticDataAdapter } from './static/adapter.js';

// Register built-in adapters
globalAdapterRegistry.register('rest', createRestAdapter);
globalAdapterRegistry.register('static', createStaticAdapter);

export { RestDataAdapter, createRestAdapter } from './rest/adapter.js';
export { StaticDataAdapter, createStaticAdapter } from './static/adapter.js';
