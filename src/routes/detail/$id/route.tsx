import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/detail/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <div>
        <Link to="/">Go back</Link>
        <Outlet />
      </div>
    </div>
  );
}
