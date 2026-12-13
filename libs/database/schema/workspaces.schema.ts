import { pgTable, text, timestamp, uuid, pgEnum, index } from 'drizzle-orm/pg-core'
import {users, orgs} from './index.js'

export const workSpaceInviteStatus = pgEnum('workspace_invite_status', ['pending', 'accepted', 'declined']);
export const workspaceRoles = pgEnum('workspace_role', ['admin', 'member', 'guest']);

export const workspace_members = pgTable('workspaces_members', {
    id: uuid('id').primaryKey().defaultRandom(),
    role: workspaceRoles('role').notNull(),

    workspaceId: uuid('workspace_id').notNull().references(() => workspaces.id),
    userId: uuid('user_id').notNull().references(() => users.id),
    
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => [
    index("workspace_member_workspaceid_idx").on(table.workspaceId),
    index("workspace_member_userid_idx").on(table.userId)
])

export const workspace_invites = pgTable('workspace_invites', {
    id: uuid('id').primaryKey().defaultRandom(),
    status: workSpaceInviteStatus('status').notNull().default('pending'),

    workspaceId: uuid('workspace_id').notNull().references(() => workspaces.id),
    userid: uuid('user_id').notNull().references(() => users.id),

    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => [
    index("workspace_invite_status_idx").on(table.status),
    index("workspace_invite_userid_idx").on(table.userid),
    index("workspace_invite_workspaceid_idx").on(table.workspaceId)
])

export const workspaces = pgTable('workspaces', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    code: text('code').notNull().unique(),
    desc: text('desc').notNull(),

    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow()
}, (table) => [
    index("workspaces_code_idx").on(table.code),
    index("workspaces_name_idx").on(table.name)
])