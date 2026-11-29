# Table Sort for Vimm's Lair (Unofficial)

A small browser extension that adds column sorting to the game listing tables
on [vimm.net](https://vimm.net/).

Click a column heading to sort the table. Click the same heading again to
reverse the order.

![Rating column before sorting](docs/screenshots/table-sorting-1.png)
![Rating column sorted in descending order](docs/screenshots/table-sorting-2.png)
![Rating column sorted in ascending order](docs/screenshots/table-sorting-3.png)

> This is an independent project. It is not affiliated with or endorsed by
> Vimm's Lair.

## Features

- Sorts listings by **Title**, **Region**, **Version**, **Languages**, or
  **Rating**
- Toggles between ascending and descending order
- Shows an arrow beside the active column with the current sort direction
- Compares version numbers numerically, so version `1.10` sorts after `1.2`
- Treats ratings as numbers instead of plain text
- Runs automatically on vimm.net without adding any toolbar button or menu

## Privacy

The extension collects no data, makes no network requests, and requests no
browser API permissions. Its only access is to pages on `vimm.net`. See
[PRIVACY.md](PRIVACY.md) for the full policy.

## Installation

### From a release (Chrome, Chromium, Brave, or Edge)

1. Grab `vimm-table-sort-vX.Y.Z.zip` from the latest
   [release](https://github.com/ToniFeliudeC/vimmsslair-tablesort-extension/releases/latest).
2. Unzip it into a folder you will keep. The browser loads the extension from
   that folder every time it starts, so do not delete it.
3. Open your browser's extensions page (see the list below), enable
   **Developer mode**, select **Load unpacked**, and choose the unzipped
   folder.

To update, replace the folder's contents with the new release and press the
reload button on the extension's card.

### From source (Chrome, Chromium, Brave, or Edge)

1. Clone this repository.
2. Open your browser's extensions page:
   - Chrome or Chromium: `chrome://extensions`
   - Brave: `brave://extensions`
   - Edge: `edge://extensions`
3. Enable **Developer mode**.
4. Select **Load unpacked**.
5. Choose the repository folder containing `manifest.json`.

### From source (Firefox)

For temporary local testing:

1. Open `about:debugging#/runtime/this-firefox`.
2. Select **Load Temporary Add-on**.
3. Choose `manifest.json` from this repository.

Firefox removes temporary add-ons when the browser closes.

## Usage

1. Open a page on vimm.net that shows a game listing table.
2. Hover over a column heading. Sortable headings use a pointer cursor and
   show a faint `⇅` indicator.
3. Click a heading to sort that column in ascending order.
4. Click it again to sort in descending order.

The active heading shows `↑` for ascending order or `↓` for descending order.
Sorting happens entirely in the current page and does not reload it.

## How It Works

The extension injects a small content script and stylesheet into pages on
`vimm.net`. It finds the listing tables, attaches click handlers to their
headings, and reorders the rows that are already on the page.

## Limitations

- It only affects tables that use the site's current listing layout.
- Sorting resets when the page is reloaded or changed.
- If the site changes its table markup, the extension may need an update.

## Development

There is no build step and nothing to install. Edit the source files, reload
the extension from the browser's extensions page, then refresh the vimm.net
tab.

When contributing, keep changes focused and test sorting in both directions
for each supported column.

<details>
<summary>Maybe in the browser extension stores in the future?</summary>

<br>

The extension is not on any store yet, but it is ready to be submitted. To
build the package a store expects:

```sh
zip -r vimm-table-sort.zip manifest.json content.js styles.css icons
```

Listing copy, permission justifications, and the asset checklist are in
[docs/store-listing.md](docs/store-listing.md).

</details>

## License

This project is licensed under the terms in [LICENSE](LICENSE).
