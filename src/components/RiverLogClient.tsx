"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Droplets,
  Apple,
  Carrot,
  Trophy,
  Sparkles,
  RotateCcw,
  Plus,
  Check,
} from "lucide-react";

// Types
interface LogEntry {
  id: string;
  type: "water" | "fruit" | "vegetable" | "whole-food";
  label: string;
  timestamp: string;
}

interface Badge {
  id: string;
  title: string;
  description: string;
  requirement: number;
  icon: string;
}

const BADGES: Badge[] = [
  {
    id: "first-drop",
    title: "First Drop",
    description: "Logged your first water gulp!",
    requirement: 1,
    icon: "💧",
  },
  {
    id: "hydration-hero",
    title: "Hydration Hero",
    description: "Logged 5 water gulps",
    requirement: 5,
    icon: "🌊",
  },
  {
    id: "fruit-finder",
    title: "Fruit Finder",
    description: "Logged 3 fruit servings",
    requirement: 3,
    icon: "🍎",
  },
  {
    id: "veggie-voyager",
    title: "Veggie Voyager",
    description: "Logged 3 vegetable servings",
    requirement: 3,
    icon: "🥕",
  },
  {
    id: "sparkling-stream",
    title: "Sparkling Stream",
    description: "Reached 10 total entries!",
    requirement: 10,
    icon: "✨",
  },
  {
    id: "river-guardian",
    title: "River Guardian",
    description: "Reached 25 total entries!",
    requirement: 25,
    icon: "🏆",
  },
  {
    id: "nutrient-master",
    title: "Nutrient Master",
    description: "Reached 50 total entries!",
    requirement: 50,
    icon: "👑",
  },
];

const FOOD_OPTIONS = [
  { type: "water" as const, label: "Water Gulp", icon: Droplets, color: "bg-river-blue" },
  { type: "fruit" as const, label: "Crunchy Apple", icon: Apple, color: "bg-leaf-green" },
  { type: "vegetable" as const, label: "Bright Carrot", icon: Carrot, color: "bg-warm-orange" },
  { type: "whole-food" as const, label: "Whole Food", icon: Sparkles, color: "bg-soft-purple" },
];

const STORAGE_KEY = "river-log-entries";

