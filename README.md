# Kody Records

A personal site filed like a record collection: four photo albums, A-Sides (longer posts) and B-Sides (one line and an optional photo).

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/KodyLu/kody-records)

The button asks for `ADMIN_PASSWORD`: choose at least 10 characters. If it doesn't ask, add it after the first deploy, in the Worker's Settings, Variables and Secrets, as a secret.

After deploying, open `/admin` on the site and sign in with the `ADMIN_PASSWORD` you chose. That opens the studio, where you add photos, write, and edit the bio, albums and credits. Editing only happens at `/admin`: the site itself always looks the way visitors see it, even while you're signed in. "Done" in the bar at the top takes you back to it. B-Sides marked "Only me" are never sent to visitors, and neither are the photos in them.

`/new` is the quick way to post a B-Side from a phone: one line, one photo, Post. It has its own icon for the Home Screen, asks for the same password as `/admin`, and nothing on the site links to it. What it posts is an ordinary B-Side, so the studio can edit it.

The Crate (`/crate`) holds everything in one box, newest at the front, with the album covers at the back. Drag a sleeve down, scroll, or use the arrow keys to flick through, and tap the front one to open it. "NASA picks" opens something at random and sticks her reason to the sleeve; the reasons are in `reasons` in `public/index.html`.

Any photo can have a description of what is in it, up to 300 characters. It never shows on the page: screen readers read it out, search engines use it, and it goes with the picture when a link is shared. Without one, the caption is used. Fill it in under "Edit" on an album photo, or next to the photo when you write an A-Side, a B-Side or a tour stop. Backups and Import keep it.

While there are no A-Sides or no B-Sides, a small drawing takes their place, on the front page and on their own page. It goes when the first one is published. Both are in `idles` in `public/index.html`.

The sleeve of a record or an A-Side turns over. The back shows the date, and whatever you fill in under "Back of the sleeve" when you edit it: where, who with, and one line. Without a line, a record shows its album's tagline and an A-Side its title. Each record, A-Side and B-Side has a Share button, and links to the ones before and after it.

Everything has a catalogue number, given in the order it was added: `KD–002–01` for the first record in the second album, `KD–A01` for A-Sides, `KD–B01` for B-Sides. New things never change old numbers, but deleting one moves the later ones up. Private B-Sides have no number, so visitors can't notice a gap. An A-Side also shows how long it takes to read, written like the length of a song.

An A-Side ends with "End of Side A. Flip it over.", which opens the B-Side with the same number, starting again from the first when there are fewer of those. On every page but the front one, "Now on" at the top says which part of the site it belongs to, and opens the menu.

Every opened record wears a small sticker that peels off, by a tap or a pull, with something underneath, and sticks back on. The four albums and the credits have their own. Records, A-Sides and B-Sides take turns through the nine in `pool`, by number, so new ones get theirs by themselves. Words and drawings are all in `stickers` in `public/index.html`.

A B-Side also says the weekday and the time it was posted, such as "Friday 25 December 2026, 23:40". That is the time on the clock where it was written, kept with it as `local`, so visitors everywhere read the same. If its date is changed to another day, the time is left out.

Every month with a B-Side visitors can see gets a compilation by itself, such as `/b-sides/december-2026`, with a sleeve drawn from that month's records and a number like `KD–C2612`. The B-Sides page shows these months, and each month lists its B-Sides. In the studio that page also has "New B-Side" and, under "Only me", the private ones. Nothing is stored for them: change a B-Side's date and it moves to the other month.

A-Sides can have genres, such as "Slow songs". Pick them, or type a new one, when you write an A-Side; rename, reorder or remove them under "Genres" in the studio. Visitors can filter by the ones in use, once there are two A-Sides.

Night pressing turns the whole site dark when the visitor's phone or computer is set to dark, and back when that changes, also while the page is open. The sky on the front page keeps to the visitor's clock. The button at the foot of every page and in the menu turns it on or off, and the browser remembers that until it's pressed back. Photos and covers keep their colours. The dark colours are the `.night` block in `public/index.html`; `/new` and the sign-in page have their own, and `public/night.js` sets it for them.

The sleeves throw their shadow away from the sun or moon on the front page: long and rosy to the right at sunrise, short by day, long and violet to the left at dusk, blue at night. Like the sky they follow the clock, whether the page is light or dark. The four are at the top of the styles in `public/index.html`, as `--sx`, `--sy` and `--sc`.

"Latest pressing" says how long ago the thing was added to the site, in the visitor's own days, such as "Pressed 2 days ago". The date Kody gave it is on its own page.

Kody's signature, next to the portrait on the front page, is traced from the real one. It writes itself in one stroke the first time it is seen, and only what the pen has been over is drawn; for visitors who ask for less motion it is simply there. `strokes` in `public/index.html` holds where the pen was at even moments and how thick the ink is there, and `ink` draws it.

