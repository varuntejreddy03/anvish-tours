# Anvish Tours & Travels

Vite + React + TypeScript. Every page is prerendered to real HTML.

    npm install
    npm run dev       # local development
    npm run build     # type check, build, prerender into dist/
    npm run preview   # serve dist/ on http://localhost:4317

- Business facts (phones, address, services, seat sizes, page titles): `src/data/site.ts`
- Tours and itineraries: `src/data/tours.ts`
- Photos: `public/assets/images/real/` (add the credit to `CREDITS.md`, which builds `/credits/`)
- Deploy: Vercel, output `dist/` (`vercel.json` sets the Vite preset)

Scripts call tools through `node` because an `&` in the folder path breaks npm's Windows shims.
Open items for the client: `CLIENT_CONFIRM.md`.
