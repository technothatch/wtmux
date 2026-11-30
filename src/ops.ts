import { spawn, execSync } from "node:child_process";

export interface SessionResult {
  launched: boolean;
}

export function isAvailable(): boolean {
  try {
    execSync("where wt.exe", { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

/** Launch a new Windows Terminal tab/window running a command. */
export async function newSession(name: string, command: string[]): Promise<SessionResult> {
  if (!isAvailable()) {
    throw new Error("wtmux: Windows Terminal (wt.exe) is not available");
  }
  const args = ["--title", name, ...command];
  spawn("wt.exe", args, { detached: true, stdio: "ignore" }).unref();
  return { launched: true };
}
