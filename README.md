# Anushka Nim — Portfolio

Personal portfolio showcasing research, selected projects, campus leadership and contact information.

## Development

```bash
npm ci
npm run dev
```

Open http://localhost:3000. The portfolio uses Next.js, TypeScript and React. Photo assets are stored locally in `public/photos`.

## Portfolio assistant

Set `HF_TOKEN` in `.env.local` (or the Vercel project's environment variables) to enable the Hugging Face-backed assistant. Preset topics and contact information remain available without a token. Never commit credentials.

## Production

```bash
npm run build
npm start
```

The main branch is connected to Vercel for production deployments.
