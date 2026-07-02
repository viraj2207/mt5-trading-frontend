import { createFileRoute } from "@tanstack/react-router";
import { Builder } from "./_app.strategies.new";

export const Route = createFileRoute("/_app/strategies/$id/edit")({
  head: () => ({ meta: [{ title: "Edit Strategy — Quantix" }] }),
  component: () => <Builder editing />,
});
