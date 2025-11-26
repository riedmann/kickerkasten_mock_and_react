# Kickerkasten Fake API

A fake implementation of the Kickerkasten (foosball table) API v2.0 built with Deno. This simulates all endpoints without requiring actual hardware.

## Features

✅ **Timer Management** - Start, stop, pause, reset with automatic countdown  
✅ **Score Tracking** - Track and reset team scores  
✅ **LED Animations** - 10 different animation modes (1-10)  
✅ **Ball Dispenser** - Simulated ball output trigger  
✅ **Web Interface** - Beautiful control panel at `http://localhost:5000`  
✅ **CORS Enabled** - Ready for frontend integration  
✅ **Console Logging** - See all actions in real-time

## Quick Start

```bash
# Run the server
deno run --allow-net --allow-read main.ts
```

Then open `http://localhost:5000` in your browser to use the control panel.

## API Endpoints

### Timer
- `GET /timer/start` - Start/resume timer
- `GET /timer/stop` - Stop timer
- `GET /timer/pause` - Pause timer
- `GET /timer/reset` - Reset timer (optional `?time=seconds`)
- `GET /timer/status` - Get current timer status

### Score
- `GET /score` - Get current score
- `GET /score/reset` - Reset score to 0:0

### LED Animations
- `GET /led/1` through `GET /led/10` - Trigger animations 1-10

### Other
- `GET /ball/out` - Trigger ball dispenser
- `GET /api` - Get API information
- `GET /` - Web interface

## Example Usage

```bash
# Start a game
curl http://localhost:5000/timer/start

# Get timer status
curl http://localhost:5000/timer/status

# Trigger goal celebration
curl http://localhost:5000/led/10

# Reset everything
curl http://localhost:5000/timer/reset
```

## Simulated Behaviors

- **Timer Countdown**: Automatically counts down every second
- **LED Animations**: Animation 10 (goal) runs for 7 seconds then returns to random animation
- **Auto-pause on Zero**: Timer stops and switches to pause mode when reaching 0
- **Console Logging**: All actions logged to console for debugging

## Web Interface

The included web interface provides:
- Real-time timer and score display
- One-click controls for all endpoints
- LED animation buttons
- Response log for debugging

## Technologies

- **Deno** - Modern TypeScript runtime
- **Native HTTP Server** - No external dependencies
- **Vanilla JavaScript** - Simple, fast frontend
