# MSH Global Website

A modern, responsive React application for MSH Global, built with Next.js, TailwindCSS, and shadcn/ui.

## Features

- **Modern Design**: Clean, corporate design with mobile-first approach
- **Responsive Layout**: Fully responsive across all devices
- **Component-Based Architecture**: Reusable components using shadcn/ui
- **SEO-Friendly**: Server-side rendering with Next.js for better SEO
- **Fast Development**: Built with Vite-like experience using Next.js Turbopack

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **Language**: TypeScript
- **Animations**: Framer Motion (planned)

## Project Structure

```
src/
├── app/                 # Next.js app router pages
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Header.tsx      # Navigation header
│   ├── Footer.tsx      # Site footer
│   ├── Hero.tsx        # Landing hero section
│   └── Services.tsx    # Services showcase
├── layouts/            # Layout components
├── data/               # Static data files
└── lib/                # Utility functions
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Deployment

This app can be deployed to Vercel, Netlify, or any platform supporting Next.js.

## Contributing

1. Follow the component-based architecture
2. Use TypeScript for type safety
3. Maintain responsive design principles
4. Ensure accessibility compliance
