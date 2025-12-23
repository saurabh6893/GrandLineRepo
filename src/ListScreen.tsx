import { useState, useEffect } from "react";
import supabase from "./Supabase";

type Pirate = {
  id: number;
  Name: string;
  Crew: string;
  Bounty: number;
  "Devil Fruit": boolean;
};

export default function ListScreen() {
  const [pirates, setPirates] = useState<Pirate[]>([]);

  useEffect(() => {
    async function loadPirates() {
      const { data, error } = await supabase.from("Pirates").select("*");
      if (error) {
        console.error(error);
        return;
      }
      setPirates((data ?? []) as Pirate[]);
    }
    loadPirates();
  }, []);

  return (
    <>
      <header className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            Pirate Bounties
          </h1>
          <p className="text-sm text-slate-400">
            Supabase data rendered in a clean, minimal card list.
          </p>
        </div>
      </header>

      <ul className="grid gap-3 md:grid-cols-2">
        {pirates.map((p) => (
          <li
            key={p.id}
            className="group relative overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-900/70 px-4 py-3 shadow-[0_18px_45px_rgba(15,23,42,0.75)] ring-1 ring-slate-900/60 transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:border-teal-400/60 hover:shadow-[0_24px_60px_rgba(45,212,191,0.35)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-sm font-medium text-slate-50">{p.Name}</h2>
                <p className="mt-0.5 text-xs uppercase tracking-wide text-slate-400">
                  {p.Crew}
                </p>
              </div>

              <span
                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                  p["Devil Fruit"]
                    ? "border-teal-400/50 bg-teal-500/10 text-teal-300"
                    : "border-slate-700 bg-slate-800/80 text-slate-300"
                }`}>
                {p["Devil Fruit"] ? "Devil Fruit" : "No Fruit"}
              </span>
            </div>

            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-xs font-medium text-slate-400">Bounty</span>
              <span className="text-lg font-semibold text-teal-300">
                {p.Bounty.toLocaleString()}
              </span>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px translate-y-1 bg-gradient-to-r from-transparent via-teal-400/60 to-transparent opacity-0 blur-sm transition-opacity duration-200 group-hover:opacity-100" />
          </li>
        ))}
      </ul>
    </>
  );
}
