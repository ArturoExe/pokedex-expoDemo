export interface Pokemon {
  id: number;
  name: string;
  image: string;
  imageBack: string;
  types: PokemonType[];
}

export interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}
