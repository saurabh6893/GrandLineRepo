import { FormEvent, useEffect, useState } from "react";
import supabase from "./Supabase";

export type DevilfruitType = "Logia" | "Paramecia" | "Zoan";

export interface Devilfruit {
  id: number;
  created_at: string;
  name: string;
  japanese_name: string | null;
  type: DevilfruitType;
  current_user: string | null;
  previous_user: string | null;
  ability_summary: string | null;
  image_url: string | null;
}

function Devilfruit() {
  const [newDevilFruitInfo, setNewDevilFruitInfo] = useState<
    Partial<Devilfruit>
  >({
    name: "",
    japanese_name: "",
    type: "Paramecia",
    current_user: "",
    previous_user: "",
    ability_summary: "",
    image_url: "",
  });

  const [DevilFruitInfo, setDevilFruitInfo] = useState<Devilfruit[]>([]);

  const fetchTask = async () => {
    const { error, data } = await supabase
      .from("Devilfruit Encyclopedia")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Err fetching feats", error.message);
      return;
    }

    setDevilFruitInfo((data ?? []) as Devilfruit[]);
  };

  useEffect(() => {
    fetchTask();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const { error } = await supabase
      .from("Devilfruit Encyclopedia")
      .insert(newDevilFruitInfo)
      .single();

    if (error) {
      console.error("Err adding feat", error.message);
      return;
    }

    setNewDevilFruitInfo({
      name: "",
      japanese_name: "",
      type: "Paramecia",
      current_user: "",
      previous_user: "",
      ability_summary: "",
      image_url: "",
    });
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-slate-950 to-black text-slate-50">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight">
              Devilfruit Encyclopedia
            </h1>
            <p className="text-sm text-slate-400">
              Browse and catalog devil fruits, their types, users, and powers.
            </p>
          </div>
        </header>

        {/* glassy form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-3 rounded-3xl border border-violet-400/10 bg-white/5 px-5 py-4 shadow-2xl backdrop-blur-lg transition hover:border-violet-400/30">
          <div className="grid gap-3 md:grid-cols-2">
            <input
              type="text"
              value={newDevilFruitInfo.name}
              onChange={(e) =>
                setNewDevilFruitInfo((prev) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
              placeholder="Fruit name"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-400 outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400/70"
            />
            <input
              type="text"
              value={newDevilFruitInfo.japanese_name ?? ""}
              onChange={(e) =>
                setNewDevilFruitInfo((prev) => ({
                  ...prev,
                  japanese_name: e.target.value,
                }))
              }
              placeholder="japanese name"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-400 outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400/70"
            />
          </div>
          <div className="relative">
            <select
              value={newDevilFruitInfo.type ?? "Paramecia"}
              onChange={(e) =>
                setNewDevilFruitInfo((prev) => ({
                  ...prev,
                  type: e.target.value as DevilfruitType,
                }))
              }
              className="
      w-full
      appearance-none          /* hide default arrow */
      rounded-2xl
      border border-violet-400/40
      bg-slate-900/90
      pl-3 pr-9                /* space for custom arrow */
      py-2
      text-sm text-slate-50
      shadow-[0_0_0_1px_rgba(15,23,42,0.5)]
      outline-none
      focus:border-violet-400
      focus:ring-2 focus:ring-violet-500/60
      transition
    ">
              <option className="bg-slate-900 text-slate-50" value="Paramecia">
                Paramecia
              </option>
              <option className="bg-slate-900 text-slate-50" value="Logia">
                Logia
              </option>
              <option className="bg-slate-900 text-slate-50" value="Zoan">
                Zoan
              </option>
            </select>

            {/* custom arrow */}
            <span
              className="
      pointer-events-none
      absolute inset-y-0 right-3
      flex items-center
      text-xs text-violet-300
    ">
              ▼
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <input
              type="text"
              value={newDevilFruitInfo.current_user ?? ""}
              onChange={(e) =>
                setNewDevilFruitInfo((prev) => ({
                  ...prev,
                  current_user: e.target.value,
                }))
              }
              placeholder="Current user"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-400 outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400/70"
            />
            <input
              type="text"
              value={newDevilFruitInfo.previous_user ?? ""}
              onChange={(e) =>
                setNewDevilFruitInfo((prev) => ({
                  ...prev,
                  previous_user: e.target.value,
                }))
              }
              placeholder="previous user"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-400 outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400/70"
            />
          </div>

          <textarea
            placeholder="Short ability summary"
            value={newDevilFruitInfo.ability_summary ?? ""}
            onChange={(e) =>
              setNewDevilFruitInfo((prev) => ({
                ...prev,
                ability_summary: e.target.value,
              }))
            }
            rows={3}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-400 outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400/70"
          />

          <input
            type="text"
            value={newDevilFruitInfo.image_url ?? ""}
            onChange={(e) =>
              setNewDevilFruitInfo((prev) => ({
                ...prev,
                image_url: e.target.value,
              }))
            }
            placeholder="Image URL (optional)"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-400 outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400/70"
          />
          <button
            type="submit"
            className="inline-flex items-center rounded-full bg-violet-500 px-4 py-1.5 text-sm font-semibold text-slate-950 shadow-[0_14px_40px_rgba(139,92,246,0.8)] transition-shadow duration-200 hover:-translate-y-0.5 hover:bg-violet-400 hover:shadow-[0_20px_55px_rgba(139,92,246,0.95)]">
            Save Fruit
          </button>
        </form>

        {/* cards: softer, glassmorphism, subtle motion */}
        <div className="grid gap-4 md:grid-cols-2">
          {DevilFruitInfo.map((info) => (
            <div
              key={info.id}
              className="aspect-16/10 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.75)] flex flex-col justify-between">
              <div>
                {info.image_url && (
                  <img
                    src={info.image_url}
                    alt={info.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover shadow-md"
                  />
                )}
                <h2 className="text-sm font-semibold text-slate-50">
                  {info.name} / {info.japanese_name} /{info.type}
                </h2>
                <h3 className="text-sm font-semibold text-slate-50">
                  Current User : {info.current_user}
                </h3>
                {info.previous_user && (
                  <h3 className="text-sm font-semibold text-slate-50">
                    Previous User : {info.previous_user}
                  </h3>
                )}
                <p className="mt-1 text-xs text-slate-400">
                  {info.ability_summary || "No Description yet."}
                </p>
              </div>

              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
                  Delete
                </button>
              </div>
            </div>
          ))}
          {Array.from({ length: Math.max(0, 4 - DevilFruitInfo.length) }).map(
            (_, i) => (
              <article
                key={`placeholder-${i}`}
                className="group relative flex aspect-16/10 flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 text-slate-50 shadow-xl backdrop-blur-xl transition-shadow duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(148,163,184,0.6)]">
                <div>
                  <div className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-wide text-slate-300">
                    <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] font-semibold text-violet-200">
                      Paramecia
                    </span>
                    <span className="text-slate-400">Encyclopedia entry</span>
                  </div>

                  <h2 className="text-sm font-semibold">
                    Devilfruit name placeholder
                  </h2>
                  <p className="mt-1 text-xs text-slate-300">
                    Ability description preview. Replace with real devilfruit
                    data pulled from Supabase later.
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-300">
                  <span>Current user: Unknown</span>
                  <button
                    type="button"
                    className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-slate-200 transition-colors duration-150 group-hover:border-violet-300 group-hover:text-violet-200">
                    View details
                  </button>
                </div>

                {/* glow accent */}
                <div className="pointer-events-none absolute inset-x-4 bottom-0 h-px translate-y-1 bg-linear-to-r from-transparent via-violet-400/80 to-transparent opacity-0 blur-sm transition-opacity duration-200 group-hover:opacity-100" />
              </article>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default Devilfruit;
