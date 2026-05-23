"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Filter,
  Clock,
  ChefHat,
  Lightbulb,
  X,
  Sparkles,
} from "lucide-react";
import recipesData from "@/data/recipes.json";

interface Recipe {
  id: string;
  title: string;
  description: string;
  texture: string[];
  color: string[];
  temperature: string[];
  ingredients: string[];
  prepTime: string;
  difficulty: string;
  funFact: string;
  steps: string[];
}

const recipes: Recipe[] = recipesData;

const TEXTURE_OPTIONS = [
  { value: "crunchy", label: "Crunchy", emoji: "🥕" },
  { value: "smooth", label: "Smooth", emoji: "🥑" },
  { value: "squishy", label: "Squishy", emoji: "🍇" },
  { value: "crisp", label: "Crisp", emoji: "🍎" },
];

const COLOR_OPTIONS = [
  { value: "red", label: "Red", hex: "#ef4444" },
  { value: "orange", label: "Orange", hex: "#f97316" },
  { value: "yellow", label: "Yellow", hex: "#eab308" },
  { value: "green", label: "Green", hex: "#22c55e" },
  { value: "blue", label: "Blue", hex: "#3b82f6" },
  { value: "purple", label: "Purple", hex: "#a855f7" },
  { value: "brown", label: "Brown", hex: "#92400e" },
  { value: "white", label: "White", hex: "#f8fafc" },
];

const TEMPERATURE_OPTIONS = [
  { value: "cold", label: "Cold", emoji: "❄️" },
  { value: "frozen", label: "Frozen", emoji: "🧊" },
  { value: "warm", label: "Warm", emoji: "☀️" },
  { value: "hot", label: "Hot", emoji: "🔥" },
];

export function RecipeExplorerClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTextures, setSelectedTextures] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedTemps, setSelectedTemps] = useState<string[]>([]);
  const [expandedRecipe, setExpandedRecipe] = useState<string | null>(null);

  const toggleFilter = (
    value: string,
    selected: string[],
    setSelected: (v: string[]) => void
  ) => {
    if (selected.includes(value)) {
      setSelected(selected.filter((v) => v !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedTextures([]);
    setSelectedColors([]);
    setSelectedTemps([]);
  };

  const hasActiveFilters =
    searchQuery ||
    selectedTextures.length > 0 ||
    selectedColors.length > 0 ||
    selectedTemps.length > 0;

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      // Search query
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesSearch =
          recipe.title.toLowerCase().includes(q) ||
          recipe.description.toLowerCase().includes(q) ||
          recipe.ingredients.some((i) => i.toLowerCase().includes(q));
        if (!matchesSearch) return false;
      }

      // Texture filter
      if (selectedTextures.length > 0) {
        const hasTexture = selectedTextures.some((t) =>
          recipe.texture.includes(t)
        );
        if (!hasTexture) return false;
      }

      // Color filter
      if (selectedColors.length > 0) {
        const hasColor = selectedColors.some((c) => recipe.color.includes(c));
        if (!hasColor) return false;
      }

      // Temperature filter
      if (selectedTemps.length > 0) {
        const hasTemp = selectedTemps.some((t) =>
          recipe.temperature.includes(t)
        );
        if (!hasTemp) return false;
      }

      return true;
    });
  }, [searchQuery, selectedTextures, selectedColors, selectedTemps]);

  return (
    <div className="space-y-8">
      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search recipes or ingredients..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-river-blue focus:ring-2 focus:ring-river-blue/20 outline-none transition-all text-sm"
          />
        </div>

        {/* Filter Sections */}
        <div className="space-y-4">
          {/* Texture */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">
                Texture Profile
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TEXTURE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() =>
                    toggleFilter(opt.value, selectedTextures, setSelectedTextures)
                  }
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    selectedTextures.includes(opt.value)
                      ? "bg-river-blue text-white shadow-sm"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {opt.emoji} {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">
                Visual / Color Profile
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {COLOR_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() =>
                    toggleFilter(opt.value, selectedColors, setSelectedColors)
                  }
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    selectedColors.includes(opt.value)
                      ? "bg-river-blue text-white shadow-sm"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-gray-300"
                    style={{ backgroundColor: opt.hex }}
                  />
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Temperature */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-gray-400 text-sm">🌡️</span>
              <span className="text-sm font-medium text-gray-700">
                Temperature Profile
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TEMPERATURE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() =>
                    toggleFilter(opt.value, selectedTemps, setSelectedTemps)
                  }
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    selectedTemps.includes(opt.value)
                      ? "bg-river-blue text-white shadow-sm"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {opt.emoji} {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="mt-4 flex items-center gap-1 text-sm text-gray-500 hover:text-red-500 transition-colors"
          >
            <X className="w-3 h-3" />
            Clear all filters
          </button>
        )}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Showing <strong>{filteredRecipes.length}</strong> of {recipes.length}{" "}
          recipes
        </p>
      </div>

      {/* Recipe Cards */}
      {filteredRecipes.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <ChefHat className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No recipes match your filters</p>
          <p className="text-sm text-gray-400 mt-1">
            Try adjusting your sensory preferences above
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
            >
              {/* Card Header */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      {recipe.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {recipe.description}
                    </p>
                  </div>
                </div>

                {/* Meta */}
                <div className="mt-3 flex items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {recipe.prepTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <ChefHat className="w-3 h-3" />
                    {recipe.difficulty}
                  </span>
                </div>

                {/* Tags */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {recipe.texture.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-full bg-river-blue/10 text-river-blue text-[10px] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                  {recipe.temperature.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-full bg-warm-orange/10 text-warm-orange text-[10px] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Fun Fact */}
                <div className="mt-4 p-3 rounded-xl bg-sticky/5 border border-sticky/20">
                  <div className="flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-sticky flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {recipe.funFact}
                    </p>
                  </div>
                </div>

                {/* Expand/Collapse */}
                <button
                  onClick={() =>
                    setExpandedRecipe(
                      expandedRecipe === recipe.id ? null : recipe.id
                    )
                  }
                  className="mt-4 text-sm font-medium text-river-blue hover:text-sparkling transition-colors"
                >
                  {expandedRecipe === recipe.id
                    ? "Hide Steps ↑"
                    : "Show Steps ↓"}
                </button>
              </div>

              {/* Expanded Content */}
              {expandedRecipe === recipe.id && (
                <div className="px-6 pb-6 border-t border-gray-50 pt-4">
                  <h4 className="text-sm font-semibold text-foreground mb-2">
                    Ingredients
                  </h4>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {recipe.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="px-2 py-0.5 rounded-full bg-leaf-green/10 text-leaf-green text-xs"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>

                  <h4 className="text-sm font-semibold text-foreground mb-2">
                    Steps
                  </h4>
                  <ol className="space-y-2">
                    {recipe.steps.map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-river-blue/10 text-river-blue text-xs font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
