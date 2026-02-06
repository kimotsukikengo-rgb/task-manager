import { useState } from 'react';
import type { Task, TaskInput, Category } from '../types';
import { TaskForm } from './TaskForm';
import { Countdown } from './Countdown';
import { formatDate, formatTime, isOverdue, isDueSoon, priorityColors, priorityLabels } from '../utils/helpers';

interface TaskItemProps {
  task: Task;
  categories: Category[];
  onToggle: (id: string) => void;
  onUpdate: (id: string, updates: Partial<TaskInput>) => void;
  onDelete: (id: string) => void;
  onDragStart?: (id: string) => void;
  onDragOver?: (id: string) => void;
  onDragEnd?: () => void;
  isDragging?: boolean;
  isDragOver?: boolean;
}

export function TaskItem({
  task,
  categories,
  onToggle,
  onUpdate,
  onDelete,
  onDragStart,
  onDragOver,
  onDragEnd,
  isDragging,
  isDragOver,
}: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const overdue = !task.completed && isOverdue(task.dueDate, task.dueTime);
  const dueSoon = !task.completed && !overdue && isDueSoon(task.dueDate, task.dueTime);
  const colors = priorityColors[task.priority];
  const category = categories.find((c) => c.name === task.category);

  if (isEditing) {
    return (
      <TaskForm
        categories={categories}
        initialTask={task}
        onSubmit={(input) => {
          onUpdate(task.id, input);
          setIsEditing(false);
        }}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div
      draggable
      onDragStart={() => onDragStart?.(task.id)}
      onDragOver={(e) => {
        e.preventDefault();
        onDragOver?.(task.id);
      }}
      onDragEnd={() => onDragEnd?.()}
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-md border-l-4 transition-all hover:shadow-lg ${
        isDragging ? 'opacity-50 scale-95' : ''
      } ${isDragOver ? 'ring-2 ring-blue-500 ring-offset-2' : ''} ${
        task.completed
          ? 'border-gray-300 dark:border-gray-600 opacity-60'
          : overdue
          ? 'border-red-500'
          : dueSoon
          ? 'border-yellow-500'
          : colors.border.replace('border-', 'border-l-')
      }`}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* ドラッグハンドル */}
          <div
            className="mt-1 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 cursor-grab active:cursor-grabbing rounded hover:bg-gray-100 dark:hover:bg-gray-700"
            title="ドラッグして並べ替え"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
            </svg>
          </div>

          <button
            onClick={() => onToggle(task.id)}
            className={`mt-1 w-5 h-5 rounded-full border-2 flex-shrink-0 transition-colors ${
              task.completed
                ? 'bg-green-500 border-green-500'
                : 'border-gray-300 dark:border-gray-600 hover:border-green-500'
            }`}
          >
            {task.completed && (
              <svg className="w-full h-full text-white" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3
                className={`font-medium text-gray-900 dark:text-white ${
                  task.completed ? 'line-through text-gray-500 dark:text-gray-400' : ''
                }`}
              >
                {task.title}
              </h3>
              <span
                className={`px-2 py-0.5 text-xs font-medium rounded-full ${colors.bg} ${colors.text}`}
              >
                {priorityLabels[task.priority]}
              </span>
              {category && (
                <span
                  className="px-2 py-0.5 text-xs font-medium rounded-full text-white"
                  style={{ backgroundColor: category.color }}
                >
                  {category.name}
                </span>
              )}
            </div>

            {/* 期限とカウントダウン */}
            {task.dueDate && (
              <div className="flex items-center gap-3 mt-2 flex-wrap">
                <p
                  className={`text-sm ${
                    overdue
                      ? 'text-red-600 dark:text-red-400 font-medium'
                      : dueSoon
                      ? 'text-yellow-600 dark:text-yellow-400'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  期限: {formatDate(task.dueDate)}
                  {task.dueTime && ` ${formatTime(task.dueTime)}`}
                </p>
                <Countdown
                  dueDate={task.dueDate}
                  dueTime={task.dueTime}
                  completed={task.completed}
                />
              </div>
            )}

            {task.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {task.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {showDetails && task.description && (
              <p className="mt-3 text-gray-600 dark:text-gray-400 text-sm whitespace-pre-wrap">
                {task.description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-1">
            {task.description && (
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                title={showDetails ? '詳細を隠す' : '詳細を表示'}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={showDetails ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'}
                  />
                </svg>
              </button>
            )}
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              title="編集"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              title="削除"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
