import { useMemo, useState } from 'react';
import type { Task, FilterOptions, Priority } from '../types';

const defaultFilters: FilterOptions = {
  search: '',
  status: 'all',
  priority: 'all',
  category: 'all',
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

export function useFilter(tasks: Task[]) {
  const [filters, setFilters] = useState<FilterOptions>(defaultFilters);

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // 検索フィルター
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(searchLower) ||
          task.description?.toLowerCase().includes(searchLower) ||
          task.tags.some((tag) => tag.toLowerCase().includes(searchLower))
      );
    }

    // ステータスフィルター
    if (filters.status !== 'all') {
      result = result.filter((task) =>
        filters.status === 'completed' ? task.completed : !task.completed
      );
    }

    // 優先度フィルター
    if (filters.priority !== 'all') {
      result = result.filter((task) => task.priority === filters.priority);
    }

    // カテゴリフィルター
    if (filters.category !== 'all') {
      result = result.filter((task) => task.category === filters.category);
    }

    // ソート
    const priorityOrder: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

    result.sort((a, b) => {
      let comparison = 0;

      switch (filters.sortBy) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'priority':
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
          break;
        case 'dueDate':
          if (!a.dueDate && !b.dueDate) comparison = 0;
          else if (!a.dueDate) comparison = 1;
          else if (!b.dueDate) comparison = -1;
          else comparison = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
          break;
        case 'createdAt':
        default:
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }

      return filters.sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [tasks, filters]);

  const updateFilter = <K extends keyof FilterOptions>(
    key: K,
    value: FilterOptions[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  return {
    filters,
    filteredTasks,
    updateFilter,
    resetFilters,
  };
}
