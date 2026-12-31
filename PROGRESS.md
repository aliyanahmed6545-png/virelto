# VIRELTO: progress

Claude Code reads this file at the start of every session and updates it at the end of every module, after every design change and after every decision.

## Now

- **Current module:** B8, final review and launch
- **Status:** live since 2026-12-31 at https://vireltotelecomsolutions.com (Vercel, branch `main`). Pages, https and admin protection were tested on the live site
- **Next step:** paused by the owner on 2026-12-31. Go on with "Work that is left" below, from the top

## Work that is left

Done: Vercel, domain, https, `www` forwarding, Google Search Console (domain verified, sitemap read, 56 pages). Do the rest in this order.

- [ ] **Homepage canonical tag.** Small code change by Claude. It changes the live site, so it waits for the owner's yes
- [ ] **Resend domain.** On 2026-12-31 its records were not in the DNS yet
  1. resend.com, Domains, Add Domain: `vireltotelecomsolutions.com`
  2. Copy the records it shows to Hostinger (Domains, DNS). Keep the old records. The domain has `v=spf1 -all` and DMARC `p=reject`, so email is refused until the Resend records are right
  3. When Resend says "Verified": in Vercel, Environment Variables, set `EMAIL_FROM` (example: `VIRELTO <website@vireltotelecomsolutions.com>`) and check `NOTIFY_EMAIL`, then deploy again
  4. Send one request and try "Forgot password?" to see that both emails arrive
- [ ] **Owner tests the live site:** admin login, contact form, demo form, chatbot, one change in the admin. Then delete the test requests
- [ ] **Owner says if B2 to B8 are tested**, then they are ticked below
- [ ] **Google:** search `site:vireltotelecomsolutions.com` from 2027-01-03. If it is still empty on 2027-01-07, open Search Console, Pages, and read the reason. Do not send the sitemap again
- [ ] **Search Console:** add the client as Owner (Settings, Users and permissions). It is in the owner's Google account now
- [ ] **Vercel Pro** plan
- [ ] **Cloudinary:** move to the client's own account before many pictures are uploaded
- [ ] **Client's answers:** see "Waiting for the client"
- [ ] The last steps in `PRIVATE-NOTES.md`

## Modules

Mark a module done only after I have tested it.

**Frontend**
- [x] F1 Project setup
- [x] F2 Design system
- [x] F3 Header with icon menus, footer, WhatsApp button
- [x] F4 Homepage, first half
- [x] F5 Homepage, second half
- [x] F6 Product, feature, industry and solution pages
- [x] F7 Other public pages
- [x] F8 Contact and demo forms
- [x] F9 Chatbot
- [x] F10 Admin dashboard screens
- [x] F11 Frontend check

**Backend**
- [x] B1 MongoDB and models
- [ ] B2 Connect the public pages
- [ ] B3 Forms, chatbot leads and email
- [ ] B4 Admin login
- [ ] B5 Manage products, features, solutions and industries
- [ ] B6 Manage inquiries and demo requests
- [ ] B7 Blog, testimonials, integrations, media and settings
- [ ] B8 Security review and launch

## Decisions

Newest first. Write what was decided and why.

