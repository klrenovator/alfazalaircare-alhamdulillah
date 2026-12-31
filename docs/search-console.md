# Google Search Console — how to claim the site

Everything below is done in Google's own console. The website is already
prepared for it: there is a verification tag slot, a sitemap, and a robots.txt
that announces the sitemap. Nothing needs building for the Domain-property
route, and one environment variable for the HTML-tag route.

---

## 1. Which property, and what to type in the box

Search Console asks for a **property**, which is the name of the thing you want
data for. There are two kinds, and they are not interchangeable.

| Kind | What you type | Covers | Verification |
| --- | --- | --- | --- |
| **Domain** (recommended) | `alfazalaircare.com` | Every subdomain, every protocol, `www` and non-`www` — one property for the whole domain | DNS TXT record |
| **URL prefix** | `https://www.alfazalaircare.com/` | Exactly that prefix only | HTML tag, HTML file, GA4, GTM or DNS |

**Type only the domain. No `https://`, no `www`, no trailing slash.** The box
rejects the rest, and `https://alfazalaircare.com` is a *different* property from
`alfazalaircare.com`, which is how people end up with half their traffic missing.

For the URL-prefix kind, the trailing slash **is** required, and the host must be
the one that serves the pages: `www.`, because the apex redirects to it.

### Why Domain is the better choice here

The site answers on `www.alfazalaircare.com`, redirects the apex to it, and has
three locales plus 2,619 URLs under that host. A Domain property counts all of
it, including the redirect, in one place, and it survives a later move to a
different host. It needs one DNS record and no code change at all.

Choose URL prefix only if you cannot get into the DNS panel. It is not a dead end
— the site accepts the tag immediately — but you may later want the Domain
property anyway for the apex redirect.

---

## 2. Domain property, step by step (DNS)

1. Open <https://search.google.com/search-console> and sign in with the business
   Google account — the same one that owns the Google Business Profile, so the
   two do not sit under different logins.
2. **Add property** → left-hand box, **Domain**.
3. Type `alfazalaircare.com` → **Continue**.
4. Google shows one TXT record. It looks like:

   ```
   Type:  TXT
   Name:  @
   Value: google-site-verification=abc123...
   ```

5. Open the DNS panel of whoever holds the domain — the registrar, Cloudflare, or
   Vercel Domains. Add a **TXT** record with exactly that name and value. If a
   TXT record already exists on `@` (usually SPF or Resend), add a second one;
   TXT records are additive and several may coexist.
6. Back in Search Console, press **Verify**. It usually passes within minutes;
   DNS can take up to 48 hours, and pressing verify again later is free.
7. Once verified, open **Sitemaps** and submit `sitemap.xml` (relative — the
   property supplies the domain). `robots.txt` already announces the same file,
   so this is a nudge, not a requirement.

Leave `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` empty for this route. Google never
asks the site for a tag when the domain is proven by DNS.

---

## 3. URL-prefix property, step by step (HTML tag)

1. **Add property** → right-hand box, **URL prefix**.
2. Type `https://www.alfazalaircare.com/` → **Continue**.
3. In the verification panel, expand **HTML tag**. Google shows:

   ```html
   <meta name="google-site-verification" content="abc123DEF..." />
   ```

4. Send only the token inside `content="..."` — not the whole tag.
5. It goes into Vercel → Project → Settings → Environment Variables as
   `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, then redeploy. The tag is rendered by
   `app/(site)/[locale]/layout.tsx`; while the variable is empty, no tag is
   emitted at all.
6. Confirm by loading the homepage and searching the page source for
   `google-site-verification`. Then press **Verify**.

The **HTML file** method also works without an environment variable: drop the
downloaded `google....html` file into `public/` and it is served from the root.
It is one more file to remember, which is why the tag is the documented route.

---

## 4. After verification

- **Sitemaps → submit `sitemap.xml`.** Expect crawling to take days, not hours:
  the sitemap lists 2,619 URLs across three locales.
- **URL Inspection →** paste two or three important URLs (`/`, `/pricing`,
  `/aircond-price-included`) and press *Request indexing* for each. This is a
  manual nudge that works on single URLs, not on thousands.
- **Performance** stays empty for a few days. That is normal and not a fault.
- **Bing Webmaster Tools** can import a verified Search Console property in one
  click — do that instead of pasting a second token. After that, IndexNow can be
  switched on (`INDEXNOW_SECRET`) so new URLs are pushed the moment they ship.

---

## 5. What the owner has to send

| Route | What to send |
| --- | --- |
| Domain (DNS) | Nothing — it never touches the code. |
| URL prefix (tag) | The token from `content="..."`. |
| URL prefix (file) | The downloaded `google....html` file. |

Either way, the thing that decides the outcome is which Google account owns the
property: use the business account, not a personal one, and add a second owner
later if someone else will need access.
