import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { programmes } from "@/data/programmes";
import { ProgrammeEmblem } from "@/components/site/ProgrammeEmblem";

export const Route = createFileRoute("/programmes/$programmeId")({
  loader: ({ params }) => {
    const programme = programmes.find((p) => p.id === params.programmeId);
    if (!programme) throw notFound();
    return { programme };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Programme not found | Orange Play School" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { programme } = loaderData;
    const title = `${programme.name} (${programme.age}) | Orange Play School Bangalore`;
    return {
      meta: [
        { title },
        { name: "description", content: programme.line },
        { property: "og:title", content: title },
        { property: "og:description", content: programme.line },
      ],
    };
  },
  component: ProgrammePage,
});

function ProgrammePage() {
  const { programme } = Route.useLoaderData();

  return (
    <main className="section-pad">
      <div className="mx-auto max-w-3xl px-5">
        <Link
          to="/programmes"
          className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> All programmes
        </Link>
        <div className="mt-8">
          <ProgrammeEmblem emblem={programme.emblem} tint={programme.tint} size="lg" />
        </div>
        <p className="eyebrow mt-6 text-meadow">{programme.age}</p>
        <h1 className="display-lg mt-3">{programme.name}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{programme.line}</p>
        <Link
          to="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
        >
          Book a visit <ArrowRight className="size-4" />
        </Link>
        <div className="mt-10 rounded-[--radius-frame] border border-dashed border-border bg-card p-8 text-sm text-muted-foreground">
          Full programme detail — daily rhythm, ratios, curriculum and fees — will be added once the
          design for this page is finalised.
        </div>
      </div>
    </main>
  );
}
