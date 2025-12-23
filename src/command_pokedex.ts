import type { State } from "./state.js";

export async function commandPokedex(state: State) {
  if (Object.keys(state.pokedex).length === 0) {
    console.log("Your Pokedex is empty. Go catch some Pokemon first!");
    return;
  }

  console.log("Your Pokedex:");
  for (const key in state.pokedex) {
    const pokemon = state.pokedex[key];
    console.log(` - ${pokemon.name}`);
  }
}
