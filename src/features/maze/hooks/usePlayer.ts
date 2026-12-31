import { useState } from 'react';
import type { Cell, Direction } from '../types';
import { newPos } from '../utils/playerMove';

export function usePlayer(maze: Cell[][]) {
  const [playerPos, setPlayerPos] = useState<{ x: number, y: number, dir: Direction }>({ x: 0, y: 0, dir: 'up' });

  const rows = maze.length;
  const cols = maze[0]?.length || 0;

  const isGoalReached = playerPos.x === cols - 1 && playerPos.y === rows - 1;

  const movePlayer = (direction: Direction) => {
    if (isGoalReached) return;

    const { x, y } = playerPos;
    const cell = maze[y][x];

    const [newX, newY, newDir] = newPos(x, y, playerPos.dir, direction, cell, rows, cols);
    setPlayerPos({ x: newX, y: newY, dir: newDir });
  };

  const resetPlayer = () => {
    setPlayerPos({ x: 0, y: 0, dir: 'up' });
  };

  return { playerPos, movePlayer, isGoalReached, resetPlayer };
}
