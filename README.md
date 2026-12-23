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

Stop the development server before starting production on the same port. The tests use Node's TypeScript support and cover filtering, city aliases, bedroom counts and empty results.

## Implementation

- The App Router maps `src/app/page.tsx` to `/`. The shared layout sets page metadata and loads Poppins locally.
- The async page reads `searchParams` at request time. Server Components render the matching project cards into the initial HTML. Server Components can also be prerendered, so using them alone does not guarantee request-time SSR.
- To verify SSR, look for the dynamic route marker next to `/` in the build output. Open [the Noida search](http://localhost:3000/?q=Noida#projects) with JavaScript disabled. The matching Ace The Nest Noida card is already present. Refreshing preserves the search.
- Client Components handle tabs, dialogs, galleries and FAQ controls. Native links and a GET form keep search state in the URL.
- Section components live in `src/components`. Shared controls and image helpers are in `controls.tsx` and `ui.tsx`. Section styles and breakpoint rules live in `src/app/styles`. Local images are served through Next Image.

## Demo scope

The four projects in `src/data.ts` represent residential sales under construction. Unavailable combinations show an empty state. The AI tab uses local keyword matching. Office appointment forms prepare an email draft and do not reserve a time. The export contained testimonial stills only, so the story gallery displays images and available text. Verify listing details, contact information, FAQ copy and external destinations before public use.
