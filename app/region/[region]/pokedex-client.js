"use client";

import { useMemo, useState } from "react";

async function fetchPokemonDetail(id) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!res.ok) throw new Error("Failed");
  return res.json();
}

export default function PokedexClient({ region, initialPokemon }) {
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);

  const list = useMemo(() => initialPokemon, [initialPokemon]);

  async function openModal(p) {
    setSelected(p);
    setLoading(true);
    try {
      const d = await fetchPokemonDetail(p.id);
      setDetail({
        id: d.id,
        name: d.name,
        image: d?.sprites?.other?.["official-artwork"]?.front_default || p.image,
        types: Array.isArray(d.types) ? d.types.map((t) => t.type.name) : [],
        height: d.height,
        weight: d.weight,
        base_experience: d.base_experience,
        abilities: Array.isArray(d.abilities) ? d.abilities.map((a) => a.ability.name) : [],
        stats: Array.isArray(d.stats) ? d.stats.map((s) => ({ name: s.stat.name, value: s.base_stat })) : [],
      });
    } finally {
      setLoading(false);
    }
  }

  function closeModal() {
    setSelected(null);
    setDetail(null);
  }

  return (
    <section>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
        {list.map((p) => (
          <button key={p.id} onClick={() => openModal(p)} className="text-left group rounded-xl border border-black/10 bg-white/70 dark:bg-zinc-900/60 backdrop-blur p-3 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
            <div className="aspect-square w-full overflow-hidden rounded-lg bg-gradient-to-br from-yellow-50 to-red-50 dark:from-zinc-800 dark:to-zinc-700 flex items-center justify-center">
              <img src={p.image} alt={p.name} className="h-24 w-24 object-contain group-hover:scale-105 transition-transform" />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <h2 className="capitalize font-semibold">{p.name}</h2>
              <span className="text-xs tabular-nums text-black/60 dark:text-white/50">#{String(p.id).padStart(3, "0")}</span>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={closeModal} />
          <div className="relative z-10 w-full max-w-lg rounded-2xl border border-black/10 bg-white dark:bg-zinc-900 p-6 shadow-2xl">
            {loading || !detail ? (
              <div className="py-16 text-center">Loading…</div>
            ) : (
              <div>
                <div className="flex items-center gap-4">
                  <img src={detail.image} alt={detail.name} className="h-24 w-24 object-contain" />
                  <div>
                    <h3 className="text-2xl font-bold capitalize">{detail.name}</h3>
                    <div className="mt-1 flex gap-1">
                      {detail.types.map((t) => (
                        <span key={t} className={`px-2 py-0.5 text-xs rounded-full capitalize type-${t}`}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div>Height: {detail.height}</div>
                  <div>Weight: {detail.weight}</div>
                  <div>Base XP: {detail.base_experience}</div>
                  <div className="col-span-2">Abilities: {detail.abilities.join(", ")}</div>
                </div>

                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Stats</h4>
                  <div className="space-y-1">
                    {detail.stats.map((s) => (
                      <div key={s.name} className="flex items-center gap-2 text-sm">
                        <span className="w-28 capitalize">{s.name}</span>
                        <div className="h-2 flex-1 bg-black/10 rounded">
                          <div className="h-2 bg-blue-500 rounded" style={{ width: Math.min(100, s.value) + "%" }} />
                        </div>
                        <span className="w-10 text-right tabular-nums">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button onClick={closeModal} className="px-4 py-2 rounded-lg bg-red-600 text-white font-medium">Close</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}