Tap NASA in the car and she looks at you; tap again and she turns away. Left alone, she goes back to the road. Five quick taps and she is out of the window. `heads` in `public/index.html` draws the three views, so a new costume in `wear` needs a hat seen from the front as well. What she says while ignoring people is in `snubs`.

While an A-Side is being read, a tone arm moves across a record: in a bar at the top on phones and tablets, next to the text on wide screens. It starts at the edge, reaches the middle at the last line, then lifts. If the whole text fits on the screen, it goes by the clock instead.

NASA dresses up by herself, by the visitor's own date: a Santa hat all December, a red scarf from Chinese New Year's Eve to the Lantern Festival, and a party hat on her birthday, 3 April. The drawings are in `wear` in `public/index.html`, and the days in `occasion`. Chinese New Year comes from a list up to 2060, `newYears`, because the calendar built into browsers puts some years a day late.

Contact is a slip to cut out, with Kody's email address on it. The address opens an empty email.

The line at the foot of every page counts what visitors can see. Private B-Sides, letters and Bootlegs aren't in it. The dog and the apologies never change.

Every page has its own address, such as `/planet-nasa/studio-session-789e85`, and its own title and picture when the link is shared. The last six characters find the record, so renaming it doesn't break links people already have. Older `/#rec-…` links still open. The pictures for the albums, A-Sides and B-Sides are in `public/cards`.

The first Tab on any page brings up "Skip to content", which goes past the header. It stays out of sight otherwise.

Every page but the front one has a Back button at the top left. It returns to the page it was opened from, at the spot where that page was left, and so does the phone's own back. Someone who came straight from a shared link goes up to the album or list instead. Turning to the next or previous record doesn't add steps, so one Back always leads out.

The Music Wall (`/music-wall`) hangs album covers in frames, some big, some small. The button on the car scene on the front page and the menu lead to it. There are always at least twenty-five frames, five of them big: the ones without an album yet keep the places. In the studio, open Music Wall, then "Add albums": choose several covers at once, give each its album, artist and an optional line, move them up or down, and tick the ones that get a big frame. The frames go up one after another when the page is opened. Tapping one takes the album off the wall: the cover grows out of its frame, the record slides out and spins, and another tap turns the sleeve over to its year, genre and songs. A swipe goes on to the next, and closing it hangs it back up. Empty frames can be opened too. Nothing plays there. "Find an album" in the studio searches Apple's catalogue by name or takes an Apple Music album link, and brings in the cover, year, genre and songs; for a cover added from a photo, "What the back says" has the same fields, with "Find these for me". Only the signed-in owner can use that search (`/api/albums`, `/api/cover`). It is kept in `tracklists/wall`, and backups and Import include the covers. The old `/radio` address leads there.

Records and A-Sides can carry a song. Songs play in Apple Music's own player (`embed.music.apple.com`), which the page gets ready out of sight once someone has looked at a record's song for a second (never on a data saver or a very slow connection). Only the Play button inside that player starts the music, and Apple doesn't tell the page whether a song is playing, so the folded player names the song only after someone has pressed something in it. The studio finds songs through Apple's public search, or from a pasted Apple Music link.

NASA on Tour (`/nasa-on-tour`, linked from Planet NASA) is a tour poster with a calendar. Every Planet NASA record with a date is a stop by itself. In the studio you can add other stops, reword any of them, or take them off. A stop without a photo is a rest day.

Fan Mail (`/fan-mail`) is where visitors write to Kody or to NASA. A letter waits until the owner says yes: open Fan Mail from the studio, then "Put it up" or "Delete". Letters that are waiting are only ever sent to the signed-in owner. Letters are plain text, 500 characters at most, without links. One network can send 5 a day, and at most 200 can wait at once.

Fan Mail and Bootlegs are sorted by month, the way B-Sides are. Each page shows one sleeve per month, drawn from that month's letters or labels, and opening it (`/fan-mail/december-2026`, `/bootlegs/december-2026`) lists them, newest first. The months are numbered `KD–F2612` and `KD–X2612`. Nothing is stored for them: they come from the day each one was sent, on the visitor's own calendar. A month starts with 6 letters or 10 labels, and "Show more" adds the rest a few at a time (`few` in `public/index.html`). Long letters are folded until "Read the rest". In the studio, the ones waiting for a yes come first, above the months, and "Take it down" and "Delete" are inside each month.

When a letter comes in, the site emails it to the owner, with a button that opens Fan Mail in the studio. Letters within ten minutes of the last email wait and come together in the next one. If an email can't be sent, the letter is still safe in the studio, and the site tries again after 2, 5 and 15 minutes, then every hour, until it has been sent or the letter has been dealt with. A new letter makes it try straight away. For the signed-in owner, `/api/mail` says when the last email went out and what went wrong since. This needs two things in Cloudflare, both under Compute, Email Service: the site's domain added under Email Sending, and the owner's address added and verified under Email Routing, Destination Addresses. Sending to a verified address is free. The email goes from `fan-mail@kody.lu` to `me@kody.lu`; to use others, add `MAIL_FROM` or `MAIL_TO` in the Worker's settings.

