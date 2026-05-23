"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Droplets, BookOpen, UtensilsCrossed } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home", icon: Droplets },
  { href: "/river-log", label: "River Log", icon: BookOpen },
  { href: "/recipe-explorer", label: "Recipe Explorer", icon: UtensilsCrossed },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-river-light/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-river-blue to-sparkling flex items-center justify-center">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-foreground hidden sm:block">
              Little Chefs, Big Adventures
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-river-blue transition-colors"
              >
                <link.icon className="w-4 h-4" />
                {link.label}
              </Link>
            ))}
            <a
              href="https://a.co/d/02R8VLP8"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-4 py-2 rounded-full bg-gradient-to-r from-warm-orange to-sticky text-white text-sm font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all"
            >
              Get the Book
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-100 pt-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-river-light/30 hover:text-river-blue transition-colors"
              >
                <link.icon className="w-5 h-5" />
                {link.label}
              </Link>
            ))}
            <a
              href="https://a.co/d/02R8VLP8"
              target="_blank"
              rel="noopener noreferrer"
              className="block mx-3 mt-2 px-4 py-2 rounded-full bg-gradient-to-r from-warm-orange to-sticky text-white text-sm font-semibold text-center shadow-md"
            >
              Get the Book
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
