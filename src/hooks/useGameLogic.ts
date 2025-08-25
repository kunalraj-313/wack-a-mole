import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "./redux";
import {
  showMole,
  hideMole,
  updateTimeLeft,
  endGame,
} from "../store/gameSlice";

export const useGameLogic = () => {
  const dispatch = useAppDispatch();
  const { isPlaying, timeLeft, settings, moles } = useAppSelector(
    (state) => state.game
  );
  const moleTimersRef = useRef<Map<number, number>>(new Map());
  const gameTimerRef = useRef<number | null>(null);

  // Game timer
  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      gameTimerRef.current = window.setInterval(() => {
        dispatch(updateTimeLeft(timeLeft - 1));
      }, 1000);
    } else if (timeLeft <= 0) {
      dispatch(endGame());
    }

    return () => {
      if (gameTimerRef.current) {
        clearInterval(gameTimerRef.current);
      }
    };
  }, [isPlaying, timeLeft, dispatch]);

  // Mole spawning logic
  useEffect(() => {
    const timersMap = moleTimersRef.current;

    if (!isPlaying) {
      // Clear all mole timers when game stops
      timersMap.forEach((timer) => clearTimeout(timer));
      timersMap.clear();
      return;
    }

    const spawnMole = () => {
      if (!isPlaying) return;

      const visibleMoles = moles.filter((mole) => mole.isVisible);

      // Only allow one mole at a time
      if (visibleMoles.length > 0) {
        setTimeout(spawnMole, 200);
        return;
      }

      const availableMoles = moles.filter((mole) => !mole.isVisible);
      if (availableMoles.length === 0) {
        setTimeout(spawnMole, 200);
        return;
      }

      const randomMole =
        availableMoles[Math.floor(Math.random() * availableMoles.length)];
      dispatch(showMole(randomMole.id));

      // Hide the mole after the specified duration
      const hideTimer = window.setTimeout(() => {
        dispatch(hideMole(randomMole.id));
        moleTimersRef.current.delete(randomMole.id);

        // Schedule next mole spawn after this one disappears
        const nextSpawnDelay = Math.random() * 800 + 300; // 300-1100ms
        setTimeout(spawnMole, nextSpawnDelay);
      }, settings.moleDuration);

      moleTimersRef.current.set(randomMole.id, hideTimer);
    };

    // Start spawning moles
    const initialDelay = Math.random() * 1000 + 500;
    setTimeout(spawnMole, initialDelay);

    return () => {
      timersMap.forEach((timer) => clearTimeout(timer));
      timersMap.clear();
    };
  }, [isPlaying, settings.moleDuration, settings.gridSize, moles, dispatch]);

  return { moleTimersRef };
};
