import { Droplets, Apple, Sparkles, Trophy } from "lucide-react";

const steps = [
  {
    icon: Droplets,
    step: "1",
    title: "Learn About the River",
    description:
      "Read 'The River Inside Tommy' together and discover how food becomes fuel for the body's magical river system.",
    color: "from-river-blue to-sparkling",
  },
  {
    icon: Apple,
    step: "2",
    title: "Log Good Fuel Choices",
    description:
      "Each time your child drinks water or eats a whole food, log it in the River Stewardship Log and watch the river sparkle.",
    color: "from-leaf-green to-sparkling",
  },
  {
    icon: Sparkles,
    step: "3",
    title: "Explore New Foods",
    description:
      "Use the Sensory Recipe Explorer to find foods that match your child's texture and temperature preferences.",
    color: "from-sparkling to-soft-purple",
  },
  {
    icon: Trophy,
    step: "4",
    title: "Celebrate Progress",
    description:
      "Earn digital badges, watch the river transform, and build lasting healthy habits through positive reinforcement.",
    color: "from-warm-orange to-sticky",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            How It Works
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            A simple, joyful system that transforms how your child thinks about
            food&mdash;one sparkling choice at a time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.step} className="relative text-center group">
              {/* Step number */}
              <div
                className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
              >
                <step.icon className="w-7 h-7 text-white" />
              </div>
              <div className="mt-1 text-xs font-bold text-gray-300 uppercase tracking-wider">
                Step {step.step}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
