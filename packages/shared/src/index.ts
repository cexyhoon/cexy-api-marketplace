export const APP_NAME = "Tessa API Marketplace";
export const APP_VERSION = "0.1.0";

export type ApiProviderType =
  | "official"
  | "third_party"
  | "hoon"
  | "community";

export type ApiStatus =
  | "draft"
  | "published"
  | "suspended"
  | "archived";

export type ApiEnvironment =
  | "test"
  | "live";
