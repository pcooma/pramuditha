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
    earth: { name: 'Earth', g0: 9.81, radiusKm: 6371, color: '#1d4ed8' },
    moon: { name: 'Moon', g0: 1.62, radiusKm: 1737, color: '#64748b' },
    mars: { name: 'Mars', g0: 3.71, radiusKm: 3390, color: '#c2410c' },
    jupiter: { name: 'Jupiter', g0: 24.79, radiusKm: 69911, color: '#b45309' }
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
    magnetism: { b: 1.2, current: 5.0, length: 0.5, angle: 90, flipped: false }
  };

  const LABS = [
    { id: 'gravity', label: '1. Gravity & Weight' },
    { id: 'newton', label: '2. Newton’s Laws' },
    { id: 'speed', label: '3. Speed & Kinematics' },
    { id: 'magnetism', label: '4. Magnetism & Motor Effect' }
  ];

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.round(w * 0.56);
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
    if (len < 3) return;
    const angle = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 9 * Math.cos(angle - 0.45), y2 - 9 * Math.sin(angle - 0.45));
    ctx.lineTo(x2 - 9 * Math.cos(angle + 0.45), y2 - 9 * Math.sin(angle + 0.45));
    ctx.closePath();
    ctx.fill();

    if (label) {
      ctx.font = '700 12px "Source Sans 3", system-ui, sans-serif';
      ctx.fillText(label, x2 + 6, y2 + 4);
    }
    ctx.restore();
  }

  function setPlayButtonLabel() {
    if (!playBtn) return;
    playBtn.textContent = playing ? 'Pause' : 'Play / Drop';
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

  // =========================================================================
  // PHYSICS COMPUTATION + CANVAS RENDERING
  // =========================================================================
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
      const normal = n.mass * 9.81;
      const maxFriction = n.mu * normal;
      let netF = 0;
      if (n.vel > 0.01) {
        netF = n.force - maxFriction;
      } else if (n.force > maxFriction) {
        netF = n.force - maxFriction;
      }
      const accel = netF / n.mass;
      n.vel = Math.max(0, n.vel + accel * dt);
      n.pos = (n.pos + n.vel * dt) % 60;
    } else if (activeLab === 'speed') {
      const s = state.speed;
      if (simTime >= s.duration) {
        simTime = s.duration;
        playing = false;
        setPlayButtonLabel();
      }
    }
  }

  function renderGravity(w, h) {
    const gState = state.gravity;
    const p = PLANETS[gState.planet];
    const gEff = p.g0 * Math.pow(p.radiusKm / (p.radiusKm + gState.altitudeKm), 2);
    const weight = gState.mass * gEff;

    // Left drop chamber
    const splitX = w * 0.44;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, splitX, h);
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, h - 26, splitX, 26);

    const dropTop = 34;
    const dropSpan = h - 76;
    const py = dropTop + (gState.dropY / 50) * dropSpan;
    ctx.fillStyle = '#f0cf65';
    ctx.beginPath();
    ctx.arc(splitX / 2, py, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 10px "Source Sans 3", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${gState.mass}kg`, splitX / 2, py + 3);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 13px "Source Sans 3", sans-serif';
    ctx.fillText(`${p.name} Drop (50 m)`, 14, 22);
    ctx.font = '600 12px "Source Sans 3", sans-serif';
    ctx.fillText(`t = ${simTime.toFixed(2)} s | v = ${gState.vel.toFixed(1)} m/s`, 14, h - 36);

    // Right inverse-square g(h) curve
    const gx = splitX + 46;
    const gy = h - 38;
    const gw = w - gx - 24;
    const gh = h - 72;

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gx, 28);
    ctx.lineTo(gx, gy);
    ctx.lineTo(gx + gw, gy);
    ctx.stroke();

    ctx.fillStyle = '#13294b';
    ctx.font = '700 13px "Source Sans 3", sans-serif';
    ctx.fillText('Inverse-Square Decay: g(h) = g₀ [R / (R + h)]²', gx, 22);

    ctx.strokeStyle = p.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const alt = (i / 60) * 10000;
      const gVal = p.g0 * Math.pow(p.radiusKm / (p.radiusKm + alt), 2);
      const px = gx + (alt / 10000) * gw;
      const cy = gy - (gVal / p.g0) * gh;
      if (i === 0) ctx.moveTo(px, cy);
      else ctx.lineTo(px, cy);
    }
    ctx.stroke();

    const curX = gx + (gState.altitudeKm / 10000) * gw;
    const curY = gy - (gEff / p.g0) * gh;
    ctx.fillStyle = '#c9a227';
    ctx.beginPath();
    ctx.arc(curX, curY, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#5a697b';
    ctx.font = '600 11px "Source Sans 3", sans-serif';
    ctx.fillText('0 km', gx, gy + 16);
    ctx.fillText('10,000 km altitude', gx + gw - 96, gy + 16);

    updateReadouts([
      { label: 'Effective g', value: `${gEff.toFixed(2)} m s⁻²` },
      { label: 'Weight (W = mg)', value: `${weight.toFixed(1)} N` },
      { label: 'Fall Distance', value: `${gState.dropY.toFixed(1)} / 50 m` },
      { label: 'Impact / Current Speed', value: `${gState.vel.toFixed(2)} m s⁻¹` }
    ]);
    captionEl.textContent = `Higher altitude increases distance r from the planet’s centre, reducing g according to the inverse-square law.`;
  }

  function renderNewton(w, h) {
    const n = state.newton;
    const normal = n.mass * 9.81;
    const maxFriction = n.mu * normal;
    let appliedFriction = Math.min(n.force, maxFriction);
    let netF = 0;
    if (n.vel > 0.01 || n.force > maxFriction) {
      appliedFriction = maxFriction;
      netF = n.force - appliedFriction;
    }
    const accel = netF / n.mass;

    // Ground track
    const groundY = h * 0.64;
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, groundY, w, h - groundY);

    // Block
    const bx = 60 + (n.pos / 60) * (w - 160);
    const bw = 64;
    const bh = 46;
    const by = groundY - bh;
    ctx.fillStyle = '#13294b';
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 13px "Source Sans 3", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${n.mass} kg`, bx + bw / 2, by + bh / 2 + 5);
    ctx.textAlign = 'left';

    const cx = bx + bw / 2;
    const cy = by + bh / 2;
    const scale = 1.2;
    if (n.force > 0) drawArrow(bx + bw, cy, bx + bw + n.force * scale, cy, '#0f6e78', `F = ${n.force} N`);
    if (appliedFriction > 0.5) drawArrow(bx, cy, bx - appliedFriction * scale, cy, '#b42318', `f = ${appliedFriction.toFixed(1)} N`);
    drawArrow(cx, by, cx, by - 42, '#1d4ed8', 'N');
    drawArrow(cx, groundY, cx, groundY + 42, '#64748b', 'mg');

    let lawNote = 'Newton’s 1st Law: Balanced forces (F_net = 0) — object stays at rest or constant velocity.';
    if (Math.abs(accel) > 0.05) {
      lawNote = `Newton’s 2nd Law: Unbalanced force F_net = ${netF.toFixed(1)} N accelerates the mass at a = ${accel.toFixed(2)} m s⁻².`;
    }
    ctx.fillStyle = '#13294b';
    ctx.font = '700 13px "Source Sans 3", sans-serif';
    ctx.fillText(lawNote, 18, 26);

    updateReadouts([
      { label: 'Net Force (F_net)', value: `${netF.toFixed(1)} N` },
      { label: 'Acceleration (a = F/m)', value: `${accel.toFixed(2)} m s⁻²` },
      { label: 'Friction (f = μN)', value: `${appliedFriction.toFixed(1)} N` },
      { label: 'Instant Velocity', value: `${n.vel.toFixed(2)} m s⁻¹` }
    ]);
    captionEl.textContent = `Every force arrow is paired: Normal force balances Weight vertically, while Net Force = Applied Force − Friction horizontally.`;
  }

  function renderSpeed(w, h) {
    const s = state.speed;
    const tNow = Math.min(simTime, s.duration);
    const vNow = Math.max(0, s.u + s.a * tNow);
    const sNow = Math.max(0, s.u * tNow + 0.5 * s.a * tNow * tNow);
    const sTotal = Math.max(1, s.u * s.duration + 0.5 * s.a * s.duration * s.duration);

    // Top Motion Track
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(24, 52, w - 48, 8);

    const carX = 28 + Math.min(1, sNow / Math.max(sTotal, 30)) * (w - 86);
    ctx.fillStyle = '#0f6e78';
    ctx.fillRect(carX, 32, 34, 20);
    ctx.fillStyle = '#13294b';
    ctx.font = '700 13px "Source Sans 3", sans-serif';
    ctx.fillText(`Live Track: t = ${tNow.toFixed(2)} s  |  s = ${sNow.toFixed(1)} m`, 24, 22);

    // Bottom Velocity-Time Graph
    const gx = 54;
    const gy = h - 34;
    const gw = w - 84;
    const gh = h - 115;
    const vMax = Math.max(10, s.u, s.u + s.a * s.duration);

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gx, gy - gh);
    ctx.lineTo(gx, gy);
    ctx.lineTo(gx + gw, gy);
    ctx.stroke();

    // Shaded displacement area up to tNow
    const xEnd = gx + (tNow / s.duration) * gw;
    const yStart = gy - (s.u / vMax) * gh;
    const yEnd = gy - (vNow / vMax) * gh;
    ctx.fillStyle = 'rgba(15, 110, 120, 0.18)';
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, yStart);
    ctx.lineTo(xEnd, yEnd);
    ctx.lineTo(xEnd, gy);
    ctx.closePath();
    ctx.fill();

    // Full v-t line
    const fullYEnd = gy - (Math.max(0, s.u + s.a * s.duration) / vMax) * gh;
    ctx.strokeStyle = '#13294b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(gx, yStart);
    ctx.lineTo(gx + gw, fullYEnd);
    ctx.stroke();

    ctx.fillStyle = '#5a697b';
    ctx.font = '600 11px "Source Sans 3", sans-serif';
    ctx.fillText('Velocity (m/s)', 10, gy - gh + 10);
    ctx.fillText(`Time (0 to ${s.duration} s) — Shaded area = Displacement s`, gx, gy + 18);

    updateReadouts([
      { label: 'Final Velocity (v = u + at)', value: `${vNow.toFixed(2)} m s⁻¹` },
      { label: 'Displacement (s)', value: `${sNow.toFixed(1)} m` },
      { label: 'Average Speed (s / t)', value: `${(tNow > 0 ? sNow / tNow : s.u).toFixed(2)} m s⁻¹` },
      { label: 'Gradient (Acceleration)', value: `${s.a.toFixed(1)} m s⁻²` }
    ]);
    captionEl.textContent = `On a Velocity–Time graph, the gradient equals acceleration (a) and the shaded area under the line equals displacement (s).`;
  }

  function renderMagnetism(w, h) {
    const m = state.magnetism;
    const rad = (m.angle * Math.PI) / 180;
    const force = m.b * m.current * m.length * Math.sin(rad);
    const dirSign = m.flipped ? -1 : 1;

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    // North & South Poles
    const poleW = 74;
    const poleH = h - 70;
    const leftIsNorth = !m.flipped;
    ctx.fillStyle = leftIsNorth ? '#b91c1c' : '#1d4ed8';
    ctx.fillRect(28, 35, poleW, poleH);
    ctx.fillStyle = leftIsNorth ? '#1d4ed8' : '#b91c1c';
    ctx.fillRect(w - 28 - poleW, 35, poleW, poleH);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 22px "Source Sans 3", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(leftIsNorth ? 'N' : 'S', 28 + poleW / 2, h / 2 + 8);
    ctx.fillText(leftIsNorth ? 'S' : 'N', w - 28 - poleW / 2, h / 2 + 8);
    ctx.textAlign = 'left';

    // Magnetic field lines (N -> S)
    const xL = 28 + poleW;
    const xR = w - 28 - poleW;
    for (let i = 1; i <= 5; i++) {
      const y = 35 + (i / 6) * poleH;
      if (leftIsNorth) drawArrow(xL + 8, y, xR - 8, y, 'rgba(19, 41, 75, 0.35)', '');
      else drawArrow(xR - 8, y, xL + 8, y, 'rgba(19, 41, 75, 0.35)', '');
    }

    // Wire at angle theta
    const cx = w / 2;
    const cy = h / 2;
    const wireHalf = 68;
    const wx = Math.cos(rad) * wireHalf;
    const wy = Math.sin(rad) * wireHalf;
    ctx.strokeStyle = '#c9a227';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx - wx, cy + wy);
    ctx.lineTo(cx + wx, cy - wy);
    ctx.stroke();

    // Resultant Force vector
    const fLen = Math.min(85, force * 12);
    if (fLen > 2) {
      drawArrow(cx, cy, cx, cy - dirSign * fLen, '#0f6e78', `F = ${force.toFixed(2)} N`);
    }

    ctx.fillStyle = '#13294b';
    ctx.font = '700 13px "Source Sans 3", sans-serif';
    ctx.fillText(`Fleming’s Left-Hand Rule: F = BIL sin(${m.angle}°) = ${force.toFixed(2)} N`, 28, 22);

    updateReadouts([
      { label: 'Magnetic Force (F)', value: `${force.toFixed(2)} N` },
      { label: 'Flux Density (B)', value: `${m.b.toFixed(1)} T` },
      { label: 'Current × Length', value: `${m.current.toFixed(1)} A · ${m.length.toFixed(1)} m` },
      { label: 'sin(θ) Factor', value: `${Math.sin(rad).toFixed(3)}` }
    ]);
    captionEl.textContent = `Maximum force occurs at θ = 90° (perpendicular to field lines). Reversing polarity or current flips the force direction; θ = 0° gives zero force.`;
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

  // =========================================================================
  // CONTROLS & PRESETS BUILDER
  // =========================================================================
  function buildControls() {
    if (activeLab === 'gravity') {
      const g = state.gravity;
      presetsEl.innerHTML = Object.entries(PLANETS)
        .map(([k, p]) => `<button class="sim-preset${g.planet === k ? ' active' : ''}" type="button" data-planet="${k}">${p.name} (${p.g0})</button>`)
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
          <input type="range" min="1" max="100" step="1" value="${g.mass}" data-key="mass" />
        </label>
        <label>Altitude Above Surface: <strong>${g.altitudeKm} km</strong>
          <input type="range" min="0" max="10000" step="250" value="${g.altitudeKm}" data-key="altitudeKm" />
        </label>
      `;
    } else if (activeLab === 'newton') {
      const n = state.newton;
      presetsEl.innerHTML = `
        <button class="sim-preset" type="button" data-preset="first">1st Law (Zero Friction)</button>
        <button class="sim-preset" type="button" data-preset="balanced">Balanced Forces</button>
        <button class="sim-preset" type="button" data-preset="second">2nd Law Acceleration</button>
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
        <label>Applied Force (F): <strong>${n.force} N</strong>
          <input type="range" min="0" max="100" step="1" value="${n.force}" data-key="force" />
        </label>
        <label>Mass (m): <strong>${n.mass} kg</strong>
          <input type="range" min="1" max="20" step="1" value="${n.mass}" data-key="mass" />
        </label>
        <label>Friction Coefficient (μ): <strong>${n.mu.toFixed(2)}</strong>
          <input type="range" min="0" max="0.6" step="0.05" value="${n.mu}" data-key="mu" />
        </label>
      `;
    } else if (activeLab === 'speed') {
      const s = state.speed;
      presetsEl.innerHTML = `
        <button class="sim-preset" type="button" data-sp="launch">Sprinter Launch</button>
        <button class="sim-preset" type="button" data-sp="brake">Car Braking</button>
        <button class="sim-preset" type="button" data-sp="cruise">Constant Cruise</button>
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
        <label>Initial Velocity (u): <strong>${s.u} m s⁻¹</strong>
          <input type="range" min="0" max="30" step="1" value="${s.u}" data-key="u" />
        </label>
        <label>Acceleration (a): <strong>${s.a} m s⁻²</strong>
          <input type="range" min="-8" max="10" step="0.5" value="${s.a}" data-key="a" />
        </label>
        <label>Time Duration (t): <strong>${s.duration} s</strong>
          <input type="range" min="2" max="10" step="1" value="${s.duration}" data-key="duration" />
        </label>
      `;
    } else if (activeLab === 'magnetism') {
      const m = state.magnetism;
      presetsEl.innerHTML = `
        <button class="sim-preset" type="button" id="sim-flip-poles">${m.flipped ? 'Polarity: S → N (Flip)' : 'Polarity: N → S (Flip)'}</button>
      `;
      document.getElementById('sim-flip-poles')?.addEventListener('click', () => {
        m.flipped = !m.flipped;
        buildControls();
        renderLab();
      });
      controlsEl.innerHTML = `
        <label>Flux Density (B): <strong>${m.b.toFixed(1)} T</strong>
          <input type="range" min="0.1" max="2.0" step="0.1" value="${m.b}" data-key="b" />
        </label>
        <label>Current (I): <strong>${m.current.toFixed(1)} A</strong>
          <input type="range" min="0" max="10" step="0.5" value="${m.current}" data-key="current" />
        </label>
        <label>Angle (θ): <strong>${m.angle}°</strong>
          <input type="range" min="0" max="180" step="5" value="${m.angle}" data-key="angle" />
        </label>
      `;
    }

    controlsEl.querySelectorAll('input[type="range"]').forEach((input) => {
      input.addEventListener('input', () => {
        state[activeLab][input.dataset.key] = Number(input.value);
        const strong = input.parentElement.querySelector('strong');
        if (strong) {
          const val = Number(input.value);
          if (input.dataset.key === 'mu') strong.textContent = val.toFixed(2);
          else if (input.dataset.key === 'b' || input.dataset.key === 'current') strong.textContent = `${val.toFixed(1)} ${input.dataset.key === 'b' ? 'T' : 'A'}`;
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
