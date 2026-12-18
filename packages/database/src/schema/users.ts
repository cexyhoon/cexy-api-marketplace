import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  primaryKey
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash"),
  name: varchar("name", { length: 100 }).notNull(),
  avatarUrl: text("avatar_url"),
  role: varchar("role", { length: 20 }).notNull().default("developer"),
  status: varchar("status", { length: 20 }).notNull().default("active"),
  emailVerifiedAt: timestamp("email_verified_at", {
    withTimezone: true
  }),
  createdAt: timestamp("created_at", {
    withTimezone: true
  }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", {
    withTimezone: true
  }).defaultNow().notNull()
});

export const organizations = pgTable("organizations", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 150 }).notNull(),
  slug: varchar("slug", { length: 150 }).notNull().unique(),
  ownerId: uuid("owner_id")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at", {
    withTimezone: true
  }).defaultNow().notNull()
});

export const organizationMembers = pgTable(
  "organization_members",
  {
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organizations.id),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    role: varchar("role", { length: 30 })
      .notNull()
      .default("member")
  },
  (table) => [
    primaryKey({
      columns: [table.organizationId, table.userId]
    })
  ]
);
