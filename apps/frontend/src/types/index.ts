// user
export interface User {
    id: string,
    name: string,
    email: string,
    avatarUrl?: string, 
    isEmailVerified: boolean,
    createdAt: string,
}

// organization
export interface Organization {
    id: string,
    name: string,
    logoUrl?: string,
    createdAt: string,
}

// Project
export type ProjectStatus = 'active' | 'completed' | 'archived' | 'on_hold';
export interface Project{
    id: string,
    name: string,
    description?: string,
    status: ProjectStatus,
    progress: number,
    dueDate?: string,
    createdAt: string,
    organizationId: string,
    memberCount: number,
    taskCount: number,
    completedTaskCount: number,
}

// Task
export type TaskStatus = 'todo' | 'in_progress' | 'in_review' | 'completed';
export type TaskPriotiy = 'low' | 'medium' | 'high' | 'urgent';
export interface Task {
    id: string,
    title: string,
    description?: string,
    status: TaskStatus,
    priority: TaskPriotiy,
    dueDate?: string,
    ceratedAt: string,
    projectId: string,
    assigneeId?: string,
    assignee?: Pick<User, 'id' | 'name' | 'avatarUrl'>;
}

// ─── Notification ─────────────────────────────────────────────────────────────

export type NotificationType = 'task_assigned' | 'task_completed' | 'project_update' | 'mention' | 'due_soon';

export interface Notification {
  id: string,
  type: NotificationType,
  title: string,
  message: string,
  read: boolean,
  createdAt: string,
  link?: string,
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export interface DashboardStats {
  totalProjects: number,
  totalTasks: number,
  completedTasks: number,
  dueTodayTasks: number,
  overdueTasksCount: number,
  completionRate: number, // 0-100
}

export interface ActivityItem {
  id: string,
  user: Pick<User, 'id' | 'name' | 'avatarUrl'>,
  action: string,
  target: string,
  createdAt: string,
}

export interface AiInsight {
  id: string,
  title: string,
  description: string,
  type: 'suggestion' | 'warning' | 'achievement',
}

// ─── API ──────────────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean,
  message: string,
  data: T,
}

export interface ApiError {
  success: false,
  error: {
    code: string,
    message: string,
  };
}