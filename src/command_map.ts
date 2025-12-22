import type { State } from "./state.js";

export async function commandMap(state: State) {
  const data = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
  state.nextLocationsURL = data.next ?? undefined;
  state.prevLocationsURL = data.previous ?? undefined;
  for (const shallowLocation of data.results) {
    console.log(shallowLocation.name);
  }
}

export async function commandMapB(state: State) {
  const data = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
  state.nextLocationsURL = data.next ?? undefined;
  state.prevLocationsURL = data.previous ?? undefined;
  for (const shallowLocation of data.results) {
    console.log(shallowLocation.name);
  }
}
