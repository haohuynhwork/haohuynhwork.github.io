import { createFileRoute, notFound } from "@tanstack/react-router";

// Dev-only: always throws so the root errorComponent (PageError) can be previewed at /crash.
// In production builds it is a plain 404.
export const Route = createFileRoute("/{-$lang}/crash")({
  loader: () => {
    if (!import.meta.env.DEV) throw notFound();
    throw new Error("Simulated crash");
  },
});
