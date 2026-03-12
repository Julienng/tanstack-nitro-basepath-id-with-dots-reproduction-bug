import { getTodos, getTodoById } from "#/data/todos";
import type { Client } from "./client-type";

export class ServerClient implements Client {
  getTodos() {
    return getTodos();
  }

  getTodoById(id: string) {
    return getTodoById(id);
  }
}
