import Link from "next/link";

const regions = [
  { id: "kanto", name: "Kanto", color: "from-red-500 to-red-600" },
  { id: "johto", name: "Johto", color: "from-yellow-400 to-amber-500" },
  { id: "hoenn", name: "Hoenn", color: "from-emerald-500 to-green-600" },
  { id: "sinnoh", name: "Sinnoh", color: "from-indigo-500 to-blue-600" },
  { id: "unova", name: "Unova", color: "from-sky-500 to-blue-600" },
];

export default function Home() {
  return (
    <main className="min-h-screen p-6 md:p-10">
      <header className="mb-8 md:mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Pokédex</h1>
        <p className="mt-2 text-black/60 dark:text-white/60">Choose a region</p>
      </header>
      <section className="mx-auto grid max-w-5xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {regions.map((r) => (
          <Link key={r.id} href={`/region/${r.id}`} className="group rounded-2xl overflow-hidden border border-black/10 shadow hover:shadow-lg transition-shadow cursor-pointer">
            <div className={`h-32 bg-gradient-to-br ${r.color} flex items-center justify-center`}>
              <span className="text-white text-2xl font-bold drop-shadow">{r.name}</span>
            </div>
            <div className="p-4 bg-white dark:bg-zinc-900">
              <span className="text-sm text-black/60 dark:text-white/60">View regional Pokédex</span>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
