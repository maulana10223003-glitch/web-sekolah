import type { Tone } from "@/lib/content";

export const toneGradient: Record<Tone, string> = {
  emerald: "from-emerald-500 via-teal-600 to-emerald-800",
  ocean: "from-sky-500 via-cyan-600 to-blue-800",
  amber: "from-amber-400 via-orange-500 to-rose-600",
  sunset: "from-rose-500 via-pink-600 to-purple-700",
  slate: "from-slate-500 via-slate-700 to-slate-900",
  forest: "from-lime-500 via-green-600 to-emerald-800",
};

export const toneSoft: Record<Tone, string> = {
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  ocean: "bg-sky-50 text-sky-700 ring-sky-600/15",
  amber: "bg-amber-50 text-amber-700 ring-amber-600/15",
  sunset: "bg-rose-50 text-rose-700 ring-rose-600/15",
  slate: "bg-slate-100 text-slate-700 ring-slate-600/15",
  forest: "bg-lime-50 text-lime-700 ring-lime-600/15",
};
