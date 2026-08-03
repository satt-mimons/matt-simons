# Assets needed

Every asset referenced by the site. Until supplied, the UI renders a dashed placeholder labeled `MISSING: <name>`.

| Name | Used on | Spec | Status |
|------|---------|------|--------|
| `hero-portrait` | Home — hero circular portrait | `/public/images/hero-portrait.png`, 360×480. Masked to a 140px circle, focal point set to `50% 26%` | **Received** |
| `highlight-the-desk` | Home — Recent Highlights, The Desk card | Reuses `/public/images/work-the-desk.png` | **Received** |
| `highlight-servicenow` | Home — Recent Highlights, Summer Strategy card | Reuses `/public/images/personality-servicenow.png` | **Received** |
| `personality-bridge` | Home — photo strip | `/public/images/personality-bridge.png`, 360×480 | **Received** |
| `personality-hockey` | Home — photo strip | `/public/images/personality-hockey.png`, 360×480 | **Received** |
| `personality-wharton` | Home — photo strip | `/public/images/personality-wharton.png`, 1024×682. Landscape source, centre-cropped to 3:4 | **Received** |
| `personality-waterfall` | Home — photo strip | `/public/images/personality-waterfall.png`, 360×480 | **Received** |
| `personality-diving` | Home — photo strip | `/public/images/personality-diving.png`, 360×480 | **Received** |
| `personality-servicenow` | Home — Summer Strategy card thumbnail (moved out of the strip) | `/public/images/personality-servicenow.png`, 768×1024 | **Received** |
| `work-the-desk` | Work — The Desk project thumbnail | `/public/images/work-the-desk.png`, 1024×488. Account email redacted from the header before committing | **Received** |
| `work-pipeline` | Work — Pipeline project thumbnail | Landscape ~16:10. Showing a "Coming soon" placeholder until a screenshot lands | **Placeholder** |

| `resume-pdf` | CV — download link | PDF, the version you want public | Missing |

## Notes

- Place final files under `/public/` (suggested: `/public/images/…`) and wire paths in content once ready.
- Do not invent assets; keep placeholders until files exist.
- Favicon / apple-touch / OG image not yet required this phase — add here when branding assets are decided.
