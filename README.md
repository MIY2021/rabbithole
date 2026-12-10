# RabbitHole

An Android-first discussion discovery app. RabbitHole is designed to help people follow the conversations behind a link, product, claim, or topic across Reddit and independent forums.

## Current foundation

- React 19 + TypeScript + Vite
- Mobile-first responsive interface
- Mixed discussion feed with source filters and search
- Local save/remove interaction
- Topic exploration and new-exploration dialog
- Clearly labelled illustrative sample data

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

## Current limitations

This is the initial UI foundation. Discussion cards are sample content; live source discovery, persistence, authentication, backend services, and Android share-sheet integration are not connected yet.

## Project structure

- `src/App.tsx` — application UI and prototype interactions
- `src/index.css` — responsive visual system
- `src/main.tsx` — React entry point
- `tests/tests.json` — initial user-flow acceptance scenarios

<!-- Android APK build trigger: latest UI deployment snapshot 1796941842607 -->
