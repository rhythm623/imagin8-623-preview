# IMAGIN8 accounts

This branch leaves authentication disabled until a dedicated Supabase Free project
is provisioned. Do not merge it as a live signup release until the following work
has been verified.

1. Apply the migration under `supabase/migrations` to the dedicated IMAGIN8 project.
2. Keep email confirmation enabled and configure a verified SMTP sender capable of
   delivering to public users within the existing no-cost allowance. Register the
   exact GitHub Pages app URL as the Site URL and allowed email redirect.
3. Set `window.IMAGIN8_AUTH_CONFIG` in the root `accounts-config.js` to an object
   with `url` and `publishableKey`. Only use the project's publishable browser key.
4. Create and verify the owner's account, then insert its verified Auth user UUID
   into `imagin8_private.reviewers` using the project SQL editor. The logo's 8
   opens Administration and the database grants authority only to this allowlist.
5. Before release, verify email confirmation with public mailboxes, the two
   independent roles, studio upload and pending access denial, reviewer approval
   and rejection, and Safari/PWA login and sign-out. Test with synthetic documents.

Inside this directory, run `npm ci`, `npm test`, and `npm run build`.
The policy test uses a local Postgres engine with mock Auth and Storage schemas.
The production proof bucket is private, with PDF/JPEG/PNG capped at 5 MB.
