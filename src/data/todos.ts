export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

const todos: Todo[] = [
  { id: "Package.todos.Entity.1", title: "Learn TypeScript", completed: false },
  { id: "Package.todos.Entity.2", title: "Build a project", completed: false },
  { id: "Package.todos.Entity.3", title: "Write tests", completed: false },
];

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getTodos() {
  await wait(300);
  return todos;
}

export async function getTodoById(id: string) {
  await wait(100);
  return todos.find((todo) => todo.id === id) ?? null;
}
