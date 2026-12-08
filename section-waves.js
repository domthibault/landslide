(() => {
  if (!window.ResizeObserver || !window.IntersectionObserver) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const waves = new Map();
  const visible = new Set();
  let frame = 0;
  let lastFrame = null;

  function draw({ context, width, height, phase, elapsed }) {
    if (!width || !height) return;

    const time = elapsed + phase;
    const center = height / 2;
    context.clearRect(0, 0, width, height);
    context.beginPath();
    // Vary the envelope and partials independently so the peaks change shape.
    for (let x = 0; x <= width + 2; x += 2) {
      const position = x / 82;
      const pulse = (1 + Math.sin(position * 1.3 - time * .83)) / 2;
      const swell = (1 + Math.sin(position * .57 + time * .63)) / 2;
      const amplitude = center * (.13 + .59 * pulse ** 3 + .24 * swell);
      const fundamental = Math.sin(x * .19 + 1.8 * Math.sin(position - time * .74));
      const harmonic = Math.sin(x * .34 - time * 1.23 + position * swell);
      const undertone = Math.sin(x * .085 + time * .92);
      const y = center + amplitude * (.65 * fundamental + (.13 + .17 * swell) * harmonic + .14 * undertone);
      context.lineTo(x, y);
    }
    context.stroke();
  }

  function animate(now) {
    const delta = lastFrame === null ? 0 : (now - lastFrame) / 1000;
    lastFrame = now;
    for (const wave of visible) {
      wave.elapsed += delta;
      draw(wave);
    }
    frame = requestAnimationFrame(animate);
  }

  function syncMotion() {
    if (visible.size && !reducedMotion.matches && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = null;
    }
  }

  const resize = new ResizeObserver(entries => {
    for (const { target, contentRect: { width, height } } of entries) {
      if (!width || !height) continue;
      const wave = waves.get(target);
      const { canvas, context, colors } = wave;
      wave.width = width;
      wave.height = height;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.ceil(width * scale);
      canvas.height = Math.ceil(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      const gradient = context.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, colors.rose);
      gradient.addColorStop(.52, colors.violet);
      gradient.addColorStop(1, colors.rose);
      context.strokeStyle = gradient;
      context.lineWidth = 1.4;
      context.lineJoin = 'round';
      draw(wave);
      target.classList.add('has-wave');
    }
  });

  const intersection = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      const wave = waves.get(target);
      if (isIntersecting) visible.add(wave);
      else visible.delete(wave);
    }
    syncMotion();
  });

  document.querySelectorAll('.section-wave').forEach((target, index) => {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return;

    const style = getComputedStyle(target);
    const colors = {
      rose: style.getPropertyValue('--project-accent').trim(),
      violet: style.getPropertyValue('--wave-violet').trim(),
    };
    target.append(canvas);
    waves.set(target, { canvas, context, colors, phase: index * 2.8, elapsed: 0 });
    resize.observe(target);
    intersection.observe(target);
  });

  reducedMotion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
})();
