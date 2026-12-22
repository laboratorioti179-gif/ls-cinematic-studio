import React, { useEffect, useRef, useState } from 'react';

export default function PixelReveal({ photo, plan }) {
  const stage = useRef(null);
  const canvas = useRef(null);
  const cursor = useRef(null);
  const engine = useRef(null);
  const [full, setFull] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const el = stage.current;
    const layer = canvas.current;
    const ctx = layer.getContext('2d', { alpha: true });
    if (!ctx) { setFailed(true); return; }
    const source = new Image();
    const buffer = document.createElement('canvas');
    const bctx = buffer.getContext('2d');
    if (!bctx) { setFailed(true); return; }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cells = new Map();
    let width = 0, height = 0, dpr = 1, tile = 12, columns = 0, rows = 0, frame = 0, previous = null, ready = false, disposed = false;
    function resize() {
      // Use untransformed CSS box dimensions so the canvas remains aligned
      // even while the entrance animation is scaling the entire image.
      width = el.clientWidth; height = el.clientHeight;
      if (!width || !height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      layer.width = buffer.width = Math.round(width * dpr);
      layer.height = buffer.height = Math.round(height * dpr);
      tile = width < 600 ? 10 : 12;
      columns = Math.ceil(width / tile); rows = Math.ceil(height / tile);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cells.clear(); previous = null;
      if (!ready) return;
      const scale = Math.max(width / source.naturalWidth, height / source.naturalHeight);
      const w = source.naturalWidth * scale, h = source.naturalHeight * scale;
      bctx.clearRect(0, 0, width, height);
      bctx.drawImage(source, (width - w) / 2, (height - h) / 2, w, h);
    }
    function mark(x, y, now) {
      const radius = Math.min(172, Math.max(92, width * .145));
      const startC = Math.max(0, Math.floor((x - radius) / tile));
      const endC = Math.min(columns - 1, Math.ceil((x + radius) / tile));
      const startR = Math.max(0, Math.floor((y - radius) / tile));
      const endR = Math.min(rows - 1, Math.ceil((y + radius) / tile));
      for (let row = startR; row <= endR; row++) {
        for (let col = startC; col <= endC; col++) {
          const id = row * columns + col;
          const distance = Math.hypot(col * tile + tile / 2 - x, row * tile + tile / 2 - y);
          const noise = ((Math.sin(id * 78.233) * 43758.5453) % 1 + 1) % 1;
          // Square blocks dissolve irregularly at the brush edge instead of a smooth circular mask.
          if (distance > radius * (.80 + noise * .22)) continue;
          const level = distance < radius * .65 ? 1 : noise > .42 ? 1 : .72;
          const cell = cells.get(id);
          if (cell) {
            cell.until = now + 1900 + noise * 430;
            cell.target = Math.max(cell.target, level);
          } else {
            cells.set(id, { row, col, until: now + 1900 + noise * 430, alpha: 0, target: level, start: now + (reduced ? 0 : noise * 100) });
          }
        }
      }
    }
    function render(now) {
      frame = 0;
      ctx.clearRect(0, 0, width, height);
      for (const [id, c] of cells) {
        const wanted = now > c.until ? 0 : now >= c.start ? c.target : 0;
        c.alpha = reduced ? wanted : c.alpha + (wanted - c.alpha) * (wanted > c.alpha ? .23 : .105);
        if (now > c.until && c.alpha < .018) { cells.delete(id); continue; }
        if (c.alpha < .01) continue;
        const x = c.col * tile, y = c.row * tile;
        const w = Math.min(tile, width - x), h = Math.min(tile, height - y);
        if (w <= 0 || h <= 0) continue;
        ctx.globalAlpha = Math.min(1, c.alpha);
        ctx.drawImage(buffer, x*dpr, y*dpr, w*dpr, h*dpr, x, y, w, h);
      }
      ctx.globalAlpha = 1;
      if (cells.size) frame = requestAnimationFrame(render);
    }
    function reveal(event) {
      if (!ready || !width || disposed) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (event.clientX - rect.left) * width / rect.width;
      const y = (event.clientY - rect.top) * height / rect.height;
      const now = performance.now();
      if (x < 0 || y < 0 || x > width || y > height) return;
      const distance = previous ? Math.hypot(x - previous.x, y - previous.y) : 0;
      if (previous && now - previous.time < 200 && distance < width * .4) {
        const steps = Math.min(24, Math.max(1, Math.ceil(distance / (tile * 1.8))));
        for (let i = 1; i <= steps; i++) mark(previous.x + (x - previous.x) * i / steps, previous.y + (y - previous.y) * i / steps, now);
      } else mark(x, y, now);
      previous = { x, y, time: now };
      if (cursor.current) { cursor.current.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }
      if (!frame) frame = requestAnimationFrame(render);
    }
    engine.current = { reveal, leave: () => { previous = null }, clear: () => { cells.clear(); ctx.clearRect(0,0,width,height); } };
    source.onload = () => { if (!disposed) { ready = true; resize(); setLoaded(true); } };
    source.onerror = () => { if (!disposed) setFailed(true); };
    source.src = plan;
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    observer?.observe(el);
    window.addEventListener('resize', resize);
    resize();
    return () => {
      disposed = true; engine.current = null; observer?.disconnect(); window.removeEventListener('resize', resize);
      if (frame) cancelAnimationFrame(frame);
      source.onload = source.onerror = null;
    };
  }, [plan]);

  function interact(event) {
    if (full) return;
    if (event.pointerType === 'touch' && event.type === 'pointermove' && event.buttons === 0) return;
    engine.current?.reveal(event);
    if (!touched) setTouched(true);
  }
  function toggle() {
    if (failed || !loaded) return;
    engine.current?.clear();
    setFull(value => !value);
  }
  return (
    <figure className="at-reveal">
      <div ref={stage} className={'at-stage' + (full ? ' at-stage-full' : '')}
        onPointerMove={interact} onPointerDown={interact} onPointerLeave={() => engine.current?.leave()}
        onPointerCancel={() => engine.current?.leave()}>
        <img className="at-stage-image" src={photo} alt="Perspectiva realista da Casa Horizonte, residência fictícia de concreto, vidro e madeira." fetchPriority="high" draggable="false"/>
        <canvas ref={canvas} className="at-pixel-layer" aria-hidden="true"/>
        <img className="at-plan-image" src={plan} alt={full ? 'Perspectiva técnica tridimensional em preto e branco da Casa Horizonte, com ambientes e divisões internas revelados.' : ''} aria-hidden={!full} draggable="false"/>
        <div ref={cursor} className="at-brush" aria-hidden="true"><span/></div>
        <div className="at-stage-top"><span>CASA HORIZONTE</span><span>{full ? 'ESTUDO TRIDIMENSIONAL' : 'VISUALIZAÇÃO ARQUITETÔNICA'}</span></div>
        {!full && !touched && <div className="at-stage-prompt" aria-hidden="true"><span className="at-prompt-icon">⌖</span> Explore com o cursor</div>}
        <div className="at-stage-bottom">
          <div className="at-view-indicator"><span/><span>{full ? 'PLANTA 3D' : 'RENDER / PLANTA 3D'}</span></div>
          <button className="at-view-button" disabled={!loaded || failed} type="button" aria-pressed={full} onClick={toggle}>
            {failed ? 'Planta indisponível' : !loaded ? 'Carregando planta…' : full ? 'Voltar à fotografia' : 'Ver planta completa'} <span aria-hidden="true">{full ? '↶' : '↗'}</span>
          </button>
        </div>
      </div>
      <figcaption className="at-figure-caption"><span>Projeto conceitual · Perspectiva 3D</span><span>{full ? 'Toque no botão para retornar ao render.' : 'Passe o mouse ou toque na imagem para revelar a planta.'}</span></figcaption>
    </figure>
  );
}
