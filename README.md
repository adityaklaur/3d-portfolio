<div align="center">

# Aditya Kumar Laur — Portfolio

**AI/ML & Generative AI Engineer** · final-year B.Tech CSE (AI & ML), IILM University

An interactive 3D portfolio: press keys on a 3D keyboard of my tech stack, browse my projects, and get in touch.

[GitHub](https://github.com/adityaklaur) · [LinkedIn](https://www.linkedin.com/in/adityaklaur/) · [Résumé](public/Aditya_Kumar_Laur_Resume.pdf)

![Portfolio preview](public/assets/seo/og-image.png)

</div>

## Projects featured

| Project | What it is |
|---|---|
| [FinTrust AI](https://github.com/adityaklaur/fintrust_ai) | Source-grounded RAG copilot for Indian banking/UPI grievances — 92.6% source-hit rate, 100% citation coverage |
| [Healthcare RAG](https://github.com/adityaklaur/healthcare-rag) | Clinical Q&A with PostgreSQL + pgvector, row-level security and a five-state trust engine |
| [SpacePlanner](https://github.com/adityaklaur/spaceplanner) ([live](https://spaceplanner-two.vercel.app)) | SGP4 conjunction screening with a real-time 3D globe (React + Three.js, Flask) |
| [Halo-CME Detection](https://github.com/adityaklaur/halo_cme) | Research prototype detecting solar-wind disturbances in Aditya-L1 data |
| [EvoX-DDoS](https://github.com/adityaklaur/EvoX-DDoS) | DDoS detection with conformal uncertainty, SHAP and explanation-drift monitoring |
| [AI Research Assistant](https://github.com/adityaklaur/rag-research-assistant) | Upload documents and ask grounded questions (FastAPI + ChromaDB + Gemini) |
| [SupportDesk](https://github.com/adityaklaur/support-desk-system) | Full-stack support-ticket workspace (React + FastAPI + SQLModel) |

## Run locally

Requires Node.js 22.13+ (for the pinned pnpm 11).

```bash
corepack enable
pnpm install
cp .env.example .env.local   # optional: RESEND_API_KEY for the contact form
pnpm dev                     # http://localhost:3000
```

Production build: `pnpm build && pnpm start`.

## Where to edit content

| What | File |
|---|---|
| Name, tagline, email, social links, site URL | `src/data/config.ts` |
| 3D keyboard skills (24 keys, 6 per row) and experience | `src/data/constants.ts` |
| Projects, write-ups and tech badges | `src/data/projects.tsx` |
| Project images | `public/assets/projects-screenshots/<id>/`, wallpapers in `public/assets/backgrounds/<id>.jpg` |
| Keycap logos | `public/assets/keyboard/logos/<skill>.svg` (white Simple Icons glyphs) |
| Résumé PDF | `public/Aditya_Kumar_Laur_Resume.pdf` |

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public URL used for canonical links, sitemap and social previews |
| `RESEND_API_KEY` | Enables the contact form (emails go to the address in `config.ts`) |
| `NEXT_PUBLIC_WS_URL` | Optional realtime server for live cursors/chat; leave empty to disable |
| `UMAMI_SITE_ID`, `UMAMI_DOMAIN` | Optional Umami analytics; nothing loads unless set |

## Credits

Built on the open-source [3D Portfolio](https://github.com/Naresh-Khatri/3d-portfolio) by Naresh Khatri (MIT). The 3D keyboard is rendered with Chibi. Brand icons from [Simple Icons](https://simpleicons.org).
