# Project media

One folder per project, named after the project's `slug` in `src/lib/data/projects.ts`.

## Screenshots (in place)

Each project's landing-page screenshot lives in its folder as `preview.png`:

| Project                     | File                                                   | Size     |
| --------------------------- | ------------------------------------------------------ | -------- |
| Rossweisse Kas              | `static/media/projects/rossweisse-kas/preview.png`     | 1303x591 |
| GridZone Bomberman          | `static/media/projects/gridzone-bomberman/preview.png` | 1340x591 |
| Serba Tester App            | `static/media/projects/serba-tester-app/preview.png`   | 1206x594 |
| Sistem Pakar Rekomendasi OS | `static/media/projects/rekomendasi-os/preview.png`     | 958x597  |

These were copied from the `gambar halaman depan/` folder in the project root.

The parallax work section, the project cards, and the case-study video poster all read
the same path from `project.preview.src`.

## Replacing a screenshot

Overwrite the `preview.png` file, then update `preview.width` / `preview.height` for that
project in `src/lib/data/projects.ts` to the new pixel dimensions. Those two numbers are
set as `width`/`height` on the `<img>` so the browser reserves the correct space before the
image loads — if they are stale the row will shift slightly as the image arrives.

The media frame follows each image's own aspect ratio rather than forcing 16:9, so
screenshots are never cropped. Landscape browser captures work best.

To use `.jpg` / `.webp` instead, update `preview.src` (and `demoVideo.poster`) for that
project. If a file is missing entirely, the UI falls back to a typographic placeholder
that prints the expected path, so it never looks broken.

## Optional: demo videos

Each project also declares `demoVideo.src`, e.g.
`static/media/projects/<slug>/demo.mp4`. These are optional — the case-study page falls
back to the poster image and a "demo video in preparation" state when the file is absent.
Keep clips short and muted-friendly; update `durationLabel` to match.
