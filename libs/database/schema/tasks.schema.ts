import {pgTable, text, timestamp, uuid} from 'drizzle-orm/pg-core'

import {projects} from './index.js'

export const tasks = pgTable('tasks', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: uuid('name').notNull(),
    desc: text('desc').notNull(),
    
    projectId: uuid('project_id').notNull().references(() => projects.id),

    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
})