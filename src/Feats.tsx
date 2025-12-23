import { useEffect, useState, FormEvent } from "react";
import supabase from "./Supabase";

interface Feat {
  id: number;
  title: string;
  Description: string;
  created_at: string;
}

function Feats() {
  const [newFeats, setNewFeats] = useState({ title: "", Description: "" });
  const [feats, setFeats] = useState<Feat[]>([]);

  const fetchTask = async () => {
    const { error, data } = await supabase
      .from("Feats")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Err fetching feats", error.message);
      return;
    }

    setFeats((data ?? []) as Feat[]);
  };

  useEffect(() => {
    fetchTask();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("Feats").insert(newFeats).single();

    if (error) {
      console.error("Err adding feat", error.message);
      return;
    }

    setNewFeats({ title: "", Description: "" });
  };

  return (
    <div className="min-h-screen bg-slate-950 bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Feats</h1>
          <p className="text-sm text-slate-400">
            Quickly jot feats here. UI is simple for now.
          </p>
        </header>

        {/* Form UI only */}
        <form
          onSubmit={handleSubmit}
          className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-lg">
          <input
            type="text"
            placeholder="Feat title"
            value={newFeats.title}
            onChange={(e) =>
              setNewFeats((prev) => ({ ...prev, title: e.target.value }))
            }
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-400 focus:ring-1 focus:ring-teal-500"
          />

          <textarea
            placeholder="Feat Description (optional)"
            rows={3}
            value={newFeats.Description}
            onChange={(e) =>
              setNewFeats((prev) => ({
                ...prev,
                Description: e.target.value,
              }))
            }
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-400 focus:ring-1 focus:ring-teal-500"
          />

          <button
            type="submit"
            className="inline-flex items-center rounded-full bg-teal-500 px-4 py-1.5 text-sm font-semibold text-slate-950 hover:bg-teal-400">
            Add Feat
          </button>
        </form>

        {/* Static cards (placeholder UI) */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* real feats */}
          {feats.map((feat) => (
            <div
              key={feat.id}
              className="aspect-16/10 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.75)] flex flex-col justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-50">
                  {feat.title}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  {feat.Description || "No Description yet."}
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

          {/* placeholders until we reach 4 cards total */}
          {Array.from({ length: Math.max(0, 4 - feats.length) }).map((_, i) => (
            <div
              key={`placeholder-${i}`}
              className="aspect-16/10 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.75)] flex flex-col justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-50">
                  Feat title
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Feat Description goes here.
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
        </div>
      </div>
    </div>
  );
}

export default Feats;
