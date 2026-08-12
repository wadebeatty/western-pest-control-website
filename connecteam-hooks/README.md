# Western Pest — Connecteam Hooks

Standalone Netlify mini-site that receives Connecteam chat/schedule webhooks and stores recent events in Netlify Blobs.

Deploy this folder as its **own** Netlify site (base directory `connecteam-hooks/`, or deploy from inside this directory). Do not point the main marketing site publish directory here.

## Endpoints

| Method | URL | Auth |
|--------|-----|------|
| `POST` | `/hooks/connecteam` | Header `x-webhook-secret` = `CONNECTEAM_WEBHOOK_SECRET` |
| `POST` | `/.netlify/functions/connecteam-webhook` | same |
| `GET` | `/hooks/recent?token=…&limit=50` | Query `token` or header `x-read-token` = `CONNECTEAM_HOOKS_READ_TOKEN` |
| `GET` | `/.netlify/functions/recent` | same |

## Environment variables

Set these in the Netlify UI or CLI (never commit real values):

- `CONNECTEAM_WEBHOOK_SECRET` — shared secret Connecteam sends in `x-webhook-secret`
- `CONNECTEAM_HOOKS_READ_TOKEN` — token required to read recent events

## Local development

```bash
cd connecteam-hooks
npm install
npx netlify dev
```

## Deploy (production)

See the pull request description for the full Wade / Netlify CLI steps (site name suggestion: `western-connecteam-hooks`).

After pulling dependency fixes, redeploy from this folder:

```bash
cd connecteam-hooks
npm install
npx netlify deploy --prod
```

## Notes

- `package.json` sets `"type": "module"` and pins `@netlify/blobs@10.7.12` + `@netlify/runtime-utils@2.3.0` (CJS+ESM dual build) so production does not hit `ERR_REQUIRE_ESM` from older Blobs/`runtime-utils` combos.
- Functions use `.mts` + dynamic `import("@netlify/blobs")` so the ESM export map is preferred.
