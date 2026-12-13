import { pgTable, timestamp, uuid } from 'drizzle-orm/pg-core'
import { workspaces } from './index.js'

export const projects = pgTable('projects', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: uuid('name').notNull(),

    workspaceId: uuid('workspace_id').notNull().references(() => workspaces.id),

    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow()
})