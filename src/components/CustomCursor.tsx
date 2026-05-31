/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [dotPos, setDotPos] = useState({ x: 0, y: 0 });
  const [ringPos, setRingPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const ringRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setDotPos({ x: e.clientX, y: e.clientY });
    };

    // Elastic animation for surrounding golden tracking ring
    let animId: number;
    const updateRing = () => {
      ringRef.current.x += (dotPos.x - ringRef.current.x) * 0.15;
      ringRef.current.y += (dotPos.y - ringRef.current.y) * 0.15;
      setRingPos({ x: ringRef.current.x, y: ringRef.current.y });
      animId = requestAnimationFrame(updateRing);
    };
    animId = requestAnimationFrame(updateRing);

    // Global listener to detect hover on interactive elements to upscale the golden ring
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'SELECT' ||
        target.tagName === 'TEXTAREA' ||
        target.closest('a') !== null ||
        target.closest('button') !== null ||
        target.closest('.interactive-card') !== null ||
        target.classList.contains('cursor-pointer');

      setHovered(isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animId);
    };
  }, [dotPos]);

  // Clean-up on mobile/tablets where fine cursor elements are not needed or would get stuck
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) return null;

  return (
    <>
      <div
        className="cur-dot hidden md:block"
        style={{
          left: `${dotPos.x}px`,
          top: `${dotPos.y}px`,
        }}
      />
      <div
        className={`cur-ring hidden md:block ${hovered ? 'on' : ''}`}
        style={{
          left: `${ringPos.x}px`,
          top: `${ringPos.y}px`,
        }}
      />
    </>
  );
}
