import React, { useState, useEffect } from "react";
import "./TodoApp.css";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [date, setDate] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!text.trim()) return;
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      date: date || null,
    };
    setTasks([...tasks, newTask]);
    setText("");
    setDate("");
  };

  const toggle = (id) =>
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );

  const remove = (id) => setTasks(tasks.filter((task) => task.id !== id));

  const filtered =
    filter === "completed"
      ? tasks.filter((t) => t.completed)
      : filter === "pending"
      ? tasks.filter((t) => !t.completed)
      : tasks;

  return (
    <div className="container">
      <h1>📝 My Tasks</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Add new task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      <ul className="task-list">
        {filtered.map((task) => (
          <li key={task.id} className={task.completed ? "done" : ""}>
            <div className="task-left">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggle(task.id)}
              />
              <div className="task-text">
                <span>{task.text}</span>
                {task.date && (
                  <small>📅 {new Date(task.date).toLocaleDateString()}</small>
                )}
              </div>
            </div>
            <button onClick={() => remove(task.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
