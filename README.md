# Taransh Goyal’s UGC portfolio

A single static site with six local MP4s, thumbnails from the footage, the supplied portrait, and the original analytics screenshot. The build uses Node.js alone. Contact links open a draft in the visitor’s email app.

## Push the first commit to GitHub

Unzip the download, open a terminal in the extracted `ugc-portfolio` folder, and run the following commands. The whole `assets/` folder belongs in this first commit.

```sh
git init -b main
git add .
git commit -m "Add UGC portfolio"
git remote add origin https://github.com/TaranshG/UGCPortfolio.git
git push -u origin main
```

## Deploy on Vercel

1. In Vercel, choose **Add New → Project**, import **TaranshG/UGCPortfolio**, select the plan you’ll use for paid creator outreach, and name the project **taransh**. Select the repository root and use **main** as the production branch.
2. Deploy. The checked-in `vercel.json` sets the **Other** preset, runs `node build.mjs`, and publishes `dist`. Leave the install command and environment variables at their defaults for `https://taransh.vercel.app`.
3. In **Settings → Domains**, confirm the assigned production URL. If Vercel assigns another URL, or if you later add a custom domain, set **`PORTFOLIO_ORIGIN`** to the full HTTPS origin in **Settings → Environment Variables** for Production, then redeploy. The build uses that one value for the canonical URL, social preview, sitemap and robots file.
4. On the live domain, open the home page on a phone, play the featured reel, and check `/robots.txt` and `/sitemap.xml`. Confirm the Email me button opens an addressed email draft in your mail app.

The default host returned Vercel’s `DEPLOYMENT_NOT_FOUND` response on December 14, 2026. You can confirm whether that name is assignable in the Vercel dashboard when you import the project.

## Plan and media limits

This build fits Vercel’s published CLI source limits of 100 MB on Hobby and 1 GB on Pro. The six MP4s can ship with the site. Hobby includes 100 GB of Fast Data Transfer, and Vercel lists 1 TB of included Fast Data Transfer on Pro. The page fetches an MP4 only when that reel is opened. [Vercel limits](https://vercel.com/docs/limits) · [Hobby allowances](https://vercel.com/docs/plans/hobby) · [Pro usage](https://vercel.com/docs/pricing/regional-pricing)

Vercel reserves Hobby for personal, non-commercial use. Because this portfolio is meant to get paid brand work, use Pro for this purpose if you choose Vercel. For a free hosting option, the same static build fits Cloudflare Pages’ 25 MiB limit per asset. With Cloudflare Pages, use the same build command and output directory and set `PORTFOLIO_ORIGIN` to the production `.pages.dev` URL. [Vercel commercial usage guidelines](https://vercel.com/docs/limits/fair-use-guidelines#commercial-usage) · [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)

## Build locally

From the project root, run `node build.mjs` or, to view it in a browser, follow it with `python3 -m http.server 8000 --directory dist` and open [port 8000](http://localhost:8000). The local server is for previewing the static output. Use the live deployment for the final CDN playback and seeking check.

## Analytics

Taransh supplied the 35,000 and 20,000 video view counts, the production time, and the promotion context. The supplied screenshot shows 895 site visitors and 1,368 page views. It shows site totals and does not provide a referral or conversion breakdown.
