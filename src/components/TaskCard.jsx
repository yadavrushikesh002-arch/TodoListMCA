import React from 'react';
import { Trash2, Edit2, CheckCircle, Circle, Calendar, Flag } from 'lucide-react';

export default function TaskCard({ task, onToggleStatus, onEdit, onDelete }) {
  const isCompleted = task.completed;

  // Format date nicely
  const formattedDate = task.dueDate 
    ? new Date(task.dueDate).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
      })
    : null;

  return (
    <div className={`
      group flex flex-col sm:flex-row gap-4 p-4 rounded-xl shadow-sm border transition-all duration-200
      ${isCompleted 
        ? 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 opacity-75' 
        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:shadow-md'
      }
    `}>
      <div className="flex-1 flex items-start gap-4">
        <button
          onClick={() => onToggleStatus(task.id)}
          className={`mt-1 flex-shrink-0 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-full
            ${isCompleted ? 'text-emerald-500 hover:text-emerald-600' : 'text-slate-400 hover:text-indigo-500 dark:text-slate-500 dark:hover:text-indigo-400'}
          `}
          aria-label={isCompleted ? "Mark as pending" : "Mark as completed"}
        >
          {isCompleted ? <CheckCircle size={24} /> : <Circle size={24} />}
        </button>

        <div className="flex flex-col flex-1 min-w-0">
          <h3 className={`text-lg font-medium truncate transition-all duration-200
            ${isCompleted ? 'text-slate-500 dark:text-slate-400 line-through' : 'text-slate-900 dark:text-slate-100'}
          `}>
            {task.title}
          </h3>
          
          <div className="flex flex-wrap gap-3 mt-2 text-sm">
            {/* Priority Badge */}
            <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full border
              ${task.priority === 'High' ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20' : ''}
              ${task.priority === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20' : ''}
              ${task.priority === 'Low' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' : ''}
            `}>
              <Flag size={12} />
              <span>{task.priority}</span>
            </div>

            {/* Due Date Badge */}
            {formattedDate && (
              <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700/50 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700">
                <Calendar size={12} />
                <span>{formattedDate}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex sm:flex-col items-center justify-end gap-2 sm:gap-3 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 border-t sm:border-t-0 border-slate-100 dark:border-slate-700 pt-3 sm:pt-0">
        <button
          onClick={() => onEdit(task)}
          className="p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label="Edit task"
        >
          <Edit2 size={18} />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-rose-500"
          aria-label="Delete task"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
