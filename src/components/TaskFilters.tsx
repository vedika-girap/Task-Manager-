import React from 'react';
import { Filter, CheckCircle, Circle, Clock } from 'lucide-react';

interface TaskFiltersProps {
  activeFilter: 'all' | 'pending' | 'completed';
  onFilterChange: (filter: 'all' | 'pending' | 'completed') => void;
}

export function TaskFilters({ activeFilter, onFilterChange }: TaskFiltersProps) {
  const filters = [
    { key: 'all' as const, label: 'All Tasks', icon: Filter },
    { key: 'pending' as const, label: 'Pending', icon: Clock },
    { key: 'completed' as const, label: 'Completed', icon: CheckCircle },
  ];

  return (
    <div className="flex space-x-2 mb-6">
      {filters.map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          onClick={() => onFilterChange(key)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            activeFilter === key
              ? 'bg-indigo-600 dark:bg-indigo-500 text-white shadow-sm'
              : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
          }`}
        >
          <Icon size={16} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}