/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "raw.githubusercontent.com" }, // official-artwork
      { protocol: "https", hostname: "img.pokemondb.net" },
      { protocol: "https", hostname: "pokeapi.co" },
      { protocol: "https", hostname: "rawgit.com" },
    ],
  },
};

export default nextConfig;
