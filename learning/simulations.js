'use strict';

(() => {
  const canvas = document.getElementById('sim-canvas');
  const tablist = document.getElementById('sim-tabs');
  const controlsEl = document.getElementById('sim-controls');
  const presetsEl = document.getElementById('sim-presets');
  const readoutEl = document.getElementById('sim-readout');
  const playBtn = document.getElementById('sim-play');
  const resetBtn = document.getElementById('sim-reset');
  const captionEl = document.getElementById('sim-caption');

  if (!canvas || !tablist || !controlsEl || !readoutEl) return;
  const ctx = canvas.getContext('2d');

  const PLANETS = {
    earth: { name: 'Earth', g0: 9.81, radiusKm: 6371, sky: '#0f172a', ground: '#1e3a5f' },
    moon: { name: 'Moon', g0: 1.62, radiusKm: 1737, sky: '#111827', ground: '#475569' },
    mars: { name: 'Mars', g0: 3.71, radiusKm: 3390, sky: '#1f120e', ground: '#9a3412' },
    jupiter: { name: 'Jupiter', g0: 24.79, radiusKm: 69911, sky: '#1e160d', ground: '#b45309' }
  };

  let activeLab = 'gravity';
  let playing = false;
  let simTime = 0;
  let lastFrame = null;
  let rafId = null;

  const state = {
    gravity: { planet: 'earth', mass: 10, altitudeKm: 0, dropY: 0, vel: 0 },
    newton: { force: 40, mass: 5, mu: 0.2, pos: 0, vel: 0 },
    speed: { u: 6, a: 3, duration: 6 },
    magnetism: { b: 1.2, current: 5.0, angle: 90, flipped: false }
  };

  const LABS = [
    { id: 'gravity', label: '1. Gravity & Weight' },
    { id: 'newton', label: '2. Newton’s Laws' },
    { id: 'speed', label: '3. Speed & Distance' },
    { id: 'magnetism', label: '4. Magnetism (Motor Push)' }
  ];

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.round(w * 0.52);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  function drawArrow(x1, y1, x2, y2, color, label) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 4) return;
    const angle = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 11 * Math.cos(angle - 0.45), y2 - 11 * Math.sin(angle - 0.45));
    ctx.lineTo(x2 - 11 * Math.cos(angle + 0.45), y2 - 11 * Math.sin(angle + 0.45));
    ctx.closePath();
    ctx.fill();

    if (label) {
      ctx.font = '700 13px "Source Sans 3", system-ui, sans-serif';
      const tx = dx >= 0 ? x2 + 8 : x2 - ctx.measureText(label).width - 8;
      ctx.fillText(label, tx, y2 + 5);
    }
    ctx.restore();
  }

  function setPlayButtonLabel() {
    if (!playBtn) return;
    if (activeLab === 'magnetism') {
      playBtn.hidden = true;
      return;
    }
    playBtn.hidden = false;
    playBtn.textContent = playing ? 'Pause' : (activeLab === 'gravity' ? 'Drop Ball' : 'Play');
  }

  function resetCurrentLab() {
    playing = false;
    simTime = 0;
    lastFrame = null;
    if (activeLab === 'gravity') {
      state.gravity.dropY = 0;
      state.gravity.vel = 0;
    } else if (activeLab === 'newton') {
      state.newton.pos = 0;
      state.newton.vel = 0;
    }
    setPlayButtonLabel();
    renderLab();
  }

  function stepPhysics(dt) {
    if (!playing) return;
    simTime += dt;

    if (activeLab === 'gravity') {
      const p = PLANETS[state.gravity.planet];
      const gEff = p.g0 * Math.pow(p.radiusKm / (p.radiusKm + state.gravity.altitudeKm), 2);
      state.gravity.vel += gEff * dt;
      state.gravity.dropY += state.gravity.vel * dt;
      if (state.gravity.dropY >= 50) {
        state.gravity.dropY = 50;
        playing = false;
        setPlayButtonLabel();
      }
    } else if (activeLab === 'newton') {
      const n = state.newton;
      const maxFriction = n.mu * n.mass * 9.81;
      let netF = 0;
      if (n.vel > 0.01 || n.force > maxFriction) {
        netF = n.force - maxFriction;
      }
      const accel = netF / n.mass;
      n.vel = Math.max(0, n.vel + accel * dt);
      n.pos = (n.pos + n.vel * dt) % 60;
    } else if (activeLab === 'speed') {
      if (simTime >= state.speed.duration) {
        simTime = state.speed.duration;
        playing = false;
        setPlayButtonLabel();
      }
    }
  }

  // =========================================================================
  // 1. GRAVITY & WEIGHT (Clean Drop Chamber + Moon vs Earth Comparison)
  // =========================================================================
  function renderGravity(w, h) {
    const gState = state.gravity;
    const p = PLANETS[gState.planet];
    const gEff = p.g0 * Math.pow(p.radiusKm / (p.radiusKm + gState.altitudeKm), 2);
    const weight = gState.mass * gEff;
    const earthWeight = gState.mass * 9.81;

    ctx.fillStyle = p.sky;
    ctx.fillRect(0, 0, w, h);

    // Planet ground
    ctx.fillStyle = p.ground;
    ctx.fillRect(0, h - 40, w, 40);

    // Simple height scale on the left
    const topY = 44;
    const bottomY = h - 56;
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(46, topY);
    ctx.lineTo(46, bottomY);
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 12px "Source Sans 3", sans-serif';
    ctx.fillText('50 m', 12, topY + 4);
    ctx.fillText('0 m', 18, bottomY + 4);

    // Falling ball
    const ballX = w * 0.34;
    const ballY = topY + (gState.dropY / 50) * (bottomY - topY);
    ctx.fillStyle = '#f0cf65';
    ctx.beginPath();
    ctx.arc(ballX, ballY, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    ctx.font = '800 12px "Source Sans 3", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${gState.mass} kg`, ballX, ballY + 4);
    ctx.textAlign = 'left';

    // Clear comparison card on the right
    const cardX = w * 0.54;
    const cardY = 42;
    const cardW = w * 0.41;
    const cardH = h - 105;
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f0cf65';
    ctx.font = '700 14px "Source Sans 3", sans-serif';
    ctx.fillText(`${p.name} (${gState.altitudeKm === 0 ? 'Surface' : `${gState.altitudeKm} km up`})`, cardX + 18, cardY + 30);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 26px "Source Sans 3", sans-serif';
    ctx.fillText(`Weight: ${weight.toFixed(0)} N`, cardX + 18, cardY + 70);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 14px "Source Sans 3", sans-serif';
    ctx.fillText(`Mass stays ${gState.mass} kg everywhere.`, cardX + 18, cardY + 102);
    ctx.fillText(`On Earth surface: ${earthWeight.toFixed(0)} N`, cardX + 18, cardY + 126);

    updateReadouts([
      { label: 'Gravity Pull', value: `${gEff.toFixed(2)} m/s²` },
      { label: 'Object Weight', value: `${weight.toFixed(1)} N` },
      { label: 'Fall Speed', value: `${gState.vel.toFixed(1)} m/s` }
    ]);
    captionEl.textContent = `Mass (${gState.mass} kg) never changes, but Weight changes with gravity—going higher into space or visiting the Moon makes you lighter.`;
  }

  // =========================================================================
  // 2. NEWTON'S LAWS (Clean Crate + Push vs Friction Arrows Only)
  // =========================================================================
  function renderNewton(w, h) {
    const n = state.newton;
    const maxFriction = n.mu * n.mass * 9.81;
    let appliedFriction = Math.min(n.force, maxFriction);
    let netF = 0;
    if (n.vel > 0.01 || n.force > maxFriction) {
      appliedFriction = maxFriction;
      netF = n.force - appliedFriction;
    }
    const accel = netF / n.mass;

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    // Track
    const groundY = h * 0.68;
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, groundY, w, h - groundY);

    // Plain-English Law Banner
    let banner = 'Stopped — Friction is holding the crate still.';
    let bannerColor = '#475569';
    if (Math.abs(accel) > 0.05) {
      banner = `Speeding Up! Push beats Friction (Newton’s 2nd Law)`;
      bannerColor = '#0f6e78';
    } else if (n.vel > 0.05) {
      banner = `Steady Speed — Forces are balanced (Newton’s 1st Law)`;
      bannerColor = '#13294b';
    }

    ctx.fillStyle = bannerColor;
    ctx.font = '800 16px "Source Sans 3", sans-serif';
    ctx.fillText(banner, 24, 36);

    // Crate
    const bx = 70 + (n.pos / 60) * (w - 190);
    const bw = 74;
    const bh = 52;
    const by = groundY - bh;
    ctx.fillStyle = '#13294b';
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 8);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 15px "Source Sans 3", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${n.mass} kg`, bx + bw / 2, by + bh / 2 + 5);
    ctx.textAlign = 'left';

    const cy = by + bh / 2;
    const scale = 1.35;
    if (n.force > 0) drawArrow(bx + bw + 4, cy, bx + bw + 4 + n.force * scale, cy, '#0f6e78', `Push ${n.force} N`);
    if (appliedFriction > 0.5) drawArrow(bx - 4, cy, bx - 4 - appliedFriction * scale, cy, '#b42318', `Friction ${appliedFriction.toFixed(0)} N`);

    updateReadouts([
      { label: 'Net Push', value: `${netF.toFixed(1)} N` },
      { label: 'Speed-Up Rate', value: `${accel.toFixed(2)} m/s²` },
      { label: 'Current Speed', value: `${n.vel.toFixed(1)} m/s` }
    ]);
    captionEl.textContent = `When Push equals Friction (or both are zero), speed stays constant (1st Law). Extra Push creates acceleration (2nd Law).`;
  }

  // =========================================================================
  // 3. SPEED & DISTANCE (Moving Car + Shaded Distance Graph)
  // =========================================================================
  function renderSpeed(w, h) {
    const s = state.speed;
    const tNow = Math.min(simTime, s.duration);
    const vNow = Math.max(0, s.u + s.a * tNow);
    const sNow = Math.max(0, s.u * tNow + 0.5 * s.a * tNow * tNow);
    const sTotal = Math.max(1, s.u * s.duration + 0.5 * s.a * s.duration * s.duration);

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    // Road + Car
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(24, 62, w - 48, 10);
    const carX = 28 + Math.min(1, sNow / Math.max(sTotal, 30)) * (w - 92);
    ctx.fillStyle = '#0f6e78';
    ctx.beginPath();
    ctx.roundRect(carX, 38, 40, 24, 6);
    ctx.fill();

    ctx.fillStyle = '#13294b';
    ctx.font = '700 14px "Source Sans 3", sans-serif';
    ctx.fillText(`Time: ${tNow.toFixed(1)} s   |   Distance Covered: ${sNow.toFixed(1)} m`, 24, 24);

    // Simple Speed vs Time Graph
    const gx = 56;
    const gy = h - 34;
    const gw = w - 84;
    const gh = h - 122;
    const vMax = Math.max(12, s.u, s.u + s.a * s.duration);

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(gx, gy - gh);
    ctx.lineTo(gx, gy);
    ctx.lineTo(gx + gw, gy);
    ctx.stroke();

    const xEnd = gx + (tNow / s.duration) * gw;
    const yStart = gy - (s.u / vMax) * gh;
    const yEnd = gy - (vNow / vMax) * gh;

    ctx.fillStyle = 'rgba(15, 110, 120, 0.22)';
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, yStart);
    ctx.lineTo(xEnd, yEnd);
    ctx.lineTo(xEnd, gy);
    ctx.closePath();
    ctx.fill();

    const fullYEnd = gy - (Math.max(0, s.u + s.a * s.duration) / vMax) * gh;
    ctx.strokeStyle = '#13294b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(gx, yStart);
    ctx.lineTo(gx + gw, fullYEnd);
    ctx.stroke();

    ctx.fillStyle = '#13294b';
    ctx.font = '700 12px "Source Sans 3", sans-serif';
    ctx.fillText('Speed', 12, gy - gh + 10);
    ctx.fillText(`Shaded area = Distance (${sNow.toFixed(1)} m)`, gx + 12, gy - 12);

    updateReadouts([
      { label: 'Current Speed', value: `${vNow.toFixed(1)} m/s` },
      { label: 'Distance Covered', value: `${sNow.toFixed(1)} m` },
      { label: 'Average Speed', value: `${(tNow > 0 ? sNow / tNow : s.u).toFixed(1)} m/s` }
    ]);
    captionEl.textContent = `A rising line means speeding up, a flat line means steady speed, and the shaded area under the graph equals total distance.`;
  }

  // =========================================================================
  // 4. MAGNETISM (Bold N & S Poles + Wire + Big Green Push Arrow)
  // =========================================================================
  function renderMagnetism(w, h) {
    const m = state.magnetism;
    const rad = (m.angle * Math.PI) / 180;
    const force = m.b * m.current * m.length * Math.sin(rad);
    const dirSign = m.flipped ? -1 : 1;

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    const poleW = 76;
    const poleH = h - 76;
    const leftIsNorth = !m.flipped;

    ctx.fillStyle = leftIsNorth ? '#dc2626' : '#2563eb';
    ctx.beginPath();
    ctx.roundRect(24, 38, poleW, poleH, 10);
    ctx.fill();

    ctx.fillStyle = leftIsNorth ? '#2563eb' : '#dc2626';
    ctx.beginPath();
    ctx.roundRect(w - 24 - poleW, 38, poleW, poleH, 10);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 26px "Source Sans 3", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(leftIsNorth ? 'N' : 'S', 24 + poleW / 2, h / 2 + 10);
    ctx.fillText(leftIsNorth ? 'S' : 'N', w - 24 - poleW / 2, h / 2 + 10);
    ctx.textAlign = 'left';

    const xL = 24 + poleW + 8;
    const xR = w - 24 - poleW - 8;
    for (let i = 1; i <= 4; i++) {
      const y = 38 + (i / 5) * poleH;
      if (leftIsNorth) drawArrow(xL, y, xR, y, 'rgba(19, 41, 75, 0.25)', '');
      else drawArrow(xR, y, xL, y, 'rgba(19, 41, 75, 0.25)', '');
    }

    const cx = w / 2;
    const cy = h / 2;
    const wireHalf = 66;
    const wx = Math.cos(rad) * wireHalf;
    const wy = Math.sin(rad) * wireHalf;
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx - wx, cy + wy);
    ctx.lineTo(cx + wx, cy - wy);
    ctx.stroke();

    const fLen = Math.min(82, force * 13);
    if (fLen > 3) {
      drawArrow(cx, cy, cx, cy - dirSign * fLen, '#15803d', `PUSH ${force.toFixed(1)} N`);
    }

    ctx.fillStyle = '#13294b';
    ctx.font = '800 15px "Source Sans 3", sans-serif';
    ctx.fillText(
      m.angle === 0 ? 'Wire is parallel to field -> Zero magnetic push!' : `Motor Push = ${force.toFixed(2)} N`,
      24, 24
    );

    updateReadouts([
      { label: 'Magnetic Push', value: `${force.toFixed(2)} N` },
      { label: 'Push Direction', value: m.angle === 0 ? 'None (0°)' : (m.flipped ? 'Downward ↓' : 'Upward ↑') },
      { label: 'Angle Effect', value: `${Math.round(Math.sin(rad) * 100)}%` }
    ]);
    captionEl.textContent = `A wire carrying electric current inside a magnet gets pushed! Strongest at 90°, zero at 0°, and flips when you swap N and S.`;
  }

  function updateReadouts(items) {
    readoutEl.innerHTML = items
      .map((item) => `<div><small>${item.label}</small><strong>${item.value}</strong></div>`)
      .join('');
  }

  function renderLab() {
    const { w, h } = resizeCanvas();
    if (activeLab === 'gravity') renderGravity(w, h);
    else if (activeLab === 'newton') renderNewton(w, h);
    else if (activeLab === 'speed') renderSpeed(w, h);
    else if (activeLab === 'magnetism') renderMagnetism(w, h);
  }

  function loop(ts) {
    if (lastFrame !== null) {
      const dt = Math.min(0.05, (ts - lastFrame) / 1000);
      stepPhysics(dt);
    }
    lastFrame = ts;
    renderLab();
    if (playing) rafId = requestAnimationFrame(loop);
  }

  function buildControls() {
    if (activeLab === 'gravity') {
      const g = state.gravity;
      presetsEl.innerHTML = Object.entries(PLANETS)
        .map(([k, p]) => `<button class="sim-preset${g.planet === k ? ' active' : ''}" type="button" data-planet="${k}">${p.name}</button>`)
        .join('');
      presetsEl.querySelectorAll('[data-planet]').forEach((b) => {
        b.addEventListener('click', () => {
          g.planet = b.dataset.planet;
          resetCurrentLab();
          buildControls();
        });
      });
      controlsEl.innerHTML = `
        <label>Object Mass: <strong>${g.mass} kg</strong>
          <input type="range" min="1" max="50" step="1" value="${g.mass}" data-key="mass" />
        </label>
        <label>Height Above Planet: <strong>${g.altitudeKm === 0 ? 'Surface' : `${g.altitudeKm} km`}</strong>
          <input type="range" min="0" max="10000" step="500" value="${g.altitudeKm}" data-key="altitudeKm" />
        </label>
      `;
    } else if (activeLab === 'newton') {
      const n = state.newton;
      presetsEl.innerHTML = `
        <button class="sim-preset" type="button" data-preset="first">Ice (No Friction)</button>
        <button class="sim-preset" type="button" data-preset="balanced">Steady Speed</button>
        <button class="sim-preset" type="button" data-preset="second">Strong Push</button>
      `;
      presetsEl.querySelectorAll('[data-preset]').forEach((b) => {
        b.addEventListener('click', () => {
          if (b.dataset.preset === 'first') { n.force = 0; n.mu = 0; n.vel = 6; }
          if (b.dataset.preset === 'balanced') { n.force = 19.6; n.mass = 10; n.mu = 0.2; n.vel = 4; }
          if (b.dataset.preset === 'second') { n.force = 60; n.mass = 5; n.mu = 0.15; n.vel = 0; }
          buildControls();
          renderLab();
        });
      });
      controlsEl.innerHTML = `
        <label>Push Force: <strong>${n.force} N</strong>
          <input type="range" min="0" max="100" step="1" value="${n.force}" data-key="force" />
        </label>
        <label>Crate Mass: <strong>${n.mass} kg</strong>
          <input type="range" min="1" max="20" step="1" value="${n.mass}" data-key="mass" />
        </label>
        <label>Surface Friction: <strong>${n.mu.toFixed(2)}</strong>
          <input type="range" min="0" max="0.6" step="0.05" value="${n.mu}" data-key="mu" />
        </label>
      `;
    } else if (activeLab === 'speed') {
      const s = state.speed;
      presetsEl.innerHTML = `
        <button class="sim-preset" type="button" data-sp="launch">Car Starting</button>
        <button class="sim-preset" type="button" data-sp="brake">Braking to Stop</button>
        <button class="sim-preset" type="button" data-sp="cruise">Cruise Control</button>
      `;
      presetsEl.querySelectorAll('[data-sp]').forEach((b) => {
        b.addEventListener('click', () => {
          if (b.dataset.sp === 'launch') { s.u = 0; s.a = 4; s.duration = 6; }
          if (b.dataset.sp === 'brake') { s.u = 24; s.a = -4; s.duration = 6; }
          if (b.dataset.sp === 'cruise') { s.u = 12; s.a = 0; s.duration = 6; }
          resetCurrentLab();
          buildControls();
        });
      });
      controlsEl.innerHTML = `
        <label>Start Speed: <strong>${s.u} m/s</strong>
          <input type="range" min="0" max="30" step="1" value="${s.u}" data-key="u" />
        </label>
        <label>Accel / Brake: <strong>${s.a} m/s²</strong>
          <input type="range" min="-8" max="10" step="0.5" value="${s.a}" data-key="a" />
        </label>
        <label>Time: <strong>${s.duration} s</strong>
          <input type="range" min="2" max="10" step="1" value="${s.duration}" data-key="duration" />
        </label>
      `;
    } else if (activeLab === 'magnetism') {
      const m = state.magnetism;
      presetsEl.innerHTML = `
        <button class="sim-preset" type="button" id="sim-flip-poles">Flip Magnets (${m.flipped ? 'S → N' : 'N → S'})</button>
      `;
      document.getElementById('sim-flip-poles')?.addEventListener('click', () => {
        m.flipped = !m.flipped;
        buildControls();
        renderLab();
      });
      controlsEl.innerHTML = `
        <label>Magnet Strength: <strong>${m.b.toFixed(1)} T</strong>
          <input type="range" min="0.2" max="2.0" step="0.1" value="${m.b}" data-key="b" />
        </label>
        <label>Electric Current: <strong>${m.current.toFixed(1)} A</strong>
          <input type="range" min="0" max="10" step="0.5" value="${m.current}" data-key="current" />
        </label>
        <label>Wire Angle: <strong>${m.angle}°</strong>
          <input type="range" min="0" max="90" step="5" value="${m.angle}" data-key="angle" />
        </label>
      `;
    }

    controlsEl.querySelectorAll('input[type="range"]').forEach((input) => {
      input.addEventListener('input', () => {
        state[activeLab][input.dataset.key] = Number(input.value);
        const strong = input.parentElement.querySelector('strong');
        if (strong) {
          const val = Number(input.value);
          if (input.dataset.key === 'altitudeKm') strong.textContent = val === 0 ? 'Surface' : `${val} km`;
          else if (input.dataset.key === 'mass') strong.textContent = `${val} kg`;
          else if (input.dataset.key === 'force') strong.textContent = `${val} N`;
          else if (input.dataset.key === 'mu') strong.textContent = val.toFixed(2);
          else if (input.dataset.key === 'u') strong.textContent = `${val} m/s`;
          else if (input.dataset.key === 'a') strong.textContent = `${val} m/s²`;
          else if (input.dataset.key === 'duration') strong.textContent = `${val} s`;
          else if (input.dataset.key === 'b') strong.textContent = `${val.toFixed(1)} T`;
          else if (input.dataset.key === 'current') strong.textContent = `${val.toFixed(1)} A`;
          else if (input.dataset.key === 'angle') strong.textContent = `${val}°`;
          else strong.textContent = input.value;
        }
        renderLab();
      });
    });
  }

  function renderTabs() {
    tablist.innerHTML = LABS.map((lab) => `
      <button
        class="subject-tab"
        type="button"
        role="tab"
        aria-selected="${lab.id === activeLab}"
        tabindex="${lab.id === activeLab ? '0' : '-1'}"
        data-lab="${lab.id}"
      >${lab.label}</button>
    `).join('');

    tablist.querySelectorAll('[role="tab"]').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeLab = tab.dataset.lab;
        if (rafId) cancelAnimationFrame(rafId);
        renderTabs();
        resetCurrentLab();
        buildControls();
      });
    });
  }

  playBtn?.addEventListener('click', () => {
    if (activeLab === 'magnetism') return;
    if (activeLab === 'gravity' && state.gravity.dropY >= 50) {
      state.gravity.dropY = 0;
      state.gravity.vel = 0;
      simTime = 0;
    }
    if (activeLab === 'speed' && simTime >= state.speed.duration) {
      simTime = 0;
    }
    playing = !playing;
    setPlayButtonLabel();
    if (playing) {
      lastFrame = null;
      rafId = requestAnimationFrame(loop);
    }
  });

  resetBtn?.addEventListener('click', () => {
    if (rafId) cancelAnimationFrame(rafId);
    resetCurrentLab();
  });

  window.addEventListener('resize', renderLab);

  renderTabs();
  buildControls();
  resetCurrentLab();
})();
