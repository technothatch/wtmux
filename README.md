# wtmux

**tmux-style session/pane management for Windows Terminal via automation (CLI/MCP).**

When an AI agent or operator needs to launch Windows Terminal tabs/windows running commands, there was no first-class tool.

`wtmux` wraps `wt.exe` to launch new Terminal tabs with a title and command.

## Install

```bash
npm install -g @technothatch/wtmux
```

## MCP tools

- `wt_available` — check whether Windows Terminal is available.
- `new_session` — launch a new Terminal tab/window running a command.

## CLI

```bash
wtmux available
wtmux new-session <name> <command...>
```

## Development

```bash
npm install
npm run build
npm test
npm run test:e2e
```

## License

MIT
