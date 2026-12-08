"use client";

import { useEffect, useRef } from "react";

const LIGHT = {
  line: [125, 119, 113],
  bronze: [174, 130, 84],
  node: [166, 120, 71],
  light: [225, 224, 222],
};
const DARK = {
  line: [78, 109, 182],
  bronze: [94, 126, 198],
  node: [143, 188, 255],
  light: [72, 119, 224],
};

function blendColor(from, to, amount) {
  return from.map((channel, index) =>
    Math.round(channel + (to[index] - channel) * amount),
  );
}

function rgba(color, alpha) {
  return `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`;
}

function makeNodes(width, height, count) {
  return Array.from({ length: count }, () => ({
    baseX: Math.random() * width,
    baseY: Math.random() * height,
    phaseX: Math.random() * Math.PI * 2,
    phaseY: Math.random() * Math.PI * 2,
    speed: 0.35 + Math.random() * 0.55,
    drift: 8 + Math.random() * 18,
    depth: 0.55 + Math.random() * 0.9,
    size: 0.7 + Math.random() * 0.85,
    bronze: Math.random() > 0.68,
    x: 0,
    y: 0,
  }));
}

function makeTravelers(nodes, radius, count) {
  const travelers = [];
  for (
    let attempt = 0;
    attempt < count * 12 && travelers.length < count;
    attempt++
  ) {
    const a = Math.floor(Math.random() * nodes.length);
    const candidates = [];
    for (let b = 0; b < nodes.length; b++) {
      if (a === b) continue;
      const dx = nodes[a].baseX - nodes[b].baseX;
      const dy = nodes[a].baseY - nodes[b].baseY;
      const distance = Math.hypot(dx, dy);
      if (distance > radius * 0.3 && distance < radius * 0.85) {
        candidates.push(b);
      }
    }
    if (candidates.length) {
      travelers.push({
        a,
        b: candidates[Math.floor(Math.random() * candidates.length)],
        phase: Math.random(),
        speed: 0.12 + Math.random() * 0.18,
      });
    }
  }
  return travelers;
}

