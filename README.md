# Jiran Kurian Puliyanmakkal — Website (`jirankurian.in`)

Personal founder & systems-architect portfolio and **Innvt** ecosystem hub for **Jiran Kurian Puliyanmakkal (JP)**.

## Stack

- **Next.js `16.5.3`** App Router (`output: 'standalone'`)
- **React `19`** & **TypeScript** (`strict: true`)
- **Tailwind CSS `4`** with Dark & Light Spatial Glassmorphism tokens (WCAG AA/AAA calibrated)
- **Self-Hosted Typography:** `geist` (`GeistSans` + `GeistMono`) — zero external font CDNs
- **Container:** Multi-stage non-root `node:22-alpine` (`nextjs:nodejs`, UID/GID `1001`) with `GET /api/health`

## Local Development

```bash
npm install
npm run dev
```

## Verification Commands

```bash
npm run type-check
npm run lint
npm run build
```

## Security & Licensing

- **Repository:** `jirankurian/jirankurian.in` (personal founder repository)
- **License:** Apache-2.0 (`LICENSE`)
- **Security Policy:** NSA CNSA 2.0 Post-Quantum standard (`SECURITY.md`)
- **Zero-Leak Enforcement:** Automated boundary & secret guard (`.github/workflows/zero-leak-ci.yml`)
