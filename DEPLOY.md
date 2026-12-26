# Deploying

The repo deploys to Vercel on every push to `main`.

## Settings (optional environment variables)

- `NEXT_PUBLIC_SITE_URL`: the public address, for example `https://notionexpert.com`. Used for canonical links and the sitemap.
- `NEXT_PUBLIC_CONTACT_EMAIL`: a support address. When set, `/contact` shows it.

## Attaching a custom domain

1. In Vercel, open the project, then Settings, then Domains, and add the domain.
2. Set the DNS records Vercel shows at your registrar.
3. Set `NEXT_PUBLIC_SITE_URL` to the final address and redeploy.

## Wiring checkout

Add the payment or duplicate link as `checkoutUrl` on a template or bundle in `src/data/templates.ts`, then push.
