import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { isAvailable, newSession } from "./ops.js";

export function registerSessionTools(server: McpServer): void {
  server.tool(
    "wt_available",
    "Check whether Windows Terminal (wt.exe) is available.",
    async () => {
      return { content: [{ type: "text", text: `wtmux: available=${isAvailable()}` }] };
    },
  );

  server.tool(
    "new_session",
    "Launch a new Windows Terminal tab/window running a command.",
    { name: z.string(), command: z.array(z.string()) },
    async ({ name, command }) => {
      const res = await newSession(name, command);
      return { content: [{ type: "text", text: `wtmux: launched=${res.launched}` }] };
    },
  );
}
