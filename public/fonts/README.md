# Migra font files

The customer preview (`src/components/offers/create/CustomerPreview.tsx`) uses the
Migra typeface, wired up via `@font-face` in `src/app/globals.css`.

Place the licensed font files here. Any of these names work (woff2 preferred,
the original .otf files from Pangram Pangram also work as-is):

- `Migra-Regular.woff2` / `PPMigra-Regular.otf` / `Migra-Regular.otf`
- `Migra-Extrabold.woff2` / `PPMigra-Extrabold.otf` / `Migra-Extrabold.otf`

Download Migra from Pangram Pangram: https://pangrampangram.com/products/migra
(free for personal use; commercial use requires a license).

Until the files are added, the preview falls back to Georgia / serif.
