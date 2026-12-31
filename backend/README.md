# VIRELTO backend

The database code. The website in `../frontend` uses it. There is no separate server.

- `connect.ts` opens one connection to MongoDB and uses it again.
- `models/` has one file for each kind of data: its fields and rules.
- `seed.ts` copies the content files into the database.
- `catalog.ts` adds, changes, orders and deletes products, features, solutions, services and industries for the admin.
- `content.ts` does the same for integrations, articles, testimonials and team members. `items.ts` has the parts they share.
- `settings.ts` saves the website settings and the texts of the pages.
- `media.ts` keeps the list of uploaded pictures, knows where each one is used, and deletes them.
- `admin-requests.ts` lists, changes, exports and deletes inquiries and demo requests for the admin.

Run every command inside `frontend/`:

```
npm run db:seed
```

Examples start as drafts. It is safe to run again. It adds only what it has never added before, so edits, new slugs and deleted items stay as they are.

The database address is `MONGODB_URI` in `frontend/.env.local`. That file is never committed.
