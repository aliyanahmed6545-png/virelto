# VIRELTO: module prompts

`CLAUDE.md` is the master prompt. Claude Code reads it by itself at the start of every session, so you never paste it.

**How to use this file**

1. Paste one module at a time into Claude Code.
2. Test it yourself in the browser.
3. If something is wrong, describe it and let Claude Code fix it before you go on.
4. When it works, write: "F1 tested and approved. Update PROGRESS.md." (use the real module number)
5. Commit, type `/clear`, then paste the next module.

**If you close VS Code and come back later, paste this:**

```
Read PROGRESS.md and tell me where we are, what is unfinished and what comes next. Do not change any code yet.
```

**If you want to change something in the middle, paste this:**

```
Change request: [write your change here].
First tell me which files it affects. After I say yes, make the change, test it, and record it in PROGRESS.md.
```

---

# PART 1: FRONTEND

## F1. Project setup

```
Module F1: project setup.

Read CLAUDE.md and PROGRESS.md, then look at the current project and the design folder. Confirm in a few lines that you understand the project, the approved design and the order of work.

Do this:
1. Check the Node, Next.js, React and Tailwind versions and tell me what is installed.
2. Create the folder structure from CLAUDE.md section 7.
3. Install motion, lucide-react, react-hook-form, zod and @hookform/resolvers. Nothing else.
4. Copy design/logo/*.svg to public/logo and design/images/* to public/images.
5. Add .env.example, and check that .gitignore covers .env files but still allows .env.example.
6. Remove the starter page content and show a simple page with the VIRELTO logo.
7. Start git if it is not started.

Explain what each folder is for and how routing works in the App Router.

Done when: the logo page opens and the production build passes.
```

## F2. Design system

```
Module F2: design system.

Take all values from CLAUDE.md section 6 and from design/virelto-homepage.html.

Build:
1. Color, font, radius, shadow and easing tokens in Tailwind and globals.css.
2. Logo component, animated and static, in color and white. Use the SVG files. When it appears twice on a page, the gradient and mask ids must not clash.
3. UI components: Button (orange, outline), IconTile (small, medium, large), SectionHeading, Container, Input, Select, Textarea, FieldError, Badge, EmptyState, Skeleton.
4. lib/icons.ts: one Lucide icon for every product, feature, industry and solution slug in CLAUDE.md. Choose the closest match to the design.
5. A Reveal component for scroll animation that respects reduced motion and never hides text.
6. A page at /styleguide that shows everything. We delete it in F11.

Done when: /styleguide matches the look of the design, on phone and desktop.
```

## F3. Header with icon menus, footer, WhatsApp button

```
Module F3: website layout.

First ask me for the WhatsApp number, phone, email, address and social links. If I do not have them, use one settings file with clearly marked placeholders.

Create the typed content files and lib/data functions for products, features, industries and solutions, using the data in the design file. The menus use this data.

Build:
1. Sticky header: animated logo, Home, Products, Features, Industries, Solutions, Company, Contact, and a Request a demo button. Add the orange scroll progress line.
2. A large menu panel for each group. At the top: an orange icon tile, the group title and one line of text. Below: a grid of items, each with its own blue icon tile and name. Items slide in one after another.
3. The panel opens on mouse hover and on click. Escape closes it. It works with the keyboard.
4. Phone and tablet: a menu button opens a full-screen menu where each group expands to show the same icon tiles.
5. Every item links to its own page, for example /features/agent-statusboard. Those pages come in F6.
6. Footer as in the design.
7. Floating WhatsApp button that opens a chat with a ready message. Leave space for the chatbot button from F9.

Done when: all menus match the design and work with mouse, keyboard and touch.
```

## F4. Homepage, first half

