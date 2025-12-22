import { initState } from "./state.js";

export function cleanInput(input: string): string[] {
  return input.trim().toLowerCase().split(" ");
}

export function startREPL() {
  const { rl, commands } = initState();
  rl.prompt();
  rl.on("line", (line) => {
    const words = cleanInput(line);
    if (words.length === 1 && words[0].length === 0) {
      rl.prompt();
      return;
    }

    if (words[0] in commands) {
      commands[words[0]].callback({ rl, commands });
      rl.prompt();
      return;
    }

    console.log("Unknown command");
    rl.prompt();
  });
}
