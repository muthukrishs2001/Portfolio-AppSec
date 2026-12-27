import React, { useEffect, useRef, useState } from "react";

const DinoFooter = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [started, setStarted] = useState(false);

  const gameRef = useRef({
    width: 600,
    height: 140,
    dinoX: 28,
    dinoY: 94,
    vy: 0,
    gravity: 0.68,
    jumpForce: -11.8,
    isJumping: false,
    obstacles: [],
    clouds: [
      { x: 120, y: 24 },
      { x: 320, y: 36 },
    ],
    frame: 0,
    speed: 4.5,
    running: false,
    currentScore: 0,
  });

  const startGame = () => {
    const g = gameRef.current;
    const groundY = g.height - 22;
    g.dinoY = groundY - 36;
    g.vy = 0;
    g.isJumping = false;
    g.obstacles = [];
    g.frame = 0;
    g.speed = g.width < 450 ? 3.8 : 4.8;
    g.currentScore = 0;
    g.running = true;
    setScore(0);
    setGameOver(false);
    setStarted(true);
  };

  const handleJump = (e) => {
    if (e) e.preventDefault();
    const g = gameRef.current;
    if (!g.running) {
      startGame();
      return;
    }
    if (!g.isJumping) {
      g.vy = g.jumpForce;
      g.isJumping = true;
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        const tag = document.activeElement?.tagName;
        if (tag !== "INPUT" && tag !== "TEXTAREA") {
          e.preventDefault();
          handleJump();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const wrapper = containerRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const updateCanvasSize = () => {
      const rect = wrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssWidth = Math.max(260, Math.floor(rect.width));
      const cssHeight = cssWidth < 480 ? 125 : 145;

      canvas.width = cssWidth * dpr;
      canvas.height = cssHeight * dpr;
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;

      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const g = gameRef.current;
      g.width = cssWidth;
      g.height = cssHeight;
      g.dinoX = cssWidth < 480 ? 22 : 38;
      if (!g.isJumping) {
        g.dinoY = cssHeight - 22 - 36;
      }
    };

    updateCanvasSize();
    const observer = new ResizeObserver(updateCanvasSize);
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const drawPixelDino = (x, y, frame, isJumping) => {
      const p = 2;
      ctx.fillStyle = "#2dd4bf";

      ctx.fillRect(x + 7 * p, y, 8 * p, 6 * p);
      ctx.fillRect(x + 15 * p, y + 1 * p, 2 * p, 4 * p);
      ctx.fillRect(x + 9 * p, y + 6 * p, 6 * p, 2 * p);

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(x + 9 * p, y + 2 * p, 2 * p, 2 * p);

      ctx.fillStyle = "#2dd4bf";
      ctx.fillRect(x + 6 * p, y + 7 * p, 5 * p, 3 * p);
      ctx.fillRect(x + 3 * p, y + 9 * p, 9 * p, 6 * p);
      ctx.fillRect(x + 4 * p, y + 15 * p, 7 * p, 2 * p);

      ctx.fillRect(x + 1 * p, y + 8 * p, 2 * p, 5 * p);
      ctx.fillRect(x, y + 6 * p, 1 * p, 5 * p);

      ctx.fillRect(x + 12 * p, y + 10 * p, 3 * p, 1.5 * p);
      ctx.fillRect(x + 14 * p, y + 11 * p, 1 * p, 2 * p);

      if (isJumping) {
        ctx.fillRect(x + 4 * p, y + 17 * p, 2 * p, 3 * p);
        ctx.fillRect(x + 8 * p, y + 17 * p, 2 * p, 3 * p);
      } else if (Math.floor(frame / 6) % 2 === 0) {
        ctx.fillRect(x + 4 * p, y + 17 * p, 2 * p, 3.5 * p);
        ctx.fillRect(x + 8 * p, y + 17 * p, 2 * p, 1.5 * p);
      } else {
        ctx.fillRect(x + 4 * p, y + 17 * p, 2 * p, 1.5 * p);
        ctx.fillRect(x + 8 * p, y + 17 * p, 2 * p, 3.5 * p);
      }
    };

    const drawPixelCactus = (x, groundY, h) => {
      ctx.fillStyle = "#fb7185";
      ctx.fillRect(x + 5, groundY - h, 6, h);
      ctx.fillRect(x + 6, groundY - h - 2, 4, 2);
      ctx.fillRect(x, groundY - h + 8, 5, 4);
      ctx.fillRect(x, groundY - h + 3, 3, 8);
      ctx.fillRect(x + 11, groundY - h + 10, 5, 4);
      ctx.fillRect(x + 13, groundY - h + 5, 3, 8);
    };

    const loop = () => {
      const g = gameRef.current;
      const W = g.width;
      const H = g.height;
      const groundY = H - 22;

      ctx.clearRect(0, 0, W, H);

      ctx.fillStyle = "rgba(148, 163, 184, 0.25)";
      g.clouds.forEach((c) => {
        if (g.running) c.x -= g.speed * 0.22;
        if (c.x < -40) c.x = W + 20;
        ctx.fillRect(c.x, c.y, 26, 6);
        ctx.fillRect(c.x + 6, c.y - 4, 14, 4);
      });

      ctx.fillStyle = "#64748b";
      ctx.fillRect(0, groundY, W, 2);
      for (let gx = (g.frame * -4) % 24; gx < W; gx += 24) {
        ctx.fillRect(gx, groundY + 5, 6, 2);
        ctx.fillRect(gx + 12, groundY + 8, 3, 2);
      }

      if (g.running) {
        g.dinoY += g.vy;
        g.vy += g.gravity;
        if (g.dinoY >= groundY - 36) {
          g.dinoY = groundY - 36;
          g.vy = 0;
          g.isJumping = false;
        }

        g.frame++;
        const minGap = W < 450 ? 68 : 85;
        const spawnRate = Math.max(52, Math.floor(minGap - g.speed * 1.5));
        if (g.frame % spawnRate === 0) {
          g.obstacles.push({
            x: W + 10,
            w: 16,
            h: Math.random() > 0.45 ? 28 : 20,
          });
        }

        for (let i = g.obstacles.length - 1; i >= 0; i--) {
          const obs = g.obstacles[i];
          obs.x -= g.speed;

          if (
            g.dinoX + 6 < obs.x + obs.w - 3 &&
            g.dinoX + 26 > obs.x + 3 &&
            g.dinoY + 34 > groundY - obs.h + 3
          ) {
            g.running = false;
            setGameOver(true);
            setHighScore((prev) => Math.max(prev, Math.floor(g.currentScore)));
          }

          if (obs.x + obs.w < -20) {
            g.obstacles.splice(i, 1);
          }
        }

        g.currentScore += 0.16;
        g.speed += 0.0006;
        const floored = Math.floor(g.currentScore);
        if (floored !== score) setScore(floored);
      }

      drawPixelDino(g.dinoX, g.dinoY, g.frame, g.isJumping);
      g.obstacles.forEach((obs) => drawPixelCactus(obs.x, groundY, obs.h));

      if (gameOver) {
        ctx.fillStyle = "#f8fafc";
        const fontSize = W < 420 ? 11 : 14;
        ctx.font = `bold ${fontSize}px 'JetBrains Mono', monospace`;
        ctx.textAlign = "center";
        ctx.fillText(
          W < 420 ? "GAME OVER — TAP JUMP" : "SCAN INTERRUPTED — PRESS JUMP TO RETRY",
          W / 2,
          44
        );
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [score, gameOver]);

  return (
    <footer className="py-4 scroll-reveal">
      <div className="container" style={{ maxWidth: "1020px" }}>
        <div className="clay-dino-card p-3 p-sm-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
            <div>
              <span
                className="font-mono-code fw-bold text-uppercase"
                style={{ color: "#2dd4bf", fontSize: "0.85rem" }}
              >
                DINO SECURITY BREAK
              </span>
              <span className="text-secondary small ms-2 d-none d-md-inline">
                — Play while scanning!
              </span>
            </div>

            <div className="font-mono-code" style={{ fontSize: "0.8rem" }}>
              <span className="text-secondary me-3">
                HI: {String(highScore).padStart(5, "0")}
              </span>
              <span className="fw-bold text-white">
                SCORE: {String(score).padStart(5, "0")}
              </span>
            </div>
          </div>

          <div className="row align-items-center g-2">
            <div className="col-12 col-sm-9 col-md-10">
              <div
                ref={containerRef}
                className="w-100 rounded-4 overflow-hidden"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(148, 163, 184, 0.2)",
                }}
              >
                <canvas
                  ref={canvasRef}
                  onPointerDown={handleJump}
                  className="d-block"
                  style={{ cursor: "pointer", touchAction: "manipulation" }}
                />
              </div>
            </div>

            <div className="col-12 col-sm-3 col-md-2">
              <button
                type="button"
                onPointerDown={handleJump}
                className="btn-clay-teal w-100 py-2 font-mono-code"
                style={{ touchAction: "manipulation" }}
              >
                {gameOver ? "RETRY" : started ? "JUMP ↑" : "PLAY / JUMP"}
              </button>
            </div>
          </div>

          <div
            className="text-center text-secondary mt-3 pt-2 border-top border-secondary-subtle"
            style={{ fontSize: "0.78rem" }}
          >
            © {new Date().getFullYear()} Muthu Krishnan · AppSec Portfolio
          </div>
        </div>
      </div>
    </footer>
  );
};

export default DinoFooter;