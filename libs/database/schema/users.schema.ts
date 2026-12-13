import { index, pgTable, text, timestamp, uuid} from 'drizzle-orm/pg-core';


export const users = pgTable('users', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    email: text('email').notNull().unique(),
    passhash: text('passhash').notNull(),

    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow()
}, (table) => [
    index("users_name_idx").on(table.id),
    index("users_email_idx").on(table.email)
]);


