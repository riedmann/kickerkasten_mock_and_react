interface TimerState {
  timeRemaining: number;
  isRunning: boolean;
  isPaused: boolean;
  intervalId?: number;
}

interface ScoreState {
  team1: number;
  team2: number;
}

interface LEDState {
  currentAnimation: number;
  isLooping: boolean;
}

// Global state
const timer: TimerState = {
  timeRemaining: 300,
  isRunning: false,
  isPaused: true,
};

const score: ScoreState = {
  team1: 0,
  team2: 0,
};

const led: LEDState = {
  currentAnimation: 1,
  isLooping: true,
};

// Helper functions
function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function startTimerCountdown() {
  if (timer.intervalId) {
    clearInterval(timer.intervalId);
  }

  timer.intervalId = setInterval(() => {
    if (timer.timeRemaining > 0) {
      timer.timeRemaining--;
      console.log(`Timer: ${formatTime(timer.timeRemaining)}`);
    } else {
      // Timer reached 0
      clearInterval(timer.intervalId);
      timer.isRunning = false;
      timer.isPaused = true;
      led.currentAnimation = 1;
      console.log("Timer reached 0 - game ended");
    }
  }, 1000);
}

function stopTimerCountdown() {
  if (timer.intervalId) {
    clearInterval(timer.intervalId);
    timer.intervalId = undefined;
  }
}

function getRandomAnimation(): number {
  return Math.floor(Math.random() * 8) + 2; // Returns 2-9
}

function setCORSHeaders(headers: Headers) {
  headers.set("Access-Control-Allow-Origin", "*");
  headers.set("Access-Control-Allow-Headers", "Content-Type,Authorization");
  headers.set("Access-Control-Allow-Methods", "GET,PUT,POST,DELETE");
  headers.set("Content-Type", "application/json");
}

// Endpoint handlers
function handleTimerStart(): Response {
  timer.isRunning = true;
  timer.isPaused = false;
  startTimerCountdown();

  // Switch to random animation
  led.currentAnimation = getRandomAnimation();
  led.isLooping = true;

  console.log(
    "Timer started - playing start sound, LED animation:",
    led.currentAnimation
  );

  const headers = new Headers();
  setCORSHeaders(headers);

  return new Response(
    JSON.stringify({
      action: "start",
      data: {
        status: "started",
        time_remaining: timer.timeRemaining,
        is_paused: timer.isPaused,
      },
    }),
    { headers }
  );
}

function handleTimerStop(): Response {
  timer.isRunning = false;
  timer.isPaused = true;
  stopTimerCountdown();

  console.log("Timer stopped - playing start sound");

  const headers = new Headers();
  setCORSHeaders(headers);

  return new Response(
    JSON.stringify({
      action: "stop",
      data: {
        status: "stopped",
        time_remaining: timer.timeRemaining,
        is_paused: timer.isPaused,
      },
    }),
    { headers }
  );
}

function handleTimerPause(): Response {
  timer.isRunning = false;
  timer.isPaused = true;
  stopTimerCountdown();

  // Switch to pause animation
  led.currentAnimation = 1;
  led.isLooping = true;

  console.log("Timer paused - playing start sound, LED animation: 1");

  const headers = new Headers();
  setCORSHeaders(headers);

  return new Response(
    JSON.stringify({
      action: "pause",
      data: {
        status: "paused",
        time_remaining: timer.timeRemaining,
        is_paused: timer.isPaused,
      },
    }),
    { headers }
  );
}

function handleTimerReset(url: URL): Response {
  const timeParam = url.searchParams.get("time");
  const resetTime = timeParam ? parseInt(timeParam) : 300;

  timer.timeRemaining = resetTime;
  timer.isRunning = false;
  timer.isPaused = true;
  stopTimerCountdown();

  // Reset score
  score.team1 = 0;
  score.team2 = 0;

  console.log(`Timer reset to ${resetTime}s, score reset to 0:0`);

  const headers = new Headers();
  setCORSHeaders(headers);

  return new Response(
    JSON.stringify({
      action: "reset",
      data: {
        status: "reset",
        time_remaining: timer.timeRemaining,
        is_paused: timer.isPaused,
      },
    }),
    { headers }
  );
}

function handleTimerStatus(): Response {
  const headers = new Headers();
  setCORSHeaders(headers);

  return new Response(
    JSON.stringify({
      time_remaining: timer.timeRemaining,
      time_formatted: formatTime(timer.timeRemaining),
      is_running: timer.isRunning,
      is_paused: timer.isPaused,
    }),
    { headers }
  );
}

function handleGetScore(): Response {
  const headers = new Headers();
  setCORSHeaders(headers);

  return new Response(
    JSON.stringify({
      team1: score.team1,
      team2: score.team2,
    }),
    { headers }
  );
}

function handleScoreReset(): Response {
  score.team1 = 0;
  score.team2 = 0;

  console.log("Score reset to 0:0");

  const headers = new Headers();
  setCORSHeaders(headers);

  return new Response(
    JSON.stringify({
      action: "reset",
      data: {
        team_left: score.team1,
        team_right: score.team2,
      },
    }),
    { headers }
  );
}

function handleScoreIncrement(team: 1 | 2): Response {
  if (team === 1) {
    score.team1++;
    console.log(`Team 1 goal! Score: ${score.team1}:${score.team2}`);
  } else {
    score.team2++;
    console.log(`Team 2 goal! Score: ${score.team1}:${score.team2}`);
  }

  // Trigger goal celebration if timer is running
  if (timer.isRunning && !timer.isPaused) {
    led.currentAnimation = 10;
    led.isLooping = false;
    console.log("Goal celebration triggered!");

    setTimeout(() => {
      led.currentAnimation = getRandomAnimation();
      led.isLooping = true;
      console.log(
        `Goal celebration ended, returning to animation ${led.currentAnimation}`
      );
    }, 7000);
  }

  const headers = new Headers();
  setCORSHeaders(headers);

  return new Response(
    JSON.stringify({
      action: `team${team}_goal`,
      data: {
        team1: score.team1,
        team2: score.team2,
      },
    }),
    { headers }
  );
}

