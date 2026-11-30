import { describe, it, expect, vi, beforeEach } from "vitest";

const spawnMock = vi.fn();
const execSyncMock = vi.fn(() => Buffer.from(""));

vi.mock("node:child_process", () => ({
  spawn: (...args: unknown[]) => spawnMock(...args),
  execSync: (...args: unknown[]) => execSyncMock(...args),
}));

import { isAvailable, newSession } from "../src/ops.js";

describe("wtmux ops", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    execSyncMock.mockImplementation(() => Buffer.from(""));
    spawnMock.mockImplementation(() => ({ unref: vi.fn() }));
  });

  it("isAvailable returns true when where succeeds", () => {
    expect(isAvailable()).toBe(true);
  });

  it("isAvailable returns false when where fails", () => {
    execSyncMock.mockImplementation(() => {
      throw new Error("not found");
    });
    expect(isAvailable()).toBe(false);
  });

  it("newSession throws when not available", async () => {
    execSyncMock.mockImplementation(() => {
      throw new Error("not found");
    });
    await expect(newSession("s1", ["cmd.exe"])).rejects.toThrow(/not available/);
  });

  it("newSession launches wt when available", async () => {
    const res = await newSession("s1", ["cmd.exe", "/c", "echo hi"]);
    expect(res.launched).toBe(true);
    expect(spawnMock).toHaveBeenCalled();
  });
});
