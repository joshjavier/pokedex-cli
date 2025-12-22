import { createInterface } from "node:readline";
import { getCommands } from "./command.js";

export function cleanInput(input: string): string[] {
  return input.trim().toLowerCase().split(" ");
}

export function startREPL() {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });
  rl.prompt();
  const commands = getCommands();
  rl.on("line", (line) => {
    const words = cleanInput(line);
    if (words.length === 1 && words[0].length === 0) {
      rl.prompt();
      return;
    }

    if (words[0] in commands) {
      commands[words[0]].callback(commands);
      rl.prompt();
      return;
    }

    console.log("Unknown command");
    rl.prompt();
  });
}
