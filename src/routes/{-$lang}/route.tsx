import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";

// Optional language prefix: English pages at /, Vietnamese at /vi. Anything else (/xx/...) is not a page.
export const Route = createFileRoute("/{-$lang}")({
  beforeLoad: ({ params }) => {
    if (params.lang !== undefined && params.lang !== "vi") throw notFound();
  },
  component: Outlet,
});
