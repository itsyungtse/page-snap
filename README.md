# page-snap

A Chrome extension that copies a screenshot of a page element or a dragged region to the clipboard, ready to paste into Claude Code in VS Code or a terminal.

## Install

1. Open `chrome://extensions`.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and select the `extension` folder in this repo.

## Usage

- Click the extension icon to show a small toolbar at the top of the page. Switch between **element** and **region** mode. Click the icon again or press ✕ to close it.
- **Pick element** (`Alt+Shift+E`): hover to highlight an element, click to copy its screenshot.
- **Drag region** (`Alt+Shift+R`): the current view freezes, then drag a box to copy a screenshot of that area.
- **Batch** (`Alt+Shift+B`): collect several elements or regions and write a note for each, then copy them all at once.
  - With batch on, each pick or drag is added to a side panel instead of being copied, and the note box for it gets focus.
  - In a note, `Enter` saves it and starts the next selection in the same mode, `Shift+Enter` adds a line break, and `Cmd+Enter` finishes.
  - **完成並複製** copies one image with every selection stacked in order, each with its number and note above it. **複製文字** copies the notes as a numbered text list.
  - Numbered dashed boxes mark the selections on the page. Use ⇄ to move the panel to the other side if it covers what you want to pick.
- Paste into the Claude input in VS Code with `Cmd+V`.
- For dropdowns, popups and anything that closes when you click outside, open it first, then start selecting with the shortcut.
- Press `Esc` to cancel.
- If a shortcut conflicts with another extension, change it at `chrome://extensions/shortcuts`.
