import React from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import GameBoard from "./components/GameBoard";
import GameControls from "./components/GameControls";
import ScoreTable from "./components/ScoreTable";
import { useGameLogic } from "./hooks/useGameLogic";
import "./App.css";

const GameContainer: React.FC = () => {
  useGameLogic();

  return (
    <div className="game-container">
      <header className="game-header">
        <h1>🎯 Whack-a-Mole</h1>
        <p>Click the moles as fast as you can!</p>
      </header>

      <div className="game-layout">
        <div className="left-panel">
          <GameControls />
          <ScoreTable />
        </div>

        <div className="right-panel">
          <GameBoard />
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <GameContainer />
    </Provider>
  );
}

export default App;
