import type { Todo } from "#/data/todos";
import type { Client } from "./client-type";

export class BrowserClient implements Client {
  async getTodos() {
    const response = await fetch("/subdir/api/proxy/todos");
    if (!response.ok) {
      return [];
    }
    return (await response.json()) as Todo[];
  }

  async getTodoById(id: string) {
    const response = await fetch(`/subdir/api/proxy/todos/${id}`);
    if (!response.ok) {
      return null;
    }
    return (await response.json()) as Todo;
  }
}
