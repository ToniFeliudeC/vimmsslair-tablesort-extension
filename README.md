# Vimm's Lair Table Sort

A lightweight browser extension that makes ROM listing tables on
[Vimm's Lair](https://vimm.net/) sortable by column.

Click any supported column heading to sort the table. Click the same heading
again to reverse the sort order.

![Rating column before sorting](docs/screenshots/table-sorting-1.png)
![Rating column sorted in descending order](docs/screenshots/table-sorting-2.png)
![Rating column sorted in ascending order](docs/screenshots/table-sorting-3.png)

## Features

- Sorts listings by **Title**, **Region**, **Version**, **Languages**, or
  **Rating**
- Toggles between ascending and descending order
- Displays an arrow beside the active column to show the current sort direction
- Compares version numbers numerically, so version `1.10` sorts after `1.2`
- Treats ratings as numbers instead of plain text
- Runs automatically on Vimm's Lair without adding a toolbar interface
- Requests no browser API permissions beyond its declared `vimm.net` site access

## Installation

This extension is not currently packaged for a browser extension store. It can
be installed directly from the source files.

### Chrome, Chromium, Brave, or Edge

1. Download or clone this repository.
2. Open your browser's extensions page:
   - Chrome or Chromium: `chrome://extensions`
   - Brave: `brave://extensions`
   - Edge: `edge://extensions`
3. Enable **Developer mode**.
4. Select **Load unpacked**.
5. Choose the repository folder containing `manifest.json`.

### Firefox

For temporary local testing:

1. Open `about:debugging#/runtime/this-firefox`.
2. Select **Load Temporary Add-on**.
3. Choose `manifest.json` from this repository.

Firefox removes temporary add-ons when the browser closes.

## Usage

1. Visit a Vimm's Lair page containing a ROM listing table.
2. Move the pointer over a column heading. Sortable headings use a pointer
   cursor and display a faint `⇅` indicator.
3. Click a heading to sort that column in ascending order.
4. Click it again to sort in descending order.

The active heading displays `↑` for ascending order or `↓` for descending
order. Sorting happens entirely in the current page and does not reload it.

## How It Works

The extension injects a small content script and stylesheet into pages on
`vimm.net`. It finds ROM listing tables, attaches click handlers to their
headings, and reorders the existing table rows in the browser.

## Limitations

- The extension only affects tables that use Vimm's Lair's current listing
  structure.
- Sorting resets when the page is reloaded or changed.
- If Vimm's Lair changes its table markup, the extension may need an update.

## Development

There is no build step or dependency installation. Edit the source files, then
reload the extension from the browser's extensions page and refresh the Vimm's
Lair tab.

When contributing, keep changes focused and test sorting in both directions for
each supported column.

## License

This project is licensed under the terms in [LICENSE](LICENSE).
