// Core domain types for TaskFlow

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  createdAt: Date;
}

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  ownerId: string;
  plan: "free" | "pro" | "enterprise";
  createdAt: Date;
}

export interface Project {
  id: string;
  workspaceId: string;
  name: string;
  description?: string;
  createdAt: Date;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  status: "todo" | "in_progress" | "done";
  assigneeId?: string;
  dueDate?: Date;
  createdAt: Date;
}

export interface Attachment {
  id: string;
  taskId: string;
  filename: string;
  url: string; // TODO: Where should we store files?
  uploadedById: string;
  createdAt: Date;
}

// TODO: Add types for:
// - WorkspaceMember (user + role in workspace)
// - ActivityLog (for the activity feed)
// - Subscription (billing info)