A letter with Chinese in it is put into English by itself, the name included, within a minute or so of arriving, and only the English is ever sent to visitors. The original stays with it, for the owner: it is in the studio, in the email and in backups. In the data, `body` and `name` are the English and `was` is what the visitor wrote. In the studio, "Edit" changes the English, and a letter that isn't in English yet has "Put it into English" and "Write it myself" in place of "Put it up". The translating is done by a language model on Cloudflare (Workers AI, the `ai` line in `wrangler.jsonc`), with two others for when the first gives nothing usable; all three, and what they are told, are under "letters in Chinese" in `src/index.js`. If none works, the letter still arrives and the email still goes out, in Chinese, and the site tries again after 1, 5 and 30 minutes, then every 6 hours. `/api/mail` says how many are waiting and why. For the signed-in owner, `/api/english?q=…` shows how a text would come out and saves nothing; add `&as=name` for a name, `&to=nasa` for a letter to her, `&model=1` for the second model, `&effort=low`, `medium` or `high` for how long it may think. Workers AI is free up to an allowance each day (10,000 neurons, back to full at 00:00 UTC). If a busy day uses it up, the letters that are left are translated the next day.

"Give NASA a treat", on the front page and in Planet NASA, adds one to a number that everyone sees. The button stops at 10 a day per browser, and the server at 60 a day per network. The record behind her turns gold at 100 treats, platinum at 500 and diamond at 1,000.

Bootlegs (`/bootlegs`) are record labels drawn by visitors. They lie next to Fan Mail: both addresses open the same page, each at its own side, and a swipe or a tap on the name goes across and swaps the address. The front page has the same two sides, with the newest letter, and the newest label next to an empty one. There the whole block takes the swipe, NASA and her treats included. A new one waits until the owner says yes: open Bootlegs from the studio, then "Press it" or "Delete". Labels that are waiting can only be opened by the signed-in owner. No picture is ever uploaded. The page sends where the pen went, as whole numbers, and the server checks every number and draws the label itself at `/_label/…`. A label holds at most 400 lines and 3,000 points, with a name and a signature of 40 characters each and no links. One network can send 5 a day, and at most 100 can wait at once. The pen and paper colours are in both `public/index.html` (`inks`, `papers`, `nibs`) and `src/index.js`, and have to stay the same in both. New colours go at the end, because labels remember them by position. They are numbered `KD–X01` in the order they were drawn. Under each is the day it was sent, on the visitor's own calendar.

Visitors, in the studio, is a log only the owner can open: how many visits there were, and for each one when it was, the country and region, phone or computer, the site or app it came from, and the pages that were opened. A page counts once it has been on screen for a second and a half, and a visit ends after half an hour without a new page. It counts visits, not people: nothing connects two visits by the same person, no cookie is set, and the network address is never stored. Places come from Cloudflare's guess, so a VPN changes them. Left out are robots that say so, anyone signed in, and every browser that has opened the studio before (it remembers that as `kody-records-mine`). Each visit is deleted after 90 days (`KEPT` in `src/index.js`); only the total stays. The log isn't part of a backup. One network can add 40 visits and 300 pages an hour, and the log takes 2,000 visits a day.

Letters, labels and treats are the only things a visitor can write. To count them, the store keeps the visitor's network address for about a day, never with the letter or the label.

- Texts and photos are kept in a SQLite Durable Object that belongs to the Worker. Deleting the Worker deletes them, so make a backup first.
- When you're signed in, "Download a backup" in the studio saves a .zip of every photo and text, private B-Sides included. Keep it somewhere safe. "Import" in the studio puts it back: it shows what's in the file first, and only adds what isn't on the site yet.
- "Copy key" next to "Weekly backup" in the studio copies a key for making backups from outside. Sent as `Authorization: Bearer <key>`, it can read everything the studio can (`/api/all?edit`, `/api/visits`, photos and labels) and change nothing. Treat it like a password, because it opens private B-Sides too. It is made from `ADMIN_PASSWORD`, so changing that ends it.
- To change the password, edit the `ADMIN_PASSWORD` secret in the Worker's settings. Everyone signed in is signed out.

Run it locally: copy `.dev.vars.example` to `.dev.vars`, set a password, then `npm install` and `npm run dev`.

The map outline is from Natural Earth (public domain). The city list is from [GeoNames](https://www.geonames.org/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), cut down to larger places.

The two typefaces are served from `public/fonts` (SIL Open Font License, included there), so no page waits for Google's servers.
