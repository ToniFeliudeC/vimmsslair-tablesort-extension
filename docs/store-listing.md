# Store Listing

Copy for the Chrome Web Store and Firefox Add-ons submission forms. Keep the
wording neutral: the extension only sorts tables, so the listing should talk
about tables and columns, not about the files the site hosts.

## Name

Table Sort for Vimm's Lair (Unofficial)

## Summary (132 characters max)

Click a column heading to sort game listing tables on vimm.net by title,
region, version, languages, or rating.

## Category

- Chrome Web Store: Tools
- Firefox Add-ons: Search Tools (or Other)

## Detailed description

Adds column sorting to the game listing tables on vimm.net.

Click a column heading to sort the table. Click it again to reverse the order.
An arrow beside the heading shows the current direction.

Supported columns:
• Title
• Region
• Version (compared numerically, so 1.10 comes after 1.2)
• Languages
• Rating (compared as numbers)

What it does not do:
• It adds no buttons, links, or toolbar icons.
• It does not change what the site shows, only the order of rows already on
  the page.
• It collects no data and makes no network requests.

This is an unofficial, independent project. It is not affiliated with or
endorsed by Vimm's Lair.

Source code: https://github.com/ToniFeliudeC/vimmsslair-tablesort-extension

## Single purpose (Chrome)

Sorts the listing tables on vimm.net when the user clicks a column heading.

## Permission justification (Chrome)

Host access to vimm.net: the content script needs to read the listing table
and reorder its rows on that site. It runs nowhere else.

## Data usage (Chrome privacy tab)

- Collects no user data. Leave every data type unchecked.
- Certify all three disclosures (no selling, no unrelated use, no
  creditworthiness use).
- Privacy policy URL:
  https://github.com/ToniFeliudeC/vimmsslair-tablesort-extension/blob/main/PRIVACY.md

## Remote code (Chrome)

No, the extension does not use remote code.

## Visibility

Unlisted is recommended. Anyone with the link can install it, but it does not
show up in store search.

## Assets checklist

- [x] Icon, 128x128: `icons/icon-128.png`
- [ ] At least one screenshot, 1280x800 or 640x400. Show a sorted table with
      the arrow visible. Crop or blur anything other than the table itself.
- [ ] Optional small promo tile, 440x280.

## Packaging

Zip only the files the extension needs, from the repository root:

```sh
zip -r vimm-table-sort.zip manifest.json content.js styles.css icons
```

Chrome may show a warning about the `browser_specific_settings` key. It is
only used by Firefox and is safe to ignore.
