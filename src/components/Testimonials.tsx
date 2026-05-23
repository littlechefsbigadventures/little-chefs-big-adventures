import { Waves, ArrowDownToLine, Fish } from "lucide-react";

const adventures = [
  {
    icon: Waves,
    title: "The River of Life",
    body: "Learning how wholesome choices keep our internal stream sparkling, clear, and moving beautifully.",
    gradient: "from-river-blue to-sparkling",
    bg: "bg-river-blue/10",
    iconColor: "text-river-blue",
  },
  {
    icon: ArrowDownToLine,
    title: "The Throat Chute",
    body: "An imaginative, pressure-free way for children to understand swallowing, digestion, and body mechanics.",
    gradient: "from-sparkling to-leaf-green",
    bg: "bg-sparkling/10",
    iconColor: "text-sparkling",
  },
  {
    icon: Fish,
    title: "The Nutrient Fishermen",
    body: "Empowering kids to discover how their bodies gather premium energy and strength from real, whole foods.",
    gradient: "from-leaf-green to-warm-orange",
    bg: "bg-leaf-green/10",
    iconColor: "text-leaf-green",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-river-light/10 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Discover the{" "}
            <span className="bg-gradient-to-r from-river-blue to-sparkling bg-clip-text text-transparent">
              Adventure
            </span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Every concept in &ldquo;The River Inside Tommy&rdquo; is designed to
            give children a joyful, pressure-free framework for understanding
            how food fuels their bodies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {adventures.map((card) => (
            <div
              key={card.title}
              className="group relative p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all overflow-hidden"
            >
              {/* Decorative gradient accent */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.gradient}`}
              />

              <div
                className={`w-14 h-14 rounded-xl ${card.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
              >
                <card.icon className={`w-7 h-7 ${card.iconColor}`} />
              </div>

              <h3 className="text-xl font-bold text-foreground mb-3">
                {card.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
