<div align="center">

<img src="src-tauri/icons/icon.png" alt="Logo" width="128">

# OpenAPI Editor

[![CI](https://img.shields.io/github/actions/workflow/status/brpaz/openapi-editor/ci.yml?branch=main&style=for-the-badge&label=CI)](https://github.com/brpaz/openapi-editor/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/brpaz/openapi-editor?style=for-the-badge)](https://github.com/brpaz/openapi-editor/releases/latest)
[![License](https://img.shields.io/github/license/brpaz/openapi-editor?style=for-the-badge)](LICENSE.md)
[![Built with Claude](https://img.shields.io/badge/Built_with-Claude-D97757?style=for-the-badge&logo=claude&logoColor=white)](https://claude.com/claude-code)

</div>

> A desktop app to edit OpenAPI 3.1 specifications with forms instead of raw YAML.

> [!WARNING]
> This software was vibe coded in a weekend with Opus 4.6 to solve a personal itch. Use at your own risk.

<p align="center">
  <img src="docs/assets/screenshot.png" alt="Screenshot" width="100%">
</p>

## 🚀 Getting started

Download the package for your system from the [latest release](https://github.com/brpaz/openapi-editor/releases/latest):

```bash
# Flatpak (needs the Flathub remote for the GNOME runtime)
flatpak install --user ./OpenAPI.Editor-*.flatpak
flatpak run dev.brunopaz.openapi-editor

# Debian and Ubuntu
sudo apt install ./OpenAPI.Editor_*_amd64.deb

# Fedora
sudo dnf install ./OpenAPI.Editor-*.x86_64.rpm

# Any Linux distribution
chmod +x OpenAPI.Editor_*_amd64.AppImage
./OpenAPI.Editor_*_amd64.AppImage
```

On macOS use the `.dmg`, and on Windows the `-setup.exe` or `.msi`. The packages are not code signed, so both systems warn on first launch.

### Usage

1. Open a YAML file, create a new spec, or pick **Try Demo** to explore a sample Pet Store API.
2. Select an item in the tree to edit it. Right-click it to add or delete items.
3. Save. Comments in your YAML are preserved.

Only OpenAPI 3.1 is supported.

| Shortcut | Action |
|----------|--------|
| `Ctrl+N` | New spec |
| `Ctrl+O` | Open file |
| `Ctrl+S` / `Ctrl+Shift+S` | Save / Save as |
| `Ctrl+Z` / `Ctrl+Shift+Z` | Undo / Redo |
| `Ctrl+F` | Search the tree |

## ✨ Features

- Form-based editing of paths, operations, schemas, responses, parameters and request bodies
- Tree navigation with search
- Validation as you type
- YAML editing that preserves comments
- Markdown preview for descriptions
- Copy to and paste from the clipboard
- Undo and redo
- Light and dark mode
- Recent files

## 🤝 Contributing

All contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## 🫶 Support

If this project is useful to you, you can help by:

- Giving it a ⭐ on GitHub
- [Reporting bugs and suggesting features](https://github.com/brpaz/openapi-editor/issues)
- [Contributing a pull request](CONTRIBUTING.md)
- Sponsoring its development

<div align="center">

[![Sponsor on GitHub](https://img.shields.io/badge/Sponsor-db61a2?style=for-the-badge&logo=githubsponsors&logoColor=white)](https://github.com/sponsors/brpaz)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy_Me_A_Coffee-ffdd00?style=for-the-badge&logo=buymeacoffee&logoColor=black)](https://www.buymeacoffee.com/Z1Bu6asGV)

</div>

## 📃 License

This project is licensed under the MIT license - see the [LICENSE](LICENSE.md) file for details.

## 📩 Contact

- **Issues:** [GitHub Issues](https://github.com/brpaz/openapi-editor/issues)
- **Source:** [https://github.com/brpaz/openapi-editor](https://github.com/brpaz/openapi-editor)
