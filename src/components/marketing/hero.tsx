import { ArrowRight, FileText, Shield, Zap } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: FileText,
    title: "Structured docs",
    description: "Organize releases, splits, and rights in one workspace.",
  },
  {
    icon: Shield,
    title: "Label-ready",
    description: "Professional templates built for music industry workflows.",
  },
  {
    icon: Zap,
    title: "AI-assisted",
    description: "Draft and refine documentation faster — coming soon.",
  },
];

export function Hero() {
  return (
  <>
    <section className="mx-auto max-w-6xl px-6 pb-24 pt-20 md:pt-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-4 text-sm font-medium text-muted-foreground">
          Music industry documentation, reimagined
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl md:leading-[1.1]">
          Document your music business with clarity
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          {siteConfig.description} Built for artists, managers, and labels who
          need precision without the paperwork chaos.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/dashboard" size="lg">
            Open dashboard
            <ArrowRight className="size-4" />
          </Button>
          <Button href="/login" variant="secondary" size="lg">
            Sign in
          </Button>
        </div>
      </div>

      <div
        id="features"
        className="mt-24 grid gap-6 md:grid-cols-3"
      >
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-xl border border-border bg-background p-6 transition-shadow hover:shadow-sm"
          >
            <feature.icon
              className="size-5 text-foreground"
              strokeWidth={1.75}
            />
            <h3 className="mt-4 text-sm font-semibold text-foreground">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>

    <section
      id="pricing"
      className="border-y border-border bg-muted/30 py-20"
    >
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h2 className="text-2xl font-semibold tracking-tight">Simple pricing</h2>
        <p className="mt-2 text-muted-foreground">
          Plans and billing will be added in a future release.
        </p>
      </div>
    </section>

    <section id="about" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight">
          Built for modern music teams
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          MusicDocs AI is in early foundation. This preview includes layout,
          navigation, and UI only — no authentication or document processing
          yet.
        </p>
      </div>
    </section>
  </>
  );
}
