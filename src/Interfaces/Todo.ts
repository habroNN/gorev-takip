// Bir görevin (todo) veri yapısı
export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

// Filtre seçenekleri
export type TodoFilter = "all" | "active" | "completed";
