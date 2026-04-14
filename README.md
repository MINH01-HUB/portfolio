# Portfolio Frontend

A personal portfolio frontend built with Next.js, React, TypeScript, and Tailwind CSS.

This project contains a responsive single-page portfolio layout with:

- Sticky navigation and active section highlighting
- Dark mode toggle
- Hero, About, Skills, Projects, and Contact sections
- Reusable UI-driven page composition

## Tech Stack

- Next.js 15
- React 18
- TypeScript
- Tailwind CSS 4
- PostCSS + Autoprefixer
- Lucide React icons

## Prerequisites

Make sure you have these installed:

- Node.js 18+ (Node 20 LTS recommended)
- npm (comes with Node.js)

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser at:

```text
http://localhost:3000
```

## Available Scripts

From `package.json`:

- `npm run dev` - Run the app in development mode
- `npm run build` - Create a production build
- `npm run start` - Start the production server

## Project Structure

Current top-level structure:

```text
.
|-- app/
|   `-- styles/
|       |-- global.css
|       `-- tailwind.config.js
|-- layout.tsx
|-- page.tsx
|-- postcss.config.js
|-- package.json
`-- package-lock.json
```

## Key Files

- `page.tsx` - Main portfolio page and section content
- `layout.tsx` - Root layout, metadata, fonts, and theme provider wrapper
- `postcss.config.js` - PostCSS plugins configuration
- `app/styles/global.css` - Global styling entry
- `app/styles/tailwind.config.js` - Tailwind theme and token configuration

## Customization Guide

To personalize this portfolio quickly:

1. Update your name, title, and intro text in `page.tsx`.
2. Replace placeholder project cards with real projects.
3. Update skills and percentages with your actual stack.
4. Add your real contact details and social links.
5. Replace placeholder images with your own assets.

## Build for Production

Create and run an optimized production build:

```bash
npm run build
npm run start
```

## Notes

- The repository currently includes a Python `venv/` folder and `.next/` build output locally; these are environment/build artifacts and are not required to run the app after cloning.
- If this project is moved into standard Next.js App Router structure, `page.tsx` and `layout.tsx` are typically placed inside the `app/` directory.

## License

Add your preferred license information here (for example, MIT).
