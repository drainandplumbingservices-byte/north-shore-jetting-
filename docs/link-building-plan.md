# Call tracking (quick answer)

Your shared number `(847) 409-1362` cannot tell by itself whether a call came from this website vs dpsplumber.com vs a truck magnet.

**What the site already does**
- Every tap on a Call button is logged → view at `/insights` (password = your `ADMIN_PASSWORD` secret).
- That tracks *intent* (someone clicked to call), not which inbound ring was from the website.

**What you need for true “this call came from the website”**
1. Get a second phone number from CallRail, Twilio, or Google Voice that **forwards** to 847-409-1362.
2. Put that number only on northshorejetting.com via the `NEXT_PUBLIC_TRACKING_PHONE` app secret (or Vercel env).
3. Keep 847-409-1362 everywhere else (trucks, dpsplumber.com, Google Business Profile if preferred).
4. Then calls that dial the tracking number = website calls.

Until that second number exists, use `/insights` click reports + ask callers “did you find us on northshorejetting.com?”

---

# Link building & citations plan

**Honest limit:** Nobody can buy or invent “great” backlinks that stay safe with Google. Quality links come from real listings, memberships, partners, and coverage. This plan is what actually moves local rankings for `northshorejetting.com` and `www.dpsplumber.com`.

Use the **same NAP everywhere** (matches Google Business Profile + dpsplumber.com):

- **Name:** Drain & Plumbing Services  
- **Address:** 95 Meyerson Way, Wheeling, IL 60090  
- **Phone:** (847) 409-1362  
- **Websites:** https://www.dpsplumber.com · https://northshorejetting.com  

---

## Tier 1 — do these first (highest ROI)

| Action | Site(s) | Why it matters |
| --- | --- | --- |
| Claim / complete **Google Business Profile** | Both (or one GBP with both URLs in description + website field rotation carefully) | Dominates local pack; not a classic backlink but #1 local ranking lever |
| Keep **BBB** profile current; add northshorejetting.com where allowed | Both | Trust + citation |
| **Apple Business Connect** + **Bing Places** | Both | Maps + citation consistency |
| Cross-link sites | Jetting ↔ DPS | Entity clarity: jetting site ↔ full plumbing site (already in schema `sameAs`) |
| Ask for **Google reviews** after every jetting / plumbing job | GBP | Reviews beat most directory links for local |

### Suggested GBP website strategy

- Primary website on GBP: `https://www.dpsplumber.com` (established brand).  
- In GBP description + posts: “Hydro jetting details: northshorejetting.com”.  
- Optional: create GBP products/services for Hydro Jetting linking to northshorejetting.com service pages.

---

## Tier 2 — local / industry links worth pursuing

| Target | Link / path | Ask for |
| --- | --- | --- |
| Northbrook Chamber of Commerce | https://business.northbrookchamber.org/list | Member directory listing + website link |
| Wheeling / Northwest Suburban chamber (if member or join) | Local chamber site | Directory + event sponsorship page |
| Supplier partner pages (Ferguson, Kohler, Moen, etc.) | Manufacturer “find a pro” / dealer directories | Claim dealer profile; request website URL |
| PHCC / Illinois plumbing associations | State / national member directories | Membership listing |
| Local commercial property managers / restaurant groups | Their vendor pages | “Preferred vendor” link after good work |
| Sponsorships (youth sports, village events, food pantry) | Sponsor thank-you pages | Homepage or about-page link with exact NAP |

---

## Tier 3 — citations (consistency > spammy volume)

Claim/update with identical NAP + both URLs where fields allow:

1. Yelp  
2. Angi  
3. HomeAdvisor / Angi network  
4. Thumbtack  
5. Facebook Business (already in `sameAs`)  
6. Instagram / YouTube (already linked)  
7. Nextdoor Business  
8. MapQuest / Foursquare  
9. Yellow Pages / Superpages (only if already listed—don’t mass-create junk)  
10. City / township contractor lists if Wheeling or Cook County publishes one  

**Avoid:** paid “1000 backlinks” packages, PBNs, exact-match spam blogs, automated directory blasts. Those can hurt both domains.

---

## Tier 4 — content links (earns links over time)

Publish on **northshorejetting.com** (already structured for this):

- Unique town pages (done)  
- Seasonal guides (“Why North Shore sewer lines back up after spring thaw”)  
- Offer local journalists / village news a short expert quote on drain backups  
- Guest tips for chamber newsletters (they often link back)

On **dpsplumber.com**:

- Add a clear hub page: “Hydro Jetting” → links to `https://northshorejetting.com/services/hydro-jetting`  
- Add footer or services nav link to the jetting site  

---

## Outreach email (copy/paste)

**Subject:** Directory listing update — Drain & Plumbing Services (Wheeling / Northbrook)

```
Hi [Name],

We’re Drain & Plumbing Services at 95 Meyerson Way, Wheeling, IL 60090
(phone 847-409-1362). Could you please update or add our listing with:

Website (full plumbing): https://www.dpsplumber.com
Hydro jetting site: https://northshorejetting.com

We serve Northbrook and nearby North Shore communities with residential
and commercial hydro jetting and plumbing.

Thank you,
[Your name]
Drain & Plumbing Services
```

---

## Tracking

| Date | Target | Status | URL of live link | Notes |
| --- | --- | --- | --- | --- |
|  | Google Business Profile |  |  |  |
|  | Northbrook Chamber |  |  |  |
|  | BBB |  |  |  |
|  | Apple Business Connect |  |  |  |
|  | Angi |  |  |  |

Re-check NAP quarterly. One wrong phone or old city across citations undoes a lot of local SEO work.
