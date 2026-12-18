import {
  pgTable,
  uuid,
  varchar,
  text,
  boolean,
  integer,
  timestamp,
  jsonb,
  index
} from "drizzle-orm/pg-core";

import { organizations, users } from "./users";

export const apiCategories = pgTable("api_categories", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  description: text("description"),
  createdAt: timestamp("created_at", {
    withTimezone: true
  }).defaultNow().notNull()
});

export const providers = pgTable("providers", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: uuid("organization_id")
    .notNull()
    .references(() => organizations.id),
  name: varchar("name", { length: 150 }).notNull(),
  slug: varchar("slug", { length: 150 }).notNull().unique(),
  type: varchar("type", { length: 30 }).notNull(),
  description: text("description"),
  websiteUrl: text("website_url"),
  verified: boolean("verified").notNull().default(false),
  status: varchar("status", { length: 20 })
    .notNull()
    .default("active"),
  createdAt: timestamp("created_at", {
    withTimezone: true
  }).defaultNow().notNull()
});

export const providerCredentials = pgTable("provider_credentials", {
  id: uuid("id").defaultRandom().primaryKey(),
  providerId: uuid("provider_id")
    .notNull()
    .references(() => providers.id),
  name: varchar("name", { length: 100 }).notNull(),
  encryptedValue: text("encrypted_value").notNull(),
  createdAt: timestamp("created_at", {
    withTimezone: true
  }).defaultNow().notNull()
});

export const apis = pgTable("apis", {
  id: uuid("id").defaultRandom().primaryKey(),
  providerId: uuid("provider_id")
    .notNull()
    .references(() => providers.id),
  categoryId: uuid("category_id")
    .references(() => apiCategories.id),
  name: varchar("name", { length: 150 }).notNull(),
  slug: varchar("slug", { length: 150 }).notNull().unique(),
  description: text("description"),
  visibility: varchar("visibility", { length: 20 })
    .notNull()
    .default("public"),
  status: varchar("status", { length: 20 })
    .notNull()
    .default("draft"),
  pricingModel: varchar("pricing_model", { length: 20 })
    .notNull()
    .default("free"),
  createdAt: timestamp("created_at", {
    withTimezone: true
  }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", {
    withTimezone: true
  }).defaultNow().notNull()
}, (table) => [
  index("apis_provider_idx").on(table.providerId),
  index("apis_category_idx").on(table.categoryId),
  index("apis_status_idx").on(table.status)
]);

export const apiVersions = pgTable("api_versions", {
  id: uuid("id").defaultRandom().primaryKey(),
  apiId: uuid("api_id").notNull().references(() => apis.id),
  version: varchar("version", { length: 30 }).notNull(),
  basePath: text("base_path").notNull(),
  changelog: text("changelog"),
  isDefault: boolean("is_default").notNull().default(false),
  createdAt: timestamp("created_at", {
    withTimezone: true
  }).defaultNow().notNull()
}, (table) => [
  index("api_versions_api_idx").on(table.apiId)
]);

export const apiEndpoints = pgTable("api_endpoints", {
  id: uuid("id").defaultRandom().primaryKey(),
  versionId: uuid("version_id")
    .notNull()
    .references(() => apiVersions.id),
  name: varchar("name", { length: 150 }).notNull(),
  path: text("path").notNull(),
  method: varchar("method", { length: 10 }).notNull(),
  upstreamConfig: jsonb("upstream_config")
    .notNull()
    .default({}),
  parameters: jsonb("parameters")
    .notNull()
    .default({}),
  responseSchema: jsonb("response_schema"),
  cacheTtl: integer("cache_ttl").notNull().default(0),
  enabled: boolean("enabled").notNull().default(true)
});

export const apiReviews = pgTable("api_reviews", {
  id: uuid("id").defaultRandom().primaryKey(),
  apiId: uuid("api_id").notNull().references(() => apis.id),
  userId: uuid("user_id").notNull().references(() => users.id),
  rating: integer("rating").notNull(),
  comment: text("comment"),
  createdAt: timestamp("created_at", {
    withTimezone: true
  }).defaultNow().notNull()
});

export const apiReports = pgTable("api_reports", {
  id: uuid("id").defaultRandom().primaryKey(),
  apiId: uuid("api_id").notNull().references(() => apis.id),
  reporterId: uuid("reporter_id").references(() => users.id),
  reason: varchar("reason", { length: 100 }).notNull(),
  description: text("description"),
  status: varchar("status", { length: 20 })
    .notNull()
    .default("open"),
  createdAt: timestamp("created_at", {
    withTimezone: true
  }).defaultNow().notNull()
});
