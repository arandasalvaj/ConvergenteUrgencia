// Tipado centralizado para asegurar consistencia entre environment.ts y environment.prod.ts
export interface AppEnvironment {
  production: boolean;
  apiBaseUrl: string;
  appVersion: string;
}

// Declaración global para intellisense si se importa dinámicamente
declare const environment: AppEnvironment;
export {};
