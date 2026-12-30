# VIRELTO: progress

Claude Code reads this file at the start of every session and updates it at the end of every module, after every design change and after every decision.

## Now

- **Current module:** F11, frontend check
- **Status:** F2 to F11 are built and checked by Claude, waiting for the owner to test them
- **Next step:** owner tests the frontend and approves it, then B1 (MongoDB)

## Modules

Mark a module done only after I have tested it.

**Frontend**
- [x] F1 Project setup
- [ ] F2 Design system
- [ ] F3 Header with icon menus, footer, WhatsApp button
- [ ] F4 Homepage, first half
- [ ] F5 Homepage, second half
- [ ] F6 Product, feature, industry and solution pages
- [ ] F7 Other public pages
- [ ] F8 Contact and demo forms
- [ ] F9 Chatbot
- [ ] F10 Admin dashboard screens
- [ ] F11 Frontend check

**Backend**
- [ ] B1 MongoDB and models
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

- [ ] WhatsApp number, phone, email, address, social links (needed in F3)
- [ ] What "VC Dialer" is: a product or a solution (F6)
- [ ] CRMs they really support, with logos (F7)
- [ ] Pricing, FAQ, privacy policy and terms pages: wanted or not (F7)
- [ ] Admin roles (B4)
- [ ] Services: does the company offer web development and SEO, the full list, and approval of the draft text
- [ ] Team: photo, name, role, details and links of each person, with their permission
- [ ] Approval of the website text (before launch)

## Known problems

- Drive C: is almost full, so installs and builds can fail
- Lighthouse speed scores were not measured (no disk space to install it)
- Forms and chatbot do not send or save anything until B3
- Contact details, social links, integrations and testimonials are placeholders until the client sends them