export default function HeroAtmosphere() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.closest(".hero");
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !hero || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileScreen = window.matchMedia(
      "(max-width: 700px), (pointer: coarse)",
    );
    const lowPower =
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
      (navigator.deviceMemory && navigator.deviceMemory <= 4);
    const cursor = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      presence: 0,
      targetPresence: 0,
    };
    let width = 0;
    let height = 0;
    let nodes = [];
    let travelers = [];
    let radius = 145;
    let mobile = false;
    let visible = true;
    let frame = 0;
    let lastFrame = 0;
    let time = 0;
    let theme = document.documentElement.dataset.theme === "dark" ? 1 : 0;
    let themeTarget = theme;

    function paint(now) {
      const elapsed = lastFrame ? Math.min(now - lastFrame, 50) : 16;
      lastFrame = now;
      const motion = !reducedMotion.matches;
      if (motion) time += elapsed * 0.001;
      theme +=
        (themeTarget - theme) * (motion ? 1 - Math.exp(-elapsed / 420) : 1);
      cursor.x += (cursor.targetX - cursor.x) * 0.08;
      cursor.y += (cursor.targetY - cursor.y) * 0.08;
      cursor.presence += (cursor.targetPresence - cursor.presence) * 0.07;

      const colors = {
        line: blendColor(LIGHT.line, DARK.line, theme),
        bronze: blendColor(LIGHT.bronze, DARK.bronze, theme),
        node: blendColor(LIGHT.node, DARK.node, theme),
        light: blendColor(LIGHT.light, DARK.light, theme),
      };
      context.clearRect(0, 0, width, height);

      const ambientX = width * 0.72 + Math.sin(time * 0.19) * width * 0.08;
      const ambientY = height * 0.28 + Math.cos(time * 0.16) * height * 0.08;
      const ambient = context.createRadialGradient(
        ambientX,
        ambientY,
        0,
        ambientX,
        ambientY,
        Math.max(width, height) * 0.64,
      );
      ambient.addColorStop(0, rgba(colors.light, 0.1 + theme * 0.03));
      ambient.addColorStop(1, rgba(colors.light, 0));
      context.fillStyle = ambient;
      context.fillRect(0, 0, width, height);

      if (!mobile && cursor.presence > 0.01) {
        const light = context.createRadialGradient(
          cursor.x,
          cursor.y,
          0,
          cursor.x,
          cursor.y,
          340,
        );
        light.addColorStop(
          0,
          rgba(colors.light, cursor.presence * (0.14 + theme * 0.05)),
        );
        light.addColorStop(1, rgba(colors.light, 0));
        context.fillStyle = light;
        context.fillRect(cursor.x - 340, cursor.y - 340, 680, 680);
      }

      const parallaxX = mobile
        ? 0
        : (cursor.x / width - 0.5) * cursor.presence * 7;
      const parallaxY = mobile
        ? 0
        : (cursor.y / height - 0.5) * cursor.presence * 7;
      const cells = new Map();
      for (let index = 0; index < nodes.length; index++) {
        const node = nodes[index];
        let x =
          node.baseX + Math.sin(time * node.speed + node.phaseX) * node.drift;
        let y =
          node.baseY +
          Math.cos(time * node.speed * 0.83 + node.phaseY) * node.drift;
        x += parallaxX * node.depth;
        y += parallaxY * node.depth;
        if (!mobile && cursor.presence > 0.01) {
          const dx = x - cursor.x;
          const dy = y - cursor.y;
          const distance = Math.hypot(dx, dy) || 1;
          const influence =
            Math.max(0, 1 - distance / 250) ** 2 * cursor.presence;
          const ripple = Math.sin(distance * 0.055 - time * 2.7) * 2.5;
          x += (dx / distance) * influence * (16 * node.depth + ripple);
          y += (dy / distance) * influence * (16 * node.depth + ripple);
        }
        node.x = x;
        node.y = y;
        const cellX = Math.floor(x / radius);
        const cellY = Math.floor(y / radius);
        const key = `${cellX}:${cellY}`;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(index);
      }

      context.lineWidth = 0.8;
      for (let index = 0; index < nodes.length; index++) {
        const a = nodes[index];
        const cellX = Math.floor(a.x / radius);
        const cellY = Math.floor(a.y / radius);
        for (let offsetX = -1; offsetX <= 1; offsetX++) {
          for (let offsetY = -1; offsetY <= 1; offsetY++) {
            const nearby = cells.get(`${cellX + offsetX}:${cellY + offsetY}`);
            if (!nearby) continue;
            for (const otherIndex of nearby) {
              if (otherIndex <= index) continue;
              const b = nodes[otherIndex];
              const dx = a.x - b.x;
              const dy = a.y - b.y;
              const distanceSquared = dx * dx + dy * dy;
              if (distanceSquared >= radius * radius) continue;
              const proximity = 1 - Math.sqrt(distanceSquared) / radius;
              const alpha =
                (0.36 + theme * 0.07) *
                proximity *
                (0.6 + Math.min(a.depth, b.depth) * 0.28);
              context.strokeStyle = rgba(
                a.bronze || b.bronze ? colors.bronze : colors.line,
                alpha,
              );
              context.beginPath();
              context.moveTo(a.x, a.y);
              context.lineTo(b.x, b.y);
              context.stroke();
            }
          }
        }
      }

      for (let index = 0; index < nodes.length; index++) {
        const node = nodes[index];
        const featured = index % 11 === 0;
        context.beginPath();
        context.arc(
          node.x,
          node.y,
          node.size * (featured ? 1.65 : 1),
          0,
          Math.PI * 2,
        );
        context.fillStyle = rgba(
          node.bronze ? colors.bronze : colors.node,
          featured ? 0.82 : 0.56,
        );
        if (featured) {
          context.shadowBlur = 12;
          context.shadowColor = rgba(colors.node, 0.8);
        }
        context.fill();
        context.shadowBlur = 0;
      }

      for (const traveler of travelers) {
        const a = nodes[traveler.a];
        const b = nodes[traveler.b];
        if (Math.hypot(a.x - b.x, a.y - b.y) > radius * 1.2) continue;
        const progress = (time * traveler.speed + traveler.phase) % 1;
        const x = a.x + (b.x - a.x) * progress;
        const y = a.y + (b.y - a.y) * progress;
        context.beginPath();
        context.arc(x, y, mobile ? 1.5 : 1.8, 0, Math.PI * 2);
        context.fillStyle = rgba(colors.node, 0.9);
        context.shadowBlur = 11;
        context.shadowColor = rgba(colors.node, 0.9);
        context.fill();
        context.shadowBlur = 0;
      }
    }

    function tick(now) {
      frame = 0;
      if (!visible || document.hidden || reducedMotion.matches) return;
      const targetInterval = lowPower || mobile ? 1000 / 30 : 1000 / 45;
      if (!lastFrame || now - lastFrame >= targetInterval) paint(now);
      frame = window.requestAnimationFrame(tick);
    }

    function start() {
      if (!frame && visible && !document.hidden && !reducedMotion.matches) {
        lastFrame = 0;
        frame = window.requestAnimationFrame(tick);
      }
    }

    function stop() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    }

    function resize() {
      const bounds = hero.getBoundingClientRect();
      const nextWidth = Math.max(1, bounds.width);
      const nextHeight = Math.max(1, bounds.height);
      const nextMobile = mobileScreen.matches;
      if (
        Math.abs(nextWidth - width) < 1 &&
        Math.abs(nextHeight - height) < 1 &&
        nextMobile === mobile
      )
        return;
      const preserveNodes = nodes.length > 0 && nextMobile === mobile;
      if (preserveNodes) {
        const scaleX = nextWidth / width;
        const scaleY = nextHeight / height;
        for (const node of nodes) {
          node.baseX *= scaleX;
          node.baseY *= scaleY;
        }
        cursor.x *= scaleX;
        cursor.targetX *= scaleX;
        cursor.y *= scaleY;
        cursor.targetY *= scaleY;
      }
      width = nextWidth;
      height = nextHeight;
      mobile = nextMobile;
      radius = mobile ? 125 : 145;
      const density = mobile ? 4600 : lowPower ? 7000 : 4400;
      const count = mobile
        ? Math.min(80, Math.max(50, Math.round((width * height) / density)))
        : Math.min(280, Math.max(140, Math.round((width * height) / density)));
      const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        lowPower ? 1.5 : 2,
      );
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      if (!preserveNodes) {
        nodes = makeNodes(width, height, count);
        travelers = makeTravelers(
          nodes,
          radius,
          mobile ? 6 : lowPower ? 11 : 20,
        );
        cursor.x = cursor.targetX = width / 2;
        cursor.y = cursor.targetY = height / 2;
      }
      paint(performance.now());
    }

    function moveCursor(event) {
      if (mobile || reducedMotion.matches) return;
      const bounds = hero.getBoundingClientRect();
      cursor.targetX = event.clientX - bounds.left;
      cursor.targetY = event.clientY - bounds.top;
      cursor.targetPresence = 1;
    }

    function leaveCursor() {
      cursor.targetPresence = 0;
    }

    function onMotionChange() {
      if (reducedMotion.matches) {
        stop();
        cursor.targetPresence = 0;
        paint(performance.now());
      } else {
        start();
      }
    }

    function onThemeChange() {
      themeTarget = document.documentElement.dataset.theme === "dark" ? 1 : 0;
      if (reducedMotion.matches) paint(performance.now());
      else start();
    }

    function onVisibilityChange() {
      if (document.hidden) stop();
      else start();
    }

    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    const themeObserver = new MutationObserver(onThemeChange);
    resizeObserver.observe(hero);
    intersectionObserver.observe(hero);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    hero.addEventListener("pointermove", moveCursor, { passive: true });
    hero.addEventListener("pointerleave", leaveCursor);
    reducedMotion.addEventListener("change", onMotionChange);
    mobileScreen.addEventListener("change", resize);
    document.addEventListener("visibilitychange", onVisibilityChange);
    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      hero.removeEventListener("pointermove", moveCursor);
      hero.removeEventListener("pointerleave", leaveCursor);
      reducedMotion.removeEventListener("change", onMotionChange);
      mobileScreen.removeEventListener("change", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div className="hero-atmosphere" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
