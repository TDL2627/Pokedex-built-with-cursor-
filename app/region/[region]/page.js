import PokedexClient from "./pokedex-client";

const regionToPokedexId = {
  kanto: 2,
  johto: 3,
  hoenn: 4,
  sinnoh: 5,
  unova: 8,
};

async function fetchRegionPokemon(region) {
  const pokedexId = regionToPokedexId[region];
  if (!pokedexId) return [];
  const res = await fetch(`https://pokeapi.co/api/v2/pokedex/${pokedexId}`, { next: { revalidate: 3600 } });
  if (!res.ok) return [];
  const data = await res.json();
  const regionLimits = { kanto: 151, johto: 100, hoenn: 135, sinnoh: 107, unova: 156 };
  const limit = regionLimits[region] || 151;
  const entries = (data.pokemon_entries || []).slice(0, limit);
  return entries.map((e) => {
    const speciesUrl = e.pokemon_species.url;
    const id = speciesUrl.split("/").filter(Boolean).pop();
    return {
      id: Number(id),
      name: e.pokemon_species.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    };
  });
}

export default async function RegionPage({ params }) {
  const region = params.region;
  const basic = await fetchRegionPokemon(region);
  return (
    <main className="min-h-screen p-6 md:p-10">
      <header className="mb-6 md:mb-10">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight capitalize">{region} Pokédex</h1>
      </header>
      <PokedexClient region={region} initialPokemon={basic} />
    </main>
  );
}


