import { getTodoById, getTodos } from "#/data/todos";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/proxy/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        console.log("API Proxy Route Params:", params);
        const { _splat } = params;

        if (!_splat) {
          return Response.json({ error: "No path provided" }, { status: 400 });
        }

        if (!_splat.startsWith("todos")) {
          return Response.json({ error: "Invalid path" }, { status: 400 });
        }

        if (_splat.includes("/")) {
          return Response.json(await getTodoById(_splat.split("/")[1]));
        }
        return Response.json(await getTodos());
      },
    },
  },
});
