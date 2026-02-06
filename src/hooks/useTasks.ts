import { useCallback } from 'react';
import type { Task, TaskInput, Category } from '../types';
import { useLocalStorage } from './useLocalStorage';
import { generateId, defaultCategories } from '../utils/helpers';

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [categories, setCategories] = useLocalStorage<Category[]>('categories', defaultCategories);

  const addTask = useCallback((input: TaskInput) => {
    const now = new Date().toISOString();
    const newTask: Task = {
      ...input,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
      order: input.order ?? Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  }, [setTasks]);

  const updateTask = useCallback((id: string, updates: Partial<TaskInput>) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, ...updates, updatedAt: new Date().toISOString() }
          : task
      )
    );
  }, [setTasks]);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, [setTasks]);

  const toggleComplete = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed, updatedAt: new Date().toISOString() }
          : task
      )
    );
  }, [setTasks]);

  const reorderTasks = useCallback((activeId: string, overId: string) => {
    setTasks((prev) => {
      const oldIndex = prev.findIndex((t) => t.id === activeId);
      const newIndex = prev.findIndex((t) => t.id === overId);

      if (oldIndex === -1 || newIndex === -1) return prev;

      const newTasks = [...prev];
      const [removed] = newTasks.splice(oldIndex, 1);
      newTasks.splice(newIndex, 0, removed);

      // orderを更新
      return newTasks.map((task, index) => ({
        ...task,
        order: index,
      }));
    });
  }, [setTasks]);

  const addCategory = useCallback((name: string, color: string) => {
    const newCategory: Category = {
      id: generateId(),
      name,
      color,
    };
    setCategories((prev) => [...prev, newCategory]);
  }, [setCategories]);

  const deleteCategory = useCallback((id: string) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
  }, [setCategories]);

  return {
    tasks,
    categories,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    reorderTasks,
    addCategory,
    deleteCategory,
  };
}
