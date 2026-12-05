import Link from "next/link";
import type { Program } from "@/lib/content";
import { toneGradient } from "@/lib/tones";
import { Icon } from "./icons";

export function ProgramCard({ program }: { program: Program }) {
  return (
    <Link
      href={`/jurusan#${program.slug}`}
      className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-slate-900/5"
    >
      <span
        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${toneGradient[program.tone]} text-white shadow-sm`}
      >
        <Icon name={program.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-900">
        {program.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
        {program.description}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
        Lihat detail
        <Icon
          name="arrowRight"
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
