# Mishkat Photography — website

SEO-optimised website for **Mishkat Photography, Bahawalpur**. Built with Jekyll, so GitHub Pages hosts it for free and rebuilds it automatically every time you change a file or add a blog post.

---

## 1. Put the website on GitHub (one time, ~10 minutes)

1. Create a free account at **github.com** (choose a username like `mishkatphotography`).
2. Click **+ → New repository**.
   - Name it **`mishkatphotography.github.io`** (your username + `.github.io`) — this gives you the free address `https://mishkatphotography.github.io`.
   - Set it to **Public** → **Create repository**.
3. On the new repository page click **uploading an existing file**. Unzip `mishkat-photography-website.zip` on your computer, open the folder, select **everything inside it** (all files and folders) and drag them into the GitHub page. Click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/ (root)** → **Save**.
5. Wait 1–2 minutes and open `https://YOUR-USERNAME.github.io`. Your website is live.
6. Open `_config.yml` on GitHub (pencil icon ✏️) and change `url:` to your real address. Commit.

## 2. Connect your own domain (recommended for ranking and trust)

Buy `mishkatphotography.com` or `mishkatphotography.pk` (PKNIC or any registrar). Then:

1. In your domain's DNS settings add four **A records** for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a **CNAME** record for `www` pointing to `YOUR-USERNAME.github.io`.
2. On GitHub: **Settings → Pages → Custom domain** → type `mishkatphotography.com` → Save → tick **Enforce HTTPS** once it becomes available.
3. In `_config.yml` set `url: "https://mishkatphotography.com"`.

## 3. Things to fill in `_config.yml`

| Setting | What to put |
|---|---|
| `street_address` | Only if your address is shown on Google Business Profile. Leave `""` if you hide it. |
| `hours` / `hours_display` | Your real working hours |
| `email` | A business email (optional) |
| `google_maps_url` | Your Google Business Profile share link (after it's verified) |
| `google_review_url` | Your "Ask for reviews" link from Google Business Profile |
| `facebook`, `tiktok`, `youtube` | Your profile links, if you have them |
| `google_analytics` | Your GA4 Measurement ID (`G-…`) |
| `google_site_verification` | The code from Google Search Console's "HTML tag" method |

Prices and package contents live in `_data/packages.yml` and `_data/addons.yml`. FAQs in `_data/faqs.yml`. Cities in `_data/areas.yml`. Change them once — every page updates.

## 4. Replace the placeholder photos

All photos are in `assets/images/`. Upload your own photos **with the same file names** (GitHub: open the folder → *Add file → Upload files*, it replaces files with the same name).

| File | Where it shows | Shape |
|---|---|---|
| `hero.jpg` | Home page, big photo (a couple) | portrait 1000×1250 |
| `hero-2.jpg` | Home page, small photo | portrait 640×800 |
| `wedding.jpg`, `prewedding.jpg`, `video.jpg`, `events.jpg` | Service cards + service pages | portrait 800×1000 |
| `about.jpg` | About page (a photo of you!) | portrait 800×1000 |
| `portfolio/*.jpg` | Portfolio page + home gallery (listed in `_data/gallery.yml`) | portrait 900×1125 |
| `blog-*.jpg` | Blog post covers | landscape 1600×900 |

Keep each photo **under ~400 KB** (export at 80% JPG quality, or use squoosh.app). Fast pages rank better.

## 5. Add a blog post

See **HOW-TO-ADD-A-BLOG-POST.md**.

## 6. Tell Google about the site

1. **Google Search Console** → add property → verify with the HTML tag (put the code in `_config.yml`).
2. Submit the sitemap: `https://YOUR-DOMAIN/sitemap.xml`.
3. Add your website link to your **Google Business Profile**, Instagram bio and Facebook page.

---

**What's built in for SEO:** keyword-targeted page for each service, local business schema (ProfessionalService with prices, areas served, Instagram), FAQ schema, breadcrumb and blog-post schema, automatic sitemap and RSS feed, Open Graph share image, fast static pages, mobile-first layout, WhatsApp booking form and click-to-WhatsApp/call buttons with Google Analytics lead tracking.
