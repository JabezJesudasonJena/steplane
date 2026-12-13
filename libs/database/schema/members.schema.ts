import { index, pgEnum, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { orgs, users } from './index.js';

export const orgRoles = pgEnum('roles', ['admin', 'member']);

export const members = pgTable('members', {
    id: uuid('id').primaryKey().defaultRandom(),

    orgid: uuid('organization_id').notNull().references(() => orgs.id),
    userid: uuid('user_id').notNull().references(() => users.id),

    role: orgRoles('role').notNull(),
    
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => [
    index("members_orgid_idx").on(table.orgid),
    index("members_userid_idx").on(table.userid),
    index("members_role_idx").on(table.role)
])