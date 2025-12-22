export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const response = await fetch(pageURL ?? `${PokeAPI.baseURL}/location-area`);
    return response.json();
  }

  async fetchLocation(locationName: string): Promise<Location> {
    // TODO: implement this
    throw new Error("Method not implemented.");
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  // TODO: add properties here
};
