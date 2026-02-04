import Link from "next/link";
import { Calculator } from "lucide-react";

export function LandingFooter() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="container mx-auto px-4 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-bold text-lg text-foreground hover:opacity-90"
          >
            <Calculator className="h-5 w-5 text-primary" />
            LiveCalc.io
          </Link>
          <p className="text-sm text-muted-foreground mt-1">
            © 2024 LiveCalc.io - Empowering Australian Ecommerce.
          </p>
        </div>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <Link href="#" className="hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            Terms of Service
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            Contact Support
          </Link>
        </div>
      </div>
    </footer>
  );
}
