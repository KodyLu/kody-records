# Kody Records

A personal site filed like a record collection: four photo albums, A-Sides (longer posts) and B-Sides (one line and an optional photo).

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/KodyLu/kody-records)

After deploying, open `/admin` on the site and sign in with the `ADMIN_PASSWORD` you chose. That opens the studio, where you add photos, write, and edit the bio, albums and credits. B-Sides marked "Only me" are never sent to visitors, and neither are the photos in them.

- A-Sides, B-Sides and photo details are kept in Cloudflare D1.
- Photo files are kept in Workers KV.
- When you're signed in, "Download a backup" in the studio saves a .zip of every photo and text, private B-Sides included. Keep it somewhere safe.
- To change the password, edit the `ADMIN_PASSWORD` secret in the Worker's settings. Everyone signed in is signed out.

Run it locally: copy `.dev.vars.example` to `.dev.vars`, set a password, then `npm install` and `npm run dev`.

The map outline is from Natural Earth (public domain). The city list is from [GeoNames](https://www.geonames.org/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), cut down to larger places.