| Date | Decision | Reason |
|---|---|---|
| 2026-12-31 | The main address is without www. Code changes go to `backend` first and to `main` only after a test | Every push to `main` changes the live website by itself |
| 2026-12-31 | Examples (articles, quotes, team) are drafts, not deleted. A new database starts the same way | Visitors never see them, and the client can still use them as a pattern |
| 2026-12-31 | Security headers without a code for each page view, so small scripts inside the page are allowed | A code for each view would make every page slow, because no page could be stored |
| 2026-12-31 | `npm test` uses its own database, made for the test and deleted after it | A test can never change real content or send an email |
| 2026-12-31 | The server runs in Mumbai (`frontend/vercel.json`) | The database is there |
| 2026-12-31 | The GitHub repository is public. Security notes are in `PRIVATE-NOTES.md`, which git ignores | Chosen by the owner |
| 2026-12-31 | Pictures go straight from the browser to Cloudinary, with a permission for one file from our server. The server then asks Cloudinary for the real type and size | Large files never pass through our server, and nobody else can upload |
| 2026-12-31 | JPG, PNG and WebP up to 10 MB. No SVG | An SVG file can contain code |
| 2026-12-31 | Forms accept only pictures from the library. Deleting a used picture shows where it is used, then the standard look comes back there | No broken pictures on the website |
| 2026-12-31 | Standard page texts are in `content/site-texts.ts`; the database has only the forms that were saved | The site looked the same after B7, and nothing had to be copied |
| 2026-12-31 | Articles are stored as simple HTML, cleaned when saved and again when shown. Pictures inside the text are not possible, only a cover | Safe and simple to write |
| 2026-12-31 | Quotes, team members and articles have the choice "Real or example" | An example can never look real by accident |
| 2026-12-31 | Admin dates use Pakistan time (`src/lib/office-time.ts`). | The client's office is in Pakistan, and the live server uses another clock |
| 2026-12-31 | The record of changes keeps no visitor details, so the line "Deleted a demo request" can stay after a delete | Privacy |
| 2026-12-31 | Private notes are one text for each request. The record says that they changed, not the old text | Simple to use |
| 2026-12-31 | A slug is unique across products, features, solutions, services and industries together | Links between items use only the slug |
| 2026-12-31 | A new slug changes all links to the item, but the old address gives a 404. The form says so | Redirects were not asked for |
| 2026-12-31 | Each keypad key has one product. A product without a key is in the menu and on the products page, not on the homepage keypad | The keypad has 11 places and 11 products |
| 2026-12-31 | A new item starts as a draft with a standard sample screen. Only the sample call of an industry can be edited in the admin | A new page is never empty, and the form stays simple |
| 2026-12-31 | "Forgot password?" sends a 6-digit code by email. It works once, for 10 minutes, with 3 tries; a new password ends every open login | Asked for |
| 2026-12-31 | One admin only, no other roles | Chosen by the owner; the simplest and safest |
| 2026-12-31 | Login with Better Auth. No public sign-up and no public login address, only our own server code can call it | Supports Next.js 16 and MongoDB; less to attack |
| 2026-12-31 | The admin is made, or replaced after a lost password, with `npm run admin:create` | The password is never in the code or in a chat |
| 2026-12-31 | A login lasts 12 hours. 5 wrong tries from one connection mean a wait of ten minutes | One login per working day; stops guessing |
| 2026-12-31 | Requests stopped as spam get the normal "not sent" message | A real visitor must never think a lost message arrived |
| 2026-12-31 | At most 5 requests in 10 minutes from one connection. The address is stored only as a code and deleted by itself | Stops spam and keeps visitors private |
| 2026-12-31 | The chatbot saves the request itself; WhatsApp is offered when saving fails | Asked for in B3 |
| 2026-12-30 | Live pages keep database content for 5 minutes; an admin save (B5) refreshes them at once. On the laptop nothing is kept | Fast pages, and changes made in Atlas still appear |
| 2026-12-30 | Item pages no longer use `dynamicParams = false`. Unknown addresses still give a real 404 | A product added in the admin gets its page without a new deployment |
| 2026-12-30 | A build stops when the database does not answer | Better than publishing an empty website |
| 2026-12-30 | Backend work is on the git branch `backend` | `main` keeps the finished frontend |
| 2026-12-30 | The database is in the client's own Atlas account from the start (free plan, Mumbai). Cloudinary still moves before launch | The client was present, and nothing has to be moved later |
| 2026-12-30 | Placeholder team members, placeholder quotes and sample articles are saved as Published | The site looks the same after B2; they are removed in B8 |
| 2026-12-30 | Made-up admin requests and the media list are not copied to the database | Only real requests and uploads belong there |
| 2026-12-30 | Indexes are made by `npm run db:seed`, not by the website | The website starts faster; run it again after a model changes |
| 2026-12-30 | The project lives in `D:\virelto`. The Desktop copy is old and must not be edited | Drive C: is full |
| 2026-12-30 | Frontend approved, backend started. Build on the owner's Atlas and Cloudinary accounts, move to the client's accounts before launch (changed for Atlas, see above) | Easy to work now, and the client owns the data later |
| 2026-12-30 | "About us" is its own link in the top menu, before Contact, and no longer inside Company | Asked for; visitors find the team faster |
| 2026-12-30 | Team section on the About page with cards that turn over, managed from the admin | Asked for |
| 2026-12-30 | New Services section (Web development, SEO), separate from Solutions | Asked for; not telecom, so it has its own menu |
| 2026-12-30 | No "Request a demo" button in the header, on computer and phone. This differs from the approved design | Asked for; the button stays on the pages and in the footer |
| 2026-12-29 | Two folders: `frontend/` (the whole Next.js app) and `backend/` (database code, from B1). Still one website and one deployment, no Express | Asked for, easier to understand |
| 2026-12-25 | F2 to F11 built in one go, without a stop after each module | Asked for |
| 2026-12-25 | No `/styleguide` page | F11 would delete it again |
| 2026-12-25 | VC Dialer stays under Solutions for now | It is there in the approved design; client must confirm |
| 2026-12-25 | No pricing, FAQ, privacy or terms pages yet | Not decided by the client |
| 2026-12-25 | Demo buttons on detail pages open `/request-demo` with the item already chosen | Fewer steps for the visitor |
| 2026-12-25 | Admin pages answer 404 on a production build until B4 | There is no login yet |
| 2026-12-25 | Next.js `cacheComponents` is off | Unknown addresses give a real 404 and caching is simpler |
| 2026-12-25 | Local builds use 2 workers | The computer ran out of memory with more |
| 2026-12-25 | Design approved: `design/virelto-homepage.html` | Final look for the whole site |
| 2026-12-25 | Hero uses a call-center photo, with the dialing animation below it | Asked for in place of the blue background |
| 2026-12-25 | Icon menus and a detail page for every item | Asked for, similar in idea to Dialer360 |
| 2026-12-25 | Frontend first, backend second | Asked for |
| 2026-12-25 | No inbound calling product | Client does not offer it |

