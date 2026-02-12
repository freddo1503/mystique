import type { DataAdapter } from './interface.js';

export type AdapterFactory = (config: Record<string, unknown>) => DataAdapter;

export class AdapterRegistry {
  private adapters = new Map<string, AdapterFactory>();

  register(type: string, factory: AdapterFactory): void {
    this.adapters.set(type, factory);
  }

  unregister(type: string): boolean {
    return this.adapters.delete(type);
  }

  create(type: string, config: Record<string, unknown>): DataAdapter {
    const factory = this.adapters.get(type);
    if (!factory) {
      throw new Error(
        `Unknown adapter type: "${type}". Available types: ${this.listTypes().join(', ')}`
      );
    }
    return factory(config);
  }

  has(type: string): boolean {
    return this.adapters.has(type);
  }

  listTypes(): string[] {
    return Array.from(this.adapters.keys());
  }
}

export const globalAdapterRegistry = new AdapterRegistry();
