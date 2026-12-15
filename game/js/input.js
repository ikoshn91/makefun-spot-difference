// input.js — pointer, keyboard and magnifier input for Twin Postcards.
// Clicks on either picture are converted into the 800x560 picture space;
// arrow keys move a crosshair on the twin panel and Enter marks a guess.

export function picturePointFromEvent(panel, event) {
  const rect = panel.querySelector('.picture').getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 800;
  const y = ((event.clientY - rect.top) / rect.height) * 560;
  return { x: Math.max(0, Math.min(800, x)), y: Math.max(0, Math.min(560, y)) };
}

export function bindPanelClicks(panels, onGuess) {
  for (const panel of panels) {
    panel.addEventListener('pointerdown', (event) => {
      const point = picturePointFromEvent(panel, event);
      onGuess(panel.id, point.x, point.y);
    });
  }
}

export class KeyboardCrosshair {
  constructor(panel) {
    this.panel = panel;
    this.x = 400;
    this.y = 280;
    this.visible = false;
    this.element = panel.querySelector('.crosshair');
  }

  paint() {
    this.element.style.left = `${(this.x / 800) * 100}%`;
    this.element.style.top = `${(this.y / 560) * 100}%`;
    this.element.classList.toggle('is-visible', this.visible);
  }

  move(dx, dy) {
    this.visible = true;
    this.x = Math.max(8, Math.min(792, this.x + dx));
    this.y = Math.max(8, Math.min(552, this.y + dy));
    this.paint();
  }

  hide() {
    this.visible = false;
    this.paint();
  }
}

export function bindKeyboard({ crosshair, onGuess, onHint, onPause, onMagnifier }) {
  const step = 26;
  const fine = 7;
  window.addEventListener('keydown', (event) => {
    const amount = event.shiftKey ? fine : step;
    switch (event.key) {
      case 'ArrowLeft': crosshair.move(-amount, 0); event.preventDefault(); break;
      case 'ArrowRight': crosshair.move(amount, 0); event.preventDefault(); break;
      case 'ArrowUp': crosshair.move(0, -amount); event.preventDefault(); break;
      case 'ArrowDown': crosshair.move(0, amount); event.preventDefault(); break;
      case 'Enter':
      case ' ':
        if (crosshair.visible) {
          onGuess('panel-b', crosshair.x, crosshair.y);
          event.preventDefault();
        }
        break;
      case 'h': case 'H': onHint(); break;
      case 'p': case 'P': case 'Escape': onPause(); break;
      case 'm': case 'M': onMagnifier(); break;
      default: break;
    }
  });
}

// A round lens that follows the pointer and shows the picture at 2.2x,
// built from a live clone of the panel's own SVG so it never goes stale.
export class MagnifierLens {
  constructor(panels) {
    this.enabled = false;
    this.panels = panels;
    this.lens = document.createElement('div');
    this.lens.className = 'magnifier-lens';
    this.lens.innerHTML = '<div class="magnifier-inner"></div>';
    document.body.appendChild(this.lens);
    this.inner = this.lens.querySelector('.magnifier-inner');
    for (const panel of panels) {
      panel.addEventListener('pointermove', (event) => this.follow(panel, event));
      panel.addEventListener('pointerleave', () => this.hide());
    }
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (!enabled) this.hide();
  }

  hide() {
    this.lens.classList.remove('is-visible');
  }

  follow(panel, event) {
    if (!this.enabled) return;
    const picture = panel.querySelector('.picture');
    const rect = picture.getBoundingClientRect();
    const zoom = 2.2;
    const lensSize = 190;
    const svg = picture.querySelector('svg');
    if (!svg) return;
    if (this.inner.dataset.source !== panel.id || this.inner.dataset.stamp !== svg.dataset.stamp) {
      this.inner.innerHTML = svg.outerHTML;
      this.inner.dataset.source = panel.id;
      this.inner.dataset.stamp = svg.dataset.stamp || '';
    }
    const innerSvg = this.inner.querySelector('svg');
    innerSvg.style.width = `${rect.width * zoom}px`;
    innerSvg.style.height = `${rect.height * zoom}px`;
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    this.inner.style.transform = `translate(${lensSize / 2 - px * zoom}px, ${lensSize / 2 - py * zoom}px)`;
    this.lens.style.left = `${event.clientX - lensSize / 2}px`;
    this.lens.style.top = `${event.clientY - lensSize / 2}px`;
    this.lens.classList.add('is-visible');
  }
}
