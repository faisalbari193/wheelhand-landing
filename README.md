# Wheelhand landing page

A responsive landing page for a fictional repair desk product for bike shops.

This is a personal demonstration project, not client work. The product, people and prices are made up. It was built with AI assistance.

![Desktop view](docs/hero.png)

## Features

- Interactive repair board that moves jobs between three stages
- Monthly and yearly pricing switch
- Contact form with inline validation (demo only, it does not send)
- Layouts for mobile, tablet and desktop
- Keyboard focus styles, labelled controls and reduced-motion support
- Page title, description and Open Graph text

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS 4

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `app/`: layout, page and design tokens (`globals.css`)
- `components/`: one component for each section
- `lib/content.ts`: repairs, plans and questions, all editable in one file

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Keep the default settings and select **Deploy**.
