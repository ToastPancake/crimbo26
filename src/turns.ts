import { myAdventures, myTurncount } from "kolmafia";

let stopAtTurn = Infinity;
let keepAdvs = 0;

export function setTurnLimit(turns: number | undefined) {
  if (turns === undefined) {
    return;
  }

  if (turns < 0) {
    keepAdvs = -turns;
  } else {
    stopAtTurn = myTurncount() + turns;
  }
}

export function reachedTurnLimit(): boolean {
  return myTurncount() >= stopAtTurn || myAdventures() <= keepAdvs;
}
