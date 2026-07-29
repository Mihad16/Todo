import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const TodoForm = ({ onAddTodo }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTodo(title.trim());
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
      <input
        type="text"
        placeholder="Add a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-400 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
      />
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-5 py-3 rounded-lg flex items-center gap-2 transition focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <PlusCircle className="w-5 h-5" />
        <span>Add Task</span>
      </button>
    </form>
  );
};

export default TodoForm;
