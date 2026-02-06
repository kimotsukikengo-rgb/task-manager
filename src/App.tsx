import { useState } from 'react';
import { useTasks } from './hooks/useTasks';
import { useFilter } from './hooks/useFilter';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { FilterBar } from './components/FilterBar';

function App() {
  const [showForm, setShowForm] = useState(false);
  const { tasks, categories, addTask, updateTask, deleteTask, toggleComplete, reorderTasks } = useTasks();
  const { filters, filteredTasks, updateFilter, resetFilters } = useFilter(tasks);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* ヘッダー */}
        <header className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            タスク管理
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            タスクを整理して生産性を高めよう
          </p>
        </header>

        {/* 新規タスク追加ボタン/フォーム */}
        {showForm ? (
          <TaskForm
            categories={categories}
            onSubmit={(input) => {
              addTask(input);
              setShowForm(false);
            }}
            onCancel={() => setShowForm(false)}
          />
        ) : (
          <button
            onClick={() => setShowForm(true)}
            className="w-full py-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl text-gray-500 dark:text-gray-400 hover:border-blue-500 hover:text-blue-500 dark:hover:border-blue-400 dark:hover:text-blue-400 transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            新しいタスクを追加
          </button>
        )}

        {/* フィルター */}
        <FilterBar
          filters={filters}
          categories={categories}
          onFilterChange={updateFilter}
          onReset={resetFilters}
          totalCount={tasks.length}
          filteredCount={filteredTasks.length}
        />

        {/* タスク一覧 */}
        <TaskList
          tasks={filteredTasks}
          categories={categories}
          onToggle={toggleComplete}
          onUpdate={updateTask}
          onDelete={deleteTask}
          onReorder={reorderTasks}
        />

        {/* フッター */}
        <footer className="text-center text-sm text-gray-500 dark:text-gray-400 pt-4">
          <p>
            完了: {tasks.filter((t) => t.completed).length} / {tasks.length} タスク
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
