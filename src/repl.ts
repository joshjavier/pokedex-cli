import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input.trim().toLowerCase().split(" ");
}

export function startREPL(state: State) {
  const { rl, commands } = state;
  rl.prompt();
  rl.on("line", async (line) => {
    const words = cleanInput(line);
    if (words.length === 1 && words[0].length === 0) {
      rl.prompt();
      return;
    }

    if (words[0] in commands) {
      try {
        await commands[words[0]].callback(state, ...words.slice(1));
      } catch (err) {
        console.log("Something went wrong.", err);
      } finally {
        rl.prompt();
        return;
      }
    }

    console.log("Unknown command");
    rl.prompt();
  });
}
