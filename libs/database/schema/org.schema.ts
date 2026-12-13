import { index, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const orgs = pgTable('organizations', {
    id: uuid('id').primaryKey().defaultRandom(),

    name: text('name').notNull(),
    desc: text('desc').notNull(),
    code: text('code').notNull().unique(),

    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow()
}, (table) => [
    index("code_idx").on(table.code),
])