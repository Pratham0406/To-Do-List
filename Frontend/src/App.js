// src/App.js
// src/App.js
import React, { useState, useEffect } from "react";

const API_BASE_URL = "http://localhost:8080/api/todos";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch tasks on mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_BASE_URL);
      if (!res.ok) throw new Error("Failed to fetch todos");
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async () => {
    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    setError(null);
    try {
      const res = await fetch(API_BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taskName: trimmedInput, done: false }),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error("Failed to add todo: " + text);
      }
      const newTodo = await res.json();
      setTodos((prev) => [...prev, newTodo]);
      setInput("");
    } catch (err) {
      setError(err.message || "Unknown error");
    }
  };

  const toggleStatus = async (taskId, currentStatus) => {
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/${taskId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: !currentStatus }),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error("Failed to update status: " + text);
      }
      const updatedTask = await res.json();
      setTodos((prev) =>
        prev.map((todo) => (todo.taskId === taskId ? updatedTask : todo))
      );
    } catch (err) {
      setError(err.message || "Unknown error");
    }
  };

  const deleteTodo = async (taskId) => {
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/${taskId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error("Failed to delete todo: " + text);
      }
      setTodos((prev) => prev.filter((todo) => todo.taskId !== taskId));
    } catch (err) {
      setError(err.message || "Unknown error");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  return (
    <div style={styles.container}>
      <h1>Todo List</h1>
      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          aria-label="New task"
          style={styles.input}
        />
        <button onClick={addTodo} style={styles.addButton}>
          Add
        </button>
      </div>

      {loading && <p>Loading tasks...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {!loading && todos.length === 0 && <p>No tasks found. Start adding some!</p>}

      <ul style={styles.todoList}>
        {todos.map(({ taskId, taskName, done }) => (
          <li key={taskId} style={styles.todoItem}>
            <input
              type="checkbox"
              checked={done}
              onChange={() => toggleStatus(taskId, done)}
              aria-label={`Mark task ${taskName} as ${
                done ? "incomplete" : "complete"
              }`}
            />
            <span
              onClick={() => toggleStatus(taskId, done)}
              style={{
                ...styles.todoText,
                textDecoration: done ? "line-through" : "none",
                color: done ? "#999" : "#000",
                marginLeft: 8,
                cursor: "pointer",
                flexGrow: 1,
              }}
            >
              {taskName}
            </span>
            <button
              onClick={() => deleteTodo(taskId)}
              style={styles.deleteButton}
              aria-label={`Delete task ${taskName}`}
              title="Delete task"
            >
              &times;
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: 500,
    margin: "40px auto",
    padding: 20,
    border: "1px solid #ddd",
    borderRadius: 8,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
  },
  inputContainer: {
    display: "flex",
    marginBottom: 20,
  },
  input: {
    flexGrow: 1,
    padding: 10,
    fontSize: 16,
    borderRadius: 4,
    border: "1px solid #ccc",
  },
  addButton: {
    marginLeft: 10,
    padding: "10px 20px",
    fontSize: 16,
    borderRadius: 4,
    border: "none",
    backgroundColor: "#28a745",
    color: "white",
    cursor: "pointer",
    userSelect: "none",
  },
  todoList: {
    listStyle: "none",
    paddingLeft: 0,
  },
  todoItem: {
    display: "flex",
    alignItems: "center",
    padding: "10px 0",
    borderBottom: "1px solid #eee",
  },
  todoText: {
    fontSize: 18,
  },
  deleteButton: {
    background: "transparent",
    border: "none",
    fontSize: 20,
    color: "#cc0000",
    cursor: "pointer",
    marginLeft: 10,
    userSelect: "none",
  },
};

export default App;