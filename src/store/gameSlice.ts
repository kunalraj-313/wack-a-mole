import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { GameState, GameSettings, Difficulty } from "../types";

const initialSettings: GameSettings = {
  gridSize: 3,
  moleDuration: 1500,
  gameTime: 60,
};

const initialState: GameState = {
  isPlaying: false,
  score: 0,
  timeLeft: 60,
  settings: initialSettings,
  moles: [],
  hitRecords: [],
  gameStartTime: 0,
};

const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    startGame: (state) => {
      state.isPlaying = true;
      state.score = 0;
      state.timeLeft = state.settings.gameTime;
      state.hitRecords = [];
      state.gameStartTime = Date.now();

      // Initialize moles based on grid size
      const totalMoles = state.settings.gridSize * state.settings.gridSize;
      state.moles = Array.from({ length: totalMoles }, (_, index) => ({
        id: index,
        isVisible: false,
        appearedAt: 0,
      }));
    },

    endGame: (state) => {
      state.isPlaying = false;
      state.moles = state.moles.map((mole) => ({ ...mole, isVisible: false }));
    },

    updateTimeLeft: (state, action: PayloadAction<number>) => {
      state.timeLeft = action.payload;
      if (state.timeLeft <= 0) {
        state.isPlaying = false;
        state.moles = state.moles.map((mole) => ({
          ...mole,
          isVisible: false,
        }));
      }
    },

    showMole: (state, action: PayloadAction<number>) => {
      const moleIndex = action.payload;
      if (state.moles[moleIndex]) {
        state.moles[moleIndex].isVisible = true;
        state.moles[moleIndex].appearedAt = Date.now();
      }
    },

    hideMole: (state, action: PayloadAction<number>) => {
      const moleIndex = action.payload;
      if (state.moles[moleIndex]) {
        state.moles[moleIndex].isVisible = false;
        state.moles[moleIndex].appearedAt = 0;
      }
    },

    hitMole: (
      state,
      action: PayloadAction<{ moleId: number; hitTime: number }>
    ) => {
      const { moleId, hitTime } = action.payload;
      const mole = state.moles[moleId];

      if (mole && mole.isVisible) {
        const responseTime = hitTime - mole.appearedAt;

        state.score += 1;
        // Add new record at the beginning to show latest first
        state.hitRecords.unshift({
          id: state.hitRecords.length + 1,
          responseTime,
          timestamp: hitTime,
        });

        mole.isVisible = false;
        mole.appearedAt = 0;
      }
    },

    updateSettings: (state, action: PayloadAction<Partial<GameSettings>>) => {
      state.settings = { ...state.settings, ...action.payload };

      // If grid size changed and game is not playing, reinitialize moles
      if (!state.isPlaying && action.payload.gridSize) {
        const totalMoles = action.payload.gridSize * action.payload.gridSize;
        state.moles = Array.from({ length: totalMoles }, (_, index) => ({
          id: index,
          isVisible: false,
          appearedAt: 0,
        }));
      }
    },

    setDifficulty: (state, action: PayloadAction<Difficulty>) => {
      const difficulty = action.payload;

      switch (difficulty) {
        case "easy":
          state.settings = {
            gridSize: 3,
            moleDuration: 2000,
            gameTime: 60,
          };
          break;
        case "medium":
          state.settings = {
            gridSize: 4,
            moleDuration: 1500,
            gameTime: 60,
          };
          break;
        case "hard":
          state.settings = {
            gridSize: 5,
            moleDuration: 1000,
            gameTime: 60,
          };
          break;
      }

      // Reinitialize moles if game is not playing
      if (!state.isPlaying) {
        const totalMoles = state.settings.gridSize * state.settings.gridSize;
        state.moles = Array.from({ length: totalMoles }, (_, index) => ({
          id: index,
          isVisible: false,
          appearedAt: 0,
        }));
      }
    },

    resetGame: (state) => {
      state.isPlaying = false;
      state.score = 0;
      state.timeLeft = state.settings.gameTime;
      state.hitRecords = [];
      state.gameStartTime = 0;
      state.moles = state.moles.map((mole) => ({
        ...mole,
        isVisible: false,
        appearedAt: 0,
      }));
    },
  },
});

export const {
  startGame,
  endGame,
  updateTimeLeft,
  showMole,
  hideMole,
  hitMole,
  updateSettings,
  setDifficulty,
  resetGame,
} = gameSlice.actions;

export default gameSlice.reducer;
