import {
  pgTable,
  uuid,
  varchar,
  integer,
  bigint,
  boolean,
  date,
  timestamp,
  index,
  unique
} from "drizzle-orm/pg-core";

import { users } from "./users";
import { apis, apiEndpoints } from "./marketplace";

export const apiKeys = pgTable("api_keys", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id),
  name: varchar("name", { length: 100 }).notNull(),
  keyPrefix: varchar("key_prefix", { length: 25 }).notNull(),
  keyHash: varchar("key_hash", { length: 64 }).notNull().unique(),
  environment: varchar("environment", { length: 20 })
    .notNull()
    .default("live"),
  lastUsedAt: timestamp("last_used_at", { withTimezone: true }),
  expiresAt: timestamp("expires_at", { withTimezone: true }),
  revokedAt: timestamp("revoked_at", { withTimezone: true }),
  createdAt: timestamp("created_at", {
    withTimezone: true
  }).defaultNow().notNull()
}, (table) => [
  index("api_keys_user_idx").on(table.userId)
]);

export const apiSubscriptions = pgTable("api_subscriptions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id),
  apiId: uuid("api_id").notNull().references(() => apis.id),
  plan: varchar("plan", { length: 30 }).notNull().default("free"),
  monthlyLimit: bigint("monthly_limit", {
    mode: "number"
  }).notNull().default(1000),
  requestsUsed: bigint("requests_used", {
    mode: "number"
  }).notNull().default(0),
  status: varchar("status", { length: 20 })
    .notNull()
    .default("active"),
  startedAt: timestamp("started_at", {
    withTimezone: true
  }).defaultNow().notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true })
}, (table) => [
  unique("subscription_user_api_unique").on(
    table.userId,
    table.apiId
  )
]);

export const usageLogs = pgTable("usage_logs", {
  id: bigint("id", { mode: "number" })
    .generatedAlwaysAsIdentity()
    .primaryKey(),
  userId: uuid("user_id").references(() => users.id),
  apiKeyId: uuid("api_key_id").references(() => apiKeys.id),
  apiId: uuid("api_id").references(() => apis.id),
  endpointId: uuid("endpoint_id").references(() => apiEndpoints.id),
  statusCode: integer("status_code"),
  latencyMs: integer("latency_ms"),
  success: boolean("success"),
  errorCode: varchar("error_code", { length: 80 }),
  createdAt: timestamp("created_at", {
    withTimezone: true
  }).defaultNow().notNull()
}, (table) => [
  index("usage_logs_created_idx").on(table.createdAt),
  index("usage_logs_user_idx").on(table.userId, table.createdAt)
]);

export const dailyUsage = pgTable("daily_usage", {
  id: bigint("id", { mode: "number" })
    .generatedAlwaysAsIdentity()
    .primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id),
  apiId: uuid("api_id").notNull().references(() => apis.id),
  usageDate: date("usage_date").notNull(),
  totalRequests: bigint("total_requests", {
    mode: "number"
  }).notNull().default(0),
  successfulRequests: bigint("successful_requests", {
    mode: "number"
  }).notNull().default(0),
  failedRequests: bigint("failed_requests", {
    mode: "number"
  }).notNull().default(0)
}, (table) => [
  unique("daily_usage_user_api_date_unique").on(
    table.userId,
    table.apiId,
    table.usageDate
  )
]);
