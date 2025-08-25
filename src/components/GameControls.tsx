import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import {
  startGame,
  endGame,
  resetGame,
  updateSettings,
  setDifficulty,
} from "../store/gameSlice";
import type { Difficulty } from "../types";
import "./GameControls.css";

const GameControls: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isPlaying, score, timeLeft, settings } = useAppSelector(
    (state) => state.game
  );

  const handleStartGame = () => {
    dispatch(startGame());
  };

  const handleStopGame = () => {
    dispatch(endGame());
  };

  const handleResetGame = () => {
    dispatch(resetGame());
  };

  const handleDifficultyChange = (difficulty: Difficulty) => {
    if (!isPlaying) {
      dispatch(setDifficulty(difficulty));
    }
  };

  const handleGridSizeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const size = parseInt(event.target.value);
    if (!isPlaying && size >= 3 && size <= 6) {
      dispatch(updateSettings({ gridSize: size }));
    }
  };

  const handleMoleDurationChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const duration = parseInt(event.target.value);
    if (!isPlaying && duration >= 500 && duration <= 3000) {
      dispatch(updateSettings({ moleDuration: duration }));
    }
  };

  const handleGameTimeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseInt(event.target.value);
    if (!isPlaying && time >= 30 && time <= 180) {
      dispatch(updateSettings({ gameTime: time }));
    }
  };

  return (
    <div className="game-controls">
      <div className="game-status">
        <div className="status-item">
          <span className="status-label">Score:</span>
          <span className="status-value">{score}</span>
        </div>
        <div className="status-item">
          <span className="status-label">Time:</span>
          <span className="status-value">{timeLeft}s</span>
        </div>
      </div>

      <div className="control-buttons">
        {!isPlaying ? (
          <button className="btn btn-primary" onClick={handleStartGame}>
            Start Game
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={handleStopGame}>
            Stop Game
          </button>
        )}
        <button
          className="btn btn-outline"
          onClick={handleResetGame}
          disabled={isPlaying}
        >
          Reset
        </button>
      </div>

      <div className="difficulty-presets">
        <h3>Difficulty Presets</h3>
        <div className="difficulty-buttons">
          <button
            className="btn btn-difficulty"
            onClick={() => handleDifficultyChange("easy")}
            disabled={isPlaying}
          >
            Easy (3x3, 2s)
          </button>
          <button
            className="btn btn-difficulty"
            onClick={() => handleDifficultyChange("medium")}
            disabled={isPlaying}
          >
            Medium (4x4, 1.5s)
          </button>
          <button
            className="btn btn-difficulty"
            onClick={() => handleDifficultyChange("hard")}
            disabled={isPlaying}
          >
            Hard (5x5, 1s)
          </button>
        </div>
      </div>

      <div className="custom-settings">
        <h3>Custom Settings</h3>
        <div className="setting-group">
          <label>
            Grid Size: {settings.gridSize}x{settings.gridSize}
            <input
              type="range"
              min="3"
              max="6"
              value={settings.gridSize}
              onChange={handleGridSizeChange}
              disabled={isPlaying}
              className="slider"
            />
          </label>
        </div>

        <div className="setting-group">
          <label>
            Mole Duration: {settings.moleDuration}ms
            <input
              type="range"
              min="500"
              max="3000"
              step="100"
              value={settings.moleDuration}
              onChange={handleMoleDurationChange}
              disabled={isPlaying}
              className="slider"
            />
          </label>
        </div>

        <div className="setting-group">
          <label>
            Game Time: {settings.gameTime}s
            <input
              type="range"
              min="30"
              max="180"
              step="10"
              value={settings.gameTime}
              onChange={handleGameTimeChange}
              disabled={isPlaying}
              className="slider"
            />
          </label>
        </div>
      </div>
    </div>
  );
};

export default GameControls;
