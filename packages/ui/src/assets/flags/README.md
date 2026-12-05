# Country Flags (Figma `130:2`)

Source: Design file **12 · Country Flags** — 24 × 4:3 vector components.

- `svg/*.svg` — exported from Figma Flag symbols (do not redraw by hand)
- `data-uris.ts` — base64 data URIs generated from those SVG files for `<img>` use without SVGR
- `index.tsx` — `Flag` component + `PHONE_COUNTRIES` dial list for `PhoneField`

Regenerate data URIs after replacing any SVG:

```powershell
# from packages/ui — rebuild data-uris.ts from svg/
```
