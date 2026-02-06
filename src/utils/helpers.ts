import type { Priority } from '../types';

export const generateId = (): string => {
  return crypto.randomUUID();
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatTime = (timeString: string): string => {
  const [hours, minutes] = timeString.split(':');
  return `${hours}:${minutes}`;
};

export const isOverdue = (dueDate?: string, dueTime?: string): boolean => {
  if (!dueDate) return false;
  const due = new Date(dueDate);
  if (dueTime) {
    const [hours, minutes] = dueTime.split(':').map(Number);
    due.setHours(hours, minutes, 0, 0);
  } else {
    due.setHours(23, 59, 59, 999);
  }
  return due < new Date();
};

export const isDueSoon = (dueDate?: string, dueTime?: string): boolean => {
  if (!dueDate) return false;
  const due = new Date(dueDate);
  if (dueTime) {
    const [hours, minutes] = dueTime.split(':').map(Number);
    due.setHours(hours, minutes, 0, 0);
  } else {
    due.setHours(23, 59, 59, 999);
  }
  const now = new Date();
  const threeDaysLater = new Date(now);
  threeDaysLater.setDate(now.getDate() + 3);
  return due >= now && due <= threeDaysLater;
};

export const priorityColors: Record<Priority, { bg: string; text: string; border: string }> = {
  high: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-300' },
  medium: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-300' },
  low: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' },
};

export const priorityLabels: Record<Priority, string> = {
  high: '高',
  medium: '中',
  low: '低',
};

export const defaultCategories = [
  { id: '1', name: '仕事', color: '#3B82F6' },
  { id: '2', name: 'プライベート', color: '#10B981' },
  { id: '3', name: '買い物', color: '#F59E0B' },
  { id: '4', name: '勉強', color: '#8B5CF6' },
];
