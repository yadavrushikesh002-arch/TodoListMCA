import React from 'react';
import TaskCard from './TaskCard';
import { ClipboardList } from 'lucide-react';

export default function TaskList({ tasks, onToggleStatus, onEdit, onDelete }) {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white dark:bg-slate-800 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 transition-colors duration-200">
        <div className="bg-slate-100 dark:bg-slate-700/50 p-4 rounded-full mb-4 text-slate-400 dark:text-slate-500">
          <ClipboardList size={48} />
        </div>
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">No tasks found</h3>
        <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          You don't have any tasks matching the current filters. Create a new task or adjust your search.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleStatus={onToggleStatus}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
