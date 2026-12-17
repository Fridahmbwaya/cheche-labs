import type { FoundationModule, FoundationQuestion } from "./aspectus-foundations-types";
import { foundationsPartOne } from "./aspectus-foundations-part-one";
import { foundationsPartTwo } from "./aspectus-foundations-part-two";
import { foundationsPartThree } from "./aspectus-foundations-part-three";

export const FOUNDATIONS_COURSE_SLUG = "aspectus-foundations-v1";
export const FOUNDATIONS_PASS_MARK = 80;

// Vary answer positions so selecting the first option is not a viable shortcut.
// The same deterministic ordering is used by the server renderer and grader.
const sourceModules: FoundationModule[] = [
  ...foundationsPartOne, ...foundationsPartTwo, ...foundationsPartThree
];
export const foundationsModules: FoundationModule[] = sourceModules.map((mod,moduleIndex) => ({
  ...mod,
  questions: mod.questions.map(([prompt,options,correct,explanation],questionIndex) => {
    const shift = (moduleIndex + questionIndex) % 4;
    const rotated = [...options.slice(shift), ...options.slice(0,shift)] as [string,string,string,string];
    return [prompt,rotated,(correct - shift + 4) % 4,explanation] as FoundationQuestion;
  })
}));
