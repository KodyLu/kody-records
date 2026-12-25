# Kody Records

A personal site filed like a record collection: four photo albums, A-Sides (longer posts) and B-Sides (one line and an optional photo).

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/KodyLu/kody-records)

The button asks for `ADMIN_PASSWORD`: choose at least 10 characters. If it doesn't ask, add it after the first deploy, in the Worker's Settings, Variables and Secrets, as a secret.

After deploying, open `/admin` on the site and sign in with the `ADMIN_PASSWORD` you chose. That opens the studio, where you add photos, write, and edit the bio, albums and credits. Editing only happens at `/admin`: the site itself always looks the way visitors see it, even while you're signed in. "Done" in the bar at the top takes you back to it. B-Sides marked "Only me" are never sent to visitors, and neither are the photos in them.

`/new` is the quick way to post a B-Side from a phone: one line, one photo, Post. It has its own icon for the Home Screen, asks for the same password as `/admin`, and nothing on the site links to it. What it posts is an ordinary B-Side, so the studio can edit it.

Every page has its own address, such as `/planet-nasa/studio-session-789e85`, and its own title and picture when the link is shared. The last six characters find the record, so renaming it doesn't break links people already have. Older `/#rec-…` links still open. The pictures for the albums, A-Sides and B-Sides are in `public/cards`.

Records and A-Sides can carry a song, and the car on the front page has a radio, which opens as a card. Its stations are edited in the studio under "Car radio". Songs play in Apple Music's own player (`embed.music.apple.com`), which is only loaded when someone opens the radio or a song. The studio finds songs through Apple's public search, or from a pasted Apple Music link. Until you save your own stations, the radio plays the starter songs in `public/index.html`.

NASA on Tour (`/nasa-on-tour`, linked from Planet NASA) is a tour poster with a calendar. Every Planet NASA record with a date is a stop by itself. In the studio you can add other stops, reword any of them, or take them off. A stop without a photo is a rest day.

- Texts and photos are kept in a SQLite Durable Object that belongs to the Worker. Deleting the Worker deletes them, so make a backup first.
- When you're signed in, "Download a backup" in the studio saves a .zip of every photo and text, private B-Sides included. Keep it somewhere safe. "Import" in the studio puts it back: it shows what's in the file first, and only adds what isn't on the site yet.
- To change the password, edit the `ADMIN_PASSWORD` secret in the Worker's settings. Everyone signed in is signed out.

Run it locally: copy `.dev.vars.example` to `.dev.vars`, set a password, then `npm install` and `npm run dev`.

The map outline is from Natural Earth (public domain). The city list is from [GeoNames](https://www.geonames.org/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), cut down to larger places.
