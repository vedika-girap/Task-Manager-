import React from 'react';
import { Task } from '../types/Task';
import { Calendar, Clock, Flag, Trash2, Check, Circle } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  const priorityColors = {
    High: 'text-red-600 dark:text-red-500 bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800',
    Medium: 'text-yellow-600 dark:text-yellow-500 bg-yellow-50 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-800',
    Low: 'text-green-600 dark:text-green-500 bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800',
  };

  const isOverdue = task.dueDate && new Date() > task.dueDate && !task.completed;

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border transition-all duration-200 hover:shadow-md ${
      task.completed ? 'opacity-75' : ''
    } ${isOverdue ? 'border-red-200 dark:border-red-800' : 'border-gray-200 dark:border-gray-700'}`}>
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <button
              onClick={() => onToggle(task._id!)}
              className={`mt-1 p-1 rounded-full transition-colors ${
                task.completed
                  ? 'text-green-600 dark:text-green-500 bg-green-50 dark:bg-green-900/30 hover:bg-green-100 dark:hover:bg-green-900/50'
                  : 'text-gray-400 dark:text-gray-500 hover:text-green-600 dark:hover:text-green-500 hover:bg-green-50 dark:hover:bg-green-900/30'
              }`}
            >
              {task.completed ? <Check size={18} /> : <Circle size={18} />}
            </button>
            
            <div className="flex-1 min-w-0">
              <h3 className={`font-semibold text-gray-900 dark:text-white ${
                task.completed ? 'line-through text-gray-500 dark:text-gray-400' : ''
              }`}>
                {task.title}
              </h3>
              
              {task.description && (
                <p className={`mt-1 text-sm ${
                  task.completed ? 'text-gray-400 dark:text-gray-500' : 'text-gray-600 dark:text-gray-300'
                }`}>
                  {task.description}
                </p>
              )}
              
              <div className="flex items-center space-x-4 mt-3">
                {task.dueDate && (
                  <div className={`flex items-center space-x-1 text-xs ${
                    isOverdue ? 'text-red-600 dark:text-red-500' : 'text-gray-500 dark:text-gray-400'
                  }`}>
                    <Calendar size={14} />
                    <span>
                      {task.dueDate.toLocaleDateString()}
                    </span>
                  </div>
                )}
                
                <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                  <Clock size={14} />
                  <span>
                    {task.createdAt.toLocaleDateString()}
                  </span>
                </div>
                
                {task.priority && (
                  <div className={`flex items-center space-x-1 text-xs px-2 py-1 rounded-full border ${
                    priorityColors[task.priority]
                  }`}>
                    <Flag size={12} />
                    <span>{task.priority}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <button
            onClick={() => onDelete(task._id!)}
            className="p-2 text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}