import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/for-a-better-world")({
  head: () => ({
    meta: [
      { title: "For a Better World | Orange Play School Bangalore" },
      { name: "description", content: "Insulin sponsorship, school bags for unreached villages, trees with every campus, and teaching careers for tribal young women." },
      { property: "og:title", content: "For a Better World | Orange Play School Bangalore" },
      { property: "og:description", content: "Insulin sponsorship, school bags for unreached villages, trees with every campus, and teaching careers for tribal young women." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell
      eyebrow="Impact"
      title="What we do beyond the gate"
      intro="Insulin sponsorship, school bags for unreached villages, trees with every campus, and teaching careers for tribal young women."
      cta={{ to: "/contact", label: "Support a programme" }}
    />
  );
}