```
Module F4: homepage, first half.

Build these sections from the design, each as its own component:
1. Hero: call-center photo with a dark blue fade behind the text, the headline animating line by line, two buttons, slow photo zoom, and the "Call connected" card with a running timer. Use next/image with priority. On a phone the photo is on top and the text is below it.
2. "See how each dialer behaves": the canvas simulation with Progressive, Power, Predictive and AI modes, an agents control from 1 to 6, and three live numbers. Keep the logic in its own file, separate from the drawing. Load it with next/dynamic. Pause it when it is off screen or the tab is hidden.
3. Solutions row with five animated icons.
4. Product keypad: 11 products on the keys, # opens the demo form. The panel beside it shows the product icon, name, points, a demo button and a "Full details" link. Number keys on the keyboard work while the keypad is selected. Key tones are off by default.

Explain how the canvas animation works in simple words.

Done when: it matches the design, runs smoothly on a phone, and with reduced motion on it shows a still picture with all text visible.
```

## F5. Homepage, second half

```
Module F5: homepage, second half.

Build from the design:
1. Why VIRELTO: four benefits with animated pictures.
2. Features grid: 16 features with filter buttons. Each card links to its page.
3. Industries: nine tabs with a sample conversation that appears message by message, and a suggested product.
4. CRM section with the "Call connected" picture and empty logo slots.
5. Testimonials as marked placeholders.
6. Blog preview with three sample articles.
7. Contact section on the homepage. Only the layout now. The working form comes in F8.

Done when: the whole homepage matches the design from top to bottom at 390, 768 and 1440 px.
```

## F6. Product, feature, industry and solution pages

```
Module F6: listing and detail pages.

In design/virelto-homepage.html, click any item in the menu to see the approved detail page.

First ask me what "VC Dialer" is and whether it belongs under Products or Solutions.

Build:
1. One shared DetailPage component: breadcrumb, large icon tile, title, short text, Request a demo button, Ask on WhatsApp button, a sample screen on the right, "What it does" with three points, and "Often used with" links that have icon tiles.
2. The sample screens as small reusable components: agent board, number list, record, chart, recording player, web phone and conversation. Label each one "Sample screen".
3. Routes /products/[slug], /features/[slug], /industries/[slug] and /solutions/[slug]. All use DetailPage and lib/data. Build them as static pages and show the 404 page for an unknown slug.
4. Product pages also show use cases and related industries. Industry pages show the sample conversation and suggested products.
5. Listing pages /products, /features, /industries and /solutions with icon cards. Add a search or filter where there are more than ten items.
6. A title, description and Open Graph data for every page.

Done when: every link in every menu opens the right page with the right icon.
```

## F7. Other public pages

```
Module F7: remaining pages.

First ask me which CRMs VIRELTO supports, and whether the client wants pricing, FAQ, privacy policy and terms pages. Build only the ones I confirm.

Build in the same style:
1. /about: introduction, mission, vision, values, why VIRELTO. Mark all company facts as draft. Do not invent history, staff numbers or certificates.
2. /integrations: cards with logo, name, category, description and link. Show an empty state if nothing is confirmed.
3. /testimonials: placeholder layout.
4. /blog with categories, and /blog/[slug] with cover, author, date, reading time and related articles. Use three sample articles marked as samples.
5. Custom 404 page, error page and loading states.

Done when: there are no dead links in the header, footer or pages.
```

## F8. Contact and demo forms

```
Module F8: forms, frontend only.

Build:
1. Shared Zod schemas in src/lib/validation. The backend will use the same schemas later.
2. Contact form: name, email, phone, company, subject, message.
3. Request a demo form: name, phone, email, company, country, product or solution, best time to reach you, message.
4. Use them on /contact, on /request-demo and in the homepage contact section with the two-button switch.
5. A demo button on a product page opens the form with that product already chosen.
6. Show errors beside the field. Clear them while the visitor types. After a failed send, move to the first field with an error. Watch for this bug: when an error message disappears, the page must not move and lose the click on the send button.
7. States for sending, success and failure.

There is no backend yet. Put submitForm in one file that waits a second and returns success only in development, and mark it TODO for B3. In production it must show "The form is not connected yet" with the WhatsApp link. Never pretend a message was saved.

Done when: every field is checked and the forms work by keyboard and on a phone.
```

## F9. Chatbot

