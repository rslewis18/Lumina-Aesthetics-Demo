# Lumina Aesthetics Demo

A fictional premium med spa website created for the Backend Brilliance portfolio.

Lumina Aesthetics demonstrates a luxury medical aesthetics Website Conversion System with refined design, ethical demo disclosures, consultation lead capture, treatment pathways, results presentation, financing messaging, FAQ content, and a demo AI concierge panel.

## Important Demo Notice

Lumina Aesthetics is not a real clinic. Provider names, testimonials, business details, imagery, before-and-after visuals, and contact information are fictional demonstration content.

The site uses `noindex` metadata by default so it is not mistaken for a real medical provider until intentionally changed.

## Features

- Next.js App Router
- TypeScript
- Responsive premium med spa design
- Noindex metadata and Open Graph metadata
- Hero, trust strip, treatments, provider, reviews, FAQ, financing, and final CTA sections
- Consultation request form with demo success and error states
- Accessible before-and-after demonstration slider
- Demo AI concierge panel with suggested prompts
- Sticky mobile consultation CTA
- Backend Brilliance portfolio signature
- Local image assets in `public/images`

## Local Setup

```bash
cd lumina-aesthetics-demo
npm install
npm run dev
```

Open `http://localhost:3000`.

## Development Commands

```bash
npm run dev
```

Starts the local development server.

```bash
npm run lint
```

Runs ESLint.

```bash
npm run typecheck
```

Runs TypeScript without emitting files.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Starts the production server after a successful build.

## Deploy to Vercel

1. Push the repository to GitHub.
2. In Vercel, create a new project.
3. Import the repository.
4. Set the project root to `lumina-aesthetics-demo`.
5. Keep the default Next.js settings.
6. Deploy.

No environment variables are required.

## Folder Structure

```text
lumina-aesthetics-demo/
|-- app/
|-- components/
|-- data/
|-- public/
|   |-- favicon.svg
|   `-- images/
|-- styles/
|-- .gitignore
|-- eslint.config.mjs
|-- next.config.mjs
|-- package.json
|-- README.md
|-- tsconfig.json
`-- vercel.json
```

## Image Replacement Notes

The current images are generated demonstration assets:

- `public/images/lumina-hero.png`
- `public/images/lumina-treatment-room.png`
- `public/images/lumina-provider.png`
- `public/images/lumina-results-demo.png`

Before using this for a real clinic, replace these with licensed clinic photography, consented provider portraits, and properly documented patient result images.

## License

No open-source license is currently included. Add a license before distributing this project as open-source software.
