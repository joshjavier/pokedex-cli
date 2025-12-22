import { State } from "./state.js";

export async function commandHelp({ commands }: State) {
  console.log(`Welcome to the Pokedex!
Usage:
`);
  for (const key in commands) {
    const command = commands[key];
    console.log(`${command.name}: ${command.description}`);
  }
}
