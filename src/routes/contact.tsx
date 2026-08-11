import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Orange Play School Bangalore" },
      { name: "description", content: "Campus details, directions and enquiries. Visits run on weekdays through the school day, so you see a real classroom rather than an empty one." },
      { property: "og:title", content: "Contact | Orange Play School Bangalore" },
      { property: "og:description", content: "Campus details, directions and enquiries. Visits run on weekdays through the school day, so you see a real classroom rather than an empty one." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell
      eyebrow="Visit us"
      title="Come see where your child\u2019s day begins"
      intro="Campus details, directions and enquiries. Visits run on weekdays through the school day, so you see a real classroom rather than an empty one."
      
    />
  );
}
