"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function CTASection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section
      id="download"
      className="relative overflow-hidden py-20 lg:py-24 bg-primary text-primary-foreground"
    >
      <div className="absolute inset-0 bg-primary/90" />
      <div className="absolute -right-20 -top-20 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />
      <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl font-extrabold text-primary-foreground mb-4 lg:text-4xl">
          Ready to maximize your live shopping ROI?
        </h2>
        <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Download the full report including detailed breakdowns, industry
          benchmarks, and optimization strategies.
        </p>
        {submitted ? (
          <p className="text-primary-foreground/90 font-medium">
            Thanks! Check your email for the report.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center max-w-lg mx-auto"
          >
            <Input
              type="email"
              placeholder="Enter your work email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 min-w-0 h-11 rounded-full border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/60 focus-visible:ring-primary-foreground"
              required
            />
            <Button
              type="submit"
              size="lg"
              className="rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-bold shrink-0"
            >
              Download Report
            </Button>
          </form>
        )}
        <p className="text-sm text-primary-foreground/70 mt-4">
          Free for Australian Ecommerce Brands. No credit card required.
        </p>
      </div>
    </section>
  );
}
