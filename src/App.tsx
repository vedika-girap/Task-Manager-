import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TaskStats } from './components/TaskStats';
import { TaskFilters } from './components/TaskFilters';
import { TaskCard } from './components/TaskCard';
import { AddTaskForm } from './components/AddTaskForm';
import { EmptyState } from './components/EmptyState';
import { LoginForm } from './components/LoginForm';
import { RegisterForm } from './components/RegisterForm';
import { useTasks } from './hooks/useTasks';
import { useAuth } from './context/AuthContext';
import { Loader2, Plus, AlertCircle, RefreshCw } from 'lucide-react';

function App() {
  const { tasks, loading, error, addTask, deleteTask, toggleTask, refetch } = useTasks();
  const { user, loading: authLoading } = useAuth();
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  // Always show register by default for new users
  const [showRegister, setShowRegister] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode ? JSON.parse(savedMode) : false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const filteredTasks = tasks.filter(task => {
    if (activeFilter === 'pending') return !task.completed;
    if (activeFilter === 'completed') return task.completed;
    return true;
  });

  const handleAddTask = (taskData: any) => {
    addTask(taskData);
    setShowAddForm(false);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Connection Error</h3>
            <p className="text-gray-500 mb-4 max-w-md">{error}</p>
            <button
              onClick={refetch}
              className="inline-flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <RefreshCw size={16} />
              <span>Retry</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
        <div className="flex items-center justify-center h-96">
          <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
            <Loader2 className="w-6 h-6 animate-spin" />
            <span>Loading your tasks...</span>
          </div>
        </div>
      </div>
    );
  }

    if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="flex items-center justify-center h-screen">
          <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
            <Loader2 className="w-6 h-6 animate-spin" />
            <span>Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return showRegister ? (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <RegisterForm />
        <div className="text-center mt-4">
          <button
            onClick={() => {
              setShowRegister(false);
              localStorage.setItem('lastAuthPage', 'login');
            }}
            className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300"
          >
            Already have an account? Sign in
          </button>
        </div>
      </div>
    ) : (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <LoginForm />
        <div className="text-center mt-4">
          <button
            onClick={() => {
              setShowRegister(true);
              localStorage.setItem('lastAuthPage', 'register');
            }}
            className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300"
          >
            Need an account? Sign up
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} user={user} />
        
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <TaskStats tasks={tasks} />
          
          <div className="mb-6">
            {showAddForm ? (
              <AddTaskForm onAddTask={handleAddTask} />
            ) : (
              <button
                onClick={() => setShowAddForm(true)}
                className="w-full p-4 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl text-gray-500 dark:text-gray-400 hover:border-indigo-300 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors group bg-white dark:bg-gray-800"
              >
                <div className="flex items-center justify-center space-x-2">
                  <Plus size={20} className="group-hover:scale-110 transition-transform" />
                  <span className="font-medium">Add New Task</span>
                </div>
              </button>
            )}
          </div>        <TaskFilters activeFilter={activeFilter} onFilterChange={setActiveFilter} />

        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <EmptyState onAddTask={() => setShowAddForm(true)} />
          ) : (
            filteredTasks.map(task => (
              <TaskCard
                key={task._id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default App;