# Contributing

## Prerequisites

[Devenv](https://devenv.sh/) (recommended), or install manually:

- Node.js (version in [.node-version](.node-version))
- [pnpm](https://pnpm.io/)
- Rust stable
- [Tauri system dependencies](https://v2.tauri.app/start/prerequisites/)
- [Task](https://taskfile.dev/)

## Development

```bash
devenv shell   # required before any build command: sets up the WebKit2GTK libraries
task install
task dev
```

| Task | Description |
|------|-------------|
| `task dev` | Start the app with hot reload |
| `task dev:web` | Start the Vite dev server only |
| `task check` | Run lint, type-check and tests |
| `task test:watch` | Run tests in watch mode |
| `task build` | Build the binary |
| `task bundle` | Build the installers, written to `src-tauri/target/release/bundle/` |
| `task build:flatpak` | Build the Flatpak bundle |

`task --list` shows all tasks.

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/); release notes are generated from them.

## Architecture

Built with Tauri 2, React 19, TypeScript, Tailwind CSS v4, Zustand (with Zundo for undo), [yaml](https://eemeli.org/yaml/) and swagger-parser. See [docs/](docs/).
