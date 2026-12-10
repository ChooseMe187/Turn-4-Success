# Turning 4 Success

Public property maintenance site. Run `npm test` to verify the source. GitHub Actions deploys `public/` and the Pages Functions to the existing `turning4success-staging` project. The public custom hostname is www.turning4successpropertymanagement.com. Non-canonical hosts get noindex.

Quotes are closed by default. Configure `RESEND_API_KEY`, `QUOTE_FROM` and the owner-confirmed `QUOTE_TO` in Cloudflare Pages production settings. Confirm actual receipt in the owner inbox with an authorized test before setting `QUOTE_DELIVERY_CONFIRMED=true` in Production and deploying; unset the flag to close intake. The Pages Function does not accept requests on preview hosts. Never put keys into source.
