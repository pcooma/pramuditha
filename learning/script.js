'use strict';

(() => {
  const cfg = window.LEARNING_CONFIG || {};
  const whatsappNumber = cfg.contact?.whatsappNumber || '94777728081';
  const contactEmail = cfg.contact?.email || 'p.cooma@gmail.com';

  // Mobile navigation toggle
  const menuButton = document.querySelector('.menu-button');
  const mainNav = document.getElementById('main-nav');
  menuButton?.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  mainNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuButton?.setAttribute('aria-expanded', 'false');
    });
  });

  // Footer year & header classroom link
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  const headerClassroomLink = document.getElementById('header-classroom-link');
  if (headerClassroomLink && cfg.classroom?.portalUrl) {
    headerClassroomLink.href = cfg.classroom.portalUrl;
  }

  // =========================================================================
  // 1. DIAGNOSTIC SELF-TEST
  // =========================================================================
  const DIAGNOSTIC_BANK = {
    maths: {
      label: 'Mathematics (Edexcel / Cambridge)',
      questions: [
        {
          tier: 'Foundation',
          topic: 'Algebra & Indices',
          prompt: 'Simplify (2x³)² ÷ (4x⁴) for x ≠ 0.',
          options: ['x²', 'x', '2x²', '4x²'],
          correct: 0,
          explanation: '(2x³)² = 4x⁶, and 4x⁶ ÷ 4x⁴ = x².'
        },
        {
          tier: 'Foundation',
          topic: 'Quadratics & Discriminant',
          prompt: 'For what value of k does x² − 6x + k = 0 have one repeated real root?',
          options: ['k = 6', 'k = 9', 'k = 12', 'k = 36'],
          correct: 1,
          explanation: 'Equal roots require b² − 4ac = 0, so (−6)² − 4(1)(k) = 0, giving k = 9.'
        },
        {
          tier: 'Application',
          topic: 'Differentiation',
          prompt: 'Find the x-coordinate of the stationary point on y = 2x² − 8x + 5.',
          options: ['x = −2', 'x = 2', 'x = 4', 'x = 8'],
          correct: 1,
          explanation: 'Setting dy/dx = 4x − 8 = 0 gives x = 2.'
        },
        {
          tier: 'Application',
          topic: 'Trigonometry',
          prompt: 'If sin θ = 3/5 and θ is an acute angle, what is the exact value of cos θ?',
          options: ['2/5', '3/4', '4/5', '5/4'],
          correct: 2,
          explanation: 'Using sin²θ + cos²θ = 1 for acute θ: cos θ = √(1 − 9/25) = 4/5.'
        },
        {
          tier: 'Analysis',
          topic: 'Integration',
          prompt: 'Evaluate the definite integral ∫₁³ 3x² dx.',
          options: ['12', '18', '26', '27'],
          correct: 2,
          explanation: 'The antiderivative is x³, so [x³]₁³ = 3³ − 1³ = 27 − 1 = 26.'
        },
        {
          tier: 'Analysis',
          topic: 'Probability',
          prompt: 'Two independent events A and B have P(A) = 0.4 and P(B) = 0.5. What is P(A or B)?',
          options: ['0.2', '0.7', '0.8', '0.9'],
          correct: 1,
          explanation: 'For independent events, P(A ∪ B) = P(A) + P(B) − P(A)P(B) = 0.4 + 0.5 − 0.2 = 0.7.'
        }
      ]
    },
    physics: {
      label: 'Physics (Edexcel / Cambridge)',
      questions: [
        {
          tier: 'Foundation',
          topic: 'SI Base Units',
          prompt: 'Which expression represents the Joule (J) in SI base units?',
          options: ['kg·m·s⁻²', 'kg·m²·s⁻²', 'kg·m²·s⁻³', 'kg·m⁻¹·s⁻²'],
          correct: 1,
          explanation: 'Work = Force × distance = (kg·m·s⁻²) × m = kg·m²·s⁻².'
        },
        {
          tier: 'Foundation',
          topic: 'Kinematics',
          prompt: 'A trolley accelerates uniformly from rest at 3.0 m s⁻² for 4.0 s. How far does it travel?',
          options: ['12 m', '18 m', '24 m', '48 m'],
          correct: 2,
          explanation: 'Using s = ut + ½at² with u = 0: s = 0.5 × 3.0 × 4.0² = 24 m.'
        },
        {
          tier: 'Application',
          topic: 'Momentum Conservation',
          prompt: 'A 2.0 kg trolley moving at 6.0 m s⁻¹ collides and sticks to a stationary 4.0 kg trolley. What is their combined speed?',
          options: ['1.5 m s⁻¹', '2.0 m s⁻¹', '3.0 m s⁻¹', '4.0 m s⁻¹'],
          correct: 1,
          explanation: 'Total momentum = 2.0 × 6.0 = 12 kg m s⁻¹. Shared across 6.0 kg gives 12 / 6.0 = 2.0 m s⁻¹.'
        },
        {
          tier: 'Application',
          topic: 'DC Circuits & Internal Resistance',
          prompt: 'A cell of EMF 12 V and internal resistance 1.0 Ω is connected to a 5.0 Ω resistor. What is the terminal potential difference?',
          options: ['2.0 V', '8.0 V', '10 V', '12 V'],
          correct: 2,
          explanation: 'Current I = 12 / (5.0 + 1.0) = 2.0 A, so terminal p.d. V = IR = 2.0 × 5.0 = 10 V.'
        },
        {
          tier: 'Analysis',
          topic: 'Waves & Diffraction',
          prompt: 'Light of wavelength 500 nm hits a diffraction grating with slit spacing 2.0 × 10⁻⁶ m normally. What is sin θ for the first-order maximum?',
          options: ['0.10', '0.25', '0.40', '0.50'],
          correct: 1,
          explanation: 'Using nλ = d sin θ with n = 1: sin θ = (500 × 10⁻⁹) / (2.0 × 10⁻⁶) = 0.25.'
        },
        {
          tier: 'Analysis',
          topic: 'Quantum & Photoelectric Effect',
          prompt: 'Photons of energy 3.4 eV strike a metal with work function 2.1 eV. What is the maximum kinetic energy of emitted electrons?',
          options: ['1.3 eV', '2.1 eV', '3.4 eV', '5.5 eV'],
          correct: 0,
          explanation: 'By Einstein’s photoelectric equation, K_max = hf − Φ = 3.4 − 2.1 = 1.3 eV.'
        }
      ]
    }
  };

  let currentTrack = 'maths';
  let qIndex = 0;
  let answered = false;
  let scores = { Foundation: 0, Application: 0, Analysis: 0 };
  let missedTopics = [];

  const trackBtns = document.querySelectorAll('.track-btn');
  const progressLabel = document.getElementById('quiz-progress-label');
  const tierBadge = document.getElementById('quiz-tier-badge');
  const progressFill = document.getElementById('quiz-progress-fill');
  const quizStage = document.getElementById('quiz-stage');
  const quizQuestion = document.getElementById('quiz-question');
  const quizOptions = document.getElementById('quiz-options');
  const quizFeedback = document.getElementById('quiz-feedback');
  const quizNext = document.getElementById('quiz-next');
  const quizResult = document.getElementById('quiz-result');

  function resetQuiz(track) {
    currentTrack = track;
    qIndex = 0;
    answered = false;
    scores = { Foundation: 0, Application: 0, Analysis: 0 };
    missedTopics = [];
    trackBtns.forEach((btn) => {
      const active = btn.dataset.track === track;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    quizStage.hidden = false;
    quizResult.hidden = true;
    renderQuestion();
  }

  function renderQuestion() {
    const bank = DIAGNOSTIC_BANK[currentTrack].questions;
    const item = bank[qIndex];
    answered = false;

    progressLabel.textContent = `Question ${qIndex + 1} of ${bank.length}`;
    tierBadge.textContent = item.tier;
    progressFill.style.width = `${((qIndex + 1) / bank.length) * 100}%`;

    quizQuestion.textContent = item.prompt;
    quizFeedback.textContent = '';
    quizFeedback.className = 'quiz-feedback';
    quizNext.hidden = true;
    quizNext.textContent = qIndex === bank.length - 1 ? 'View Diagnostic Profile' : 'Next Question';

    quizOptions.innerHTML = item.options
      .map((opt, idx) => `<button class="quiz-option" type="button" role="radio" aria-checked="false" data-idx="${idx}">${opt}</button>`)
      .join('');

    quizOptions.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.addEventListener('click', () => handleAnswer(Number(btn.dataset.idx), item));
    });
  }

  function handleAnswer(selectedIdx, item) {
    if (answered) return;
    answered = true;

    const optionBtns = quizOptions.querySelectorAll('.quiz-option');
    optionBtns.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === selectedIdx) btn.setAttribute('aria-checked', 'true');
      if (idx === item.correct) btn.classList.add('selected-correct');
      else if (idx === selectedIdx) btn.classList.add('selected-wrong');
    });

    if (selectedIdx === item.correct) {
      scores[item.tier] += 1;
      quizFeedback.textContent = `Correct. ${item.explanation}`;
      quizFeedback.classList.add('ok');
    } else {
      missedTopics.push(`${item.topic} (${item.tier})`);
      quizFeedback.textContent = `Not quite. ${item.explanation}`;
      quizFeedback.classList.add('err');
    }
    quizNext.hidden = false;
  }

  function showResult() {
    const bank = DIAGNOSTIC_BANK[currentTrack];
    const total = scores.Foundation + scores.Application + scores.Analysis;
    let levelTitle = 'Foundation Builder';
    let summary = 'Strengthening core algebraic/unit foundations first will unlock rapid progress in past papers.';
    let recommendation = 'Recommended starting point: Topic 01 Guided Discovery Short Notes + Foundation Revision Drills before timed past papers.';

    if (total >= 5) {
      levelTitle = 'A* / Distinction Mastery';
      summary = 'Strong grasp across core and analytical tiers. Focus on timing, examiner phrasing, and multi-step synthesis.';
      recommendation = 'Recommended starting point: Classified Past Papers + Bloom’s L4–L5 Revision Papers in Google Classroom.';
    } else if (total >= 3) {
      levelTitle = 'Core Exam Readiness';
      summary = 'Solid baseline understanding with targeted gaps in higher-order application or analysis.';
      recommendation = 'Recommended starting point: Visual Mind Maps + Topic-Classified Past Papers on your weak areas.';
    }

    if (missedTopics.length > 0) {
      recommendation += ` Priority review topics: ${missedTopics.join(', ')}.`;
    }

    document.getElementById('result-level-title').textContent = levelTitle;
    document.getElementById('result-summary').textContent = summary;
    document.getElementById('res-total').textContent = `${total} / 6`;
    document.getElementById('res-foundation').textContent = `${scores.Foundation} / 2`;
    document.getElementById('res-application').textContent = `${scores.Application} / 2`;
    document.getElementById('res-analysis').textContent = `${scores.Analysis} / 2`;
    document.getElementById('result-recommendation').textContent = recommendation;

    const msg = [
      `Hello Pramuditha, I completed the pcooma.com Diagnostic Self-Test.`,
      `Track: ${bank.label}`,
      `Score: ${total}/6 (Foundation ${scores.Foundation}/2, Application ${scores.Application}/2, Analysis ${scores.Analysis}/2)`,
      `Assigned Level: ${levelTitle}`,
      missedTopics.length ? `Topics to improve: ${missedTopics.join(', ')}` : 'All diagnostic questions answered correctly.',
      `Please share the best Google Classroom study pack for me.`
    ].join('\n');

    document.getElementById('send-whatsapp-result').href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
    document.getElementById('send-email-result').href = `mailto:${contactEmail}?subject=${encodeURIComponent(`Diagnostic Result — ${bank.label}`)}&body=${encodeURIComponent(msg)}`;

    quizStage.hidden = true;
    quizResult.hidden = false;
  }

  trackBtns.forEach((btn) => {
    btn.addEventListener('click', () => resetQuiz(btn.dataset.track));
  });
  quizNext?.addEventListener('click', () => {
    const bank = DIAGNOSTIC_BANK[currentTrack].questions;
    if (qIndex < bank.length - 1) {
      qIndex += 1;
      renderQuestion();
    } else {
      showResult();
    }
  });
  document.getElementById('quiz-retake')?.addEventListener('click', () => resetQuiz(currentTrack));

  // =========================================================================
  // 2. SUBJECT TABS & TOPIC ACCORDIONS + SAMPLE PREVIEW DIALOG
  // =========================================================================
  const tabsContainer = document.getElementById('subject-tabs');
  const panelContainer = document.getElementById('subject-panel');
  const courses = cfg.courses || [];
  let activeCourseIndex = 0;

  const sampleDialog = document.getElementById('sample-dialog');
  const sampleBadge = document.getElementById('sample-dialog-badge');
  const sampleTitle = document.getElementById('sample-dialog-title');
  const sampleCourse = document.getElementById('sample-dialog-course');
  const sampleBody = document.getElementById('sample-dialog-body');

  function openSampleModal(sampleId) {
    const sample = cfg.samples?.[sampleId];
    if (!sample || !sampleDialog) return;
    sampleBadge.textContent = sample.badge;
    sampleTitle.textContent = sample.title;
    sampleCourse.textContent = sample.course;
    sampleBody.innerHTML = sample.bodyHtml;
    sampleDialog.showModal();
  }

  document.getElementById('sample-dialog-close')?.addEventListener('click', () => sampleDialog.close());
  document.getElementById('sample-dialog-dismiss')?.addEventListener('click', () => sampleDialog.close());
  document.getElementById('sample-dialog-enrol')?.addEventListener('click', () => sampleDialog.close());
  sampleDialog?.addEventListener('click', (event) => {
    if (event.target === sampleDialog) sampleDialog.close();
  });

  function renderTabs() {
    if (!tabsContainer || !courses.length) return;
    tabsContainer.innerHTML = courses
      .map((course, idx) => `
        <button
          id="tab-${course.id}"
          class="subject-tab"
          type="button"
          role="tab"
          aria-selected="${idx === activeCourseIndex}"
          aria-controls="subject-panel"
          tabindex="${idx === activeCourseIndex ? '0' : '-1'}"
          data-idx="${idx}"
        >${course.tabLabel}</button>
      `)
      .join('');

    const tabButtons = Array.from(tabsContainer.querySelectorAll('[role="tab"]'));
    tabButtons.forEach((tab) => {
      tab.addEventListener('click', () => {
        activeCourseIndex = Number(tab.dataset.idx);
        renderTabs();
        renderCoursePanel();
      });
      tab.addEventListener('keydown', (e) => {
        let nextIdx = activeCourseIndex;
        if (e.key === 'ArrowRight') nextIdx = (activeCourseIndex + 1) % courses.length;
        else if (e.key === 'ArrowLeft') nextIdx = (activeCourseIndex - 1 + courses.length) % courses.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = courses.length - 1;
        else return;

        e.preventDefault();
        activeCourseIndex = nextIdx;
        renderTabs();
        renderCoursePanel();
        tabsContainer.querySelector(`[data-idx="${nextIdx}"]`)?.focus();
      });
    });
  }

  function renderCoursePanel() {
    if (!panelContainer || !courses.length) return;
    const course = courses[activeCourseIndex];
    const classroomUrl = cfg.classroom?.courses?.[course.classroomKey] || cfg.classroom?.portalUrl || 'https://classroom.google.com/';
    panelContainer.setAttribute('aria-labelledby', `tab-${course.id}`);

    panelContainer.innerHTML = `
      <div class="course-header">
        <div>
          <span class="course-board">${course.board}</span>
          <h3>${course.title}</h3>
          <p>${course.summary}</p>
        </div>
        <a class="button button-outline" href="${classroomUrl}" target="_blank" rel="noopener noreferrer">Open Google Classroom</a>
      </div>
      <div class="topic-list">
        ${course.topics
          .map((topic, tIdx) => `
            <details class="topic-item"${tIdx === 0 ? ' open' : ''}>
              <summary>
                <span class="topic-summary-left">
                  <span class="topic-code">${topic.code}</span>
                  <span>${topic.title}</span>
                </span>
                <span class="topic-level">${topic.level}</span>
              </summary>
              <div class="topic-body">
                <p class="topic-desc">${topic.description}</p>
                <div class="resource-grid">
                  ${topic.resources
                    .map((res) => {
                      const isFree = res.access === 'free' && res.sampleId;
                      return `
                        <div class="resource-card">
                          <div class="resource-meta">
                            <small>${res.type}</small>
                            <strong>${res.label}</strong>
                          </div>
                          ${
                            isFree
                              ? `<button class="resource-btn free" type="button" data-sample="${res.sampleId}">Free Sample</button>`
                              : `<a class="resource-btn locked" href="#pricing">Google Classroom</a>`
                          }
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            </details>
          `)
          .join('')}
      </div>
    `;

    panelContainer.querySelectorAll('[data-sample]').forEach((btn) => {
      btn.addEventListener('click', () => openSampleModal(btn.dataset.sample));
    });
  }

  // =========================================================================
  // 3. DUAL-CURRENCY PRICING (LKR / USD)
  // =========================================================================
  let activeCurrency = 'LKR';
  const pricingGrid = document.getElementById('pricing-grid');
  const currencyBtns = document.querySelectorAll('.curr-btn');

  function renderPricing() {
    if (!pricingGrid || !cfg.pricing) return;
    pricingGrid.innerHTML = cfg.pricing
      .map((tier) => {
        const isLkr = activeCurrency === 'LKR';
        const price = isLkr ? tier.lkrPrice : tier.usdPrice;
        const note = isLkr ? tier.lkrNote : tier.usdNote;
        const rawUrl = isLkr ? tier.checkoutUrlLkr : tier.checkoutUrlUsd;
        const fallbackMsg = `Hello Pramuditha, I would like to enrol in "${tier.name}" (${price}) for Google Classroom access. My Google email is: `;
        const href = rawUrl || `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(fallbackMsg)}`;
        const isExternal = href.startsWith('http');

        return `
          <article class="price-card${tier.highlighted ? ' featured' : ''}">
            <span class="price-badge">${tier.badge}</span>
            <h3>${tier.name}</h3>
            <div class="price-amount">${price}</div>
            <div class="price-cadence">${tier.cadence}</div>
            <p class="price-desc">${tier.description}</p>
            <ul class="price-features">
              ${tier.features.map((f) => `<li>${f}</li>`).join('')}
            </ul>
            <p class="price-note">${note}</p>
            <a
              class="button ${tier.highlighted ? 'button-primary' : 'button-outline'}"
              href="${href}"
              ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}
            >${tier.ctaLabel}</a>
          </article>
        `;
      })
      .join('');
  }

  currencyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCurrency = btn.dataset.currency;
      currencyBtns.forEach((b) => {
        const active = b.dataset.currency === activeCurrency;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderPricing();
    });
  });

  // Initialise all modules
  resetQuiz('maths');
  renderTabs();
  renderCoursePanel();
  renderPricing();
})();
