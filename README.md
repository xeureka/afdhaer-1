# Afdher / GODCUSBO

A GODCUSBO website for Afdher Walaalaha Salt Production and General Trading Cooperative.

## Tech Stack

- Next.js 16  
- TypeScript  
- Tailwind CSS  
- Lucide React (for icons)

## Local development

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm preview
```

Cloudflare Workers setup and dashboard instructions are in
[`docs/CLOUDFLARE.md`](docs/CLOUDFLARE.md). The repository uses the OpenNext
Cloudflare adapter for Workers Builds; no GitHub Actions workflow is configured.
