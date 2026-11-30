import { execFileSync } from "node:child_process";

// End-to-end: check availability (wt.exe may or may not be present).
const out = execFileSync(
  "node",
  ["dist/cli.js", "available"],
  { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
);
if (!out.includes("wtmux: available=")) {
  throw new Error(`unexpected output: ${out}`);
}

console.log("E2E OK: wtmux availability check ran");
console.log(out.trim());
