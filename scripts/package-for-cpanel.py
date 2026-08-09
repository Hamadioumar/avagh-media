"""
Package the production build into a single zip for upload to cPanel.

Run:  npm run build  &&  python scripts/package-for-cpanel.py

Two things this gets right that are easy to get wrong by hand:

1. It zips the CONTENTS of dist/avagh-media/browser/, not the folder itself. If
   you zip the folder, extracting inside public_html puts the site at
   avaghmedia.com/browser/ instead of at the root.

2. It includes .htaccess. Windows Explorer's "Send to > Compressed (zipped)
   folder" can silently skip dotfiles, and without .htaccess you lose the HTTPS
   redirect, compression, and the no-cache rule on index.html — which is what
   stops visitors seeing a stale site after you deploy.
"""

import os
import sys
import zipfile

SRC = os.path.join('dist', 'avagh-media', 'browser')
OUT = os.path.join('dist', 'avaghmedia-site.zip')

if not os.path.isdir(SRC):
    sys.exit(f'{SRC} not found — run "npm run build" first.')

count = 0
with zipfile.ZipFile(OUT, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
    for root, _dirs, files in os.walk(SRC):
        for name in files:
            full = os.path.join(root, name)
            rel = os.path.relpath(full, SRC).replace(os.sep, '/')
            archive.write(full, rel)
            count += 1

size_mb = os.path.getsize(OUT) / 1048576
print(f'{OUT}  ({size_mb:.1f} MB, {count} files)')

with zipfile.ZipFile(OUT) as archive:
    names = archive.namelist()

ok = True
for required in ('index.html', '.htaccess'):
    present = required in names
    ok = ok and present
    print(f'  {"OK  " if present else "MISSING"}  {required} at archive root')

print('\nTop-level entries:')
for entry in sorted({p.split('/')[0] for p in names}):
    print('  ', entry)

if not ok:
    sys.exit('\nArchive is missing a required file — do not upload it.')

print('\nReady to upload to public_html.')
