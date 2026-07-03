export interface PokemonType {
  name: string;
  color: string;
}


export interface PokemonMeasurement {
  metric: string;
  imperial: string;
}

export interface Pokemon {
  name: string;
  image: string;
  dexNumber: string;
  types: PokemonType[];
  classification: string;
  height: PokemonMeasurement;
  weight: PokemonMeasurement;
}

export interface PokemonResponse {
  pokemon: Array<{
    name: string;
    image: string;
    dexNumber: string;
    types: PokemonType[];
    classification: string;
    height: PokemonMeasurement;
    weight: PokemonMeasurement;
  }>;
}
