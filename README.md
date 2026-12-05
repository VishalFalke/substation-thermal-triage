# Substation Thermal Triage

Interactive concept prototype: turn synthetic drone thermal findings into a ranked maintenance queue. Includes 30 findings, adjustable policy, evidence, evaluation metrics, reviewer overrides, and a guided tour with optional browser voice narration.

## Run locally

Requires Node.js 20 or newer. No dependencies or API keys required.

```sh
npm start
```

Open http://localhost:3000. Set PORT to choose another port.

## Publish on Replit from GitHub

1. Open https://replit.com/import and choose GitHub.
2. Select this repository and import it.
3. Run `npm start` and verify the preview.
4. Publish using Autoscale, with `node server.cjs` as the run command. The server listens on `0.0.0.0` and uses `PORT`, falling back to 3000.

The included server supports Replit imports that use Autoscale. The frontend can also be hosted on a static host by serving `public/`; it requires no build.

For updates, push to GitHub, pull changes into Replit using its Git pane, then republish. Automatic deployment is not configured.

## Prototype boundaries

- All findings, sites, expert labels, and time savings are synthetic or illustrative.
- Policy, overrides, and audit entries are in memory and reset on refresh.
- Override reasons are canned demo examples; they do not represent actual reviewer input.
- Audit messages about candidate evaluation cases do not add cases to the evaluation dataset.
- Work-order drafting, policy versioning, and go-live approval are simulated.
- Thermal thumbnails are generated SVG illustrations, not drone images.
- Google Fonts loads the optional IBM Plex fonts. System fonts are available as fallback.
- Voice narration uses browser speech synthesis and availability varies by browser.

This is a product demonstration, not a validated maintenance decision system.
