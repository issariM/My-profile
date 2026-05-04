# Issari Mothanaprakun — Profile Page

Personal portfolio / profile page. Editorial dark aesthetic.

## Files

| File | Purpose |
|---|---|
| `My Profile.html` | Dev / source page. Loads `data.jsx` + `variation-dark.jsx` via Babel. Open this locally to develop. |
| `data.jsx` | Single source of truth for all CV / personal / faith / radio content. Exposes `window.ME`. |
| `variation-dark.jsx` | All React components for the page. Exposes `window.VariationDark`. |
| `My Profile (standalone-source).html` | Bundler input. Same as `My Profile.html` but with `<meta name="ext-resource-dependency">` tags so assets get inlined. |
| `data.standalone.jsx` / `variation-dark.standalone.jsx` | Mirror of dev files with a few `assets/...` paths swapped to `window.__resources` lookups. |
| `Issari Mothanaprakun.html` | The bundled standalone single-file output. This is what gets uploaded to Netlify. |
| `assets/portrait.jpg` | Hero photo. |
| `assets/seeker.jpg` | Bible-group photo. |
| `assets/Issari_CV.pdf` | Downloadable CV. |
| `PROJECT_SUMMARY.md` | Detailed project notes — page structure, visual system, edit log, identity reference. |

## Local development

Open `My Profile.html` directly in a browser, or serve the folder:

```bash
cd "My profile"
python3 -m http.server 8000
# then visit http://localhost:8000/My%20Profile.html
```

## Live site

Deployed to Netlify Drop. Re-bundle and re-upload `Issari Mothanaprakun.html` after edits — see `PROJECT_SUMMARY.md` § Build / re-bundle.
