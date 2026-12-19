# Markdown Reader & Editor

A Chrome extension (Manifest V3) that lets you open `.md` files directly in the browser for reading and editing: sidebar table of contents + rendered view, split-pane editing with live preview, and one-click save back to the original file.

[中文](./README.md) | English

**[Download latest v1.4.1 (zip)](./dist/lhm-mdeditor-v1.4.1.zip)** — unzip it and follow the Installation steps below.

## Features

- **Instant reading**: open local or online `.md` / `.markdown` / `.mdown` files from the address bar; Chrome's plain-text display is automatically replaced with a rendered view
- **Sidebar TOC**: auto-generated from headings, collapsible, keyword-searchable, with scroll-synced highlighting of the current section
- **In-browser editing**: split-pane editor + live preview (120ms debounce), with proportional scroll sync between editor and preview
- **Markdown toolbar**: heading level cycling, bold / italic / strikethrough, blockquote, unordered / ordered / task lists, link, image, inline code, code block, Mermaid diagram, table, horizontal rule
- **Mermaid diagrams**: ` ```mermaid ` code blocks are rendered as flowcharts / sequence diagrams etc. (mermaid bundled locally, live re-rendering while editing, invalid syntax falls back to the original code block)
- **Save back to the original file**: powered by the File System Access API, `Ctrl/⌘+S` writes straight back to the source file; falls back to downloading a copy when unsupported
- **Presentation mode**: fullscreen zoomed view with sidebar and toolbar hidden, plus a red laser-pointer cursor — great for screen sharing
- **Drag & drop**: drop a `.md` file onto the page to open it
- **Safe rendering**: parsed with marked (GFM) and sanitized by DOMPurify; the UI lives in a Shadow DOM so host page styles stay untouched
- **Multilingual UI**: 8 languages — English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, ไทย — automatically following the browser language; all strings live in `_locales/`
- **Permission onboarding**: the popup detects when "Allow access to file URLs" is off and offers a one-click jump to the extension's details page to enable it (no page is opened automatically at install time, as required by the Chrome Web Store automated install test)
- **Fully local**: no build step, no network requests, no data collection

## Installation

### Option 1: Download the release package (recommended)

1. Download [lhm-mdeditor-v1.4.1.zip](./dist/lhm-mdeditor-v1.4.1.zip) (in the `dist/` directory) and unzip it to any folder;
2. Open `chrome://extensions` and enable "Developer mode" (top right);
3. Click "Load unpacked" and select the unzipped folder;
4. Click "Details" on the extension card and enable "Allow access to file URLs" (required for reading local files).

### Option 2: Load from source

1. Clone or download this repository;
2. Open `chrome://extensions` and enable "Developer mode" (top right);
3. Click "Load unpacked" and select the project directory;
4. Enable "Allow access to file URLs" as well.

> Note: Chrome does not allow double-click installation of third-party extensions; use "Load unpacked" as described above, and keep the unzipped folder in place afterwards (do not delete or move it).

## Usage

### Reading

- With "Allow access to file URLs" enabled, open a local file from the address bar, e.g. `file:///Users/you/docs/readme.md`;
- Or click the extension icon → "Open Markdown file…" to launch the standalone viewer, then pick a file or drag one onto the page;
- Online `.md` links (`http://` / `https://`) are rendered automatically as well.

### Editing & saving

- Click "Edit" (top right) to enter split-pane editing; the preview updates as you type;
- Use the toolbar to insert Markdown syntax quickly; `Tab` inserts two spaces in the editor;
- `Ctrl/⌘+S` or the "Save" button: on the first save, pick the original file in the system dialog to grant write access — subsequent saves write back directly;
- Unsaved changes show "● Unsaved" in the top bar, and closing the page triggers a confirmation prompt;
- In environments without the File System Access API, saving falls back to downloading a copy.

### Presentation mode

- Click "Play": enters fullscreen, hides the TOC and top bar, zooms the content, and switches to a laser-pointer cursor;
- Press `Esc` or click "Stop" (top right) to exit.

### Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl/⌘ + S` | Save (in edit mode) |
| `Tab` | Insert two spaces in the editor |
| `Esc` | Exit presentation mode / clear TOC search |
| `Enter` | Jump to the first match in TOC search |

## Project structure

