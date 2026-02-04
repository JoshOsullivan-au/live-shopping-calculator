import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function CaseStudiesSection() {
  return (
    <section
      id="case-studies"
      className="py-16 lg:py-20 bg-muted/30 border-t border-border"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl font-extrabold text-foreground mb-4 text-center lg:text-4xl">
          Case Studies
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-10">
          Real results from Australian brands using the calculator to plan live
          shopping events.
        </p>
        <Card className="max-w-2xl mx-auto border-dashed">
          <CardHeader>
            <h3 className="text-lg font-semibold text-muted-foreground">
              Coming soon
            </h3>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              We are gathering case studies from ecommerce teams. Check back
              soon for benchmarks and success stories.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
