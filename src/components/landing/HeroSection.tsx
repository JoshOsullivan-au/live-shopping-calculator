import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-16 pb-12 lg:pt-24 lg:pb-20">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-72 h-72 bg-primary/10 dark:bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
        <Badge
          variant="secondary"
          className="mb-6 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-primary text-sm font-semibold"
        >
          <span className="relative mr-2 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          New: Australian Ecommerce Benchmarks 2024
        </Badge>
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground mb-4 max-w-4xl mx-auto leading-tight lg:text-6xl">
          Predict Your Next{" "}
          <span className="gradient-text">Live Shopping Success</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
          Stop guessing. Use our interactive model to forecast revenue, costs,
          and profit margins for your next live commerce event. Tailored for AU
          brands.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" className="rounded-full text-base font-bold shadow-lg">
            <Link href="#calculator" className="inline-flex items-center gap-2">
              Start Calculating
              <ArrowDown className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full text-base font-semibold">
            <Link href="#how-it-works">How it Works</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
