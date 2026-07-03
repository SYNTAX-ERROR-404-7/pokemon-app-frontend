import { API_BASE_URL } from "../constants/api";
import { Pokemon, PokemonResponse } from "../types/pokemon";


export const fetchPokemon = async (): Promise<Pokemon[]> => {
  const response = await fetch(`${API_BASE_URL}/api/pokemon`);

  if (!response.ok) {
    throw new Error("Failed to load Pokemon data");
  }

  const data = (await response.json()) as PokemonResponse;

  return data.pokemon;
};
