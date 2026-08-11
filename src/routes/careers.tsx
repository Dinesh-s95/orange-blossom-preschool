import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers | Orange Play School Bangalore" },
      { name: "description", content: "Our Teacher Training Academy trains early-years educators — including graduates from tribal villages we recruit, train and employ." },
      { property: "og:title", content: "Careers | Orange Play School Bangalore" },
      { property: "og:description", content: "Our Teacher Training Academy trains early-years educators — including graduates from tribal villages we recruit, train and employ." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell
      eyebrow="Work with us"
      title="Teach with us"
      intro="Our Teacher Training Academy trains early-years educators — including graduates from tribal villages we recruit, train and employ."
      cta={{ to: "/contact", label: "Apply or join a training batch" }}
    />
  );
}
