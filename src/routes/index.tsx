import { getClient } from "#/lib/client";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  async loader() {
    return await getClient().getTodos();
  },
  component: App,
});

function App() {
  const todos = Route.useLoaderData();
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <div>
        {todos.map((todo) => (
          <div key={todo.id} className="flex justify-between w-[20rem]">
            {todo.title}{" "}
            <Link
              to="/detail/$id"
              params={{ id: todo.id }}
              className="font-bold"
            >
              open
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
