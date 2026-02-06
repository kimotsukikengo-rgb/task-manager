export type Priority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  dueDate?: string;
  dueTime?: string;
  category?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  order: number;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface FilterOptions {
  search: string;
  status: 'all' | 'completed' | 'active';
  priority: Priority | 'all';
  category: string | 'all';
  sortBy: 'createdAt' | 'dueDate' | 'priority' | 'title';
  sortOrder: 'asc' | 'desc';
}

export type TaskInput = Omit<Task, 'id' | 'createdAt' | 'updatedAt'>;
