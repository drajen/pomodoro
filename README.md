# Pomodoro Timer

A minimal, distraction-free Pomodoro timer built with Next.js, TypeScript,
and Tailwind CSS. No backend, no database, no tracking — just a clean
circular timer to help you focus in 25-minute work sprints.

## Features

- 25-minute work sessions, 5-minute short breaks, 15-minute long breaks
- Start / Pause / Reset controls
- Auto-switches between work and break mode when a timer ends, with an
  audible beep generated via the Web Audio API (no external sound files)
- Long break kicks in automatically after every 4 completed Pomodoros
- Live session counter showing Pomodoros completed (resets on page refresh)
- Large circular countdown display in MM:SS format that changes color by
  mode — blue for work, green for breaks
- Responsive, mobile-friendly layout on a dark background

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
  layout.tsx     # Page metadata
  page.tsx        # Main timer page
components/
  Timer.tsx       # All timer logic and UI
```

## Build

```bash
npm run build
npm run start
```
