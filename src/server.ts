import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerSessionTools } from "./tools.js";

const server = new McpServer({ name: "wtmux", version: "0.1.0" });

registerSessionTools(server);

async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("wtmux: failed to start MCP server:", err);
  process.exit(1);
});
