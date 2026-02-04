"use client";

import Link from "next/link";
import { Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "#how-it-works", label: "How it Works" },
  { href: "#calculator", label: "Calculator" },
  { href: "#case-studies", label: "Case Studies" },
];

export function LandingNav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md">
      <nav className="container mx-auto flex h-14 items-center justify-between px-4 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-foreground hover:opacity-90"
          aria-label="LiveCalc.io home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Calculator className="h-5 w-5" />
          </span>
          <span className="font-bold text-lg leading-tight">
            LiveCalc<span className="text-primary">.io</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="hover:text-primary transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm" className="hidden sm:inline-flex rounded-full">
            <Link href="#download">Get Report</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}
