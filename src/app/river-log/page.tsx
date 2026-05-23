import { RiverLogClient } from "@/components/RiverLogClient";

export const metadata = {
  title: "River Stewardship Log | Little Chefs, Big Adventures",
  description:
    "Track your child's healthy food choices and watch their River of Life transform from sticky to sparkling!",
};

export default function RiverLogPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-river-light/20 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
            River Stewardship Log
          </h1>
          <p className="mt-3 text-gray-600 text-lg max-w-2xl mx-auto">
            Every healthy choice makes Tommy&apos;s river sparkle brighter! Log your
            Good Fuel below and watch the River of Life come alive.
          </p>
        </div>

        <RiverLogClient />
      </div>
    </div>
  );
}
