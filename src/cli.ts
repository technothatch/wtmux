import { isAvailable, newSession } from "./ops.js";

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  if (args[0] === "available") {
    process.stdout.write(`wtmux: available=${isAvailable()}\n`);
  } else if (args[0] === "new-session") {
    const name = args[1] ?? "session";
    const command = args.slice(2);
    const res = await newSession(name, command);
    process.stdout.write(`wtmux: launched=${res.launched}\n`);
  } else {
    console.error("usage: wtmux <available|new-session> ...");
    process.exit(2);
  }
}

main().catch((err) => {
  console.error("wtmux:", err);
  process.exit(1);
});
