import React, { useState } from 'react';
import { Check, Trash2, Edit2, X, CheckSquare, Square } from 'lucide-react';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);

  const handleSaveEdit = () => {
    if (!editText.trim()) return;
    onUpdate(todo.id, { title: editText.trim(), completed: todo.completed });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditText(todo.title);
    setIsEditing(false);
  };

  return (
    <div className={`flex items-center justify-between p-4 rounded-xl border transition ${
      todo.completed ? 'bg-slate-800/50 border-slate-800 text-slate-400' : 'bg-slate-800 border-slate-700 text-slate-100'
    }`}>
      <div className="flex items-center gap-3 flex-1 min-w-0 mr-3">
        <button
          onClick={() => onToggle(todo)}
          className="text-slate-400 hover:text-indigo-400 transition focus:outline-none"
          title={todo.completed ? "Mark as pending" : "Mark as completed"}
        >
          {todo.completed ? (
            <CheckSquare className="w-6 h-6 text-emerald-400" />
          ) : (
            <Square className="w-6 h-6 text-slate-400 hover:text-indigo-400" />
          )}
        </button>

        {isEditing ? (
          <div className="flex-1 flex items-center gap-2">
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="flex-1 bg-slate-900 border border-indigo-500 text-slate-100 rounded px-3 py-1 text-sm focus:outline-none"
              autoFocus
            />
            <button
              onClick={handleSaveEdit}
              className="p-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded transition"
              title="Save"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              onClick={handleCancelEdit}
              className="p-1.5 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded transition"
              title="Cancel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <span className={`text-base font-medium truncate ${
            todo.completed ? 'line-through text-slate-500' : 'text-slate-100'
          }`}>
            {todo.title}
          </span>
        )}
      </div>

      {!isEditing && (
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-slate-700/50 rounded-lg transition"
            title="Edit task"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-700/50 rounded-lg transition"
            title="Delete task"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
