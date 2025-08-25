import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { hitMole } from "../store/gameSlice";
import "./GameBoard.css";

interface MoleHoleProps {
  moleId: number;
  isVisible: boolean;
  isHit: boolean;
  onHit: (moleId: number) => void;
}

const MoleHole: React.FC<MoleHoleProps> = ({
  moleId,
  isVisible,
  isHit,
  onHit,
}) => {
  const handleClick = () => {
    if (isVisible && !isHit) {
      onHit(moleId);
    }
  };

  return (
    <div className="mole-hole" onClick={handleClick}>
      <div
        className={`mole ${isVisible ? "visible" : ""} ${isHit ? "hit" : ""}`}
      >
        🐭
      </div>
    </div>
  );
};

const GameBoard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { moles, settings, isPlaying } = useAppSelector((state) => state.game);
  const [hitAnimations, setHitAnimations] = useState<Set<number>>(new Set());

  const handleMoleHit = (moleId: number) => {
    if (isPlaying) {
      // Add hit animation
      setHitAnimations((prev) => new Set(prev).add(moleId));

      // Remove hit animation after animation completes
      setTimeout(() => {
        setHitAnimations((prev) => {
          const newSet = new Set(prev);
          newSet.delete(moleId);
          return newSet;
        });
      }, 300);

      dispatch(hitMole({ moleId, hitTime: Date.now() }));
    }
  };

  return (
    <div
      className="game-board"
      style={{
        gridTemplateColumns: `repeat(${settings.gridSize}, 1fr)`,
        gridTemplateRows: `repeat(${settings.gridSize}, 1fr)`,
      }}
    >
      {moles.map((mole) => (
        <MoleHole
          key={mole.id}
          moleId={mole.id}
          isVisible={mole.isVisible}
          isHit={hitAnimations.has(mole.id)}
          onHit={handleMoleHit}
        />
      ))}
    </div>
  );
};

export default GameBoard;
