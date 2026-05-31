/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track mouse offsets to move particles subtly (creating the 3D parallax effect)
    let mouseX = 0;
    let mouseY = 0;
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 45;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 45;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Golden dust active particles array
    const particleCount = 100;
    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      alpha: number;
      alphaSpeed: number;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.15,
        speedY: (Math.random() - 0.5) * 0.15 - 0.08, // slow upwards drift
        alpha: Math.random() * 0.5 + 0.2,
        alphaSpeed: (Math.random() - 0.5) * 0.005,
      });
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Simple, luxurious animation loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render subtle horizontal/vertical linear lines (representing elegant grid lines)
      ctx.strokeStyle = 'rgba(201, 169, 110, 0.015)';
      ctx.lineWidth = 1;

      // Vertical lines
      for (let x = 0; x < width; x += 120) {
        ctx.beginPath();
        ctx.moveTo(x + mouseX * 0.05, 0);
        ctx.lineTo(x + mouseX * 0.05, height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = 0; y < height; y += 120) {
        ctx.beginPath();
        ctx.moveTo(0, y + mouseY * 0.05);
        ctx.lineTo(width, y + mouseY * 0.05);
        ctx.stroke();
      }

      // Render golden ambient particles
      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];

        // Apply mouse inertia offsets to the coordinates for 3D depth
        const renderedX = p.x + mouseX * (p.size * 0.12);
        const renderedY = p.y + mouseY * (p.size * 0.12);

        // Slow updates
        p.x += p.speedX;
        p.y += p.speedY;
        p.alpha += p.alphaSpeed;

        // Reset if drifted out of bounds
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Keep alpha in bounds
        if (p.alpha <= 0.1 || p.alpha >= 0.7) {
          p.alphaSpeed = -p.alphaSpeed;
        }

        ctx.fillStyle = `rgba(201, 169, 110, ${Math.max(0.1, p.alpha)})`;
        ctx.beginPath();
        ctx.arc(renderedX, renderedY, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="bg-canvas"
      className="fixed inset-0 w-full h-full z-0 pointer-events-none opacity-60"
    />
  );
}
