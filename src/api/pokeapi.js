const BASE_URL = 'https://pokeapi.co/api/v2';

function getIdFromUrl(url) {
  const parts = url.split('/').filter(Boolean);
  return parts[parts.length - 1];
}

export function spriteUrlForId(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export async function fetchPokemonList(limit = 30, offset = 0) {
  const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch pokemon list (status ${res.status})`);
  }
  const data = await res.json();

  return data.results.map((entry) => {
    const id = getIdFromUrl(entry.url);
    return {
      id,
      name: entry.name,
      image: spriteUrlForId(id),
    };
  });
}

export async function fetchPokemonDetails(nameOrId) {
  const res = await fetch(`${BASE_URL}/pokemon/${nameOrId}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch details for "${nameOrId}" (status ${res.status})`);

  }
  const data = await res.json();

  return {
    id: data.id,
    name: data.name,
    image: data.sprites?.front_default || spriteUrlForId(data.id),
    types: data.types.map((t) => t.type.name),
    heightM: data.height / 10,
    weightKg: data.weight / 10,
  };
}