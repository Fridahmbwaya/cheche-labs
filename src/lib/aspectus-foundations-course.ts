import type { FoundationModule } from "./aspectus-foundations-types";
import { foundationsPartOne } from "./aspectus-foundations-part-one";
import { foundationsPartTwo } from "./aspectus-foundations-part-two";
import { foundationsPartThree } from "./aspectus-foundations-part-three";

export const FOUNDATIONS_COURSE_SLUG = "aspectus-foundations-v1";
export const foundationsModules: FoundationModule[] = [
  ...foundationsPartOne, ...foundationsPartTwo, ...foundationsPartThree
];
export const FOUNDATIONS_PASS_MARK = 80;
