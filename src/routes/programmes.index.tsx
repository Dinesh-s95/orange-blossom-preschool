import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/programmes/")({
  head: () => ({
    meta: [
      { title: "Programmes | Orange Play School Bangalore" },
      { name: "description", content: "Every Orange programme has its own room, its own adult-to-child ratio, and its own daily rhythm. Explore each one to find the right fit for your child." },
      { property: "og:title", content: "Programmes | Orange Play School Bangalore" },
      { property: "og:description", content: "Every Orange programme has its own room, its own adult-to-child ratio, and its own daily rhythm. Explore each one to find the right fit for your child." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell
      eyebrow="Our programmes"
      title="Six programmes from six months to six years"
      intro="Every Orange programme has its own room, its own adult-to-child ratio, and its own daily rhythm. Explore each one to find the right fit for your child."
      cta={{ to: "/contact", label: "Enquire about a programme" }}
    />
  );
}
