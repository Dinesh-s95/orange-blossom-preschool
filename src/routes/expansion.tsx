import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/expansion")({
  head: () => ({
    meta: [
      { title: "Expansion | Orange Play School Bangalore" },
      { name: "description", content: "We started in 2016 with thirty children. We are building the systems that let a school hold its quality while it grows." },
      { property: "og:title", content: "Expansion | Orange Play School Bangalore" },
      { property: "og:description", content: "We started in 2016 with thirty children. We are building the systems that let a school hold its quality while it grows." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell
      eyebrow="The group"
      title="From one classroom to a hundred"
      intro="We started in 2016 with thirty children. We are building the systems that let a school hold its quality while it grows."
      cta={{ to: "/contact", label: "Talk to us about partnering" }}
    />
  );
}
