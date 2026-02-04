import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import "@/styles/globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-calc",
});

export const metadata: Metadata = {
  title: "Live Shopping Calculator",
  description:
    "Predict your next live shopping success. Interactive calculator for Australian ecommerce to forecast revenue, costs, and profit margins.",
  openGraph: {
    title: "Live Shopping Calculator",
    description:
      "Predict your next live shopping success. Interactive calculator for Australian ecommerce to forecast revenue, costs, and profit margins.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={nunito.variable} suppressHydrationWarning>
        <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
      </body>
    </html>
  );
}
