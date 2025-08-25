export interface GameSettings {
  gridSize: number;
  moleDuration: number; // in milliseconds
  gameTime: number; // in seconds
}

export interface Mole {
  id: number;
  isVisible: boolean;
  appearedAt: number;
}

export interface HitRecord {
  id: number;
  responseTime: number;
  timestamp: number;
}

export interface GameState {
  isPlaying: boolean;
  score: number;
  timeLeft: number;
  settings: GameSettings;
  moles: Mole[];
  hitRecords: HitRecord[];
  gameStartTime: number;
}

export type Difficulty = "easy" | "medium" | "hard";
