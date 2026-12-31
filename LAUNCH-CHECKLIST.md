# VIRELTO: launch checklist

Do the steps in this order. Never write a password or a key in this file or in a chat.

## 1. Before the first deployment

- [ ] Do every step in `PRIVATE-NOTES.md` (only on the owner's computer).
- [ ] Keep a safe copy of `frontend/.env.local`, for example in a password manager. It is not on GitHub.
- [ ] Look at every page once and let the client approve the text.
- [ ] Merge the branch `backend` into `main`. Vercel publishes `main`.

## 2. MongoDB Atlas

- [ ] Password, access rights of the database user and network access: follow the Atlas steps in `PRIVATE-NOTES.md`.
- [ ] The free plan has no automatic backups. Export the database from time to time, or choose a paid plan.

## 3. Vercel

- [ ] Choose the plan. The free Hobby plan is only for personal, non-commercial use. A company website needs **Pro**.
- [ ] Import the GitHub repository. **Root Directory: `frontend`**. Keep "Include source files outside of the Root Directory" switched on, because the website uses `backend/`.
- [ ] Framework: Next.js. The other build settings stay as they are. The server runs in Mumbai, near the database (`frontend/vercel.json`).
- [ ] Add the environment variables below for **Production**, then deploy.

| Name | Value |
|---|---|
| `MONGODB_URI` | The address of the database, with the new password |
| `BETTER_AUTH_SECRET` | A **new** long random text, not the one from the computer |
| `SITE_URL` | The live address with https and without a slash at the end, for example `https://www.example.com` |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | From the client's Cloudinary account |
| `RESEND_API_KEY` | From Resend |
| `NOTIFY_EMAIL` | The address that gets a message for each new request |
| `EMAIL_FROM` | After step 5, for example `VIRELTO <website@example.com>` |

This makes a new random text for `BETTER_AUTH_SECRET`:

```
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

A changed variable works only after a new deployment.

## 4. Cloudinary

- [ ] Move to the client's own account: make it, and put its three values in Vercel and in `.env.local`. Do this before real pictures are uploaded, because pictures do not move by themselves.

## 5. Resend

- [ ] Add the client's domain in Resend and copy the DNS records it shows to the company where the domain was bought.
- [ ] When Resend says "Verified", fill in `EMAIL_FROM`. Until then Resend delivers only to the address of the Resend account, so "Forgot password?" works only when the admin uses that address.

## 6. The client's domain

- [ ] In Vercel: Project, Settings, Domains, add the domain. Copy the DNS records that Vercel shows to the company where the domain was bought.
- [ ] Choose one main address (with or without `www`). Vercel forwards the other one.
- [ ] Put the same address in `SITE_URL` and deploy again.

## 7. Admin

- [ ] Run `npm run admin:create` with the email of the real admin and a new password that is used nowhere else.
- [ ] Log in on the live site, then try "Forgot password?" once.
- [ ] Give the client `docs/VIRELTO-admin-guide.pdf`.

## 8. Test the live website

- [ ] Homepage, menus and one page of each kind, on a computer and on a phone.
- [ ] Send the contact form, the demo form and one chatbot request. All three are in the admin, and the email arrives.
- [ ] The WhatsApp button opens the right number.
- [ ] Change a text in the admin and see it on the website. Upload one picture and delete it.
- [ ] Delete the test requests.
- [ ] `/sitemap.xml` and `/robots.txt` show the real address. Add the sitemap in Google Search Console.

If something is wrong after a deployment: Vercel, Deployments, "Instant Rollback" brings back the version before it.

## 9. Placeholders that are still there

Visitors can see these:

- [ ] Phone and email: "Company number to be added", "Company email to be added". Address and social links are hidden until they are filled in. (Admin, Settings)
- [ ] About page: the note "Draft text: company facts to be confirmed by VIRELTO". It goes away when the texts are saved. (Admin, Page texts)
- [ ] Integrations: "The list is being confirmed". (Admin, Integrations)
- [ ] Client stories and Blog are empty and say so. The homepage hides these two parts.

Drafts in the admin, hidden from visitors. Replace or delete them:

- [ ] 3 sample articles, 3 placeholder quotes, 3 placeholder team members

The client must decide or check:

- [ ] All website text, and the two services (web development, SEO)
- [ ] What "VC Dialer" is, and whether it belongs under Products
- [ ] A privacy policy. The forms collect names, emails and phone numbers, so most countries ask for one. There is no such page yet
