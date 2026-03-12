import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/detail/$id/")({
  beforeLoad() {
    throw redirect({
      from: Route.fullPath,
      to: "./general",
    });
  },
});
