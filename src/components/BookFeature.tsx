import { BookOpen, Star, ExternalLink } from "lucide-react";

export function BookFeature() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Book Visual */}
          <div className="relative flex justify-center">
            <div className="relative w-72 h-96 sm:w-80 sm:h-[28rem]">
              {/* Book shadow */}
              <div className="absolute inset-4 bg-gradient-to-br from-river-blue/20 to-sparkling/20 rounded-2xl blur-xl" />
              {/* Book card */}
              <div className="relative w-full h-full bg-gradient-to-br from-river-blue via-sparkling to-leaf-green rounded-2xl shadow-2xl flex flex-col items-center justify-center p-8 text-white">
                <BookOpen className="w-16 h-16 mb-4 opacity-90" />
                <h3 className="text-2xl font-bold text-center leading-tight">
                  The River Inside Tommy
                </h3>
                <p className="mt-2 text-sm text-white/80 text-center">
                  A Children&apos;s Book About Nutrition
                </p>
                <div className="mt-4 flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-300 text-yellow-300" />
                  ))}
                </div>
                <p className="mt-1 text-xs text-white/70">
                  Loved by families everywhere
                </p>
              </div>
            </div>
          </div>

          {/* Book Info */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-warm-orange/10 text-warm-orange text-sm font-medium">
              <Star className="w-4 h-4 fill-warm-orange" />
              Featured Book
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Meet Tommy and His{" "}
              <span className="text-river-blue">River of Life</span>
            </h2>

            <p className="text-gray-600 leading-relaxed text-lg">
              Inside Tommy&apos;s body flows a magical river. When he drinks clean
              water, it rushes down the <strong>Throat Chute</strong> like a
              sparkling waterfall. The <strong>Nutrient Fishermen</strong> catch
              all the good stuff from healthy foods and send energy to every part
              of his body.
            </p>

            <p className="text-gray-600 leading-relaxed">
              But when Tommy eats too much sticky, sugary food, his river gets
              clogged and slow. This beautifully illustrated story teaches
              children <em>why</em> healthy food matters&mdash;in a way they can
              actually understand and get excited about.
            </p>

            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <span className="mt-1 w-2 h-2 rounded-full bg-leaf-green flex-shrink-0" />
                Teaches the &ldquo;why&rdquo; behind healthy eating through adventure
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-2 h-2 rounded-full bg-river-blue flex-shrink-0" />
                Reduces food anxiety with gentle, positive framing
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-2 h-2 rounded-full bg-sparkling flex-shrink-0" />
                Perfect for ages 3&ndash;8 and picky eaters
              </li>
            </ul>

            {/* Amazon CTA */}
            <a
              href="https://a.co/d/02R8VLP8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-warm-orange to-sticky text-white font-bold text-lg shadow-lg shadow-warm-orange/25 hover:shadow-xl hover:scale-105 transition-all"
            >
              <BookOpen className="w-5 h-5" />
              Order on Amazon
              <ExternalLink className="w-4 h-4" />
            </a>

            <p className="text-xs text-gray-400">
              Available in paperback and Kindle editions
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
