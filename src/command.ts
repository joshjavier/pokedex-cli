import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap, commandMapB } from "./command_map.js";
import { commandPokedex } from "./command_pokedex.js";
import type { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description:
        "Displays the names of 20 location areas in the Pokemon world",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 location areas",
      callback: commandMapB,
    },
    explore: {
      name: "explore",
      description: "Explores a location area to search for Pokemon",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Catch a Pokemon!",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description:
        "Prints the name, height, weight, states and type(s) of a Pokemon",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "List the names of all Pokemon you've caught",
      callback: commandPokedex,
    },
  };
}
