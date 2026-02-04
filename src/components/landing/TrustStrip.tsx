import {
  ShoppingBag,
  Truck,
  Gem,
  Dumbbell,
  Heart,
} from "lucide-react";

const brands = [
  { name: "AusRetail", icon: ShoppingBag },
  { name: "SydneyShip", icon: Truck },
  { name: "MelbLux", icon: Gem },
  { name: "ActiveAU", icon: Dumbbell },
  { name: "PetLife", icon: Heart },
];

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-muted/30 py-8">
      <div className="container mx-auto px-4 lg:px-8">
        <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-6">
          Trusted by data-driven Aussie brands
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="flex items-center gap-2 text-lg font-bold text-muted-foreground"
            >
              <Icon className="h-6 w-6" />
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
