import type { FilterOptions, Category, Priority } from '../types';
import { priorityLabels } from '../utils/helpers';

interface FilterBarProps {
  filters: FilterOptions;
  categories: Category[];
  onFilterChange: <K extends keyof FilterOptions>(key: K, value: FilterOptions[K]) => void;
  onReset: () => void;
  totalCount: number;
  filteredCount: number;
}

export function FilterBar({
  filters,
  categories,
  onFilterChange,
  onReset,
  totalCount,
  filteredCount,
}: FilterBarProps) {
  const hasActiveFilters =
    filters.search ||
    filters.status !== 'all' ||
    filters.priority !== 'all' ||
    filters.category !== 'all';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          フィルター・検索
        </h2>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            リセット
          </button>
        )}
      </div>

      <div className="relative">
        <input
          type="text"
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
          placeholder="タスクを検索..."
          className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
            ステータス
          </label>
          <select
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value as FilterOptions['status'])}
            className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            <option value="all">すべて</option>
            <option value="active">未完了</option>
            <option value="completed">完了</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
            優先度
          </label>
          <select
            value={filters.priority}
            onChange={(e) => onFilterChange('priority', e.target.value as Priority | 'all')}
            className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            <option value="all">すべて</option>
            {(Object.entries(priorityLabels) as [Priority, string][]).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
            カテゴリ
          </label>
          <select
            value={filters.category}
            onChange={(e) => onFilterChange('category', e.target.value)}
            className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            <option value="all">すべて</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
            並び替え
          </label>
          <select
            value={`${filters.sortBy}-${filters.sortOrder}`}
            onChange={(e) => {
              const [sortBy, sortOrder] = e.target.value.split('-') as [
                FilterOptions['sortBy'],
                FilterOptions['sortOrder']
              ];
              onFilterChange('sortBy', sortBy);
              onFilterChange('sortOrder', sortOrder);
            }}
            className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            <option value="createdAt-desc">作成日（新しい順）</option>
            <option value="createdAt-asc">作成日（古い順）</option>
            <option value="dueDate-asc">期限（近い順）</option>
            <option value="dueDate-desc">期限（遠い順）</option>
            <option value="priority-asc">優先度（高い順）</option>
            <option value="priority-desc">優先度（低い順）</option>
            <option value="title-asc">タイトル（A-Z）</option>
            <option value="title-desc">タイトル（Z-A）</option>
          </select>
        </div>
      </div>

      <div className="text-sm text-gray-500 dark:text-gray-400">
        {filteredCount} / {totalCount} タスクを表示
      </div>
    </div>
  );
}
