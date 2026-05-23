import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "My son used to refuse anything green. After reading the book together and using the River Log, he actually asked for broccoli because he wanted to 'make his river sparkle.' I cried happy tears.",
    author: "Sarah M.",
    detail: "Mom of a 5-year-old",
  },
  {
    quote:
      "The sensory filters are genius. My daughter has texture sensitivities and this is the first tool that actually gets it. She picks her own snacks now using the 'crunchy' filter.",
    author: "David R.",
    detail: "Dad of a 7-year-old",
  },
  {
    quote:
      "We went from 45-minute mealtime meltdowns to our daughter excitedly logging her 'Good Fuel' choices. The River Inside Tommy gave us a shared language around food that actually works.",
    author: "Jessica T.",
    detail: "Mom of a 4-year-old",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-river-light/10 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Parents Are Seeing{" "}
            <span className="text-leaf-green">Real Results</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Families across the country are using these tools to transform
            mealtime from a battlefield into a bonding experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <Quote className="w-8 h-8 text-river-light mb-3" />
              <p className="text-gray-600 text-sm leading-relaxed italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-4 pt-4 border-t border-gray-50">
                <p className="font-semibold text-foreground text-sm">
                  {t.author}
                </p>
                <p className="text-xs text-gray-400">{t.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
