<h1 align="center">UnsplashBox | devChallenges</h1>

<div align="center">
   Solution for a challenge <a href="https://devchallenges.io/challenge/unsplash-collection" target="_blank">Unsplash Collection</a> from <a href="https://devchallenges.io" target="_blank">devChallenges.io</a>.
</div>

<div align="center">
  <h3>
    <a href="https://unsplash-collection-nine.vercel.app">
      Demo
    </a>
    <span> | </span>
    <a href="https://github.com/sergiofisio/unsplash-collection">
      Solution
    </a>
    <span> | </span>
    <a href="https://devchallenges.io/challenge/unsplash-collection">
      Challenge
    </a>
  </h3>
</div>

## Overview

UnsplashBox lets you search high-resolution Unsplash photos, inspect image details, download them (with proper Unsplash download tracking), and organize photos into custom collections stored in your own backend.

### What I learned

- Proxying the Unsplash API from Next.js Route Handlers so the Access Key stays server-side
- Modeling collections with Prisma + SQLite and exposing a small REST API
- Managing client state for collections with Zustand
- Building a responsive masonry search grid and collection cards that match the challenge design
- Using Motion for lightweight entrance animations on UI surfaces

### Useful resources

- [Unsplash API documentation](https://unsplash.com/documentation/)
- [Unsplash API guidelines](https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines)
- [Prisma SQLite adapter](https://www.prisma.io/docs/orm/overview/databases/sqlite)
- [Zustand](https://zustand-demo.pmnd.rs/)

## Built with

- [Next.js](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Zustand](https://zustand-demo.pmnd.rs/)
- [Motion](https://motion.dev/)
- [Prisma](https://www.prisma.io/) + SQLite
- Unsplash API

## Features

- Home search hero with decorative mosaic (desktop) and gradient titles
- Keyword search (Enter) with masonry results and pagination
- Photo detail page: author, publish date, add/remove collections, download
- Collections list and collection detail pages
- Custom collections API backed by SQLite (key never exposed on the client)

## Getting started

1. Create an Unsplash app and copy the **Access Key**: https://unsplash.com/developers
2. Install and configure:

```bash
npm install
cp .env.example .env.local
```

3. Put your key in `.env.local`:

```env
DATABASE_URL="file:./dev.db"
UNSPLASH_ACCESS_KEY=your_key_here
```

4. Prepare the database and run the app:

```bash
npx prisma migrate dev
npx prisma db seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Author

- GitHub [@sergiofisio](https://github.com/sergiofisio)

## Acknowledgements

- Design and challenge by [devChallenges.io](https://devchallenges.io)
- Photos by Unsplash photographers
