import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

// Run the production TypeScript destination function without an added runner.
const source = readFileSync("src/lib/aspectus-onboarding.ts", "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext }
}).outputText;
const { nextAspectusDestination } = await import(
  "data:text/javascript;base64," + Buffer.from(compiled).toString("base64")
);

const setup = "/aspectus/account?setup=1";
const cases = [
  { title:"First-time employee: no username, no password", input:{ hasUsername:false,hasFirstPassword:false }, destination:setup },
  { title:"User saved username but has not created password", input:{ hasUsername:true,hasFirstPassword:false }, destination:setup },
  { title:"User saved password but not username", input:{ hasUsername:false,hasFirstPassword:true }, destination:setup },
  { title:"Both setup steps completed", input:{ hasUsername:true,hasFirstPassword:true }, destination:"/aspectus" },
  { title:"Already-complete user follows old setup magic link", input:{ hasUsername:true,hasFirstPassword:true,flow:"setup" }, destination:"/aspectus" },
  { title:"Already-complete user follows password recovery link", input:{ hasUsername:true,hasFirstPassword:true,flow:"recovery" }, destination:"/aspectus/account?recovery=1" },
  { title:"Invited new account completes email verification", input:{ hasUsername:false,hasFirstPassword:false,flow:"signup" }, destination:"/aspectus/account?welcome=1" },
  { title:"Absent flow query parameter still sends incomplete user to setup", input:{ hasUsername:false,hasFirstPassword:false,flow:null }, destination:setup },
];

for (const { title, input, destination } of cases) {
  test(title, () => {
    assert.equal(nextAspectusDestination(input), destination);
  });
}
