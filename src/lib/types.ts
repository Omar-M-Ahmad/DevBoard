export type ProjectStatus = "Active" | "Completed" | "On Hold" | "Planning";

export type TaskStatus = "Todo" | "In Progress" | "In Review" | "Done";

export type TaskPriority = "Low" | "Medium" | "High" | "Urgent";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  tags: string[];
  dueDate: string;
  updatedAt: string;
  lead: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  projectId: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: string;
  dueDate: string;
  createdAt: string;
}

export type ActivityType =
  | "project_created"
  | "task_created"
  | "task_completed"
  | "task_updated"
  | "task_deleted";

export interface ActivityItem {
  id: string;
  type: ActivityType;
  actor: string;
  title: string;
  target: string;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
}

export interface WeeklyMetric {
  day: string;
  completed: number;
  created: number;
}

export interface ToastMessage {
  id: string;
  message: string;
  tone: "success" | "info" | "warning";
}
