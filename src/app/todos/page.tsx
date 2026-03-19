"use client"; // Required for useState/useEffect in Next.js App Router

import { useState, useEffect } from "react";

// --- Types ---
interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("myTasks");
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error("Failed to parse tasks", e);
      }
    }
  }, []);

  // Save data to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = () => {
    if (!inputValue.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setInputValue(""); // Clear input
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleAddTask();
    }
  };

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const remainingCount = tasks.filter((t) => !t.completed).length;

  // Security helper to prevent XSS when rendering task text
  const escapeHtml = (text: string) => {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 text-slate-700">
        <h1 className="text-2xl font-bold text-indigo-600 mb-6">📝 Task Tracker</h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add a new task..."
            className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={handleAddTask}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          >
            Add
          </button>
        </div>

        <ul className="space-y-2">
          {tasks.length === 0 ? (
            <li className="text-center text-slate-400 py-4 border-2 border-dashed border-slate-200 rounded-lg">
              No tasks yet. Add one above!
            </li>
          ) : (
            tasks.map((task) => (
              <li
                key={task.id}
                className={`flex items-center justify-between p-3 rounded-lg border border-slate-100 transition-all ${
                  task.completed ? "bg-slate-50" : "bg-white"
                }`}
              >
                <span
                  onClick={() => toggleTask(task.id)}
                  className="cursor-pointer flex-grow pr-4 select-none"
                >
                  {task.completed && <span className="text-slate-400">✓ </span>}
                  {escapeHtml(task.text)}
                </span>
                
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-slate-400 hover:text-red-500 p-2 rounded hover:bg-red-50 transition-colors"
                  aria-label="Delete task"
                >
                  ✕
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="mt-6 text-sm text-slate-500 text-right">
          {remainingCount} task{remainingCount !== 1 ? "s" : ""} remaining
        </div>
      </div>
    </div>
  );
}