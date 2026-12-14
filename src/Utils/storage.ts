import type { Todo } from "../Interfaces/Todo";

const STORAGE_KEY = "gorev-takip-todos";

// LocalStorage'dan görevleri okur
export function loadTodos(): Todo[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? (JSON.parse(data) as Todo[]) : [];
  } catch {
    return [];
  }
}

// Görevleri LocalStorage'a kaydeder
export function saveTodos(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}
