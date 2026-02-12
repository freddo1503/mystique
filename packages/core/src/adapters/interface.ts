export interface DataAdapterResult {
  data: unknown[];
  metadata?: {
    fetchedAt: string;
    recordCount: number;
    [key: string]: unknown;
  };
}

export interface DataAdapter {
  readonly type: string;
  readonly name: string;
  configure(config: Record<string, unknown>): void;
  fetch(): Promise<DataAdapterResult>;
  validateConfig(config: Record<string, unknown>): boolean;
  dispose?(): Promise<void>;
}

export abstract class BaseDataAdapter implements DataAdapter {
  abstract readonly type: string;
  abstract readonly name: string;

  protected config: Record<string, unknown> = {};

  configure(config: Record<string, unknown>): void {
    if (!this.validateConfig(config)) {
      throw new Error(`Invalid configuration for ${this.type} adapter`);
    }
    this.config = config;
  }

  abstract fetch(): Promise<DataAdapterResult>;
  abstract validateConfig(config: Record<string, unknown>): boolean;
}