## Changes

Newest first. One line for each change: date, module, what changed.

- 2026-12-31, B8: deployed on Vercel, domain connected through Hostinger DNS. `www` forwards to the address without www (308). Google Search Console: domain verified, sitemap read (56 pages)
- 2026-12-31, B8: `npm test` checks login, permissions, forms and security headers (18 tests). Run `npm run build` first
- 2026-12-31, B8: the ten minutes for too many tries start at the first try. Before, they followed the clock, so 10 quick tries were possible around a full ten minutes
- 2026-12-31, B8: security headers on every page; uploads and pictures work only with Cloudinary
- 2026-12-31, B8: sample articles, quotes and team members are hidden. Client stories and Blog say that they are empty
- 2026-12-31, B8: the buttons for pictures in the admin have a better name for voice control; the homepage picture loads first
- 2026-12-31, B8: `LAUNCH-CHECKLIST.md` and `docs/VIRELTO-admin-guide.pdf` (made from `docs/admin-guide.html`)
- 2026-12-31, B7: integrations, blog, testimonials and team are saved in the database. New article editor, tags and search engine texts. `npm run db:seed` changed the three sample articles to the new text format
- 2026-12-31, B7: picture library with Cloudinary, and a window to choose a picture in every form
- 2026-12-31, B7: settings are saved; new admin screen "Page texts" for the homepage, About page, other pages and chatbot. The badge "Sample data" is gone from the admin
- 2026-12-31, login: eye button to show or hide the password, on the login page and for a new password (asked for)
- 2026-12-31, B7: Cloudinary is connected. A real test picture was uploaded, shown and deleted again
- 2026-12-31, B7: the WhatsApp number is shown as text in the footer and the contact section, when it is filled in (asked for)
- 2026-12-31, B7: footer shows phone and email when they are filled in, and the year counts by itself; sections without testimonials or articles are hidden on the homepage
- 2026-12-31, B6: real inquiries and demo requests in the admin: search, filters, status, private notes, archive, delete, reply buttons, CSV export and a record of changes. The dashboard shows real numbers; new part "Latest changes to requests"
- 2026-12-31, B5 repairs: admin buttons stay locked until the new list is on the screen (a quick click could put old values back), and public pages refresh a second time 3 seconds after a save (a page could stay old for 5 minutes)
- 2026-12-31, B5: products, features, solutions, services and industries are managed in the admin: add, edit, delete, publish, order. Public pages show a change at once. "Eleven products" in the texts now counts by itself
- 2026-12-31, B4: "Forgot password?" on the login page, new page `/admin/forgot-password`
- 2026-12-31, B4: real login and log out. Every admin page and data function checks the login, and the rule that hid the admin on the live site is gone. `BETTER_AUTH_SECRET` added to `.env.local`; the `AdminUser` model of B1 is replaced by Better Auth's collections
- 2026-12-31, B3: contact form, demo form and chatbot save to MongoDB (`inquiries`, `demorequests`), with spam checks. After a saved message the form is empty again. Email to the team works when the Resend settings are filled in
- 2026-12-30, B2: public pages read from MongoDB (published items, in display order). All 76 pages compared: same as before. New error screen for when the header and footer cannot load either
- 2026-12-30, B2: `backend/` gets Mongoose through `frontend/src/lib/mongoose.ts`, so the website has one copy and one connection
- 2026-12-30, B2: `src/content/` is now only the source for the seed script; editing it does not change the website (chat text and admin samples are still read from there)
- 2026-12-30, B1: `backend/` has the connection, 14 models, a seed record and the seed script; content copied to Atlas with `npm run db:seed`. The website still shows the content files until B2
- 2026-12-30, B1: `next.config.ts` and `tsconfig.json` let the website use `backend/`; `mongoose` and `tsx` installed
- 2026-12-30, setup: project copied to `D:\virelto`, npm cache moved to `D:\npm-cache`, `package-lock.json` repaired (small helper packages only)
- 2026-12-30, team: cards show a "View profile" button and lift a little on hover, so visitors see they can be clicked
- 2026-12-30, header: "About us" link added before Contact, removed from the Company menu
- 2026-12-30, team: "Meet the team" on `/about` with placeholders, admin screen `/admin/team`; B1 must also add TeamMember and Service models, B7 real photo uploads
- 2026-12-30, services: menu, `/services`, two detail pages, footer link, demo form choices and admin screen added; demo button removed from the header
- 2026-12-29, structure: all website files moved into `frontend/`; start the site with `cd frontend` then `npm run dev`; on Vercel the root directory must be `frontend`
- 2026-12-25, F11: accessibility fixes in the chat, floating buttons and admin menu; admin chart shows 10 days so bars are easy to touch
- 2026-12-25, F10: admin dashboard screens with sample data, nothing is saved
- 2026-12-25, F9: chatbot with fixed answers
- 2026-12-25, F8: contact and demo forms with checks, nothing is sent yet
- 2026-12-25, F6 and F7: list and detail pages, about, integrations, testimonials, blog
- 2026-12-25, F2 to F5: design system, header, footer, full homepage with the dialing animation
- 2026-12-25, F1: Next.js project created, folders and packages added, simple logo page at `/`
- 2026-12-25, design: approved, coding can start

