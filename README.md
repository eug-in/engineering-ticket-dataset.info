# Engineering Ticket Dataset

A responsive, accessible Next.js 15 marketplace-style site for a synthetic software engineering incident dataset. The repository currently ships 20 complete sample records for evaluation and exploration; the 500-ticket collection is the dataset project described by the site.

## Run locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Create a production build with `npm run build`, then serve it with `npm run start`.

## Deploy

Import this repository into [Vercel](https://vercel.com/new). Vercel detects Next.js and configures the build automatically. The included `vercel.json` is optional project configuration.

## Routes

- `/` — dataset landing page
- `/overview` — dataset overview and formats
- `/schema` — field reference
- `/sample` — searchable, sortable sample records
- `/downloads` — downloadable sample files
- `/about` — project purpose and author

## Data

The sample data is synthetic and for demonstration/research use. It contains no real customer information. Downloadable samples live at `public/dataset/`; source records used by the interactive table live in `data/tickets.ts`. The sample files are not the complete 500-record collection.

## Stack

Next.js 15 App Router, TypeScript, React, Tailwind CSS configuration, and custom responsive CSS. No external UI or icon services are required.

## License

MIT. See [LICENSE](./LICENSE).
