export function installChristmasPointerTrail() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let lastTime = 0;
  let lastX = -100;
  let lastY = -100;
  let active = 0;

  document.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    if (document.body.dataset.theme !== 'christmas-2028'
      || document.body.classList.contains('christmas-snow-disabled')
      || reducedMotion.matches || document.hidden) return;

    const now = performance.now();
    if (now - lastTime < 38 || Math.hypot(event.clientX - lastX, event.clientY - lastY) < 13 || active >= 24) return;
    lastTime = now;
    lastX = event.clientX;
    lastY = event.clientY;

    const flake = document.createElement('span');
    flake.className = 'christmas-pointer-flake';
    flake.setAttribute('aria-hidden', 'true');
    flake.textContent = '❄';
    flake.style.left = `${event.clientX}px`;
    flake.style.top = `${event.clientY}px`;
    flake.style.setProperty('--flake-size', `${10 + Math.random() * 8}px`);
    flake.style.setProperty('--flake-drift', `${Math.round((Math.random() - .5) * 38)}px`);
    flake.style.setProperty('--flake-turn', `${Math.round((Math.random() - .5) * 90)}deg`);
    document.body.appendChild(flake);
    active++;

    let removed = false;
    const remove = () => {
      if (removed) return;
      removed = true;
      flake.remove();
      active--;
    };
    flake.addEventListener('animationend', remove, { once: true });
    setTimeout(remove, 900);
  }, { passive: true });
}
