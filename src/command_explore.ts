import type { State } from "./state.js";

export async function commandExplore(state: State, locationName: string) {
  if (!locationName) {
    throw new Error("You must provide a location name!");
  }

  console.log(`Exploring ${locationName}...`);

  const location = await state.pokeAPI.fetchLocation(locationName);
  const pokemons = location.pokemon_encounters.map((pe) => pe.pokemon.name);

  if (pokemons.length === 0) {
    console.log("No Pokemon found.");
    return;
  }

  console.log("Found Pokemon:");
  for (const pokemon of pokemons) {
    console.log(` - ${pokemon}`);
  }
}
