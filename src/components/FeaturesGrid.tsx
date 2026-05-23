import {
  Droplets,
  UtensilsCrossed,
  Trophy,
  Brain,
  Sparkles,
  Heart,
} from "lucide-react";

const features = [
  {
    icon: Droplets,
    title: "River Stewardship Log",
    description:
      "Track daily healthy choices and watch your child's virtual River of Life transform from sticky to sparkling.",
    color: "text-river-blue",
    bg: "bg-river-blue/10",
  },
  {
    icon: UtensilsCrossed,
    title: "Sensory Recipe Explorer",
    description:
      "Find recipes filtered by texture, color, and temperature — designed for sensory-sensitive eaters.",
    color: "text-leaf-green",
    bg: "bg-leaf-green/10",
  },
  {
    icon: Trophy,
    title: "Digital Badges & Rewards",
    description:
      "Unlock fun achievements as your child tries new foods and builds healthy habits day by day.",
    color: "text-warm-orange",
    bg: "bg-warm-orange/10",
  },
  {
    icon: Brain,
    title: "Food Education Cards",
    description:
      "Kid-friendly 'Did You Know?' facts that reduce food anxiety through gentle, playful education.",
    color: "text-soft-purple",
    bg: "bg-soft-purple/10",
  },
  {
    icon: Sparkles,
    title: "Zero Setup Required",
    description:
      "No accounts, no downloads. Everything works instantly in your browser and saves progress locally.",
    color: "text-sparkling",
    bg: "bg-sparkling/10",
  },
  {
    icon: Heart,
    title: "Parent-Friendly Design",
    description:
      "Built for exhausted parents who need quick wins. Simple, encouraging, and backed by behavioral science.",
    color: "text-red-400",
    bg: "bg-red-50",
  },
];

export function FeaturesGrid() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-river-light/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Tools That Make Nutrition{" "}
            <span className="text-sparkling">Click</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Every feature is designed around one goal: making healthy eating feel
            like an exciting adventure, not a chore.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-river-light transition-all"
            >
              <div
                className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}
              >
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
