import { ClipboardList, Sliders, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "1. Input Metrics",
    description:
      "Enter your target viewership, conversion rates, and average order value based on historical data.",
  },
  {
    icon: Sliders,
    title: "2. Adjust Costs",
    description:
      "Factor in production expenses, marketing spend (CPLV), and COGS to see the real bottom line.",
  },
  {
    icon: BarChart3,
    title: "3. Forecast Profit",
    description:
      "Get an instant Go/No-Go verdict with detailed profitability analysis and scenario planning.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-16 lg:py-20 bg-background border-t border-border"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl font-extrabold text-foreground mb-3 lg:text-4xl">
            How it Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From audience estimation to profit realization in three simple
            steps.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-10 lg:gap-12 relative">
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-border via-primary/50 to-border z-0" />
          {steps.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-border bg-card shadow-lg mb-6 group-hover:border-primary/50 group-hover:scale-110 transition-all duration-300">
                <Icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
