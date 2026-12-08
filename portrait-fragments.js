(() => {
  const projection = document.querySelector('.portrait-projection');
  if (!projection) return;

  const colors = ['#baddd4', '#ced88d', '#d2bbe7', '#aad0ce'];
  const count = 11;
  const fragments = document.createDocumentFragment();
  const between = (min, max) => min + Math.random() * (max - min);

  for (let index = 0; index < count; index++) {
    const particle = document.createElement('span');
    particle.className = 'portrait-fragment portrait-fragment-particle';
    const edge = index === 0 || index === count - 1;
    const direction = index < count / 2 ? -1 : 1;
    if (edge) particle.classList.add('portrait-fragment-edge');

    // Jitter within columns so each load fills the seam without clumps.
    const position = edge ? 50 + direction * between(41, 42.4) : 5 + (index + between(.15, .85)) * (88 / count);
    const drift = direction * (edge ? between(5, 12) : between(13, 44));
    particle.style.cssText = `
      --fragment-x: ${position}%;
      --fragment-depth: ${between(.16, 1)};
      --fragment-size: ${between(.68, 1.04)};
      --fragment-ratio: ${between(1.4, 2.55)};
      --fragment-color: ${colors[index % colors.length]};
      --fragment-opacity: ${between(.46, .76)};
      --fragment-angle: ${between(-21, 18)}deg;
      --fragment-fall: ${between(.67, 1)};
      --fragment-scroll-start: ${between(0, .16)};
      --fragment-scroll-end: ${between(.56, 1.48)};
      --drift-x: ${drift}px;
      --drift-angle: ${between(-17, 15)}deg;
    `;
    fragments.append(particle);
  }

  projection.prepend(fragments);
})();
