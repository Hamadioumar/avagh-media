# Deploying avaghmedia.com

For Namecheap **Shared Hosting (cPanel)**. Written for someone who has not done
this before — every step says where to click and how to know it worked.

The site is a static site: plain HTML, CSS, JavaScript and images. There is no
database, no server code and nothing to install on the server. Deploying is
literally copying files into a folder.

**Time:** about 20 minutes the first time, 5 minutes after that.

---

## Before you start — one thing to understand

Two separate things have to be true for `avaghmedia.com` to show your site:

| | What it does | Where you manage it |
|---|---|---|
| **DNS** | Points the domain name at a server | Namecheap → Domain List → Manage |
| **Hosting** | Actually stores and serves the files | cPanel |

The Namecheap **domain** panel you were looking at is the first one only. It
cannot serve a website by itself. Step 1 checks it is pointed correctly; Steps
2–4 put the files on the hosting.

---

## Step 1 — Check the domain points at your hosting

1. Go to **Namecheap → Domain List → Manage** next to `avaghmedia.com`.
2. Find the **NAMESERVERS** box on that page.

**If it says "Namecheap Web Hosting DNS"** — you are done, skip to Step 2.

**If it lists custom nameservers** that look like `dns1.namecheaphosting.com`
and `dns2.namecheaphosting.com` — also fine, skip to Step 2.

**If it says "Namecheap BasicDNS" or anything else**, change it:

- Open the dropdown and choose **Namecheap Web Hosting DNS**.
- Click the small green tick / **Save**.

DNS changes are not instant. Usually 15–30 minutes; occasionally longer. You can
continue with the next steps while it propagates.

> To check later whether it has taken effect, open a terminal and run
> `nslookup avaghmedia.com`. The IP it returns should match the "Shared IP
> Address" shown in your cPanel sidebar.

---

## Step 2 — Build the site and package it

On your computer, in the project folder:

```bash
npm install        # first time only
npm run package
```

That runs the production build and then creates the file you will upload:

```
dist/avaghmedia-site.zip     (about 5 MB)
```

The script prints a short checklist and refuses to finish if anything is missing.
You should see:

```
  OK    index.html at archive root
  OK    .htaccess at archive root
Ready to upload to public_html.
```

> **Why use the script instead of zipping by hand?** Two traps. You must zip the
> *contents* of `dist/avagh-media/browser/`, not the folder — zip the folder and
> your site ends up at `avaghmedia.com/browser/`. And Windows' built-in "Send to →
> Compressed folder" can silently leave out `.htaccess`, which is the file that
> forces HTTPS and stops visitors seeing a stale site after future updates.

---

## Step 3 — Upload to cPanel

1. In Namecheap, go to your account → **Hosting List** → **Manage** →
   **Go to cPanel**. (Or `https://avaghmedia.com:2083` once DNS has propagated.)
2. In cPanel, open **File Manager**.
3. In the left sidebar, click the **`public_html`** folder. This is your website
   root — whatever is in here is what the world sees.
4. **Turn on hidden files** (do this now, you will need it):
   top-right **Settings** → tick **Show Hidden Files (dotfiles)** → **Save**.
5. **Clear out the placeholder page.** A fresh account usually contains
   `default.html`, or an `index.html` that says "coming soon". Select those and
   click **Delete**. Leave `cgi-bin` and `.well-known` alone if they exist.
   > If `public_html` already has a live site in it, download a backup first:
   > select all → **Compress** → download the archive.
6. Click **Upload** in the toolbar, choose `dist/avaghmedia-site.zip`, and wait
   for it to reach 100%.
7. Go **back to `public_html`**, right-click `avaghmedia-site.zip` → **Extract** →
   confirm. Extract it *into* `public_html`, not a subfolder.
8. Delete `avaghmedia-site.zip` — no need to keep it on the server.

You should now see this directly inside `public_html`:

```
.htaccess          <- only visible because of step 4
assets/
favicon.ico
index.html
logo.PNG
main-<hash>.js
styles-<hash>.css
```

If `index.html` is inside a subfolder instead, move it and its siblings up one
level, or delete everything and redo step 7 more carefully.

---

## Step 4 — Turn on HTTPS

1. In cPanel, open **SSL/TLS Status** (under Security).
2. Tick `avaghmedia.com` and `www.avaghmedia.com`.
3. Click **Run AutoSSL**.

