const API_BASE = "http://10.72.5.212:3000";

export const api = {
  // Timer endpoints
  timer: {
    start: () => fetch(`${API_BASE}/timer/start`).then((r) => r.json()),
    stop: () => fetch(`${API_BASE}/timer/stop`).then((r) => r.json()),
    pause: () => fetch(`${API_BASE}/timer/pause`).then((r) => r.json()),
    reset: (time) => {
      const url = time
        ? `${API_BASE}/timer/reset?time=${time}`
        : `${API_BASE}/timer/reset`;
      return fetch(url).then((r) => r.json());
    },
    status: () => fetch(`${API_BASE}/timer/status`).then((r) => r.json()),
  },

  // Score endpoints
  score: {
    get: () => fetch(`${API_BASE}/score`).then((r) => r.json()),
    reset: () => fetch(`${API_BASE}/score/reset`).then((r) => r.json()),
    incrementTeam1: () =>
      fetch(`${API_BASE}/score/team1/increment`).then((r) => r.json()),
    incrementTeam2: () =>
      fetch(`${API_BASE}/score/team2/increment`).then((r) => r.json()),
  },

  // LED endpoints
  led: {
    trigger: (id) => fetch(`${API_BASE}/led/${id}`).then((r) => r.json()),
  },

  // Ball dispenser
  ball: {
    out: () => fetch(`${API_BASE}/ball/out`).then((r) => r.json()),
  },
};