```
Module F9: chatbot.

Build the assistant from the design. It works like a phone menu and uses no paid AI service.

1. Floating button that opens a chat window. Full screen on phones.
2. Main menu: see the products, help me choose a dialer, request a demo, solutions and voice lines, continue on WhatsApp.
3. Visitors can tap an option, type its number, or type a question. Match words to products, features, price, demo and contact.
4. "Help me choose" asks two questions and recommends a product.
5. Demo request asks for name, then phone or email, then needs. Check the phone or email.
6. The result can be sent by WhatsApp. Saving it to the database comes in B3, so do not say it was saved.
7. If it does not know an answer, it says so and offers WhatsApp.
8. If someone asks about inbound calling, it explains that VIRELTO focuses on outbound.

Keep the conversation rules in one data file so text is easy to change. Load the chat only when it is opened.

Done when: all paths work, Escape closes it, and a screen reader announces new messages.
```

## F10. Admin dashboard screens

```
Module F10: admin dashboard, frontend only, with sample data.

There is no design file for the admin area. Use our tokens and components for a clean dashboard: navy sidebar, white content area, blue for actions, orange only for things that need attention. Show me the dashboard overview first and wait for my approval before building the other screens.

Build:
1. /admin/login screen. It does not log in yet.
2. Sidebar with icons: Dashboard, Products, Features, Solutions, Industries, Integrations, Inquiries, Demo requests, Blog, Testimonials, Media, Settings, Log out. It becomes a drawer on phones.
3. Overview: totals, a chart of requests by day, recent inquiries and demo requests.
4. One reusable data table with search, filter, sorting, pages, and empty and loading states.
5. Add and edit forms for products, features, solutions, industries, integrations, blog and testimonials: slug made from the name, icon picker, points list, image field, draft or published, display order.
6. Inquiry and demo request screens: list, full view, and status New, In progress, Contacted, Completed or Rejected.
7. Media library and settings screens.
8. Confirm before deleting. Show a message after saving.

Buttons may change data on the screen only. Add a visible "Sample data" label.

Admin pages must return 404 in production until login is built in B4.

Done when: I can click through every admin screen on desktop and phone.
```

## F11. Frontend check

```
Module F11: frontend review.

1. Compare every page with the design at 360, 390, 768, 1024 and 1440 px. Fix differences.
2. Check keyboard use, focus, labels, headings, alt text and contrast with the ui-ux-pro-max skill.
3. Check reduced motion on every page.
4. Run Lighthouse on the production build for the homepage, one product page and the contact page, on mobile. Show me the real scores and fix the biggest problems.
5. Find unused code, unused packages, dead links, and client components that could be server components.
6. Add sitemap, robots file, icons and a social sharing image. Keep admin pages out of the sitemap.
7. Delete /styleguide.
8. Check that no page imports from src/content directly.

Report what you tested, what you fixed and what is still open. Do not say something passed unless you ran it.

Done when: I approve the frontend. Then we start the backend.
```

---

# PART 2: BACKEND

## B1. MongoDB and models

```
Module B1: database.

First explain step by step how I create a free MongoDB Atlas cluster, a database user and a connection string. Wait until I have put MONGODB_URI in .env.local. Never ask me to paste the connection string into the chat.

Build:
1. One Mongoose connection file that reuses the connection.
2. Models: AdminUser, Product, Feature, Solution, Industry, Integration, Inquiry, DemoRequest, Blog, Testimonial, Media, WebsiteSettings. Base the fields on our TypeScript types and forms.
3. Timestamps, unique slugs, draft or published status, display order, and indexes for the searches we do.
4. A seed script that copies our content files into the database. Running it twice must not create duplicates or overwrite edits.

Explain how a Mongoose model works, using Product as the example.

Done when: the seed runs and I can see the data in Atlas.
```

## B2. Connect the public pages

```
Module B2: public pages from MongoDB.

1. Change only the functions in lib/data to read from MongoDB. Pages and components should not change. If one must change, tell me why.
2. Show published items only, in display order.
3. Cache the pages, and prepare a way to refresh them when an admin saves a change.
4. If the database cannot be reached, show a friendly error page.
5. Never send database fields the page does not need.

Done when: I change a product in Atlas and, after a refresh of the cache, the website shows it.
```

