A [Next.js](https://nextjs.org/) app for living stewardship agreements. Content is stored in [Sanity](https://www.sanity.io/), and the Studio is mounted at `/admin`.

## Getting Started

Create `.env.local`:

```bash
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=       # any long random string
SANITY_API_TOKEN=      # Sanity token with write access, server only
GITHUB_ID=
GITHUB_SECRET=
GOOGLE_ID=
GOOGLE_SECRET=
```

Never give a secret a name that starts with `NEXT_PUBLIC_`. Next.js copies those values into the browser bundle when client code uses them.

Then install and run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run typecheck` before pushing.

## Code layout

- `app/[space]` holds the pages. They render on the server.
- `app/actions.ts` holds every write. Each action checks the session and ownership itself.
- `app/component` holds shared UI. Only interactive parts are client components.
- `sanity/queries.ts` holds every read. Content reads are cached for 60 seconds, and writes clear the cache.
- `lib` holds session, graph and image helpers.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## License

Copyright (C) 2024 Dark Matter Labs

This project is licensed under the GNU Affero General Public License v3.0 (AGPL-3.0). This license allows you to:

- Use, modify, and distribute the software
- Host the application yourself
- Contribute back to the project

**Important:** If you host this software as a service (SaaS), the AGPL-3.0 requires you to make the source code available to your users.

**Commercial Licensing:** For organizations that require a commercial license (allowing use without source code sharing requirements), please contact Dark Matter Labs to discuss commercial licensing options.

See the [LICENSE](LICENSE) file for full details.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