export function RiverLogClient() {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const [mounted, setMounted] = useState(false);
  const [justAdded, setJustAdded] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setEntries(JSON.parse(stored));
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    }
  }, [entries, mounted]);

  const addEntry = useCallback(
    (type: LogEntry["type"], label: string) => {
      const newEntry: LogEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        type,
        label,
        timestamp: new Date().toISOString(),
      };
      setEntries((prev) => [newEntry, ...prev]);
      setJustAdded(type);
      setTimeout(() => setJustAdded(null), 1500);
    },
    []
  );

  const resetLog = useCallback(() => {
    if (window.confirm("Are you sure you want to reset your River Log? This cannot be undone.")) {
      setEntries([]);
    }
  }, []);

  // Calculate river health (0 to 100)
  const riverHealth = Math.min(100, entries.length * 4);

  // Determine river state
  const getRiverState = () => {
    if (riverHealth >= 80) return { label: "Sparkling!", color: "text-sparkling", bg: "from-sparkling to-river-blue" };
    if (riverHealth >= 50) return { label: "Flowing Well", color: "text-river-blue", bg: "from-river-blue to-sparkling" };
    if (riverHealth >= 25) return { label: "Getting Clearer", color: "text-blue-400", bg: "from-blue-400 to-river-blue" };
    return { label: "Needs Good Fuel!", color: "text-sticky", bg: "from-sticky to-warm-orange" };
  };

  const riverState = getRiverState();

  // Count entries by type
  const waterCount = entries.filter((e) => e.type === "water").length;
  const fruitCount = entries.filter((e) => e.type === "fruit").length;
  const vegCount = entries.filter((e) => e.type === "vegetable").length;
  const totalCount = entries.length;

  // Determine unlocked badges
  const unlockedBadges = BADGES.filter((badge) => {
    switch (badge.id) {
      case "first-drop":
        return waterCount >= badge.requirement;
      case "hydration-hero":
        return waterCount >= badge.requirement;
      case "fruit-finder":
        return fruitCount >= badge.requirement;
      case "veggie-voyager":
        return vegCount >= badge.requirement;
      case "sparkling-stream":
        return totalCount >= badge.requirement;
      case "river-guardian":
        return totalCount >= badge.requirement;
      case "nutrient-master":
        return totalCount >= badge.requirement;
      default:
        return false;
    }
  });

  // Today's entries
  const today = new Date().toDateString();
  const todayEntries = entries.filter(
    (e) => new Date(e.timestamp).toDateString() === today
  );

  if (!mounted) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-4 border-river-blue/30 border-t-river-blue rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* River Visualization */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-foreground">
            Tommy&apos;s River of Life
          </h2>
          <span className={`text-sm font-semibold ${riverState.color}`}>
            {riverState.label}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="relative h-8 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`absolute inset-y-0 left-0 bg-gradient-to-r ${riverState.bg} rounded-full transition-all duration-1000 ease-out`}
            style={{ width: `${riverHealth}%` }}
          >
            {/* Animated sparkles */}
            {riverHealth > 50 && (
              <div className="absolute inset-0 flex items-center justify-end pr-3">
                <Sparkles className="w-4 h-4 text-white animate-sparkle" />
              </div>
            )}
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-bold text-gray-600">
              {riverHealth}% Sparkling
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center p-3 rounded-xl bg-river-blue/5">
            <Droplets className="w-5 h-5 text-river-blue mx-auto" />
            <p className="mt-1 text-2xl font-bold text-foreground">{waterCount}</p>
            <p className="text-xs text-gray-500">Water Gulps</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-leaf-green/5">
            <Apple className="w-5 h-5 text-leaf-green mx-auto" />
            <p className="mt-1 text-2xl font-bold text-foreground">{fruitCount}</p>
            <p className="text-xs text-gray-500">Fruits</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-warm-orange/5">
            <Carrot className="w-5 h-5 text-warm-orange mx-auto" />
            <p className="mt-1 text-2xl font-bold text-foreground">{vegCount}</p>
            <p className="text-xs text-gray-500">Veggies</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-soft-purple/5">
            <Trophy className="w-5 h-5 text-soft-purple mx-auto" />
            <p className="mt-1 text-2xl font-bold text-foreground">{unlockedBadges.length}</p>
            <p className="text-xs text-gray-500">Badges</p>
          </div>
        </div>
      </div>

      {/* Log Actions */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
        <h2 className="text-xl font-bold text-foreground mb-4">
          Log Good Fuel
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Tap a button each time your child eats or drinks something healthy.
          Every choice sends good fuel down the Throat Chute!
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {FOOD_OPTIONS.map((option) => (
            <button
              key={option.type}
              onClick={() => addEntry(option.type, option.label)}
              className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 border-transparent hover:border-river-light ${
                justAdded === option.type
                  ? "ring-2 ring-leaf-green bg-leaf-green/5"
                  : "bg-gray-50 hover:bg-white"
              } transition-all active:scale-95`}
            >
              {justAdded === option.type ? (
                <Check className="w-8 h-8 text-leaf-green" />
              ) : (
                <div className={`w-10 h-10 rounded-full ${option.color} flex items-center justify-center`}>
                  <option.icon className="w-5 h-5 text-white" />
                </div>
              )}
              <span className="text-xs font-medium text-gray-700 text-center">
                {option.label}
              </span>
              <Plus className="absolute top-2 right-2 w-3 h-3 text-gray-300" />
            </button>
          ))}
        </div>
      </div>

      {/* Badges */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
        <h2 className="text-xl font-bold text-foreground mb-4">
          Achievement Badges
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {BADGES.map((badge) => {
            const unlocked = unlockedBadges.some((b) => b.id === badge.id);
            return (
              <div
                key={badge.id}
                className={`p-4 rounded-xl text-center transition-all ${
                  unlocked
                    ? "bg-gradient-to-br from-sticky/10 to-warm-orange/10 border border-sticky/30"
                    : "bg-gray-50 border border-gray-100 opacity-50"
                }`}
              >
                <div className="text-3xl mb-2">
                  {unlocked ? badge.icon : "🔒"}
                </div>
                <p className="text-xs font-semibold text-foreground">
                  {badge.title}
                </p>
                <p className="text-[10px] text-gray-500 mt-0.5">
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Today's Log */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-foreground">
            Today&apos;s Log
          </h2>
          <button
            onClick={resetLog}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-400 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Reset All
          </button>
        </div>

        {todayEntries.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">
            No entries yet today. Start logging Good Fuel above!
          </p>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {todayEntries.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-gray-50"
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    entry.type === "water"
                      ? "bg-river-blue"
                      : entry.type === "fruit"
                      ? "bg-leaf-green"
                      : entry.type === "vegetable"
                      ? "bg-warm-orange"
                      : "bg-soft-purple"
                  }`}
                >
                  {entry.type === "water" && <Droplets className="w-4 h-4 text-white" />}
                  {entry.type === "fruit" && <Apple className="w-4 h-4 text-white" />}
                  {entry.type === "vegetable" && <Carrot className="w-4 h-4 text-white" />}
                  {entry.type === "whole-food" && <Sparkles className="w-4 h-4 text-white" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    {entry.label}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(entry.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
