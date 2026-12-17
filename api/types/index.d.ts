export interface WidgetOptions {
  container: HTMLElement;
  contract: unknown;
  bootstrap?: unknown;
  runtime: { integrations: { vocabularytrainerApi: { baseUrl: string } } };
}

export declare function Widget(options: WidgetOptions): void;
