# NEURONEXUS 2.0

Production landing page for the NEURONEXUS 2.0 SVCE hackathon.

## Development

```powershell
npm install
npm run dev
```

## Verification

```powershell
npm run lint
npm run build
npm run preview
```

## Deployment

The project uses Vite and can be deployed on Vercel, Netlify, Cloudflare Pages, or a static host.

- Build command: `npm run build`
- Output directory: `dist`
- SPA fallback: configured in `vercel.json` and `public/_redirects`

Before deployment, replace the mailto registration URL in `src/data/eventData.js` with the final official registration portal URL and confirm the event date, deadline, venue, prize details, and coordinator information.
