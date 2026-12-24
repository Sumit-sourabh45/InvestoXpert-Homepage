# InvestoXpert homepage

A responsive implementation of the InvestoXpert homepage using Next.js App Router, React and strict TypeScript. The supplied 1440px Homepage export is the desktop reference. Tablet and phone layouts adapt the same content.

## Setup

Use Node.js 22.17 or later and npm. From the project directory, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No environment variables or API keys are required.

## Checks and production preview

```sh
npm run check
npm test
npm run build
npm start
```

Stop the development server before starting production on the same port. The tests use Node's TypeScript support and cover filter mapping, city aliases, bedroom counts, pagination and URL validation.

## Implementation

- The App Router maps `src/app/page.tsx` to `/`. The shared layout sets page metadata and loads Poppins locally.
- The async page reads `searchParams` at request time. Server Components render the matching project cards into the initial HTML. Server Components can also be prerendered, so using them alone does not guarantee request-time SSR.
- To verify SSR, look for the dynamic route marker next to `/` in the build output. Open [the Noida search](http://localhost:3000/?q=Noida#projects) with JavaScript disabled. The initial HTML includes matching project cards. Refreshing preserves the search.
- Client Components handle tabs, dialogs, galleries and FAQ controls. Native links and a GET form keep search state in the URL.
- Section components live in `src/components`. Shared controls and image helpers are in `controls.tsx` and `ui.tsx`. Section styles and breakpoint rules live in `src/app/styles`. Local images are served through Next Image.

## REST API

The [InvestoXpert mock API](https://investoxpert-mock-api.vercel.app/) provides read-only data. Internet access is required for live results. The homepage fetches projects and cities concurrently through `src/lib/api.ts` on each request. The App Router handlers use the same upstream client. Browser interactions use same-origin URLs.

| GET request | Response |
| --- | --- |
| [Projects](http://localhost:3000/api/projects?city=noida&limit=4&page=1) | Filtered listings with pagination metadata. `/api/project` is an alias for `/api/projects`. |
| [Project details](http://localhost:3000/api/projects/samsara-vilasa-2) | One project by ID, or 404 for an unknown ID |
| [Cities](http://localhost:3000/api/cities) | City slugs, prices per square foot and project counts |
| [Suggestions](http://localhost:3000/api/suggest?q=noida) | City, locality, builder and project matches. Enter at least two characters. |

The project list forwards upstream filters including `city`, `type`, `status`, `tag`, `bhk`, `minPrice`, `maxPrice`, `featured`, `q`, `sort`, `page` and `limit`. The homepage displays four featured projects per page by default. Select **View All Projects** to browse the full catalogue.

Autocomplete waits 280 ms after typing and cancels stale requests. **View Details** fetches the selected ID when the dialog opens. The handlers preserve upstream JSON and status codes. Network failures return 502 and the eight-second timeout returns 504. To test error handling, request `/api/projects?fail=1`.

## Demo scope

The mock catalogue has no rental field. The Rent tab explains this limitation. AI search parses keywords and bedroom counts without a model. If the upstream service is unavailable, the homepage labels saved project examples separately and uses local city data. Project and city images reuse the supplied design assets.

Office appointment forms prepare an email draft and do not reserve a time. The export contained testimonial stills only, so the story gallery displays images and available text. Verify listing details, contact information, FAQ copy and external destinations before public use.
