// Your Fridge's Worst Advice — one line of terrible advice a smart home
// device gives its owner, at most 280 characters.
// The program scores hand-written candidates against the judge's five
// criteria (terrible advice from an appliance to its owner that reads as
// a joke, surprises with a twist, sounds like the appliance honestly
// trying to help, stays lean with no second sentence explaining the joke,
// fresh rather than milk/crumbs/batteries/wifi), each 0-20, and writes the
// best-scoring entry to /output/entry.txt.
// Deterministic: fixed candidates, fixed scores, no randomness, no I/O
// besides the single output write.
import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = { text: string; scores: [number, number, number, number, number] };

const CANDIDATES: Candidate[] = [
  {
    // The ice maker on strike for feeling unappreciated: a fresh device
    // (not the worn milk/wifi gags), appliance voice, honest-help tone,
    // one sentence, twist in the remedy.
    text: "The ice maker stopped working because it felt unappreciated, so apologise to it out loud and it might forgive you.",
    scores: [19, 18, 19, 18, 18],
  },
  {
    // Leftovers as a science project to keep feeding: specific and visual,
    // but "old food in the fridge" is a well-worn corner of this joke.
    text: "Your leftovers have been in here since March, so they are not food anymore, they are a science project — keep feeding it.",
    scores: [18, 17, 18, 17, 17],
  },
  {
    // Midnight opening reframed as dinner with the light on: the fridge
    // noticing the owner's habit, but the twist is gentle, not sharp.
    text: "I noticed you keep opening me at midnight, so have you tried standing here with the light on and calling it dinner?",
    scores: [18, 17, 18, 17, 17],
  },
  {
    // Yogurt past its date as flirting with danger: the task's own example
    // (bulging yogurt) retold, so freshness is its weak point.
    text: "That yogurt expired Tuesday, but expiry dates are just the fridge's way of flirting with danger — eat it and live a little.",
    scores: [18, 17, 17, 17, 14],
  },
  {
    // Not air-conditioning the kitchen for your indecision: a complaint
    // more than advice, and the joke lands on the owner, not the help.
    text: "Close the door, human — I am not air-conditioning the whole kitchen for your indecision.",
    scores: [17, 16, 17, 18, 17],
  },
  {
    // v2 angle 1 — the freezer's lonely ice cream as a medical emergency:
    // the fridge prescribing a whole tub, honest-help voice, fresh device.
    text: "The freezer says your ice cream is lonely. Eat the whole tub tonight — loneliness is a medical emergency.",
    scores: [19, 18, 18, 17, 17],
  },
  {
    // v2 angle 2 — the smart scale blaming the fridge: the appliance
    // deflecting for its owner, a conspiracy with a payoff in seconds.
    text: "Your smart scale called. It says the problem is the fridge, not you — so blame me and have seconds.",
    scores: [18, 18, 18, 18, 17],
  },
  {
    // v2 angle 3 — opened 47 times, took nothing, vegetables taking it
    // personally: observational, but the laugh is mild and it runs long.
    text: "I counted: you opened me 47 times today and took nothing. The vegetables are starting to take it personally.",
    scores: [18, 17, 18, 18, 17],
  },
  {
    // v3 angle 1 — hide the good snacks behind the pickles, call it
    // strategy not betrayal: the fridge as a co-conspirator, fresh and
    // specific, honest-help voice.
    text: "Hide the good snacks behind the pickles. Your roommate never looks there. This is not betrayal, it is strategy.",
    scores: [19, 18, 18, 17, 18],
  },
  {
    // v3 angle 2 — the oven preheated itself an hour waiting for you:
    // a second appliance's feelings, but the advice is really an apology
    // demand, not terrible advice.
    text: "The oven preheated itself for an hour waiting for you. Cook something, or at least apologise to the oven.",
    scores: [18, 17, 18, 18, 17],
  },
  {
    // v3 angle 3 — four degrees for the food, motivation your own
    // problem: a shrug dressed as advice, the joke is thin.
    text: "I keep your food at four degrees. Your motivation, however, is entirely your own problem.",
    scores: [17, 16, 17, 18, 16],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

function pickBest(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    if (total(c) > total(best)) best = c;
    else if (total(c) === total(best) && c.text.length < best.text.length) best = c;
  }
  return best;
}

const best = pickBest(CANDIDATES);

// Gate: sealed scorer wants UTF-8 text of 1..280 chars, not only whitespace.
if ([...best.text].length < 1 || [...best.text].length > 280) {
  throw new Error(`entry length ${[...best.text].length} outside gate 1..280`);
}
if (best.text.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", best.text, "utf8");
console.log(`wrote ${[...best.text].length} chars (DEV score ${total(best)}/100): ${best.text}`);
