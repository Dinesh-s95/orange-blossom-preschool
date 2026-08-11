import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/sambhavam")({
  head: () => ({
    meta: [
      { title: "Sambhavam | Orange Play School Bangalore" },
      { name: "description", content: "A different room, a different pace, and a differently trained teacher — alongside our mainstream campuses." },
      { property: "og:title", content: "Sambhavam | Orange Play School Bangalore" },
      { property: "og:description", content: "A different room, a different pace, and a differently trained teacher — alongside our mainstream campuses." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell
      eyebrow="Special education"
      title="Sambhavam — special education, done seriously"
      intro="A different room, a different pace, and a differently trained teacher — alongside our mainstream campuses."
      cta={{ to: "/contact", label: "Request an assessment" }}
    />
  );
}
