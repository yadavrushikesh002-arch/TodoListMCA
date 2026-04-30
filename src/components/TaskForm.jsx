import React, { useState, useEffect } from 'react';
import { Plus, X, Calendar, Flag } from 'lucide-react';

export default function TaskForm({ onSubmit, initialData = null, onCancel = null }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');

  // Populate form if editing
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setPriority(initialData.priority || 'Medium');
      setDueDate(initialData.dueDate || '');
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      priority,
      dueDate: dueDate || null,
    });

    if (!initialData) {
      // Reset form if it was a new task
      setTitle('');
      setPriority('Medium');
      setDueDate('');
    }
  };

  const isEditing = !!initialData;

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 mb-6 transition-colors duration-200">
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 placeholder-slate-400 text-lg transition-colors duration-200"
          autoFocus={!isEditing}
        />
        
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div className="flex gap-4 w-full sm:w-auto">
            {/* Priority Selection */}
            <div className="relative flex-1 sm:flex-none">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Flag size={16} className={`
                  ${priority === 'High' ? 'text-rose-500' : ''}
                  ${priority === 'Medium' ? 'text-amber-500' : ''}
                  ${priority === 'Low' ? 'text-emerald-500' : ''}
                `} />
              </div>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full pl-9 pr-8 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 appearance-none text-sm transition-colors duration-200 cursor-pointer"
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>
            </div>

            {/* Due Date Selection */}
            <div className="relative flex-1 sm:flex-none">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar size={16} className="text-slate-400" />
              </div>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 text-sm transition-colors duration-200 cursor-pointer"
              />
            </div>
          </div>

          <div className="flex gap-2 w-full sm:w-auto justify-end mt-2 sm:mt-0">
            {isEditing && onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="flex items-center gap-1 px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-lg transition-colors duration-200 text-sm font-medium"
              >
                <X size={16} />
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={!title.trim()}
              className="flex items-center justify-center gap-1 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors duration-200 text-sm font-medium shadow-sm shadow-indigo-500/30 w-full sm:w-auto"
            >
              {isEditing ? (
                <>
                  <CheckSquare size={16} />
                  Save Changes
                </>
              ) : (
                <>
                  <Plus size={16} />
                  Add Task
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
