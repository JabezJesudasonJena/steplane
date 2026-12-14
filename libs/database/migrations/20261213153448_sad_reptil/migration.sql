CREATE TABLE "tasks_assignees" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"task_id" uuid NOT NULL,
	"user_id" uuid NOT NULL
);
--> statement-breakpoint
CREATE INDEX "tasks_assignees_taskid_idx" ON "tasks_assignees" ("task_id");--> statement-breakpoint
CREATE INDEX "tasks_assignees_userid_idx" ON "tasks_assignees" ("user_id");--> statement-breakpoint
ALTER TABLE "tasks_assignees" ADD CONSTRAINT "tasks_assignees_task_id_tasks_id_fkey" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;--> statement-breakpoint
ALTER TABLE "tasks_assignees" ADD CONSTRAINT "tasks_assignees_user_id_users_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;