## Waiting for the client

- [x] WhatsApp number, phone, email and address: filled in on the live site
- [ ] Social links
- [ ] What "VC Dialer" is: a product or a solution (F6)
- [ ] CRMs they really support, with logos (F7)
- [ ] Pricing, FAQ, privacy policy and terms pages: wanted or not (F7)
- [x] Admin roles (B4): one admin
- [ ] Services: does the company offer web development and SEO, the full list, and approval of the draft text
- [ ] Team: photo, name, role, details and links of each person, with their permission
- [ ] Approval of the website text
- [ ] The name: Google also shows "VIRELTO LTD" (UK) and "Virelto Solutions". Are they the client's? If not, always use the full name and check for a trademark

## Known problems

- The homepage has no canonical tag (the line that tells Google the main address); the other pages have one
- The website is on the free Vercel plan, which is for non-commercial use only. Move to Pro
- **Do not skip:** the steps in `PRIVATE-NOTES.md`, a file that is only on the owner's computer
- Placeholders that visitors can still see are listed in part 9 of `LAUNCH-CHECKLIST.md`
- The menu questions of the chatbot, the drawings and the labels of buttons and form fields are still in the code
- Node.js on this computer cannot read the DNS settings; `backend/connect.ts` works around it on Windows only
- The build needs about 1.5 GB of free memory on this computer. If it stops without a clear message, close some browser tabs and run it again
- Drive C: is almost full. The project and npm cache are on D:, but Windows and the browser still need space on C:
- Speed on a slow phone is 79 to 91 of 100 in Lighthouse (computer: 100), measured on the owner's computer. Measure again on the live site
- Email notifications for new requests are off until `NOTIFY_EMAIL` is in `frontend/.env.local`. All email was tested with a fake email server only
- Without a confirmed domain, Resend delivers only to the address of the Resend account. That is enough for the password code now; confirm the domain before launch
- The forms collect personal data and there is no privacy policy page yet
- Social links and integrations are placeholders, and there are no testimonials, articles or team members yet, until the client sends them
