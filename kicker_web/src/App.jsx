import { useState, useEffect } from "react";
import { api } from "./api";
import "./App.css";

function App() {
  const [timer, setTimer] = useState({
    time_formatted: "05:00",
    is_running: false,
  });
  const [score, setScore] = useState({ team1: 0, team2: 0 });
  const [showLEDModal, setShowLEDModal] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  // Update timer and score every second
  useEffect(() => {
    const updateStatus = async () => {
      try {
        const [timerData, scoreData] = await Promise.all([
          api.timer.status(),
          api.score.get(),
        ]);
        setTimer(timerData);
        setScore(scoreData);
        console.log(timerData);
      } catch (error) {
        console.error("Error updating status:", error);
      }
    };

    updateStatus();
    const interval = setInterval(updateStatus, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleTimerStart = async () => {
    console.log("Starting");
    setGameStarted(true);
    await api.timer.start();
  };

  const handleTimerPause = async () => {
    console.log("Pausing");
    await api.timer.pause();
  };

  const handleTimerStop = async () => {
    await api.timer.stop();
  };

  const handleTimerReset = async () => {
    await api.timer.reset();
    setGameStarted(false);
  };

  const handleScoreReset = async () => {
    await api.score.reset();
  };

  const handleLED = async (id) => {
    await api.led.trigger(id);
  };

  const handleBallOut = async () => {
    await api.ball.out();
  };

  const handleIncrementTeam1 = async () => {
    await api.score.incrementTeam1();
  };

  const handleIncrementTeam2 = async () => {
    await api.score.incrementTeam2();
  };

  const ledAnimations = [
    { id: 1, name: "Pause" },
    { id: 2, name: "Appear" },
    { id: 3, name: "Rainbow" },
    { id: 4, name: "Colors" },
    { id: 5, name: "Fade" },
    { id: 6, name: "Red" },
    { id: 7, name: "RGB" },
    { id: 8, name: "Chase" },
    { id: 9, name: "Cyan" },
    { id: 10, name: "Goal!" },
  ];

  return (
    <div className="container">
      {/* Score Display */}
      <div className="score-display">
        <div className="team">
          <div className="team-label">Team 1</div>
          <div className="team-score">{score.team1}</div>
        </div>
        <div className="divider">:</div>
        <div className="team">
          <div className="team-label">Team 2</div>
          <div className="team-score">{score.team2}</div>
        </div>
      </div>

      {/* Timer Display */}
      <div className="timer-display">
        <div className="timer-value">{timer.time_formatted}</div>
        <div className="timer-status">
          {timer.is_running && !timer.is_paused
            ? "🟢 Running"
            : !timer.is_running
            ? "Not Started"
            : "⏸️ Paused"}
        </div>
      </div>

      {/* Main Controls */}
      <div className="controls">
        {timer.is_running && !timer.is_paused ? (
          <button className="btn-stop" onClick={handleTimerPause}>
            ⏸️ Pause Game
          </button>
        ) : gameStarted ? (
          <button className="btn-start" onClick={handleTimerStart}>
            ▶️ Restart Game
          </button>
        ) : (
          <button className="btn-start" onClick={handleTimerStart}>
            ▶️ Start Game
          </button>
        )}
        <button className="btn-ball" onClick={handleBallOut}>
          ⚽ Ball
        </button>
        <button className="btn-led" onClick={() => setShowLEDModal(true)}>
          💡 LED
        </button>
        <button className="btn-reset" onClick={handleTimerReset}>
          🔄 Reset
        </button>
      </div>

      {/* LED Modal */}
      {showLEDModal && (
        <div className="modal-overlay" onClick={() => setShowLEDModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Choose LED Animation</h2>
            <div className="led-grid">
              {ledAnimations.map((led) => (
                <button
                  key={led.id}
                  className="led-button"
                  onClick={() => {
                    handleLED(led.id);
                    setShowLEDModal(false);
                  }}
                >
                  {led.id}
                  <br />
                  {led.name}
                </button>
              ))}
            </div>
            <button
              className="btn-close"
              onClick={() => setShowLEDModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
