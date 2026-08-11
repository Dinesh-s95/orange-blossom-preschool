import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal | Orange Play School Bangalore" },
      { name: "description", content: "Parenting notes, campus stories and our expansion journal." },
      { property: "og:title", content: "Journal | Orange Play School Bangalore" },
      { property: "og:description", content: "Parenting notes, campus stories and our expansion journal." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell
      eyebrow="Reading"
      title="Notes from Orange"
      intro="Parenting notes, campus stories and our expansion journal."
      
    />
  );
}
