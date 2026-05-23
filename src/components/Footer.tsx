import { Droplets, Heart } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white to-river-light/20 border-t border-river-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-river-blue to-sparkling flex items-center justify-center">
                <Droplets className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-foreground">
                Little Chefs, Big Adventures
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Transforming mealtime struggles into sparkling adventures, one
              bite at a time. Inspired by &ldquo;The River Inside Tommy.&rdquo;
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Explore</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <Link href="/river-log" className="hover:text-river-blue transition-colors">
                  River Stewardship Log
                </Link>
              </li>
              <li>
                <Link href="/recipe-explorer" className="hover:text-river-blue transition-colors">
                  Recipe Explorer
                </Link>
              </li>
              <li>
                <a
                  href="https://a.co/d/02R8VLP8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-warm-orange transition-colors"
                >
                  Buy the Book
                </a>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">About</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Built for parents who want to make nutrition fun, accessible, and
              anxiety-free for their little ones. Every tool here is rooted in
              the science of sensory exploration and positive food experiences.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} Little Chefs, Big Adventures. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> for adventurous little eaters
          </p>
        </div>
      </div>
    </footer>
  );
}
