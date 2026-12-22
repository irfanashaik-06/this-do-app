import { useEffect, useState } from 'react';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadTasks() {
      try {
        setError('');
        const response = await fetch(`${API_URL}/api/tasks`);
        if (!response.ok) {
          throw new Error('Could not load tasks.');
        }
        const data = await response.json();
        setTasks(data);
      } catch {
        setError('Could not connect to the backend. Please make sure the server is running.');
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, []);

  async function handleAddTask(e) {
    e.preventDefault();
    const trimmed = title.trim();

    if (!trimmed) {
      setError('Please enter a task before adding.');
      return;
    }

    try {
      setError('');
      const response = await fetch(`${API_URL}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: trimmed }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Could not add task.');
        return;
      }

      setTasks((prev) => [data, ...prev]);
      setTitle('');
    } catch {
      setError('Could not connect to the backend. Please make sure the server is running.');
    }
  }

  async function handleToggleTask(id) {
    try {
      setError('');
      const response = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: 'PATCH',
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Could not update task.');
        return;
      }

      setTasks((prev) =>
        prev.map((task) => (task._id === id ? data : task))
      );
    } catch {
      setError('Could not connect to the backend. Please make sure the server is running.');
    }
  }

  async function handleDeleteTask(id) {
    try {
      setError('');
      const response = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Could not delete task.');
        return;
      }

      setTasks((prev) => prev.filter((task) => task._id !== id));
    } catch {
      setError('Could not connect to the backend. Please make sure the server is running.');
    }
  }

  return (
    <main className="app">
      <h1>My To-Do List</h1>

      <form className="task-form" onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-label="New task"
        />
        <button type="submit">Add</button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p className="status-message">Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p className="empty-message">Nothing to do. Add your first task!</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task._id} className="task-item">
              <label className="task-label">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task._id)}
                />
                <span className={task.completed ? 'task-title done' : 'task-title'}>
                  {task.title}
                </span>
              </label>
              <button
                type="button"
                className="delete-btn"
                onClick={() => handleDeleteTask(task._id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;
