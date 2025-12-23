import type { State } from "./state.js";

export async function commandCatch(state: State, pokemon: string) {
  if (!pokemon) {
    throw new Error("You must provide a pokemon name.");
  }

  const pokemonInfo = await state.pokeAPI.fetchPokemon(pokemon);

  console.log(`Throwing a Pokeball at ${pokemon}...`);

  const caught = rollChance(pokemonInfo.base_experience);

  if (caught) {
    state.pokedex[pokemon] = pokemonInfo;
    console.log(`${pokemon} was caught!`);
    console.log("You may now inspect it with the inspect command.");
  } else {
    console.log(`${pokemon} escaped!`);
  }
}

function rollChance(baseExperience: number) {
  const a = 0.968085;
  const b = -0.00340426;

  let chance = a + b * baseExperience;
  chance = Math.min(1, Math.max(0, chance));

  return Math.random() < chance;
}
