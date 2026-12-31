import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  // Fetch all todos
  const fetchTodos = async () => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/todos`);

      if (!response.ok) {
        throw new Error("Failed to fetch todos");
      }

      const data = await response.json();
      setTodos(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Load todos when component mounts
  useEffect(() => {
    fetchTodos();
  }, []);

  // Add a new todo
  const addTodo = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      setSaving(true);
      setError("");

      const response = await fetch(`${API_URL}/todos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add todo");
      }

      const newTodo = await response.json();

      setTodos((prev) => [newTodo, ...prev]);

      setTitle("");
      setDescription("");

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Complete or undo a todo
  const toggleTodo = async (todo) => {
    try {
      setBusyId(todo.id);
      setError("");

      const response = await fetch(
        `${API_URL}/todos/${todo.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            completed: !todo.completed,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update todo");
      }

      const updatedTodo = await response.json();

      setTodos((prev) =>
        prev.map((item) =>
          item.id === todo.id ? updatedTodo : item
        )
      );

    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  // Delete a todo
  const deleteTodo = async (id) => {
    try {
      setBusyId(id);
      setError("");

      const response = await fetch(
        `${API_URL}/todos/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete todo");
      }

      setTodos((prev) =>
        prev.filter((todo) => todo.id !== id)
      );

    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  const pendingCount = todos.length - completedCount;

  return (
    <div className="app">

      <header className="header">
        <div className="logo">
          <span className="logo-icon">✓</span>
          TaskFlow
        </div>

        <span className="header-text">
          Stay organized. Get things done.
        </span>
      </header>

      <main className="container">

        <section className="welcome">
          <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>

          <h1>My Tasks</h1>

          <p className="subtitle">
            Organize your day, one task at a time.
          </p>
        </section>

        {/* Statistics */}

        <section className="stats">

          <div className="stat-card">
            <span>Total Tasks</span>
            <h2>{todos.length}</h2>
          </div>

          <div className="stat-card">
            <span>Pending</span>
            <h2>{pendingCount}</h2>
          </div>

          <div className="stat-card">
            <span>Completed</span>
            <h2>{completedCount}</h2>
          </div>

        </section>

        {/* Add Todo Form */}

        <section className="form-card">

          <h2>Add a new task</h2>

          <form onSubmit={addTodo}>

            <input
              type="text"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={200}
              required
            />

            <textarea
              placeholder="Add a description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="3"
            />

            <button
              type="submit"
              className="add-btn"
              disabled={saving || !title.trim()}
            >
              {saving ? "Adding..." : "+ Add Task"}
            </button>

          </form>

        </section>

        {/* Error Message */}

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        {/* Todo List */}

        <section className="todo-section">

          <div className="section-heading">
            <h2>Your Tasks</h2>
            <span>{todos.length} tasks</span>
          </div>

          {loading ? (
            <p className="message">Loading tasks...</p>
          ) : todos.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">✓</div>
              <h3>No tasks yet</h3>
              <p>Add your first task to get started!</p>
            </div>
          ) : (

            <div className="todo-list">

              {todos.map((todo) => (

                <div
                  className={`todo-card ${
                    todo.completed ? "completed" : ""
                  }`}
                  key={todo.id}
                >

                  <button
                    className={`check-btn ${
                      todo.completed ? "checked" : ""
                    }`}
                    onClick={() => toggleTodo(todo)}
                    disabled={busyId === todo.id}
                    aria-label={
                      todo.completed
                        ? "Mark as incomplete"
                        : "Mark as complete"
                    }
                  >
                    {todo.completed ? "✓" : ""}
                  </button>

                  <div className="todo-content">

                    <h3>{todo.title}</h3>

                    {todo.description && (
                      <p>{todo.description}</p>
                    )}

                    <small>
                      {new Date(
                        todo.created_at
                      ).toLocaleString()}
                    </small>

                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTodo(todo.id)}
                    disabled={busyId === todo.id}
                  >
                    {busyId === todo.id ? "..." : "Delete"}
                  </button>

                </div>

              ))}

            </div>

          )}

        </section>

      </main>

      <footer>
        Made with React, FastAPI and PostgreSQL
      </footer>

    </div>
  );
}

export default App;