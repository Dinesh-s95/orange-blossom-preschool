import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Policies | Orange Play School Bangalore" },
      { name: "description", content: "Our terms of use, privacy policy and campus policies." },
      { property: "og:title", content: "Terms & Policies | Orange Play School Bangalore" },
      { property: "og:description", content: "Our terms of use, privacy policy and campus policies." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Terms and policies"
      intro="Our terms of use, privacy policy and campus policies."
      
    />
  );
}
