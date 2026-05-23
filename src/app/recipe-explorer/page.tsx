import { RecipeExplorerClient } from "@/components/RecipeExplorerClient";

export const metadata = {
  title: "Sensory Recipe Explorer | Little Chefs, Big Adventures",
  description:
    "Find kid-friendly recipes filtered by texture, color, and temperature — designed for sensory-sensitive eaters.",
};

export default function RecipeExplorerPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-leaf-green/5 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
            Sensory Recipe Explorer
          </h1>
          <p className="mt-3 text-gray-600 text-lg max-w-2xl mx-auto">
            Every child experiences food differently. Filter by texture, color,
            and temperature to find recipes that match your little chef&apos;s
            sensory preferences.
          </p>
        </div>

        <RecipeExplorerClient />
      </div>
    </div>
  );
}
