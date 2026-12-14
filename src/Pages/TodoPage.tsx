import { useEffect, useState } from "react";
import type { Todo, TodoFilter } from "../Interfaces/Todo";
import { loadTodos, saveTodos } from "../Utils/storage";
import TodoForm from "../Components/TodoForm";
import TodoList from "../Components/TodoList";

const filters: { key: TodoFilter; label: string }[] = [
  { key: "all", label: "Tümü" },
  { key: "active", label: "Aktif" },
  { key: "completed", label: "Tamamlanan" },
];

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>(() => loadTodos());
  const [filter, setFilter] = useState<TodoFilter>("all");

  // Her değişiklikte LocalStorage'a kaydet
  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  // EKLE
  const addTodo = (title: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  // GÜNCELLE (başlık)
  const updateTodo = (id: string, title: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));
  };

  // GÜNCELLE (tamamlandı durumu)
  const toggleTodo = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  // SİL
  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  // LİSTELE (filtreye göre)
  const visibleTodos = todos.filter((t) =>
    filter === "active" ? !t.completed : filter === "completed" ? t.completed : true
  );
  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-5 px-4 py-8">
      <TodoForm onAdd={addTodo} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-lg bg-slate-200 p-1">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-md px-3 py-1.5 text-sm ${
                filter === f.key ? "bg-white font-medium text-indigo-700 shadow" : "text-slate-600 hover:text-slate-800"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <span className="text-sm text-slate-500">
          Toplam {todos.length} görev · {activeCount} aktif
        </span>
      </div>

      <TodoList todos={visibleTodos} onToggle={toggleTodo} onUpdate={updateTodo} onDelete={deleteTodo} />
    </main>
  );
}
