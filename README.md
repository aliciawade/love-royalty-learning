# The Love Royalty Brand Enterprize learning site

Free static website for The Love Royalty Brand Enterprize, the spiritual life coaching and learning portfolio of Loyal Jonez (legal and business name: Alicia L. Wade, sole proprietor, Washington State). Launch date: January 6, 2027.

This repository is the public home for the eight free signup guides and for pages that point to the paid workbooks. Paid workbook PDFs are **not** stored or downloadable here.

Expected GitHub Pages URL after Pages is enabled and `main` is published:

**https://aliciawade.github.io/love-royalty-learning/**

## Legal templates — not legal advice

The Privacy Policy, Terms of Use, Disclaimer, and Cookies pages are **templates to review with an attorney**. They are not legal advice. Each legal page also carries this notice as an HTML comment at the top of the source.

Replace these clearly marked placeholders before relying on the contact details:

- `[BUSINESS CONTACT EMAIL]`
- `[BUSINESS MAILING ADDRESS]`

Do not invent testimonials, statistics, credentials, or results. FTC endorsement rules: this site currently has no testimonials.

## What is on the site

| Page | Path |
| --- | --- |
| Home | `/index.html` |
| Our brands | `/brands.html` |
| The Enlightened Academy | `/pathways/enlightened-academy.html` |
| Witch-Ology & Alchemy Institutes | `/pathways/witch-ology.html` |
| Inner Clarity & Daily Life | `/pathways/inner-clarity.html` |
| Paper Path | `/pathways/paper-path.html` |
| Couples Guide 2 Life | `/pathways/couples.html` |
| Awakened Parenting | `/pathways/awakened-parenting.html` |
| Sacred Elements | `/pathways/sacred-elements.html` |
| Course Builder & Founder Toolkit | `/pathways/founder-toolkit.html` |
| Privacy Policy | `/legal/privacy.html` |
| Terms of Use | `/legal/terms.html` |
| Disclaimer | `/legal/disclaimer.html` |
| Cookies | `/legal/cookies.html` |

Free PDFs live in `/downloads/` and can be downloaded directly.

## Paid workbooks and store links

These paid workbooks are **not** hosted here:

- The Repair Ritual — $37
- Casting the Circle — $29
- Rewire Gently — $24
- Awakened Parenting Vol I Family Workbook — $24

Every buy button and every brand-site link reads its URL from **`js/store-config.js`**. There is a separate entry for each product and each brand. Today each product entry points at the live storefront:

`https://whop.com/the-witch-ology-and-alchemy-institution`

When an exact Whop product URL is ready, change only that product’s `url` in `js/store-config.js`.

Brand websites currently listed:

- The Enlightened Academy: `https://www.the-enlightened-academy.com/`
- The Enlightened Academy courses: `https://www.the-enlightened-academy.com/our-courses-workshops`
- Couples Guide 2 Life: `https://www.thecouplesguide2life.com/`
- The Fifth Vibration: `https://www.the-fifth-vibration.com/`
- Talking Controversial: `https://www.talkingcontroversial.com/`
- Witch-Ology & Alchemy Institute: placeholder `[WITCH-OLOGY BRAND SITE URL]` until the live URL is added to `brands.witch-ology.url`

To publish the Witch-Ology site link, set `brands["witch-ology"].url` in `js/store-config.js` to the real URL. Leave it `null` to keep the placeholder.

## Email signup slot

Each pathway page has a marked slot (`SIGNUP_FORM_SLOT`) for a future email form. A form service has not been chosen. Downloads work without signup. A CAN-SPAM-ready consent and unsubscribe note sits next to the slot.

## Cookies and consent

- The site currently sets no non-essential cookies.
- The banner offers Accept and Decline.
- The choice is stored in `localStorage` under `love-royalty-consent`.
- Future analytics or third-party embeds must load only after Accept, through `LoveRoyaltyConsent.loadIfAccepted()` in `js/consent.js`.

## Local preview

From the repository root:

```bash
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080/`.

## GitHub Pages deployment

A GitHub Actions workflow is in `.github/workflows/pages.yml`. It publishes the static files when `main` is updated.

**Loyal must enable Pages once** (repository admin):

1. Open the repository on GitHub: `aliciawade/love-royalty-learning`.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. After the workflow on `main` succeeds, the site is at `https://aliciawade.github.io/love-royalty-learning/`.

Fallback if you prefer branch publishing instead of Actions: **Settings → Pages → Source → Deploy from a branch → `main` → `/` (root)**. This site is plain HTML, so either source works. Use only one source at a time.

`.nojekyll` is included so GitHub does not run Jekyll on the files.

## Custom domain later

Loyal will point her own `.com` at this site later. Add the custom domain in **Settings → Pages → Custom domain** first, then set DNS. DNS changes can take up to 24 hours.

### Where the CNAME file goes

- If Pages publishes **from a branch**, GitHub adds a `CNAME` file at the **root of the publishing source**. For this repository that is the repository root: `/CNAME`. The file contains only the custom domain, for example `www.example.com` or `example.com`, with no `https://` and no path.
- If Pages publishes **with the GitHub Actions workflow**, GitHub’s current documentation says a `CNAME` file is ignored and is not required. Still set the custom domain in **Settings → Pages**. If you also keep a `CNAME` file for a later switch back to branch publishing, put it at the repository root: `/CNAME`.

Do not add a `CNAME` file until the real domain is chosen.

### DNS records

Use the GitHub Pages default host **`aliciawade.github.io`**. Do **not** include the repository name in the DNS target.

**Apex domain** (for example `example.com`):

| Type | Name | Value |
| --- | --- | --- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `AAAA` | `@` | `2606:50c0:8000::153` |
| `AAAA` | `@` | `2606:50c0:8001::153` |
| `AAAA` | `@` | `2606:50c0:8002::153` |
| `AAAA` | `@` | `2606:50c0:8003::153` |

If the DNS provider supports `ALIAS` or `ANAME` at the apex, that record can point `@` to `aliciawade.github.io` instead of the A/AAAA records.

Also create a `www` subdomain and point it at the same site:

| Type | Name | Value |
| --- | --- | --- |
| `CNAME` | `www` | `aliciawade.github.io` |

**Subdomain only** (for example `www.example.com` or `learn.example.com`):

| Type | Name | Value |
| --- | --- | --- |
| `CNAME` | `www` or `learn` | `aliciawade.github.io` |

After DNS resolves, turn on **Enforce HTTPS** in Settings → Pages.

Official reference: [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## What this site does not do

- No backend
- No paid services
- No analytics or tracking scripts
- No crisis hotline numbers
- No hosted paid workbook files
