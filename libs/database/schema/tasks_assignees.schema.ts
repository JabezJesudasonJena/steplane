import { index, pgTable, uuid } from 'drizzle-orm/pg-core'
import {tasks, users} from './index.js'

export const tasks_assignees = pgTable('tasks_assignees', {
    id: uuid('id').primaryKey().defaultRandom(),
    taskId: uuid('task_id').notNull().references(() => tasks.id, {onDelete: 'cascade', onUpdate: 'cascade'}),
    userId: uuid('user_id').notNull().references(() => users.id, {onDelete: 'cascade', onUpdate: 'cascade'}),
}, (table) => [
    index("tasks_assignees_taskid_idx").on(table.taskId),
    index("tasks_assignees_userid_idx").on(table.userId)
])