## B3. Forms, chatbot leads and email

```
Module B3: save requests and send email.

1. Replace the temporary submitForm with Server Actions that check the data again with the shared Zod schemas.
2. Save contact forms in Inquiry and demo forms in DemoRequest, with the page they came from.
3. Save chatbot requests in Inquiry too, with source "chatbot".
4. Spam protection: a hidden field, a minimum fill time and rate limiting. Vercel functions do not share memory, so keep the rate limit in MongoDB with entries that expire.
5. Send a notification with Resend if RESEND_API_KEY is set. If the email fails, the request must still be saved.
6. Update the messages, so visitors see success only after the request is saved.
7. Remove all TODO marks and temporary code from F8 and F9.

Explain the path of the data from the form to the database.

Done when: a contact form, a demo form and a chatbot request all appear in Atlas.
```

## B4. Admin login

```
Module B4: secure login.

First ask me two things and wait:
1. Which roles: one super admin, several admins, or admin plus content manager.
2. Which login library. Recommend one that supports the installed Next.js version, and give the reason.

Build:
1. Login with email and password. Hash passwords with a strong algorithm.
2. A command that creates the first admin. The password is typed in the terminal, never written in code.
3. Protect every admin page. Check the login again inside every Server Action and data function, not only at the route level.
4. Secure cookies, session expiry, log out, and a limit on failed logins.
5. The same error message for a wrong email and a wrong password.
6. Permissions for the roles I chose.
7. Remove the F10 rule that hides admin pages in production.

Done when: you show me that a visitor who is not logged in cannot open an admin page or call an admin action.
```

## B5. Manage products, features, solutions and industries

```
Module B5: content management, part 1.

1. Connect the F10 screens to the database with Server Actions: create, edit, delete, publish, unpublish and change order.
2. Check login, permission and data in every action.
3. Handle duplicate slugs with a clear message.
4. Warn before deleting something other pages link to, and remove those links safely.
5. After saving, refresh the public pages that show the item.
6. Icons are chosen from lib/icons.ts.
7. Remove the "Sample data" label from finished screens.

Done when: I add a product in the admin area and it appears in the menu, on the products page and on its own page.
```

## B6. Manage inquiries and demo requests

```
Module B6: requests.

1. Real lists with search, filter by status and date, and pages loaded from the server.
2. Full view, status change, private notes, archive and delete.
3. Reply buttons for email and WhatsApp.
4. Real numbers and a real chart on the overview.
5. Export to CSV for admins only. Protect against spreadsheet formulas hidden in visitor messages.
6. A record of who changed what and when.

Done when: I can follow a demo request from New to Completed.
```

## B7. Blog, testimonials, integrations, media and settings

```
Module B7: content management, part 2.

1. Blog: a simple text editor, cover, category, tags, SEO fields, draft and published. Clean the HTML before it is shown.
2. Testimonials and integrations: full management.
3. Media with Cloudinary: signed uploads from logged-in admins only, a file type and size check, alt text, and a warning before deleting an image that is in use.
4. Website settings: company name, logo, email, phone, address, WhatsApp number, social links, SEO defaults and footer text. The header, footer, WhatsApp button and chatbot read from here.
5. Editable homepage and About page text.

Explain how to set up Cloudinary and which keys go in .env.local.

Done when: the client can change all website content without touching code.
```

## B8. Security review and launch

```
Module B8: final review and launch.

1. Test every public page, form, chatbot path and admin action. Write automated tests for login, permissions and form saving.
2. Security review: admin actions without login, wrong roles, bad input, file uploads, secrets in the browser code, error messages that reveal too much, and package warnings.
3. Repeat the F11 checks for speed, accessibility and phones.
4. Give me a launch checklist for Vercel, environment variables, Atlas network access, Cloudinary, Resend domain and the client's own domain.
5. Remove sample articles, placeholder quotes and test data. List any placeholder that is still there.
6. After deployment, test the live site again.
7. Write a short guide for the client on using the admin area.

Do not call the site ready until the tests have passed. Show me the results.
```
