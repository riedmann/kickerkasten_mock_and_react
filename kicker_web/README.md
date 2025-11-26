# Kickerkasten React App

React-based control panel for the Kickerkasten API.

## Setup

```bash
cd kicker
npm install
```

## Development

Make sure the Deno API server is running on port 5001:

```bash
# In the parent directory
deno run --allow-net --allow-read main.ts
```

Then start the React dev server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Features

- 📊 Real-time timer and score display
- ⏱️ Timer controls (start, pause, stop, reset)
- 🎯 Score management with increment buttons
- 💡 LED animation controls (1-10)
- ⚽ Ball dispenser control
- 🔄 Auto-refresh status every second

## Build

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```
