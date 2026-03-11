import React, { useState, useEffect, useRef, useCallback } from 'react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = 'UP';

export const SnakeGame: React.FC<{ onScoreChange: (score: number) => void }> = ({ onScoreChange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<string>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    onScoreChange(0);
    setIsGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
          if (direction !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
          if (direction !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
          if (direction !== 'LEFT') setDirection('RIGHT');
          break;
        case ' ':
          setIsPaused(prev => !prev);
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = { ...head };

        switch (direction) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        // Wall collision
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setIsGameOver(true);
          return prevSnake;
        }

        // Self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            onScoreChange(newScore);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, 150);
    return () => clearInterval(intervalId);
  }, [direction, food, isGameOver, isPaused, generateFood, onScoreChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (subtle)
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#00f3ff' : '#bc13fe';
      ctx.shadowBlur = 10;
      ctx.shadowColor = index === 0 ? '#00f3ff' : '#bc13fe';
      ctx.fillRect(segment.x * cellSize + 1, segment.y * cellSize + 1, cellSize - 2, cellSize - 2);
      ctx.shadowBlur = 0;
    });

    // Draw food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center">
      <div className="w-full flex justify-between mb-2 px-1 font-mono text-[8px] text-white/20 uppercase tracking-widest">
        <span>X_COORD: {snake[0].x.toString().padStart(2, '0')}</span>
        <span>Y_COORD: {snake[0].y.toString().padStart(2, '0')}</span>
        <span>VEL_MOD: 1.0x</span>
      </div>
      <div className="relative border border-white/10 tech-border p-1 bg-white/[0.02] w-full max-w-[400px]">
        <div className="relative border border-neon-cyan/30 overflow-hidden aspect-square">
          <canvas
            ref={canvasRef}
            width={400}
            height={400}
            className="w-full h-full block"
          />
          {(isGameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center backdrop-blur-md">
            {isGameOver ? (
              <>
                <h2 
                  className="text-5xl font-black text-neon-magenta glitch mb-6 italic"
                  data-text="FATAL_ERROR"
                >
                  FATAL_ERROR
                </h2>
                <div className="font-mono text-white/60 mb-8 flex flex-col items-center gap-2">
                  <p className="text-xl uppercase tracking-tighter">Score_Dump: <span className="text-neon-cyan">{score}</span></p>
                  <p className="text-[10px] opacity-50">MEMORY_CORRUPTED_REBOOT_REQUIRED</p>
                </div>
                <button
                  onClick={resetGame}
                  className="px-10 py-3 bg-neon-cyan text-black font-black rounded-none hover:bg-white transition-colors neon-shadow-cyan uppercase tracking-[0.3em] skew-x-[-10deg]"
                >
                  REBOOT
                </button>
              </>
            ) : (
              <>
                <h2 
                  className="text-5xl font-black text-neon-cyan glitch mb-6 italic"
                  data-text="SYS_HALT"
                >
                  SYS_HALT
                </h2>
                <button
                  onClick={() => setIsPaused(false)}
                  className="px-10 py-3 bg-neon-lime text-black font-black rounded-none hover:bg-white transition-colors neon-shadow-lime uppercase tracking-[0.3em] skew-x-[-10deg]"
                >
                  RESUME
                </button>
                <p className="mt-8 text-[10px] text-gray-500 font-mono uppercase tracking-widest animate-pulse">Waiting for user input...</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
      <div className="mt-6 flex gap-12 w-full justify-between px-4">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mb-1">Data_Points</span>
          <span className="text-3xl font-black text-neon-cyan tabular-nums">{score.toString().padStart(5, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mb-1">Sys_Status</span>
          <span className="text-sm font-bold text-neon-lime uppercase tracking-widest flex items-center gap-2">
            <div className="w-2 h-2 bg-neon-lime rounded-full animate-ping" />
            Operational
          </span>
        </div>
      </div>
    </div>
  );
};
