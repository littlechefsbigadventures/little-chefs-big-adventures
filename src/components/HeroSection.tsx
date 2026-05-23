import { Droplets, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-river-light/30 via-white to-white">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-sparkling/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-river-blue/10 rounded-full blur-3xl" />
        <div className="absolute top-40 right-1/4 w-32 h-32 bg-leaf-green/10 rounded-full blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sparkling/10 text-sparkling text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Inspired by &ldquo;The River Inside Tommy&rdquo;</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight">
            Turn Mealtime Battles Into{" "}
            <span className="bg-gradient-to-r from-river-blue to-sparkling bg-clip-text text-transparent">
              Sparkling Adventures
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Your child&apos;s body has a magical river flowing through it. When they
            eat &ldquo;Good Fuel&rdquo;&mdash;crunchy apples, bright carrots, and clean
            water&mdash;that river sparkles. Help them become the hero of their
            own nutrition story.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/river-log"
              className="group flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-river-blue to-sparkling text-white font-semibold text-lg shadow-lg shadow-river-blue/25 hover:shadow-xl hover:scale-105 transition-all"
            >
              <Droplets className="w-5 h-5" />
              Start the River Log
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/recipe-explorer"
              className="flex items-center gap-2 px-8 py-4 rounded-full border-2 border-leaf-green text-leaf-green font-semibold text-lg hover:bg-leaf-green/5 transition-colors"
            >
              Explore Recipes
            </Link>
          </div>

          {/* Trust indicator */}
          <p className="mt-8 text-sm text-gray-400">
            Free interactive tools for parents &amp; kids &bull; No account required &bull; Works offline
          </p>
        </div>
      </div>

      {/* Wave divider */}
      <div className="relative h-16">
        <svg
          className="absolute bottom-0 w-full h-16"
          viewBox="0 0 1440 64"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 32C240 64 480 0 720 32C960 64 1200 0 1440 32V64H0V32Z"
            className="fill-white"
          />
        </svg>
      </div>
    </section>
  );
}