```
.
├── _locales/          # UI strings (en / zh_CN / zh_TW / ja / ko / de / fr / th)
├── manifest.json      # MV3 config: popup, background and content script injection rules
├── background.js      # Service worker: records the "Allow access to file URLs" onboarding flag; the popup shows the prompt
├── content.js         # Intercepts plain-text .md pages and mounts the viewer
├── viewer-core.js     # Core UI (MDViewer.mount), shared by content script and standalone page
├── viewer.html        # Standalone viewer page (opened from the popup)
├── viewer.js          # Standalone viewer entry point
├── popup.html         # Extension icon popup
├── popup.js           # Popup logic: opens the standalone viewer, checks file-access permission
├── icons/             # Extension icons (16 / 48 / 128)
├── lib/
│   ├── marked.min.js  # Markdown parser (GFM)
│   ├── purify.min.js  # DOMPurify HTML sanitizer
│   └── mermaid.min.js # Mermaid diagram renderer
├── STORE_LISTING.md   # Chrome Web Store listing kit (descriptions, permission & privacy declarations)
└── dist/              # Release packages (lhm-mdeditor-v<version>.zip) and build-zip.ps1 packaging script
```

## How it works

1. At `document_idle`, `content.js` checks whether the page is a plain-text Markdown display (via `contentType` or a body containing only a single `<pre>`), extracts the source, and calls `MDViewer.mount` to rebuild the page; it falls back to plain text if the parsing libraries are missing or mounting fails.
2. `viewer-core.js` builds the full UI inside a Shadow DOM: `marked.parse` → `DOMPurify.sanitize` → render, then extracts headings to build the TOC with scroll-based highlighting.
3. File I/O uses the File System Access API (`showOpenFilePicker` / `showSaveFilePicker`): after the first save authorization, the file handle is reused so later saves write back without any dialog.

## Compatibility & limitations

- Requires a Chromium-based browser with File System Access API support (Chrome / Edge 86+); other browsers can read and edit, but saving falls back to a downloaded copy;
- "Allow access to file URLs" must be enabled to read local files;
- Files opened from network URLs cannot be written back to the server; saving writes to a local file of your choice;
- Code blocks are rendered as plain text — no syntax highlighting yet.

## Development

No build step and no dependencies to install (marked, DOMPurify and mermaid are bundled in `lib/`). After making changes, click "Reload" on the extension card in `chrome://extensions` to apply them.

UI strings are loaded from `_locales/` via `chrome.i18n` (default locale: `en`); adding a language only requires a new `_locales/<locale>/messages.json` directory.

Packaging a release: bump `version` in `manifest.json`, then run the packaging script on Windows (PowerShell):

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File dist\build-zip.ps1
```

The script syncs the extension files from source into `dist/package/` (runtime files only — README, icon sources etc. are excluded) and produces `dist/lhm-mdeditor-v<version>.zip`: `manifest.json` sits at the root of the zip and entry paths use forward slashes, as required by the Chrome Web Store.

On macOS / Linux you can also use zip directly:

```bash
zip -r dist/lhm-mdeditor-v1.4.1.zip manifest.json background.js content.js viewer-core.js viewer.html viewer.js popup.html popup.js lib _locales icons/icon16.png icons/icon48.png icons/icon128.png -x "*.DS_Store"
```

Publishing to the Chrome Web Store: upload the zip as-is to the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) (no need to unzip). All listing copy — short and detailed descriptions, permission justifications and privacy declarations — is ready to paste in [STORE_LISTING.md](./STORE_LISTING.md); for the first release you will also need to upload screenshots.

> Note: an extension must not open `chrome://` pages automatically at install time (`onInstalled`), or the store's automated install test on Linux will fail (fixed in v1.4.1). Use `dist/build-zip.ps1` for packaging — avoid `Compress-Archive`, whose zip entries use backslash paths and also break installation on Linux.
>
> Also: the official mermaid 10.9.3 bundle contains one raw U+FFFF code point (a Unicode noncharacter), which Chromium rejects with a misleading "It isn't UTF-8 encoded" error (fixed in v1.4.1 by replacing it with the equivalent escape sequence `\uFFFF`). After upgrading or adding any third-party library under `lib/`, scan for noncharacters (U+FDD0–FDEF and xFFFE/xFFFF in every plane) to avoid content script injection failures.

## Privacy

This extension does not collect, store, transmit or sell any user data: all Markdown parsing, rendering and editing happen locally in the browser, with no network requests and no analytics. File reads/writes occur only through the File System Access API after the user explicitly picks a file in the system dialog. The only value kept in `chrome.storage.local` is a boolean onboarding flag (whether "Allow access to file URLs" has been enabled). All third-party libraries are bundled in the package; no remote code is used.