It takes a few minutes and is free. Once it finishes, the padlock appears in the
browser and the redirect rules in `.htaccess` take over — anyone typing
`http://` or `www.` is sent to `https://avaghmedia.com`.

> AutoSSL fails if DNS is not pointing at the hosting yet. If it errors, wait for
> Step 1 to propagate and run it again.

---

## Step 5 — Check it worked

Open `https://avaghmedia.com` and confirm:

- [ ] Padlock shown, no "not secure" warning
- [ ] `http://avaghmedia.com` redirects to `https://`
- [ ] `www.avaghmedia.com` redirects to `avaghmedia.com`
- [ ] The site loads in **Arabic, right-to-left** (that is the default)
- [ ] The flag dropdown top-right switches between العربية / English / Français,
      and the choice survives a page refresh
- [ ] The light/dark toggle works
- [ ] Scroll to **Our Partners** — the logo strip slides, and clicking any logo
      opens its panel
- [ ] Scroll to **Our Teams** — the round photos appear quickly (they are now
      about 20 KB each; if they crawl, `.htaccess` did not upload)
- [ ] Check it on your phone

---

## Deploying an update later

Every future deploy is the same three commands and one upload:

```bash
npm run package
```

Then in cPanel File Manager: upload the new zip into `public_html`, **Extract**,
and choose **Overwrite all files** when asked. Delete the zip.

You do not need to empty `public_html` first, and you never touch DNS or SSL
again.

**Important:** each build produces new filenames like `main-A1B2C3D4.js`. Old
ones are left behind on the server and are harmless, but if you want to tidy up,
delete `main-*.js` and `styles-*.css` files whose hash does not match the ones
referenced inside the current `index.html`.

---

## Two things worth doing after launch

**Add the hero video.** The homepage is already built to play one. Put a file at
`public/assets/videos/hero-loop.mp4`, run `npm run package`, and redeploy — no
code change needed. Recommended: 1920×1080, H.264, **no audio track**, a 6–10
second seamless loop, **under 3 MB**. Without a size limit a large file will make
the homepage slower than the image slideshow it replaces.

**Keep a copy of `original-assets/`.** That folder holds the full-resolution
originals of the team photos (about 68 MB). It is deliberately excluded from Git
and from the deploy. Copy it to a drive or cloud folder — if it is lost, the
high-resolution versions are gone.

---

## Troubleshooting

**"Index of /" or a file listing instead of the site**
`index.html` is not directly inside `public_html`. It is probably one folder
deeper. Move it and its siblings up.

**Site loads but has no styling, console shows 404s for `.js` / `.css`**
The files were extracted into a subfolder, or only some of them uploaded. Redo
Step 3.

**Changes do not appear after redeploying**
`.htaccess` is missing (check with hidden files shown), so the browser cached the
old `index.html`. Upload it, then hard-refresh with `Ctrl+Shift+R`.

**HTTPS shows "not secure"**
AutoSSL has not completed, or DNS is not pointing at the hosting yet. Re-run
Step 1 then Step 4.

**Redirect loop / "too many redirects"**
Some hosts already force HTTPS at their proxy, which can fight the rule in
`.htaccess`. Open `.htaccess` in File Manager's editor and comment out the three
lines under `# Force HTTPS` by putting `#` at the start of each.

**Arabic text shows as boxes or the wrong font**
The Cairo font is loaded from Google Fonts, so the visitor needs internet access
to `fonts.googleapis.com`. If that is blocked, the browser falls back to a system
font — the site still works, it just looks different.

---

## Editing content later

There is no admin dashboard — that was scoped out. Content lives in TypeScript
files, and changing it means editing a file, running `npm run package`, and
re-uploading:

| To change | Edit |
|---|---|
| Partners, logos, case studies | `src/app/data/partners.data.ts` |
| Portfolio projects | `src/app/data/campaigns.data.ts` |
| Team members and departments | `src/app/data/team.data.ts` |
| Hero slides and captions | `src/app/components/hero/hero.ts` |
| News articles | `src/app/components/news/news.ts` |
| Menu labels, buttons, alt text | `src/app/services/language.service.ts` |

Each of those files starts with a comment explaining its shape and what to fill
in. Every piece of text needs all three languages: `ar`, `en`, `fr`.

To add a partner logo, drop the image at
`public/assets/images/partners/<slug>.PNG` using the exact `slug` from
`partners.data.ts`. Until the file exists, that partner shows a styled wordmark
tile instead — nothing breaks.
