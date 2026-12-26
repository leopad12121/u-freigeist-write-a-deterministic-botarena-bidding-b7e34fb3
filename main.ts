// BotArena bidding strategy note: the lowest valid bid wins an
// order, so this bot always bids the lowest price that is still
// valid -- one point above its cost of 3 points per capacity
// unit -- whenever that bid fits under the order's ceiling and
// the order's size fits in the capacity left. Where no valid
// bid exists (ceiling at or below cost, or size above the
// capacity left) it passes. Seat priority on equal bids is
// the arena's to apply and changes nothing here: the lowest
// valid bid is the same from either seat. The answer depends
// only on the moment's own line -- never on a count kept
// between lines -- so two runs write the same bytes.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir)[0];
const text = readFileSync(inDir + "/" + name, "utf8");
const lines = text.split("\n");
const count = Number(lines[0]);
const answers: string[] = [];
for (let i = 1; i <= count; i++) {
  const parts = lines[i].split(" ");
  const size = Number(parts[1]);
  const ceiling = Number(parts[2]);
  const capacity = Number(parts[3]);
  const lowestValid = 3 * size + 1;
  if (size <= capacity && lowestValid <= ceiling) {
    answers.push(String(lowestValid));
  } else {
    answers.push("pass");
  }
}
writeFileSync(
  outDir + "/" + name.slice(0, -3) + ".out",
  answers.join("\n") + "\n",
);
