import { describe, it, expect, beforeEach } from 'vitest';
import { AdapterRegistry } from '../adapters/registry.js';
import type { DataAdapter, DataAdapterResult } from '../adapters/interface.js';

/** Creates a mock DataAdapter factory for testing purposes. */
function createMockFactory(adapterType: string) {
  return (_config: Record<string, unknown>): DataAdapter => ({
    type: adapterType,
    name: `Mock ${adapterType} adapter`,
    configure: () => {},
    fetch: async (): Promise<DataAdapterResult> => ({
      data: [],
      metadata: { fetchedAt: new Date().toISOString(), recordCount: 0 },
    }),
    validateConfig: () => true,
  });
}

describe('AdapterRegistry', () => {
  let registry: AdapterRegistry;

  beforeEach(() => {
    registry = new AdapterRegistry();
  });

  it('should register a factory, create an adapter, and return the correct type', () => {
    // Arrange
    registry.register('rest', createMockFactory('rest'));

    // Act
    const adapter = registry.create('rest', { url: 'https://example.com' });

    // Assert
    expect(adapter.type).toBe('rest');
    expect(adapter.name).toBe('Mock rest adapter');
  });

  it('should throw with helpful error message when creating unknown adapter type', () => {
    // Arrange
    registry.register('rest', createMockFactory('rest'));
    registry.register('static', createMockFactory('static'));

    // Act & Assert
    expect(() => registry.create('graphql', {})).toThrow('Unknown adapter type: "graphql"');
    expect(() => registry.create('graphql', {})).toThrow('rest');
    expect(() => registry.create('graphql', {})).toThrow('static');
  });

  it('should return registered type names via listTypes', () => {
    // Arrange
    registry.register('rest', createMockFactory('rest'));
    registry.register('static', createMockFactory('static'));

    // Act
    const types = registry.listTypes();

    // Assert
    expect(types).toEqual(['rest', 'static']);
  });

  it('should remove adapter type via unregister', () => {
    // Arrange
    registry.register('rest', createMockFactory('rest'));
    expect(registry.has('rest')).toBe(true);

    // Act
    const removed = registry.unregister('rest');

    // Assert
    expect(removed).toBe(true);
    expect(registry.has('rest')).toBe(false);
    expect(registry.listTypes()).toEqual([]);
  });
});
