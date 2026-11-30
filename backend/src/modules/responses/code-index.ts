import { ComponentIndex } from "../../engine/engine.types";

/**
 * Component code → display index (≈ KMP `ValidationJsonOutput.buildCodeIndex`):
 * groups number as `P1, P2, …`, questions as `Q1, Q2, …`, and answers inherit
 * their question's index (the leading question code is swapped for its number).
 * The first entry (the Survey root) is skipped.
 */
export function buildCodeIndex(
  componentIndexList: ComponentIndex[],
): Record<string, string> {
  const index: Record<string, string> = {};
  let groupIndex = 0;
  let questionIndex = 0;
  let currentQuestion = "";
  for (const { code } of componentIndexList.slice(1)) {
    if (code.startsWith("G")) {
      groupIndex += 1;
      index[code] = `P${groupIndex}`;
    } else if (code.startsWith("Q") && !code.includes("A")) {
      currentQuestion = code;
      questionIndex += 1;
      index[code] = `Q${questionIndex}`;
    } else {
      index[code] = code.replace(currentQuestion, index[currentQuestion]);
    }
  }
  return index;
}
