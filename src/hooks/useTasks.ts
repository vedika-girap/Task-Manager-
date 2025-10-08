import { useState, useEffect } from 'react';
import { Task } from '../types/Task';
import { TaskAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    // Only load tasks when we have an authenticated user
    if (user) {
      loadTasks();
    } else {
      setLoading(false);
      setTasks([]); // Clear tasks when user logs out
    }
  }, [user]); // Reload tasks when user changes

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedTasks = await TaskAPI.getAllTasks();
      setTasks(fetchedTasks);
    } catch (err: any) {
      if (err.message.includes('Unauthorized') || err.message.includes('must be logged in')) {
        setError('Please log in to view your tasks.');
      } else {
        setError('Failed to load tasks. Please check if the server is running.');
      }
      console.error('Error loading tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (task: Omit<Task, '_id' | 'createdAt'>) => {
    try {
      const newTask = await TaskAPI.createTask(task);
      setTasks(prev => [newTask, ...prev]);
    } catch (err) {
      setError('Failed to create task');
      console.error('Error creating task:', err);
    }
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    try {
      const updatedTask = await TaskAPI.updateTask(id, updates);
      setTasks(prev => prev.map(task => 
        task._id === id ? updatedTask : task
      ));
    } catch (err) {
      setError('Failed to update task');
      console.error('Error updating task:', err);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await TaskAPI.deleteTask(id);
      setTasks(prev => prev.filter(task => task._id !== id));
    } catch (err) {
      setError('Failed to delete task');
      console.error('Error deleting task:', err);
    }
  };

  const toggleTask = async (id: string) => {
    const task = tasks.find(t => t._id === id);
    if (task) {
      await updateTask(id, { completed: !task.completed });
    }
  };

  return {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    refetch: loadTasks,
  };
}