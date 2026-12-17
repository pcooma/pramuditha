'use strict';

/**
 * Centralised configuration for pcooma.com/learning/
 * Edit prices, checkout links, and Google Classroom URLs here without touching HTML.
 */
window.LEARNING_CONFIG = {
  contact: {
    whatsappNumber: '94777728081',
    email: 'p.cooma@gmail.com'
  },

  classroom: {
    portalUrl: 'https://classroom.google.com/',
    courses: {
      edexcelMaths: 'https://classroom.google.com/',
      cambridgeMaths: 'https://classroom.google.com/',
      edexcelPhysics: 'https://classroom.google.com/',
      cambridgePhysics: 'https://classroom.google.com/'
    }
  },

  // Indicative placeholder prices — update amounts and checkout URLs before launch.
  // Leaving checkoutUrl empty automatically routes the button to a pre-filled WhatsApp enrolment message.
  pricing: [
    {
      id: 'starter',
      name: 'Diagnostic & Free Samples',
      badge: 'Free Entry',
      lkrPrice: 'LKR 0',
      usdPrice: '$0',
      cadence: 'Instant access',
      description: 'Identify your current level and experience Guided Discovery notes before committing.',
      features: [
        '6-question Maths & Physics Diagnostic Self-Test',
        'Personalised Bloom’s level recommendation',
        'Free sample Short Notes, Mind Maps & Worked Past Papers',
        'Direct level summary via WhatsApp or Email'
      ],
      lkrNote: 'No payment required.',
      usdNote: 'No payment required.',
      checkoutUrlLkr: '#self-test',
      checkoutUrlUsd: '#self-test',
      ctaLabel: 'Start Free Diagnostic',
      highlighted: false
    },
    {
      id: 'topicPack',
      name: 'Single-Subject Classroom Pass',
      badge: 'Most Popular',
      lkrPrice: 'LKR 7,500',
      usdPrice: '$29',
      cadence: 'Indicative one-time pass per subject',
      description: 'Full Google Classroom access to one exam track with topic-wise notes, mind maps, and classified papers.',
      features: [
        'Complete Guided Discovery Short Notes (all core topics)',
        'Visual Mind Maps for rapid formula & concept recall',
        'Topic-Classified Past Papers with examiner mark schemes',
        'Bloom’s-tiered Revision Papers & auto-graded Classroom quizzes'
      ],
      lkrNote: 'Pay via Sri Lankan Bank Transfer, PayHere, or WhatsApp verification.',
      usdNote: 'Pay internationally by card via Lemon Squeezy or Gumroad.',
      checkoutUrlLkr: '',
      checkoutUrlUsd: '',
      ctaLabel: 'Enrol in Subject Pass',
      highlighted: true
    },
    {
      id: 'mastery',
      name: 'Full Mastery + Marked Scripts',
      badge: 'Guided Support',
      lkrPrice: 'LKR 12,500',
      usdPrice: '$49',
      cadence: 'Indicative monthly mentorship',
      description: 'Combines full Google Classroom self-study access with marked revision scripts and targeted feedback.',
      features: [
        'Everything in the Single-Subject Classroom Pass',
        'Monthly marked revision papers with line-by-line feedback',
        'Progressive gap-closing study plan based on your diagnostic',
        'Priority Q&A support inside Google Classroom & WhatsApp'
      ],
      lkrNote: 'Sri Lankan Bank Transfer / PayHere (customisable per exam sitting).',
      usdNote: 'International card subscription via Lemon Squeezy / Gumroad.',
      checkoutUrlLkr: '',
      checkoutUrlUsd: '',
      ctaLabel: 'Apply for Guided Mastery',
      highlighted: false
    }
  ],

  courses: [
    {
      id: 'edexcel-maths',
      tabLabel: 'Edexcel Maths',
      title: 'Edexcel International AS / A-Level & IGCSE Mathematics',
      board: 'Pearson Edexcel',
      classroomKey: 'edexcelMaths',
      summary: 'Structured around Pure Mathematics, Mechanics, and Statistics with Guided Discovery derivations and exam-board mark scheme alignment.',
      topics: [
        {
          id: 'edexcel-maths-alg',
          code: 'Topic 01',
          title: 'Algebra, Indices, Surds & Quadratics',
          level: 'Foundation -> Analysis',
          description: 'Derive index laws from first principles, master discriminant conditions, and solve disguised quadratic equations.',
          resources: [
            { type: 'Short Notes', label: 'Guided Discovery: Discriminant & Roots', access: 'free', sampleId: 'sample-discriminant' },
            { type: 'Mind Map', label: 'Quadratic Forms & Transformations Map', access: 'free', sampleId: 'sample-mindmap-quadratics' },
            { type: 'Past Papers', label: 'Edexcel Classified Pack (2018–2025) + MS', access: 'classroom' },
            { type: 'Revision Papers', label: 'Bloom’s Tiered Drill Set A & B', access: 'classroom' }
          ]
        },
        {
          id: 'edexcel-maths-calc',
          code: 'Topic 02',
          title: 'Differentiation & Optimisation',
          level: 'Application -> Synthesis',
          description: 'Move from gradient limits to stationary points, second-derivative classification, and real-world optimisation.',
          resources: [
            { type: 'Short Notes', label: 'First Principles to Turning Points', access: 'classroom' },
            { type: 'Mind Map', label: 'Calculus Decision Tree', access: 'classroom' },
            { type: 'Past Papers', label: 'Edexcel P1/P2 Optimisation Questions', access: 'free', sampleId: 'sample-optimisation' },
            { type: 'Revision Papers', label: 'Progressive Mastery Test (Timed 45 min)', access: 'classroom' }
          ]
        },
        {
          id: 'edexcel-maths-trig',
          code: 'Topic 03',
          title: 'Trigonometric Identities & Equations',
          level: 'Application -> Analysis',
          description: 'Visualise unit-circle symmetries, prove identities systematically, and avoid lost roots in interval equations.',
          resources: [
            { type: 'Short Notes', label: 'Unit Circle & CAST Discovery Guide', access: 'classroom' },
            { type: 'Mind Map', label: 'Trig Identities & Double-Angle Web', access: 'classroom' },
            { type: 'Past Papers', label: 'Classified Trig Proofs + Mark Schemes', access: 'classroom' },
            { type: 'Revision Papers', label: 'Mixed Interval & Proof Assessment', access: 'classroom' }
          ]
        },
        {
          id: 'edexcel-maths-mech',
          code: 'Topic 04',
          title: 'Kinematics & Forces (Mechanics)',
          level: 'Core -> Exam Synthesis',
          description: 'Connect velocity-time graphs to suvat equations and resolve forces cleanly on inclined planes.',
          resources: [
            { type: 'Short Notes', label: 'Free-Body Diagrams & Resolving Forces', access: 'classroom' },
            { type: 'Mind Map', label: 'Mechanics Equations & Assumptions Map', access: 'classroom' },
            { type: 'Past Papers', label: 'M1 Connected Particles Pack + MS', access: 'classroom' },
            { type: 'Revision Papers', label: 'Exam-Condition Mechanics Paper', access: 'classroom' }
          ]
        }
      ]
    },
    {
      id: 'cambridge-maths',
      tabLabel: 'Cambridge Maths',
      title: 'Cambridge CAIE IGCSE & AS/A-Level Mathematics (9709 / 0580)',
      board: 'Cambridge Assessment (CAIE)',
      classroomKey: 'cambridgeMaths',
      summary: 'Built for CAIE Pure, Probability & Statistics, and Mechanics with strict attention to exact-value working and multi-step proofs.',
      topics: [
        {
          id: 'caie-maths-func',
          code: 'Topic 01',
          title: 'Functions, Domain, Range & Inverses',
          level: 'Foundation -> Application',
          description: 'Understand one-to-one conditions, composite mappings, and graphical reflection across y = x.',
          resources: [
            { type: 'Short Notes', label: 'Guided Discovery: Why Inverses Need 1-to-1', access: 'free', sampleId: 'sample-functions' },
            { type: 'Mind Map', label: 'Functions & Graph Transformations Map', access: 'classroom' },
            { type: 'Past Papers', label: 'CAIE 9709 Paper 1 Functions Pack', access: 'classroom' },
            { type: 'Revision Papers', label: 'Bloom’s Progressive Functions Quiz', access: 'classroom' }
          ]
        },
        {
          id: 'caie-maths-int',
          code: 'Topic 02',
          title: 'Integration, Area & Volumes of Revolution',
          level: 'Application -> Analysis',
          description: 'Build intuition from Riemann sums to improper integrals and axis-rotation volumes.',
          resources: [
            { type: 'Short Notes', label: 'Reversing Differentiation & Area Traps', access: 'classroom' },
            { type: 'Mind Map', label: 'Integration Methods & Substitution Map', access: 'classroom' },
            { type: 'Past Papers', label: 'CAIE Classified Integration + MS', access: 'classroom' },
            { type: 'Revision Papers', label: 'Timed Area & Volume Challenge', access: 'classroom' }
          ]
        },
        {
          id: 'caie-maths-prob',
          code: 'Topic 03',
          title: 'Probability, Permutations & Normal Distribution',
          level: 'Core -> Analysis',
          description: 'Eliminate counting errors using structured tree diagrams, conditional probability, and z-score standardisation.',
          resources: [
            { type: 'Short Notes', label: 'Conditional Probability & Tree Logic', access: 'classroom' },
            { type: 'Mind Map', label: 'Distributions Selector (Binomial vs Normal)', access: 'free', sampleId: 'sample-stats-map' },
            { type: 'Past Papers', label: 'CAIE S1 Classified Pack + MS', access: 'classroom' },
            { type: 'Revision Papers', label: 'Statistics Diagnostic & Exam Drill', access: 'classroom' }
          ]
        },
        {
          id: 'caie-maths-vec',
          code: 'Topic 04',
          title: 'Vectors, Complex Numbers & Differential Equations',
          level: 'Analysis -> Synthesis',
          description: 'Master scalar products, Argand diagrams, and separating variables in Paper 3.',
          resources: [
            { type: 'Short Notes', label: '3D Vector Lines & Intersection Geometry', access: 'classroom' },
            { type: 'Mind Map', label: 'Paper 3 Pure Synthesis Map', access: 'classroom' },
            { type: 'Past Papers', label: 'CAIE Paper 3 High-Mark Questions', access: 'classroom' },
            { type: 'Revision Papers', label: 'Full P3 Mastery Mock', access: 'classroom' }
          ]
        }
      ]
    },
    {
      id: 'edexcel-physics',
      tabLabel: 'Edexcel Physics',
      title: 'Edexcel International AS / A-Level & IGCSE Physics',
      board: 'Pearson Edexcel',
      classroomKey: 'edexcelPhysics',
      summary: 'Connect physical intuition, mathematical derivations, and Edexcel Core Practical experimental evaluation.',
      topics: [
        {
          id: 'edexcel-phys-mech',
          code: 'Topic 01',
          title: 'Mechanics, Momentum & Energy Conservation',
          level: 'Foundation -> Application',
          description: 'Resolve vector components, apply impulse-momentum conservation, and evaluate elastic vs inelastic collisions.',
          resources: [
            { type: 'Short Notes', label: 'Guided Discovery: Impulse & Momentum', access: 'free', sampleId: 'sample-momentum' },
            { type: 'Mind Map', label: 'Mechanics Conservation Laws Map', access: 'classroom' },
            { type: 'Past Papers', label: 'Edexcel Unit 1 Mechanics Pack + MS', access: 'classroom' },
            { type: 'Revision Papers', label: 'Bloom’s Tiered Mechanics Paper', access: 'classroom' }
          ]
        },
        {
          id: 'edexcel-phys-elec',
          code: 'Topic 02',
          title: 'DC Circuits, EMF & Internal Resistance',
          level: 'Application -> Analysis',
          description: 'Analyse potential dividers, terminal p.d. graphs, and thermistor/LDR sensor circuits.',
          resources: [
            { type: 'Short Notes', label: 'EMF vs Terminal PD Explained', access: 'classroom' },
            { type: 'Mind Map', label: 'Circuit Analysis & Sensor Logic Map', access: 'free', sampleId: 'sample-circuits-map' },
            { type: 'Past Papers', label: 'Edexcel Unit 2 Electricity + MS', access: 'classroom' },
            { type: 'Revision Papers', label: 'Circuit Troubleshooting & Graph Test', access: 'classroom' }
          ]
        },
        {
          id: 'edexcel-phys-wave',
          code: 'Topic 03',
          title: 'Waves, Diffraction & Quantum Photoelectric Effect',
          level: 'Application -> Synthesis',
          description: 'Contrast wave superposition with photon energy thresholds and stopping-potential experiments.',
          resources: [
            { type: 'Short Notes', label: 'Why Wave Theory Failed Photoelectricity', access: 'classroom' },
            { type: 'Mind Map', label: 'Wave-Particle Duality Synthesis', access: 'classroom' },
            { type: 'Past Papers', label: 'Classified Waves & Quantum Pack', access: 'classroom' },
            { type: 'Revision Papers', label: '6-Mark Extended Response Drill', access: 'classroom' }
          ]
        },
        {
          id: 'edexcel-phys-prac',
          code: 'Topic 04',
          title: 'Uncertainties & Core Practical Skills (Unit 3 / 6)',
          level: 'Analysis -> Evaluation',
          description: 'Calculate percentage uncertainties, design valid apparatus, and critique experimental limitations.',
          resources: [
            { type: 'Short Notes', label: 'Gradient Error Bars & Uncertainty Rules', access: 'classroom' },
            { type: 'Mind Map', label: 'Experimental Design Checklist Map', access: 'classroom' },
            { type: 'Past Papers', label: 'Edexcel Unit 3 & Unit 6 Practical Pack', access: 'classroom' },
            { type: 'Revision Papers', label: 'Practical Planning Timed Paper', access: 'classroom' }
          ]
        }
      ]
    },
    {
      id: 'cambridge-physics',
      tabLabel: 'Cambridge Physics',
      title: 'Cambridge CAIE IGCSE & AS/A-Level Physics (9702 / 0625)',
      board: 'Cambridge Assessment (CAIE)',
      classroomKey: 'cambridgePhysics',
      summary: 'Targeted preparation for CAIE Paper 1 MCQs, Paper 2/4 structured derivations, and Paper 3/5 planning & error analysis.',
      topics: [
        {
          id: 'caie-phys-units',
          code: 'Topic 01',
          title: 'Physical Quantities, Units & Measurement Errors',
          level: 'Foundation -> Application',
          description: 'Check equation homogeneity using SI base units and distinguish precision from accuracy.',
          resources: [
            { type: 'Short Notes', label: 'Guided Discovery: SI Base Unit Homogeneity', access: 'free', sampleId: 'sample-si-units' },
            { type: 'Mind Map', label: 'Scalars, Vectors & Uncertainties Map', access: 'classroom' },
            { type: 'Past Papers', label: 'CAIE 9702 Paper 1 & 2 Topic Pack', access: 'classroom' },
            { type: 'Revision Papers', label: 'MCQ Trap-Breaker Drill Set', access: 'classroom' }
          ]
        },
        {
          id: 'caie-phys-fields',
          code: 'Topic 02',
          title: 'Gravitational, Electric & Magnetic Fields',
          level: 'Analysis -> Synthesis',
          description: 'Compare inverse-square field strengths, equipotential surfaces, and electromagnetic induction.',
          resources: [
            { type: 'Short Notes', label: 'Unified View: G-Fields vs E-Fields', access: 'classroom' },
            { type: 'Mind Map', label: 'Fields Formulae & Analogies Map', access: 'free', sampleId: 'sample-fields-map' },
            { type: 'Past Papers', label: 'CAIE Paper 4 Fields Questions + MS', access: 'classroom' },
            { type: 'Revision Papers', label: 'A-Level Fields Synthesis Test', access: 'classroom' }
          ]
        },
        {
          id: 'caie-phys-therm',
          code: 'Topic 03',
          title: 'Thermal Physics, Ideal Gases & Oscillations',
          level: 'Application -> Analysis',
          description: 'Link kinetic theory assumptions to pV = NkT, first law of thermodynamics, and SHM phase.',
          resources: [
            { type: 'Short Notes', label: 'Kinetic Theory & First Law Signs', access: 'classroom' },
            { type: 'Mind Map', label: 'SHM & Thermal Processes Map', access: 'classroom' },
            { type: 'Past Papers', label: 'CAIE Classified Thermal & SHM Pack', access: 'classroom' },
            { type: 'Revision Papers', label: 'Structured Derivation Practice', access: 'classroom' }
          ]
        },
        {
          id: 'caie-phys-nuc',
          code: 'Topic 04',
          title: 'Nuclear, Quantum & Medical Imaging (Paper 4)',
          level: 'Core -> Synthesis',
          description: 'Master mass defect, binding energy curves, radioactive decay laws, and ultrasound/X-ray attenuation.',
          resources: [
            { type: 'Short Notes', label: 'Mass-Energy Equivalence & Decay Curves', access: 'classroom' },
            { type: 'Mind Map', label: 'Nuclear & Medical Physics Map', access: 'classroom' },
            { type: 'Past Papers', label: 'CAIE Paper 4 Nuclear Pack + MS', access: 'classroom' },
            { type: 'Revision Papers', label: 'Paper 5 Planning & Evaluation Mock', access: 'classroom' }
          ]
        }
      ]
    }
  ],

  samples: {
    'sample-discriminant': {
      badge: 'Free Sample · Short Note (Guided Discovery)',
      title: 'Quadratic Discriminant & Root Nature',
      course: 'Edexcel Mathematics · Topic 01',
      bodyHtml: `
        <p><strong>1. Guided Discovery Prompt:</strong> Before memorising the table, look at the quadratic formula: <code>x = (-b ± √(b² - 4ac)) / 2a</code>. Which single expression inside the square root decides whether real solutions exist?</p>
        <p><strong>2. Progressive Build-Up:</strong></p>
        <ul>
          <li>If <code>b² - 4ac &gt; 0</code>: the square root is a positive real number, giving <strong>two distinct real roots</strong> (curve crosses the x-axis twice).</li>
          <li>If <code>b² - 4ac = 0</code>: the <code>± 0</code> collapses to one value, giving <strong>one repeated real root</strong> (curve is tangent to the x-axis).</li>
          <li>If <code>b² - 4ac &lt; 0</code>: no real square root exists, giving <strong>no real roots</strong> (curve stays strictly above or below the x-axis).</li>
        </ul>
        <p><strong>3. Bloom’s Check (Analysis):</strong> For <code>kx² + 6x + k = 0</code> to have two distinct real roots, <code>36 - 4k² &gt; 0</code>, so <code>k² &lt; 9</code>, giving <code>-3 &lt; k &lt; 3</code> (with <code>k ≠ 0</code> for a quadratic).</p>
      `
    },
    'sample-mindmap-quadratics': {
      badge: 'Free Sample · Visual Mind Map',
      title: 'Quadratic Forms & Transformations Map',
      course: 'Edexcel Mathematics · Topic 01',
      bodyHtml: `
        <p><strong>Central Concept:</strong> Every quadratic <code>ax² + bx + c</code> carries three complementary views:</p>
        <ul>
          <li><strong>Standard Form (ax² + bx + c):</strong> Gives y-intercept <code>(0, c)</code> and discriminant <code>b² - 4ac</code> immediately.</li>
          <li><strong>Completed Square (a(x + p)² + q):</strong> Reveals vertex <code>(-p, q)</code>, line of symmetry <code>x = -p</code>, and minimum/maximum value.</li>
          <li><strong>Factored Form (a(x - α)(x - β)):</strong> Reveals x-intercepts <code>α, β</code> and root sum/product relationships.</li>
        </ul>
        <p><em>Inside Google Classroom, this map is provided as a high-resolution printable A4 diagram alongside 12 worked transition drills.</em></p>
      `
    },
    'sample-optimisation': {
      badge: 'Free Sample · Past Paper Question + Worked Solution',
      title: 'Maximising Enclosed Area (Bloom’s L4)',
      course: 'Edexcel Mathematics · Topic 02',
      bodyHtml: `
        <p><strong>Question:</strong> A rectangular enclosure uses <code>40 m</code> of fencing along three sides, with an existing brick wall forming the fourth side. Find the maximum possible area.</p>
        <p><strong>Step 1 (Model):</strong> Let width = <code>x</code> and length = <code>40 - 2x</code>. Area <code>A(x) = x(40 - 2x) = 40x - 2x²</code>.</p>
        <p><strong>Step 2 (Differentiate):</strong> <code>dA/dx = 40 - 4x = 0</code> gives <code>x = 10 m</code>.</p>
        <p><strong>Step 3 (Verify Maximum):</strong> <code>d²A/dx² = -4 &lt; 0</code>, confirming a maximum. Thus <code>A_max = 10(20) = 200 m²</code>.</p>
      `
    },
    'sample-functions': {
      badge: 'Free Sample · Short Note (Guided Discovery)',
      title: 'Why an Inverse Function Requires a One-to-One Mapping',
      course: 'Cambridge Mathematics · Topic 01',
      bodyHtml: `
        <p><strong>Discovery Question:</strong> Consider <code>f(x) = x²</code> for all real <code>x</code>. Both <code>f(2)</code> and <code>f(-2)</code> output <code>4</code>. If you try to reverse the arrow from <code>4</code>, which single output should <code>f⁻¹(4)</code> return?</p>
        <p>Because a function must map each input to <strong>at most one</strong> output, <code>f(x) = x²</code> has no inverse unless its domain is restricted (for example, <code>x ≥ 0</code>) so that it becomes <strong>one-to-one</strong>.</p>
        <p><strong>Exam Rule (CAIE 9709):</strong> Always state the domain of <code>f⁻¹(x)</code>—it equals the <strong>range</strong> of <code>f(x)</code>.</p>
      `
    },
    'sample-stats-map': {
      badge: 'Free Sample · Visual Mind Map',
      title: 'Choosing Between Binomial, Poisson & Normal Models',
      course: 'Cambridge Mathematics · Topic 03',
      bodyHtml: `
        <p><strong>Decision Branch 1 (Discrete Counts, Fixed Trials n, Constant p):</strong> Use <code>X ~ B(n, p)</code>.</p>
        <p><strong>Decision Branch 2 (Continuous Measurement, Bell-Shaped):</strong> Use <code>X ~ N(μ, σ²)</code> and standardise via <code>Z = (X - μ) / σ</code>.</p>
        <p><strong>Approximation Bridge:</strong> When <code>n</code> is large and <code>np &gt; 5, nq &gt; 5</code>, approximate <code>B(n, p)</code> with <code>N(np, npq)</code>—remembering the <strong>continuity correction (±0.5)</strong>.</p>
      `
    },
    'sample-momentum': {
      badge: 'Free Sample · Short Note (Guided Discovery)',
      title: 'Impulse, Force-Time Graphs & Momentum Conservation',
      course: 'Edexcel Physics · Topic 01',
      bodyHtml: `
        <p><strong>Discovery Link:</strong> From Newton’s Second Law, <code>F = Δp / Δt</code>. Rearranging gives <code>FΔt = Δp</code> (Impulse = Change in Momentum).</p>
        <p><strong>Why Crumple Zones Work:</strong> In a collision, total <code>Δp</code> is fixed by the car’s mass and speed. Increasing impact duration <code>Δt</code> reduces the average force <code>F</code> experienced by passengers.</p>
        <p><strong>Exam Graph Rule:</strong> The <strong>area under a Force–Time graph</strong> equals the impulse (<code>Δp</code>).</p>
      `
    },
    'sample-circuits-map': {
      badge: 'Free Sample · Visual Mind Map',
      title: 'EMF, Internal Resistance & Potential Dividers',
      course: 'Edexcel Physics · Topic 02',
      bodyHtml: `
        <p><strong>Core Equation:</strong> <code>ε = V + Ir</code>, rearranged for straight-line graphing as <code>V = -rI + ε</code>.</p>
        <ul>
          <li><strong>y-intercept</strong> of <code>V</code> vs <code>I</code> graph = <code>ε</code> (EMF).</li>
          <li><strong>Gradient</strong> = <code>-r</code> (negative internal resistance).</li>
          <li><strong>Potential Divider Rule:</strong> <code>V_out = V_in × R₂ / (R₁ + R₂)</code>—ideal for LDR and NTC thermistor sensing circuits.</li>
        </ul>
      `
    },
    'sample-si-units': {
      badge: 'Free Sample · Short Note (Guided Discovery)',
      title: 'Checking Physical Equations via SI Base Units',
      course: 'Cambridge Physics · Topic 01',
      bodyHtml: `
        <p><strong>Rule:</strong> Every term added or equated in a valid physics equation must share identical SI base units.</p>
        <p><strong>Worked Check:</strong> Verify <code>E_k = ½mv²</code> vs <code>F = mv²/r</code>:</p>
        <ul>
          <li>Energy (Joule): <code>N·m = (kg·m·s⁻²)·m = kg·m²·s⁻²</code>.</li>
          <li><code>½mv²</code>: <code>kg · (m·s⁻¹)² = kg·m²·s⁻²</code> (homogeneous).</li>
          <li><code>mv²/r</code>: <code>kg·m²·s⁻² / m = kg·m·s⁻²</code> = Newton (Force, homogeneous).</li>
        </ul>
      `
    },
    'sample-fields-map': {
      badge: 'Free Sample · Visual Mind Map',
      title: 'Unified Comparison: Gravitational vs Electric Fields',
      course: 'Cambridge Physics · Topic 02',
      bodyHtml: `
        <p><strong>Force Law:</strong> Gravitational <code>F = GMm/r²</code> (always attractive) vs Electric <code>F = Qq/(4πε₀r²)</code> (attractive or repulsive).</p>
        <p><strong>Field Strength:</strong> <code>g = F/m</code> (N kg⁻¹) vs <code>E = F/q</code> (N C⁻¹ or V m⁻¹).</p>
        <p><strong>Potential:</strong> <code>φ = -GM/r</code> (always negative, zero at infinity) vs <code>V = Q/(4πε₀r)</code> (sign matches source charge <code>Q</code>).</p>
      `
    }
  }
};
