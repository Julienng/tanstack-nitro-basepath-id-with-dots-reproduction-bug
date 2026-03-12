import type { Todo } from "#/data/todos";

export interface Client {
  getTodos(): Promise<Todo[]>;
  getTodoById(id: string): Promise<Todo | null>;
}
