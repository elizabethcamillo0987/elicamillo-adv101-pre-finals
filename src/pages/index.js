"use client";
import { useState } from "react";

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex justify-center p-6">
      <div className="w-full max-w-2xl">
        <h1 className="text-5xl font-black text-center mb-10 text-indigo-400 drop-shadow-lg">
          TaskFlow
        </h1>
        <TodoApp />
      </div>
    </div>
  );
}

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("todo");
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  const filtered = todos.filter((t) => {
    const matchesSearch = t.text.toLowerCase().includes(search.toLowerCase());
    const matchesTab = tab === "todo" ? !t.done : t.done;
    return matchesSearch && matchesTab;
  });

  const addTodo = () => {
    if (!text.trim()) return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text,
        done: false,
      },
    ]);

    setText("");
  };

  const updateTodo = () => {
    setTodos(
      todos.map((t) => (t.id === editId ? { ...t, text } : t))
    );
    setEditId(null);
    setText("");
  };

  const removeTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  const toggle = (id) =>
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );

  const startEdit = (todo) => {
    setEditId(todo.id);
    setText(todo.text);
  };

  return (
    <div className="bg-slate-800 p-6 rounded-2xl shadow-xl border border-slate-700">

      {/* Search Bar */}
      <input
        className="w-full p-3 rounded-xl bg-slate-700 text-white outline-none border border-slate-600 mb-4 focus:ring-2 focus:ring-indigo-500"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        <button
          className={`px-4 py-2 rounded-xl font-semibold ${
            tab === "todo" ? "bg-indigo-500" : "bg-slate-700"
          }`}
          onClick={() => setTab("todo")}
        >
          To-Do
        </button>
        <button
          className={`px-4 py-2 rounded-xl font-semibold ${
            tab === "done" ? "bg-green-500" : "bg-slate-700"
          }`}
          onClick={() => setTab("done")}
        >
          Completed
        </button>
      </div>

      {/* Task Input */}
      <div className="flex gap-3 mb-6">
        <input
          className="flex-1 p-3 rounded-xl bg-slate-700 text-white outline-none border border-slate-600 focus:ring-2 focus:ring-indigo-500"
          placeholder="Write a task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          onClick={editId ? updateTodo : addTodo}
          className="bg-indigo-500 px-4 py-2 rounded-xl font-bold hover:bg-indigo-600 transition"
        >
          {editId ? "Save" : "Add"}
        </button>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {filtered.map((todo) => (
          <div
            key={todo.id}
            className="bg-slate-700 p-4 rounded-xl shadow flex items-center justify-between border border-slate-600"
          >
            <div
              onClick={() => toggle(todo.id)}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div
                className={`w-5 h-5 rounded-full border-2 ${
                  todo.done
                    ? "bg-green-400 border-green-400"
                    : "border-slate-300"
                }`}
              ></div>
              <span
                className={`text-lg ${
                  todo.done ? "line-through text-slate-400" : "text-white"
                }`}
              >
                {todo.text}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => startEdit(todo)}
                className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Edit
              </button>
              <button
                onClick={() => removeTodo(todo.id)}
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-slate-400 mt-6">
          No tasks found.
        </p>
      )}
    </div>
  );
}