import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import FilterBar from './components/FilterBar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { useLocalStorage } from './hooks/useLocalStorage';

export default function App() {
  // Global State
  const [tasks, setTasks] = useLocalStorage('taskmaster_tasks', []);
  const [isDarkMode, setIsDarkMode] = useLocalStorage('taskmaster_theme', false);
  
  // Local UI State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All'); // 'All', 'Pending', 'Completed'
  const [sortBy, setSortBy] = useState('date-added-desc'); // 'date-added-desc', 'date-added-asc', 'due-date', 'priority'
  const [editingTask, setEditingTask] = useState(null);

  // Apply dark mode class to html element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Handlers
  const handleAddOrUpdateTask = (taskData) => {
    if (editingTask) {
      // Update existing
      setTasks(prev => prev.map(t => 
        t.id === editingTask.id ? { ...t, ...taskData } : t
      ));
      setEditingTask(null);
    } else {
      // Add new
      const newTask = {
        ...taskData,
        id: crypto.randomUUID(),
        completed: false,
        createdAt: Date.now()
      };
      setTasks(prev => [newTask, ...prev]);
    }
  };

  const handleToggleStatus = (id) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const handleDelete = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    // If we're editing the task we just deleted, cancel edit
    if (editingTask?.id === id) {
      setEditingTask(null);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    // Scroll to top where form is
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingTask(null);
  };

  // Filter and Sort Logic
  const filteredAndSortedTasks = useMemo(() => {
    let result = [...tasks];

    // 1. Filter by Search
    if (searchQuery.trim()) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(t => t.title.toLowerCase().includes(lowerQuery));
    }

    // 2. Filter by Status
    if (filterStatus === 'Pending') {
      result = result.filter(t => !t.completed);
    } else if (filterStatus === 'Completed') {
      result = result.filter(t => t.completed);
    }

    // 3. Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'date-added-desc':
          return b.createdAt - a.createdAt;
        case 'date-added-asc':
          return a.createdAt - b.createdAt;
        case 'due-date': {
          // Push items without due date to the bottom
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        }
        case 'priority': {
          const priorityWeight = { 'High': 3, 'Medium': 2, 'Low': 1 };
          return priorityWeight[b.priority] - priorityWeight[a.priority];
        }
        default:
          return 0;
      }
    });

    return result;
  }, [tasks, searchQuery, filterStatus, sortBy]);

  // Statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const progressPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            You've got {pendingTasks} pending tasks and {completedTasks} completed tasks.
          </p>
          
          {/* Progress Bar */}
          <div className="mt-4 flex items-center gap-4">
            <div className="flex-1 h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-500 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400 w-12 text-right">
              {progressPercentage}%
            </span>
          </div>
        </div>

        {/* Form Section */}
        <div className="mb-8">
          <TaskForm 
            onSubmit={handleAddOrUpdateTask} 
            initialData={editingTask} 
            onCancel={cancelEdit}
          />
        </div>

        {/* Filters Section */}
        <FilterBar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {/* List Section */}
        <div className="mt-8">
          <TaskList 
            tasks={filteredAndSortedTasks}
            onToggleStatus={handleToggleStatus}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>

      </main>
    </div>
  );
}
