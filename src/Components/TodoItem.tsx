import { useState } from "react";
import type { Todo } from "../Interfaces/Todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}

// Tek bir görev satırı: GÜNCELLE ve SİL işlemleri burada yapılır
export default function TodoItem({ todo, onToggle, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  const save = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onUpdate(todo.id, trimmed);
    setIsEditing(false);
  };

  const cancel = () => {
    setDraft(todo.title);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm(`"${todo.title}" görevi silinsin mi?`)) {
      onDelete(todo.id);
    }
  };

  return (
    <li className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="h-5 w-5 cursor-pointer accent-indigo-600"
        aria-label="Tamamlandı olarak işaretle"
      />

      {isEditing ? (
        <input
          type="text"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") cancel();
          }}
          className="flex-1 rounded-md border border-indigo-400 px-2 py-1 text-slate-800 outline-none focus:ring-2 focus:ring-indigo-200"
        />
      ) : (
        <div className="flex-1">
          <p className={todo.completed ? "text-slate-400 line-through" : "text-slate-800"}>
            {todo.title}
          </p>
          <p className="text-xs text-slate-400">
            {new Date(todo.createdAt).toLocaleString("tr-TR")}
          </p>
        </div>
      )}

      {isEditing ? (
        <div className="flex gap-2">
          <button onClick={save} className="rounded-md bg-emerald-600 px-3 py-1.5 text-sm text-white hover:bg-emerald-700">
            Kaydet
          </button>
          <button onClick={cancel} className="rounded-md bg-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-300">
            İptal
          </button>
        </div>
      ) : (
        <div className="flex gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="rounded-md bg-amber-500 px-3 py-1.5 text-sm text-white hover:bg-amber-600"
          >
            Güncelle
          </button>
          <button onClick={handleDelete} className="rounded-md bg-rose-600 px-3 py-1.5 text-sm text-white hover:bg-rose-700">
            Sil
          </button>
        </div>
      )}
    </li>
  );
}
