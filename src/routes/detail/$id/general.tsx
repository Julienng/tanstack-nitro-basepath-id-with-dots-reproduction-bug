import { getClient } from "#/lib/client";
import { createFileRoute, notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/detail/$id/general")({
  component: RouteComponent,
  async loader({ params }) {
    const todo = await getClient().getTodoById(params.id);
    if (!todo) throw notFound();

    return todo;
  },
});

function RouteComponent() {
  const data = Route.useLoaderData();
  return (
    <div>
      <p className="font-bold">{data?.title}</p>
      <pre>
        <code>{JSON.stringify(data, null, 2)}</code>
      </pre>
    </div>
  );
}