function handleLEDAnimation(animationId: number): Response {
  const headers = new Headers();
  setCORSHeaders(headers);

  if (animationId < 1 || animationId > 10) {
    return new Response(
      JSON.stringify({
        error: "Animation ID must be between 1 and 10",
      }),
      { status: 400, headers }
    );
  }

  led.currentAnimation = animationId;

  // Animation 10 is goal celebration (7 seconds, once)
  if (animationId === 10) {
    led.isLooping = false;
    console.log(
      `LED animation ${animationId} started (7-second goal celebration)`
    );

    // Simulate returning to previous animation after 7 seconds
    setTimeout(() => {
      led.currentAnimation = getRandomAnimation();
      led.isLooping = true;
      console.log(
        `Goal celebration ended, returning to animation ${led.currentAnimation}`
      );
    }, 7000);
  } else {
    led.isLooping = true;
    console.log(`LED animation ${animationId} started (looping)`);
  }

  return new Response(
    JSON.stringify({
      action: `LED animation ${animationId} started`,
      loop: led.isLooping,
    }),
    { headers }
  );
}

function handleBallOut(): Response {
  const headers = new Headers();
  setCORSHeaders(headers);

  console.log("Ball dispenser triggered (200ms pulse)");

  return new Response(
    JSON.stringify({
      action: "ball out triggered",
    }),
    { headers }
  );
}

function handleAPIInfo(): Response {
  const headers = new Headers();
  setCORSHeaders(headers);

  return new Response(
    JSON.stringify({
      name: "Kickerkasten API",
      version: "2.0",
      endpoints: {
        timer: {
          "/timer/start": "Start the timer",
          "/timer/stop": "Stop the timer",
          "/timer/pause": "Pause the timer",
          "/timer/reset": "Reset timer (optional ?time=seconds)",
          "/timer/status": "Get timer status",
        },
        score: {
          "/score": "Get current score",
          "/score/reset": "Reset score to 0:0",
        },
        sound: {
          "/sound/on": "Turn background sound on",
          "/sound/off": "Turn background sound off",
          "/sound/plus": "Increase sound volume",
          "/sound/minus": "Decrease sound volume",
          "/sound/normal": "Set sound to normal volume",
        },
        ball: {
          "/ball/out": "Trigger ball out mechanism",
        },
        frontend: {
          "/": "Frontend web interface",
        },
        led: {
          "/led/1": "Trigger LED animation 1",
          "/led/2": "Trigger LED animation 2",
          "/led/3": "Trigger LED animation 3",
          "/led/4": "Trigger LED animation 4",
          "/led/5": "Trigger LED animation 5",
          "/led/6": "Trigger LED animation 6",
          "/led/7": "Trigger LED animation 7",
          "/led/8": "Trigger LED animation 8",
          "/led/9": "Trigger LED animation 9",
          "/led/10": "Trigger LED animation 10",
        },
      },
    }),
    { headers }
  );
}

async function handleHomepage(): Promise<Response> {
  try {
    const html = await Deno.readTextFile("./index.html");
    const headers = new Headers();
    headers.set("Access-Control-Allow-Origin", "*");
    headers.set("Access-Control-Allow-Headers", "Content-Type,Authorization");
    headers.set("Access-Control-Allow-Methods", "GET,PUT,POST,DELETE");
    headers.set("Content-Type", "text/html");
    return new Response(html, { headers });
  } catch {
    const headers = new Headers();
    setCORSHeaders(headers);
    return new Response(JSON.stringify({ error: "index.html not found" }), {
      status: 404,
      headers,
    });
  }
}

// Main request handler
async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const path = url.pathname;

  console.log(`${req.method} ${path}`);

  // Timer endpoints
  if (path === "/timer/start") return handleTimerStart();
  if (path === "/timer/stop") return handleTimerStop();
  if (path === "/timer/pause") return handleTimerPause();
  if (path === "/timer/reset") return handleTimerReset(url);
  if (path === "/timer/status") return handleTimerStatus();

  // Score endpoints
  if (path === "/score") return handleGetScore();
  if (path === "/score/reset") return handleScoreReset();
  if (path === "/score/team1/increment") return handleScoreIncrement(1);
  if (path === "/score/team2/increment") return handleScoreIncrement(2);

  // LED endpoints
  const ledMatch = path.match(/^\/led\/(\d+)$/);
  if (ledMatch) {
    const animationId = parseInt(ledMatch[1]);
    return handleLEDAnimation(animationId);
  }

  // Ball dispenser
  if (path === "/ball/out") return handleBallOut();

  // API info
  if (path === "/api") return handleAPIInfo();

  // Homepage
  if (path === "/") return await handleHomepage();

  // 404 for unknown endpoints
  const headers = new Headers();
  setCORSHeaders(headers);
  return new Response(JSON.stringify({ error: "Endpoint not found" }), {
    status: 404,
    headers,
  });
}

// Start server
console.log("🎮 Kickerkasten API v2.0 (Fake Implementation)");
console.log("🌐 Server running on http://localhost:5000");
console.log("📝 Timer: 05:00 | Score: 0:0 | LED: Animation 1 (Paused)\n");

Deno.serve({ port: 5001 }, handler);
