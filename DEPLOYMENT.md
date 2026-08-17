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

**You may already be done.** Namecheap sets this automatically when the domain and
the hosting are bought in the same order. It is only when hosting is added to a
domain you already owned that you have to change it by hand.

1. Go to **Namecheap → Domain List → Manage** next to `avaghmedia.com`.
2. Find the **NAMESERVERS** box on that page.

| What it says | What to do |
|---|---|
| **Namecheap Web Hosting DNS** | Nothing. Skip to Step 2. |
| `dns1.namecheaphosting.com` + `dns2.namecheaphosting.com` | Nothing. Skip to Step 2. |
| **Namecheap BasicDNS**, or anything else | Change it — see below. |

To change it: open the dropdown, choose **Namecheap Web Hosting DNS**, then click
the small green tick to save.

> ### ⚠ Read this before changing nameservers
>
> Namecheap's own documentation warns: *"Once the nameservers are changed, all the
> custom DNS records for your domain will be overwritten to our hosting ones."*
>
> **If `avaghmedia.com` currently receives email**, its MX records live in the
> current DNS and switching will break mail delivery until you recreate them in
> cPanel under **Zone Editor** and **Email Routing**. Screenshot your existing DNS
> records first (Namecheap → Manage → **Advanced DNS**) so you can put them back.
>
> If the domain is not yet used for anything, there is nothing to lose — go ahead.

Nameserver changes are not instant. Namecheap allows **up to 24 hours**, though in
practice it is usually much quicker. You can do Steps 2 and 3 while you wait.

> To check whether it has taken effect, run `nslookup avaghmedia.com` in a
> terminal. The IP returned should match the **Shared IP Address** shown in your
> cPanel sidebar.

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

## Step 2.5 — Replacing a site that is already deployed

If `public_html` already contains a live site, do **not** just select everything
and delete. Work through this first — it takes five minutes and gives you a
rollback.

### a) Check whether anything else lives in public_html

This is the one step that can cause real damage. **Addon domains and subdomains on
cPanel usually store their files in a folder inside `public_html`**, so deleting
everything can take down a second website.

cPanel → **Domains**. Look at the **Document Root** column for every domain
listed. Anything like `/home/user/public_html/something` means that folder belongs
to another site — leave it alone.

### b) Take a backup you can actually restore from

In File Manager, inside `public_html`:

1. Click **Select All** in the toolbar.
2. Click **Compress** → choose **Zip Archive** → name it
   `backup-before-YYYY-MM-DD.zip` → **Compress Files**.
3. When it finishes, tick that zip and click **Download**. Keep it on your
   computer, not only on the server.

### c) Move the old site out of the way instead of deleting it

Deleting is irreversible in File Manager — there is no recycle bin. Moving is
just as quick and completely reversible:

1. Still in `public_html`, click **+ Folder** in the toolbar — but first navigate
   **up one level** to your home directory (click `/home/yourusername` in the left
   sidebar, the folder *above* `public_html`).
2. Create a folder there called `old-site-2026-08-09`.
   > It must be **outside** `public_html`. A folder inside `public_html` would be
   > publicly reachable at `avaghmedia.com/old-site-2026-08-09/`, which you do not
   > want; outside, it is invisible to the web but still one click from restoring.
3. Go back into `public_html` and tick everything **except** the items in the table
   below — leave those exactly where they are, do not move them.

| Leave in place | What it is |
|---|---|
| `.well-known` | Hidden folder used to prove you own the domain when the SSL certificate is issued or renewed. Remove it and HTTPS can fail. |
| `cgi-bin` | An empty folder cPanel creates on every account. Harmless. |
| Any addon-domain folder from step (a) | Another live website's files. |

4. With everything else ticked, click **Move** in the toolbar and enter
   `/home/yourusername/old-site-2026-08-09`.

If none of the three items above exist in your `public_html`, then **Select All →
Move** is fine.

Worked example — if `public_html` contains:

```
.htaccess   .well-known   assets   cgi-bin   index.html   main-OLD123.js   styles-OLD.css
```

tick `.htaccess`, `assets`, `index.html`, `main-OLD123.js`, `styles-OLD.css` and
move those. `public_html` is then left holding only `.well-known` and `cgi-bin`.

Continue to Step 3.

### d) If the old deployment was an earlier build of this same site

Angular puts a fingerprint in its filenames (`main-A1B2C3D4.js`). Old builds leave
their old files behind, and they are never referenced again — harmless, but they
accumulate. Clearing `public_html` as above removes them, which is the tidy option.

### e) Rolling back

If something is wrong after deploying, empty `public_html` again and move the
contents of `old-site-2026-08-09` back into it. The site is exactly as it was.

Once the new site has been live and correct for a few days, delete the
`old-site-…` folder to reclaim disk space.

---

## Step 3 — Upload to cPanel

1. In Namecheap, go to your account → **Hosting List** → **Go to cPanel**.
   (Your welcome email, subject "Your Hosting Account Details for
   avaghmedia.com", also contains direct cPanel login details.)
2. In cPanel, under **Files**, open **File Manager**.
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

## Step 4 — HTTPS (you probably do not have to do anything)

**On Namecheap Shared Hosting this is automatic.** Namecheap issues and installs a
free cPanel Standard SSL certificate through their own plugin as soon as a domain
is added to the cPanel account: *"The SSL certificates will be automatically
issued and installed whenever a domain or subdomain is added."*

So there is normally no button to press. Just check for the padlock at
`https://avaghmedia.com`.

> **Do not go looking for "Run AutoSSL".** cPanel's AutoSSL feature is *not*
> available on Namecheap Shared or Reseller plans — it is a VPS/dedicated feature.
> An older version of this guide told you to use it; that was wrong.

**To confirm the certificate is installed:** cPanel → **SSL/TLS** →
**Manage SSL sites**. You should see `avaghmedia.com` listed with a certificate
and an expiry date.

**If there is no certificate after DNS has propagated**, open a Namecheap support
ticket — issuing it is on their side, not something you can force from cPanel.

> ### ⚠ Diary note: the free certificate lasts 12 months
>
> The complimentary certificate covers **one year**, once per domain. After that
> you must buy a renewal or the site starts showing security warnings. Put a
> reminder in your calendar for ~11 months from launch.

Once the certificate exists, the rules in `.htaccess` send anyone typing `http://`
or `www.` to `https://avaghmedia.com`.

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
The certificate has not been issued yet, usually because DNS is not pointing at
the hosting. Confirm Step 1, then check cPanel → **SSL/TLS** → **Manage SSL
sites**. If DNS is correct and there is still no certificate, raise a Namecheap
support ticket — issuance is on their side. Do not look for "Run AutoSSL"; it is
not available on shared plans.

**Redirect loop / "too many redirects"**
This is the most likely single problem you will hit, and it has a known cause:
Namecheap's SSL plugin can force its own HTTPS redirect, which then fights the one
in `.htaccess` and the two bounce the browser back and forth.

Fix: open `.htaccess` in File Manager (right-click → **Edit**) and comment out the
three lines under `# Force HTTPS` by putting `#` at the start of each:

```apache
# RewriteCond %{HTTP:X-Forwarded-Proto} !https
# RewriteCond %{HTTPS} !=on
# RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

Save, then hard-refresh with `Ctrl+Shift+R`. HTTPS still works — Namecheap is
simply handling the redirect instead of us.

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
