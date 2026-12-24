# VIRELTO: progress

Claude Code reads this file at the start of every session and updates it at the end of every module, after every design change and after every decision.

## Now

- **Current module:** F1, project setup
- **Status:** finished, tested and approved
- **Next step:** paste F2 from `MODULE-PROMPTS.md`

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
| 2026-12-25 | Design approved: `design/virelto-homepage.html` | Final look for the whole site |
| 2026-12-25 | Hero uses a call-center photo, with the dialing animation below it | Asked for in place of the blue background |
| 2026-12-25 | Icon menus and a detail page for every item | Asked for, similar in idea to Dialer360 |
| 2026-12-25 | Frontend first, backend second | Asked for |
| 2026-12-25 | No inbound calling product | Client does not offer it |

## Changes

Newest first. One line for each change: date, module, what changed.

- 2026-12-25, F1: Next.js project created, folders and packages added, simple logo page at `/`
- 2026-12-25, design: approved, coding can start

## Waiting for the client

- [ ] WhatsApp number, phone, email, address, social links (needed in F3)
- [ ] What "VC Dialer" is: a product or a solution (F6)
- [ ] CRMs they really support, with logos (F7)
- [ ] Pricing, FAQ, privacy policy and terms pages: wanted or not (F7)
- [ ] Admin roles (B4)
- [ ] Approval of the website text (before launch)

## Known problems

- The project is not on GitHub yet: needs a new private `virelto` repository
