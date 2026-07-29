import React, { useState, useEffect } from 'react';
import { getTodos, createTodo, updateTodo, deleteTodo } from './api/todoService';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import { CheckCircle2, ListTodo, AlertCircle, Loader2 } from 'lucide-react';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getTodos();
      setTodos(response.data);
    } catch (err) {
      console.error('Failed to fetch todos:', err);
      setError('Unable to connect to Django server. Please ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = async (title) => {
    try {
      const response = await createTodo({ title, completed: false });
      setTodos((prevTodos) => [response.data, ...prevTodos]);
    } catch (err) {
      console.error('Failed to create todo:', err);
      setError('Failed to create task. Please try again.');
    }
  };

  const handleToggleTodo = async (todo) => {
    try {
      const updatedTodo = { ...todo, completed: !todo.completed };
      const response = await updateTodo(todo.id, updatedTodo);
      setTodos((prevTodos) =>
        prevTodos.map((t) => (t.id === todo.id ? response.data : t))
      );
    } catch (err) {
      console.error('Failed to toggle todo:', err);
      setError('Failed to update task completion status.');
    }
  };

  const handleUpdateTodo = async (id, updatedData) => {
    try {
      const response = await updateTodo(id, updatedData);
      setTodos((prevTodos) =>
        prevTodos.map((t) => (t.id === id ? response.data : t))
      );
    } catch (err) {
      console.error('Failed to update todo:', err);
      setError('Failed to update task title.');
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await deleteTodo(id);
      setTodos((prevTodos) => prevTodos.filter((t) => t.id !== id));
    } catch (err) {
      console.error('Failed to delete todo:', err);
      setError('Failed to delete task.');
    }
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'pending') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const pendingCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-600/20 text-indigo-400 rounded-xl border border-indigo-500/30">
              <ListTodo className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Todo Master</h1>
              <p className="text-sm text-slate-400">Django REST API + React & Tailwind</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">Pending</span>
            <span className="text-2xl font-extrabold text-indigo-400">{pendingCount}</span>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 text-rose-300 rounded-xl flex items-center gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm flex-1">{error}</p>
            <button onClick={fetchTodos} className="text-xs bg-rose-600 hover:bg-rose-500 text-white px-3 py-1.5 rounded-lg transition font-medium">
              Retry
            </button>
          </div>
        )}

        {/* Input Form */}
        <TodoForm onAddTodo={handleAddTodo} />

        {/* Filter Tabs */}
        <div className="flex items-center justify-between gap-2 mb-6 p-1 bg-slate-800/80 rounded-xl border border-slate-700/80">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg transition flex items-center justify-center gap-2 ${
              filter === 'all' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>All</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${filter === 'all' ? 'bg-indigo-800/60 text-white' : 'bg-slate-700 text-slate-300'}`}>
              {todos.length}
            </span>
          </button>

          <button
            onClick={() => setFilter('pending')}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg transition flex items-center justify-center gap-2 ${
              filter === 'pending' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>Pending</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${filter === 'pending' ? 'bg-indigo-800/60 text-white' : 'bg-slate-700 text-slate-300'}`}>
              {pendingCount}
            </span>
          </button>

          <button
            onClick={() => setFilter('completed')}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg transition flex items-center justify-center gap-2 ${
              filter === 'completed' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>Completed</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${filter === 'completed' ? 'bg-indigo-800/60 text-white' : 'bg-slate-700 text-slate-300'}`}>
              {completedCount}
            </span>
          </button>
        </div>

        {/* Task List Content */}
        {loading ? (
          <div className="py-12 flex flex-col items-center justify-center text-slate-400 gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-400" />
            <p className="text-sm">Loading tasks from Django API...</p>
          </div>
        ) : filteredTodos.length === 0 ? (
          <div className="py-12 flex flex-col items-center justify-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
            <CheckCircle2 className="w-12 h-12 mb-3 text-slate-600" />
            <p className="text-base font-medium text-slate-400">No tasks found</p>
            <p className="text-xs text-slate-500 mt-1">
              {filter === 'all'
                ? 'Add a task above to get started.'
                : filter === 'pending'
                ? 'All caught up! No pending tasks.'
                : 'No completed tasks yet.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggleTodo}
                onDelete={handleDeleteTodo}
                onUpdate={handleUpdateTodo}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
