# Put this website on northshorejetting.com (GoDaddy)

## Plain English

- **GoDaddy** = you own the *name* `northshorejetting.com` (like a street address).
- **This project** = the *website building* (the house).
- GoDaddy does **not** automatically show the site we built here. You need a **host** (a place that runs the website), then you tell GoDaddy: “send visitors to that host.”

Easiest host for this site: **Vercel** (free to start, made for Next.js).

You are **not** transferring the domain away from GoDaddy. You only change DNS settings so the name points at the live site.

---

## Step 1 — Save the code in a repository

In this Cursor / Grok Build chat, click **Create repo** (if you have not already).  
That stores the website so Vercel can pull it.

---

## Step 2 — Put the site on Vercel (the host)

1. Go to [https://vercel.com](https://vercel.com) and sign up (GitHub login is easiest).
2. Click **Add New… → Project**.
3. Import the repository for this website.
4. Click **Deploy** (leave the Next.js defaults).
5. When it finishes, Vercel gives you a temporary link like `something.vercel.app`.  
   Open it — that is your site live on the internet (not on your domain yet).

Optional environment variables in Vercel → Project → Settings → Environment Variables:

- `NEXT_PUBLIC_SITE_URL` = `https://northshorejetting.com`
- `ADMIN_PASSWORD` = any password you choose (for `/insights`)

---

## Step 3 — Attach your GoDaddy domain in Vercel

1. In Vercel: your project → **Settings → Domains**.
2. Add `northshorejetting.com`.
3. Also add `www.northshorejetting.com` if offered.
4. Vercel will show the DNS records you must enter at GoDaddy.  
   **Copy those exact values** (do not guess).

Typical pattern (your screen may differ slightly):

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | an IP address Vercel shows (often `76.76.21.21`) |
| CNAME | `www` | `cname.vercel-dns.com` |

---

## Step 4 — Enter those records in GoDaddy

1. Log in at [https://www.godaddy.com](https://www.godaddy.com).
2. Open **My Products → Domains → northshorejetting.com → DNS** (or “Manage DNS”).
3. Remove old **A** / **CNAME** / **Forwarding** records that conflict with the website (especially any “forward to parked page” or GoDaddy website builder records), **or** edit them to match Vercel.
4. Add / edit the records exactly as Vercel listed.
5. Save.

Wait 15 minutes to a few hours. Then open:

- https://northshorejetting.com  
- https://www.northshorejetting.com  

---

## What you do *not* need to do

- Do **not** “transfer” the domain to Cursor or Vercel.
- Do **not** paste the website code into GoDaddy Website Builder — this is a different kind of site.
- Do **not** buy GoDaddy “Website Builder” just to host this project.

---

## If you get stuck

Send a screenshot of:

1. Vercel → Domains page  
2. GoDaddy → DNS records for northshorejetting.com  

…and we can tell you exactly which row to change.
