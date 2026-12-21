# North Shore Jetting — northshorejetting.com

Hydro-jetting marketing site for **Drain & Plumbing Services** (same company as [dpsplumber.com](https://www.dpsplumber.com)). Focus: residential & commercial hydro jetting in Northbrook, IL and nearby North Shore suburbs.

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847).

## What’s included

- Service pages (hydro jetting, residential, commercial)
- Local SEO town pages + FAQ content
- Blog/resources for continuous SEO updates (`src/lib/blog.ts`)
- Contact form + phone-click tracking (`/insights`)
- NAP-aligned LocalBusiness schema (matches dpsplumber.com)
- Photos from real DPS job sites
- Link-building plan: `docs/link-building-plan.md`

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Defaults to `https://northshorejetting.com` |
| `NEXT_PUBLIC_TRACKING_PHONE` | Optional dedicated website phone (forwards to 847-409-1362) |
| `ADMIN_PASSWORD` | Password for `/insights` (call clicks + leads) |
| `DATABASE_URL` | Set automatically when published with Postgres |

## Contact / NAP

- **Name:** Drain & Plumbing Services  
- **Address:** 95 Meyerson Way, Wheeling, IL 60090  
- **Phone:** (847) 409-1362  
- **Email:** plumbingclaims@gmail.com  
- **Jetting site:** https://northshorejetting.com  
- **Full plumbing:** https://www.dpsplumber.com  
