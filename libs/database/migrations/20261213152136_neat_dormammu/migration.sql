CREATE INDEX "users_name_idx" ON "users" ("id");--> statement-breakpoint
CREATE INDEX "users_email_idx" ON "users" ("email");--> statement-breakpoint
CREATE INDEX "code_idx" ON "organizations" ("code");--> statement-breakpoint
CREATE INDEX "members_orgid_idx" ON "members" ("organization_id");--> statement-breakpoint
CREATE INDEX "members_userid_idx" ON "members" ("user_id");--> statement-breakpoint
CREATE INDEX "members_role_idx" ON "members" ("role");--> statement-breakpoint
CREATE INDEX "workspace_invite_status_idx" ON "workspace_invites" ("status");--> statement-breakpoint
CREATE INDEX "workspace_invite_userid_idx" ON "workspace_invites" ("user_id");--> statement-breakpoint
CREATE INDEX "workspace_invite_workspaceid_idx" ON "workspace_invites" ("workspace_id");--> statement-breakpoint
CREATE INDEX "workspace_member_workspaceid_idx" ON "workspaces_members" ("workspace_id");--> statement-breakpoint
CREATE INDEX "workspace_member_userid_idx" ON "workspaces_members" ("user_id");--> statement-breakpoint
CREATE INDEX "workspaces_code_idx" ON "workspaces" ("code");--> statement-breakpoint
CREATE INDEX "workspaces_name_idx" ON "workspaces" ("name");--> statement-breakpoint
CREATE INDEX "projects_name_idx" ON "projects" ("name");--> statement-breakpoint
CREATE INDEX "tasks_projectid_idx" ON "tasks" ("project_id");--> statement-breakpoint
CREATE INDEX "tasks_name_idx" ON "tasks" ("name");