/* =========================================================
 * 1. WEB AUDIO API SYNTHESIZER (Tanpa File Eksternal)
 * ========================================================= */
const SoundFX = (() => {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, type, duration, gainVal = 0.12, delay = 0) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    isMuted() {
      return muted;
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    click() {
      playTone(520, 'sine', 0.06, 0.08);
    },
    attack() {
      playTone(220, 'triangle', 0.12, 0.14, 0);
      playTone(340, 'sawtooth', 0.1, 0.08, 0.05);
    },
    shatter() {
      playTone(660, 'sine', 0.14, 0.12, 0.04);
      playTone(880, 'triangle', 0.16, 0.12, 0.1);
      playTone(1174, 'sine', 0.22, 0.1, 0.16);
    },
    critical() {
      playTone(784, 'triangle', 0.12, 0.13, 0.04);
      playTone(1046, 'sine', 0.14, 0.13, 0.11);
      playTone(1318, 'sine', 0.24, 0.12, 0.18);
    },
    wrong() {
      playTone(170, 'sawtooth', 0.16, 0.12, 0);
      playTone(130, 'sawtooth', 0.22, 0.12, 0.1);
    },
    monsterAttack() {
      playTone(150, 'square', 0.12, 0.09, 0.04);
      playTone(105, 'sawtooth', 0.18, 0.11, 0.12);
    },
    hint() {
      playTone(587, 'sine', 0.12, 0.1, 0);
      playTone(880, 'sine', 0.18, 0.1, 0.08);
    },
    stageClear() {
      [523, 659, 784].forEach((n, i) => playTone(n, 'triangle', 0.2, 0.12, i * 0.09));
    },
    win() {
      [523, 659, 784, 1046].forEach((n, i) => playTone(n, 'triangle', 0.24, 0.12, i * 0.1));
    },
    lose() {
      [330, 293, 246, 196].forEach((n, i) => playTone(n, 'sawtooth', 0.22, 0.1, i * 0.12));
    }
  };
})();

/* =========================================================
 * 2. ASET SVG 6 MONSTER (Self-Contained)
 * ========================================================= */
const MONSTER_SVGS = {
  slime: `
    <svg viewBox="0 0 100 100" class="w-full h-full anim-slime drop-shadow-[0_6px_12px_rgba(16,185,129,0.3)]">
      <defs>
        <linearGradient id="slimeG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#34d399"/>
          <stop offset="100%" stop-color="#059669"/>
        </linearGradient>
      </defs>
      <path d="M16 74 C16 40 30 22 50 22 C70 22 84 40 84 74 C84 84 74 88 50 88 C26 88 16 84 16 74 Z" fill="url(#slimeG)" stroke="#a7f3d0" stroke-width="2.5"/>
      <ellipse cx="36" cy="40" rx="8" ry="4" fill="rgba(255,255,255,0.4)" transform="rotate(-20 36 40)"/>
      <circle cx="38" cy="58" r="4.5" fill="#064e3b"/>
      <circle cx="62" cy="58" r="4.5" fill="#064e3b"/>
      <circle cx="39.5" cy="56.5" r="1.5" fill="#fff"/>
      <circle cx="63.5" cy="56.5" r="1.5" fill="#fff"/>
      <path d="M44 68 Q50 73 56 68" stroke="#064e3b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    </svg>`,
  bat: `
    <svg viewBox="0 0 100 100" class="w-full h-full anim-bat drop-shadow-[0_6px_12px_rgba(56,189,248,0.32)]">
      <path d="M8 46 Q20 26 36 44 Q28 56 18 62 Q14 52 8 46 Z" fill="#0e7490" stroke="#67e8f9" stroke-width="2"/>
      <path d="M92 46 Q80 26 64 44 Q72 56 82 62 Q86 52 92 46 Z" fill="#0e7490" stroke="#67e8f9" stroke-width="2"/>
      <polygon points="36,34 42,18 48,34" fill="#155e75" stroke="#67e8f9" stroke-width="1.8"/>
      <polygon points="64,34 58,18 52,34" fill="#155e75" stroke="#67e8f9" stroke-width="1.8"/>
      <circle cx="50" cy="50" r="20" fill="#164e63" stroke="#67e8f9" stroke-width="2.5"/>
      <circle cx="42" cy="48" r="4" fill="#fde047"/>
      <circle cx="58" cy="48" r="4" fill="#fde047"/>
      <circle cx="42" cy="48" r="1.7" fill="#0f172a"/>
      <circle cx="58" cy="48" r="1.7" fill="#0f172a"/>
      <path d="M43 58 Q50 62 57 58" stroke="#e0f2fe" stroke-width="2" fill="none"/>
      <polygon points="45,58 48,58 46.5,63" fill="#fff"/>
      <polygon points="52,58 55,58 53.5,63" fill="#fff"/>
    </svg>`,
  goblin: `
    <svg viewBox="0 0 100 100" class="w-full h-full anim-idle drop-shadow-[0_6px_12px_rgba(245,158,11,0.3)]">
      <polygon points="10,40 30,36 28,50" fill="#65a30d"/>
      <polygon points="90,40 70,36 72,50" fill="#65a30d"/>
      <rect x="32" y="58" width="36" height="28" rx="8" fill="#78350f" stroke="#d97706" stroke-width="2"/>
      <circle cx="50" cy="42" r="21" fill="#84cc16" stroke="#bef264" stroke-width="2"/>
      <path d="M36 36 L45 40 M64 36 L55 40" stroke="#1a2e05" stroke-width="3" stroke-linecap="round"/>
      <circle cx="41" cy="43" r="3.8" fill="#fef08a"/>
      <circle cx="59" cy="43" r="3.8" fill="#fef08a"/>
      <circle cx="41" cy="43" r="1.6" fill="#0f172a"/>
      <circle cx="59" cy="43" r="1.6" fill="#0f172a"/>
      <path d="M40 53 Q50 57 60 53" stroke="#1a2e05" stroke-width="2.5" fill="none"/>
      <polygon points="43,54 46,54 44.5,50" fill="#fff"/>
      <polygon points="54,54 57,54 55.5,50" fill="#fff"/>
    </svg>`,
  knight: `
    <svg viewBox="0 0 100 100" class="w-full h-full anim-idle drop-shadow-[0_6px_14px_rgba(99,102,241,0.35)]">
      <path d="M32 18 L50 8 L68 18 L64 26 H36 Z" fill="#6366f1"/>
      <rect x="28" y="48" width="44" height="36" rx="8" fill="#312e81" stroke="#818cf8" stroke-width="2.5"/>
      <path d="M50 52 V80 M36 64 H64" stroke="#a5b4fc" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="32" y="22" width="36" height="28" rx="7" fill="#475569" stroke="#cbd5e1" stroke-width="2.2"/>
      <rect x="38" y="33" width="24" height="6" rx="2" fill="#0f172a"/>
      <circle cx="44" cy="36" r="2" fill="#38bdf8"/>
      <circle cx="56" cy="36" r="2" fill="#38bdf8"/>
    </svg>`,
  wizard: `
    <svg viewBox="0 0 100 100" class="w-full h-full anim-idle drop-shadow-[0_6px_14px_rgba(168,85,247,0.38)]">
      <polygon points="50,6 24,38 76,38" fill="#6b21a8" stroke="#c084fc" stroke-width="2.2" stroke-linejoin="round"/>
      <ellipse cx="50" cy="38" rx="30" ry="6" fill="#581c87" stroke="#c084fc" stroke-width="2"/>
      <path d="M30 56 L22 86 H78 L70 56 Z" fill="#4c1d95" stroke="#a855f7" stroke-width="2.2"/>
      <circle cx="50" cy="48" r="14" fill="#1e1b4b" stroke="#c084fc" stroke-width="2"/>
      <circle cx="44" cy="48" r="3" fill="#fde047"/>
      <circle cx="56" cy="48" r="3" fill="#fde047"/>
      <circle cx="80" cy="52" r="6" fill="#e879f9" opacity="0.85"/>
    </svg>`,
  golem: `
    <svg viewBox="0 0 100 100" class="w-full h-full anim-idle drop-shadow-[0_6px_16px_rgba(244,63,94,0.35)]">
      <rect x="12" y="34" width="22" height="28" rx="6" fill="#475569" stroke="#94a3b8" stroke-width="2"/>
      <rect x="66" y="34" width="22" height="28" rx="6" fill="#475569" stroke="#94a3b8" stroke-width="2"/>
      <polygon points="28,28 72,28 78,86 22,86" fill="#334155" stroke="#cbd5e1" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="36" y="12" width="28" height="22" rx="5" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="41" y="20" width="6" height="4" rx="1.5" fill="#fb7185"/>
      <rect x="53" y="20" width="6" height="4" rx="1.5" fill="#fb7185"/>
      <polygon points="50,42 60,54 50,66 40,54" fill="#f43f5e" stroke="#fda4af" stroke-width="2"/>
    </svg>`
};

/* =========================================================
 * 3. KONFIGURASI 6 STAGE (2 BAB) & KURIKULUM TERSTRUKTUR
 * ========================================================= */
const STAGES = [
  {
    id: 1,
    chapter: 1,
    chapterName: 'Bab 1: Hutan Dasar',
    name: 'Slime Penjumlahan',
    formulaLabel: 'a ± c = d',
    sprite: 'slime',
    maxHp: 8,
    type: 'addsub',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    intro: 'Mulai pelan-pelan! Pecahkan kotak misteri untuk menyerang Slime.',
    clearSummary: 'Kamu sudah terlatih membalik operasi penjumlahan dan pengurangan pada variabel!'
  },
  {
    id: 2,
    chapter: 1,
    chapterName: 'Bab 1: Hutan Dasar',
    name: 'Kelelawar Pembagian',
    formulaLabel: 'a ÷ k = d',
    sprite: 'bat',
    maxHp: 8,
    type: 'div',
    badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30',
    intro: 'Kelelawar membawa perisai pembagian! Lihat panduan visual di bawah untuk soal pertamamu.',
    clearSummary: 'Keren! Sekarang kamu mantap membalik pembagian menjadi perkalian.'
  },
  {
    id: 3,
    chapter: 1,
    chapterName: 'Bab 1: Hutan Dasar',
    name: 'Goblin Perkalian',
    formulaLabel: 'ka = d',
    sprite: 'goblin',
    maxHp: 8,
    type: 'mul',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
    intro: 'Mini-Boss Bab 1! Perhatikan bagaimana 2a berarti 2 kotak yang sama besar.',
    clearSummary: 'Bab 1 tuntas! Konsep koefisien variabel (seperti 3a, 4n, atau 5x) sudah kamu kuasai.'
  },
  {
    id: 4,
    chapter: 2,
    chapterName: 'Bab 2: Benteng Aljabar',
    name: 'Ksatria Dua Langkah',
    formulaLabel: 'ka ± c = d',
    sprite: 'knight',
    maxHp: 8,
    type: 'linear',
    badgeClass: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/30',
    intro: 'Selamat datang di Bab 2! Ksatria ini memakai perisai 2 langkah—buang angka bebas dulu, lalu bagi!',
    clearSummary: 'Hebat! Persamaan linear dua langkah (tambah maupun kurang) sudah lancar kamu pecahkan.'
  },
  {
    id: 5,
    chapter: 2,
    chapterName: 'Bab 2: Benteng Aljabar',
    name: 'Penyihir Kurung',
    formulaLabel: 'k(a ± c) = d',
    sprite: 'wizard',
    maxHp: 8,
    type: 'paren',
    badgeClass: 'bg-purple-500/20 text-purple-300 border-purple-400/30',
    intro: 'Penyihir mengunci variabel di dalam tanda kurung! Bagi dulu dengan angka di luar kurung.',
    clearSummary: 'Luar biasa! Kamu berhasil menaklukkan persamaan tanda kurung (distributif) dan membedakannya dari linear biasa.'
  },
  {
    id: 6,
    chapter: 2,
    chapterName: 'Bab 2: Benteng Aljabar',
    name: 'Golem Aljabar (Boss)',
    formulaLabel: 'Campuran & px = qx + c',
    sprite: 'golem',
    maxHp: 10,
    type: 'boss',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-400/30',
    intro: 'Final Boss! Tunjukkan penguasaan semua materi di Fase 1, lalu taklukkan Fase 2 di 5 HP terakhirnya.',
    clearSummary: 'Sempurna! Semua materi inti Persamaan Linear Satu Variabel SMP Kelas 7 telah kamu kuasai.'
  }
];

/* Kurikulum terstruktur per stage (1 langkah = 1 HP monster, tidak terpotong critical) */
const STAGE_CURRICULA = {
  addsub: [
    { tutorialKey: 'add_box', phaseLabel: 'Pengenalan Konsep' },
    { tutorialKey: 'add_var', phaseLabel: 'Pengenalan Variabel' },
    { type: 'add', tier: 'easy', varName: 'a', phaseLabel: 'Latihan Tambah' },
    { type: 'add', tier: 'medium', varName: 'a', phaseLabel: 'Latihan Tambah' },
    { tutorialKey: 'sub_var', phaseLabel: 'Pengenalan Kurang' },
    { type: 'sub', tier: 'easy', varName: 'a', phaseLabel: 'Latihan Kurang' },
    { type: 'sub', tier: 'medium', varName: 'n', phaseLabel: 'Variasi Variabel' },
    { type: 'addsub', tier: 'hard', varName: 'a', phaseLabel: 'Uji Akhir Stage' }
  ],
  div: [
    { tutorialKey: 'div_intro', phaseLabel: 'Pengenalan Konsep' },
    { type: 'div', tier: 'easy', varName: 'a', phaseLabel: 'Latihan Inti' },
    { type: 'div', tier: 'easy', varName: 'a', phaseLabel: 'Latihan Inti' },
    { type: 'div', tier: 'medium', varName: 'a', phaseLabel: 'Latihan Inti' },
    { type: 'div', tier: 'medium', varName: 'n', phaseLabel: 'Variasi Variabel' },
    { type: 'div', tier: 'hard', varName: 'a', phaseLabel: 'Tantangan Angka' },
    { type: 'addsub', tier: 'medium', varName: 'n', phaseLabel: 'Review Materi Lalu', isReview: true },
    { type: 'div', tier: 'hard', varName: 'n', phaseLabel: 'Uji Akhir Stage' }
  ],
  mul: [
    { tutorialKey: 'mul_intro', phaseLabel: 'Pengenalan Konsep' },
    { type: 'mul', tier: 'easy', varName: 'a', phaseLabel: 'Latihan Inti' },
    { type: 'mul', tier: 'easy', varName: 'a', phaseLabel: 'Latihan Inti' },
    { type: 'mul', tier: 'medium', varName: 'a', phaseLabel: 'Latihan Inti' },
    { type: 'mul', tier: 'medium', varName: 'n', phaseLabel: 'Variasi Variabel' },
    { type: 'mul', tier: 'hard', varName: 'x', phaseLabel: 'Variasi Variabel' },
    { type: 'div', tier: 'medium', varName: 'a', phaseLabel: 'Review Materi Lalu', isReview: true },
    { type: 'mul', tier: 'hard', varName: 'n', phaseLabel: 'Uji Akhir Stage' }
  ],
  linear: [
    { tutorialKey: 'linear_add_intro', phaseLabel: 'Pengenalan Konsep' },
    { type: 'linear_add', tier: 'easy', varName: 'a', phaseLabel: 'Latihan 2 Langkah (+)' },
    { type: 'linear_add', tier: 'medium', varName: 'a', phaseLabel: 'Latihan 2 Langkah (+)' },
    { tutorialKey: 'linear_sub_intro', phaseLabel: 'Pengenalan Pola (-)' },
    { type: 'linear_sub', tier: 'easy', varName: 'a', phaseLabel: 'Latihan 2 Langkah (-)' },
    { type: 'linear_sub', tier: 'medium', varName: 'n', phaseLabel: 'Variasi Variabel' },
    { type: 'mul', tier: 'hard', varName: 'n', phaseLabel: 'Review Bab 1', isReview: true },
    { type: 'linear', tier: 'hard', varName: 'x', phaseLabel: 'Uji Akhir Stage' }
  ],
  paren: [
    { tutorialKey: 'paren_add_intro', phaseLabel: 'Pengenalan Konsep' },
    { type: 'paren_add', tier: 'easy', varName: 'a', phaseLabel: 'Latihan Kurung (+)' },
    { type: 'paren_add', tier: 'medium', varName: 'a', phaseLabel: 'Latihan Kurung (+)' },
    { tutorialKey: 'paren_sub_intro', phaseLabel: 'Pengenalan Kurung (-)' },
    { type: 'paren_sub', tier: 'easy', varName: 'a', phaseLabel: 'Latihan Kurung (-)' },
    { type: 'paren_sub', tier: 'medium', varName: 'n', phaseLabel: 'Variasi Variabel' },
    { type: 'linear', tier: 'medium', varName: 'a', phaseLabel: 'Review 2 Langkah', isReview: true },
    { type: 'paren', tier: 'hard', varName: 'x', phaseLabel: 'Uji Akhir Stage' }
  ],
  boss: [
    { type: 'addsub', tier: 'hard', varName: 'n', phaseLabel: 'Fase 1: Pemanasan', isReview: true },
    { type: 'div', tier: 'hard', varName: 'a', phaseLabel: 'Fase 1: Review Bab 1', isReview: true },
    { type: 'linear', tier: 'medium', varName: 'a', phaseLabel: 'Fase 1: Dua Langkah' },
    { type: 'paren', tier: 'medium', varName: 'n', phaseLabel: 'Fase 1: Tanda Kurung' },
    { type: 'linear', tier: 'hard', varName: 'x', phaseLabel: 'Fase 1: Ujian Akhir' },
    { tutorialKey: 'bothsides_intro', phaseLabel: 'PERISAI EMAS BOSS!', isBossPhase2: true },
    { type: 'bothsides', tier: 'easy', varName: 'x', phaseLabel: 'PERISAI EMAS BOSS!', isBossPhase2: true },
    { type: 'bothsides', tier: 'medium', varName: 'x', phaseLabel: 'PERISAI EMAS BOSS!', isBossPhase2: true },
    { type: 'bothsides', tier: 'medium', varName: 'x', phaseLabel: 'PERISAI EMAS BOSS!', isBossPhase2: true },
    { type: 'bothsides', tier: 'hard', varName: 'x', phaseLabel: 'SERANGAN TERAKHIR!', isBossPhase2: true }
  ]
};

const SAVE_KEY = 'perisai_aljabar_save_v3';

function loadSave() {
  const fallback = {
    unlockedStage: 0,
    stars: STAGES.map(() => 0),
    freeMode: false,
    bestEndless: 0
  };
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      unlockedStage: typeof parsed.unlockedStage === 'number' ? Math.max(0, Math.min(STAGES.length, parsed.unlockedStage)) : 0,
      stars: Array.isArray(parsed.stars) && parsed.stars.length === STAGES.length ? parsed.stars : fallback.stars,
      freeMode: Boolean(parsed.freeMode),
      bestEndless: typeof parsed.bestEndless === 'number' ? parsed.bestEndless : 0
    };
  } catch (e) {
    return fallback;
  }
}

function persistSave() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
  } catch (e) {
    // Abaikan jika storage tidak tersedia di iframe
  }
}

let saveData = loadSave();

/* =========================================================
 * 4. GENERATOR SOAL & TUTORIAL BY DESIGN
 * ========================================================= */
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function buildOptions(answer, smartDistractors) {
  const options = new Set([answer]);
  for (const val of smartDistractors) {
    if (options.size < 4 && Number.isInteger(val) && val > 0 && val !== answer) {
      options.add(val);
    }
  }
  const offsets = [-3, -2, -1, 1, 2, 3, 4];
  let guard = 0;
  while (options.size < 4 && guard < 40) {
    guard++;
    const candidate = answer + offsets[randInt(0, offsets.length - 1)];
    if (candidate > 0) options.add(candidate);
  }
  return Array.from(options).sort(() => Math.random() - 0.5);
}

function buildTutorialProblem(key, spec) {
  const baseMeta = {
    autoTutorial: true,
    isBossPhase2: Boolean(spec.isBossPhase2),
    isReview: false,
    phaseLabel: spec.phaseLabel || 'Pengenalan Konsep'
  };

  if (key === 'add_box') {
    return {
      ...baseMeta,
      varName: '?',
      equation: '? + 2 = 5',
      displayHtml: '<span class="mystery-box">?</span> + 2 = 5',
      answer: 3,
      options: buildOptions(3, [7, 2, 4]),
      tutorialLog: 'Angka berapa yang cocok masuk ke <strong class="text-sky-300">kotak misteri [?]</strong> supaya hasilnya 5?',
      explainWrong: (p) => `Kalau isi kotak = ${p}, maka ${p} + 2 = ${p + 2} (bukan 5). Coba angka lain!`,
      hints: [
        {
          boxes: ['?'],
          extra: '+ 2 = 5',
          desc: 'Angka berapa ditambah 2 hasilnya 5? Kita bisa hitung mundur: 5 - 2.'
        },
        {
          boxes: ['?'],
          extra: '= 5 - 2',
          desc: 'Tinggal hitung 5 - 2 untuk membuka isi kotak misteri!'
        }
      ]
    };
  }

  if (key === 'add_var') {
    return {
      ...baseMeta,
      varName: 'a',
      equation: 'a + 3 = 7',
      displayHtml: '<span class="mystery-box">a</span> + 3 = 7',
      answer: 4,
      options: buildOptions(4, [10, 3, 5]),
      tutorialLog: 'Bagus! Sekarang kotak misteri kita beri nama huruf <strong class="text-sky-300">a</strong>. Itulah yang disebut variabel!',
      explainWrong: (p) => `Kalau a = ${p}, maka ${p} + 3 = ${p + 3} (bukan 7). Serangan memantul!`,
      hints: [
        {
          boxes: ['a'],
          extra: '+ 3 = 7',
          desc: "Huruf 'a' sama saja dengan kotak misteri tadi. Buang +3 dari kedua sisi → a = 7 - 3."
        },
        {
          boxes: ['a'],
          extra: '= 7 - 3',
          desc: 'Tinggal hitung 7 - 3 untuk menemukan isi kotak a!'
        }
      ]
    };
  }

  if (key === 'sub_var') {
    return {
      ...baseMeta,
      varName: 'a',
      equation: 'a - 2 = 5',
      answer: 7,
      options: buildOptions(7, [3, 6, 8]),
      tutorialLog: 'Sekarang tanda <strong class="text-emerald-300">kurang (-)</strong>! Kebalikan pengurangan adalah <strong>penjumlahan (+)</strong>.',
      explainWrong: (p) => `Kalau a = ${p}, maka ${p} - 2 = ${p - 2} (bukan 5). Serangan memantul!`,
      hints: [
        {
          boxes: ['a'],
          extra: '- 2 = 5',
          desc: 'Karena kotak a dikurangi 2 jadi 5, tambahkan kembali 2 ke kedua sisi → a = 5 + 2.'
        },
        {
          boxes: ['a'],
          extra: '= 5 + 2',
          desc: 'Tinggal hitung 5 + 2 untuk menemukan isi kotak a!'
        }
      ]
    };
  }

  if (key === 'div_intro') {
    return {
      ...baseMeta,
      varName: 'a',
      equation: 'a ÷ 2 = 3',
      answer: 6,
      options: buildOptions(6, [5, 1, 8]),
      tutorialLog: 'Konsep baru! Jika kotak <strong class="text-sky-300">a</strong> dibagi 2 bagian dan tiap bagian berisi 3, berapa total isinya?',
      explainWrong: (p) => `Kalau a = ${p}, maka ${p} ÷ 2 = ${(p / 2).toString().replace('.', ',')} (bukan 3). Serangan memantul!`,
      hints: [
        {
          boxes: ['3', '3'],
          extra: '= a',
          desc: "Kotak 'a' dibagi 2 sama rata menghasilkan 3 per bagian. Kebalikan bagi (÷) adalah kali (×)!"
        },
        {
          boxes: ['a'],
          extra: '= 3 × 2',
          desc: 'Kalikan 3 × 2 untuk menemukan total isi kotak a!'
        }
      ]
    };
  }

  if (key === 'mul_intro') {
    return {
      ...baseMeta,
      varName: 'a',
      equation: '2a = 6',
      answer: 3,
      options: buildOptions(3, [4, 12, 8]),
      tutorialLog: 'Konsep baru! <strong class="text-sky-300">2a</strong> bukan angka puluhan, tapi artinya ada <strong>2 kotak a</strong> yang sama besar!',
      explainWrong: (p) => `Kalau a = ${p}, maka 2 × ${p} = ${2 * p} (bukan 6). Serangan memantul!`,
      hints: [
        {
          boxes: ['a', 'a'],
          extra: '= 6',
          desc: '2a berarti ada 2 kotak a yang totalnya 6. Bagi rata 6 ke dalam 2 kotak!'
        },
        {
          boxes: ['a'],
          extra: '= 6 ÷ 2',
          desc: 'Hitung 6 ÷ 2 untuk tahu isi satu kotak a!'
        }
      ]
    };
  }

  if (key === 'linear_add_intro') {
    return {
      ...baseMeta,
      varName: 'a',
      equation: '2a + 1 = 7',
      answer: 3,
      options: buildOptions(3, [4, 6, 2]),
      tutorialLog: 'Perisai 2 langkah! Selalu <strong class="text-amber-300">buang angka +1 dulu</strong>, baru bagi rata kotaknya.',
      explainWrong: (p) => `Kalau a = ${p}, maka 2(${p}) + 1 = ${2 * p + 1} (bukan 7). Serangan memantul!`,
      hints: [
        {
          boxes: ['a', 'a'],
          extra: '+ 1 = 7',
          desc: 'Langkah 1: Buang +1 dari kedua sisi → tersisa 2 kotak a = 7 - 1 = 6.'
        },
        {
          boxes: ['a'],
          extra: '= 6 ÷ 2',
          desc: 'Langkah 2: Bagi rata 6 ke 2 kotak → hitung 6 ÷ 2!'
        }
      ]
    };
  }

  if (key === 'linear_sub_intro') {
    return {
      ...baseMeta,
      varName: 'a',
      equation: '2a - 3 = 5',
      answer: 4,
      options: buildOptions(4, [1, 8, 3]),
      tutorialLog: 'Sekarang pola <strong class="text-amber-300">kurang (-)</strong> di 2 langkah! Tambahkan 3 dulu ke kedua sisi, lalu bagi 2.',
      explainWrong: (p) => `Kalau a = ${p}, maka 2(${p}) - 3 = ${2 * p - 3} (bukan 5). Serangan memantul!`,
      hints: [
        {
          boxes: ['a', 'a'],
          extra: '- 3 = 5',
          desc: 'Langkah 1: Tambahkan 3 ke kedua sisi → tersisa 2 kotak a = 5 + 3 = 8.'
        },
        {
          boxes: ['a'],
          extra: '= 8 ÷ 2',
          desc: 'Langkah 2: Bagi rata 8 ke 2 kotak → hitung 8 ÷ 2!'
        }
      ]
    };
  }

  if (key === 'paren_add_intro') {
    return {
      ...baseMeta,
      varName: 'a',
      equation: '2(a + 1) = 8',
      answer: 3,
      options: buildOptions(3, [4, 5, 7]),
      tutorialLog: 'Perisai kurung! <strong class="text-purple-300">2(a + 1)</strong> artinya ada 2 paket kotak <strong>[a + 1]</strong>. Bagi 2 dulu!',
      explainWrong: (p) => `Kalau a = ${p}, maka 2(${p} + 1) = ${2 * (p + 1)} (bukan 8). Serangan memantul!`,
      hints: [
        {
          boxes: ['a + 1', 'a + 1'],
          extra: '= 8',
          desc: 'Langkah 1: Karena ada 2 paket [a + 1] = 8, satu paket bernilai 8 ÷ 2 = 4 → a + 1 = 4.'
        },
        {
          boxes: ['a'],
          extra: '= 4 - 1',
          desc: 'Langkah 2: Dari a + 1 = 4, tinggal hitung 4 - 1!'
        }
      ]
    };
  }

  if (key === 'paren_sub_intro') {
    return {
      ...baseMeta,
      varName: 'a',
      equation: '2(a - 1) = 6',
      answer: 4,
      options: buildOptions(4, [2, 3, 5]),
      tutorialLog: 'Kurung dengan tanda <strong class="text-purple-300">kurang (-)</strong>! Bagi 2 dulu untuk membuka kurung, lalu tambahkan 1.',
      explainWrong: (p) => `Kalau a = ${p}, maka 2(${p} - 1) = ${2 * (p - 1)} (bukan 6). Serangan memantul!`,
      hints: [
        {
          boxes: ['a - 1', 'a - 1'],
          extra: '= 6',
          desc: 'Langkah 1: Bagi kedua sisi dengan 2 → tersisa a - 1 = 6 ÷ 2 = 3.'
        },
        {
          boxes: ['a'],
          extra: '= 3 + 1',
          desc: 'Langkah 2: Dari a - 1 = 3, tinggal hitung 3 + 1!'
        }
      ]
    };
  }

  // bothsides_intro
  return {
    ...baseMeta,
    varName: 'x',
    equation: '3x = x + 6',
    answer: 3,
    options: buildOptions(3, [6, 2, 4]),
    isBossPhase2: true,
    tutorialLog: 'FASE AKHIR BOSS! Ada kotak <strong class="text-amber-300">[x]</strong> di kedua sisi—buang 1 kotak dari kiri &amp; kanan biar adil!',
    explainWrong: (p) => `Kalau x = ${p}, kiri = ${3 * p} sedangkan kanan = ${p + 6} (tidak sama!). Serangan memantul!`,
    hints: [
      {
        boxes: ['x', 'x', 'x'],
        extra: '= [x] + 6',
        desc: 'Langkah 1: Coret 1 kotak [x] dari kiri dan kanan → tersisa 2x = 6.'
      },
      {
        boxes: ['x'],
        extra: '= 6 ÷ 2',
        desc: 'Langkah 2: Sekarang 2 kotak [x] bernilai 6 → hitung 6 ÷ 2!'
      }
    ]
  };
}

function generateProblem(stageType, opts = {}) {
  const {
    stepSpec = null,
    isEndless = false,
    avoidEquation = '',
    usedEquations = null
  } = opts;

  // --- KURIKULUM TERSTRUKTUR (CAMPAIGN) ---
  if (!isEndless && stepSpec && stepSpec.tutorialKey) {
    return buildTutorialProblem(stepSpec.tutorialKey, stepSpec);
  }

  let actualType = stepSpec ? stepSpec.type : stageType;
  const tier = stepSpec ? (stepSpec.tier || 'medium') : 'medium';
  const isBossPhase2 = Boolean(stepSpec && stepSpec.isBossPhase2);
  const isReview = Boolean(stepSpec && stepSpec.isReview);
  const phaseLabel = stepSpec ? stepSpec.phaseLabel : 'Perisai Aljabar';

  if (isEndless || actualType === 'endless') {
    const pool = ['addsub', 'div', 'mul', 'linear', 'paren', 'bothsides'];
    actualType = pool[randInt(0, pool.length - 1)];
  }

  const v = stepSpec && stepSpec.varName
    ? stepSpec.varName
    : (actualType === 'bothsides' ? 'x' : ['a', 'n', 'a'][randInt(0, 2)]);

  for (let attempt = 0; attempt < 24; attempt++) {
    let ans, k, c, d, equation, hints, explainWrong, smartDistractors;

    let resolvedType = actualType;
    if (actualType === 'addsub') resolvedType = Math.random() < 0.5 ? 'add' : 'sub';
    if (actualType === 'linear') resolvedType = Math.random() < 0.5 ? 'linear_add' : 'linear_sub';
    if (actualType === 'paren') resolvedType = Math.random() < 0.5 ? 'paren_add' : 'paren_sub';

    if (resolvedType === 'add') {
      ans = tier === 'easy' ? randInt(2, 7) : (tier === 'hard' ? randInt(6, 15) : randInt(4, 11));
      c = tier === 'easy' ? randInt(2, 6) : (tier === 'hard' ? randInt(5, 12) : randInt(3, 9));
      d = ans + c;
      equation = `${v} + ${c} = ${d}`;
      smartDistractors = [d + c, ans + 1, Math.max(1, ans - 1)];
      explainWrong = (p) => `Kalau ${v} = ${p}, maka ${p} + ${c} = ${p + c} (bukan ${d}). Serangan memantul!`;
      hints = [
        {
          boxes: [v],
          extra: `+ ${c} = ${d}`,
          desc: `Buang +${c} dari kedua sisi → ${v} = ${d} - ${c}.`
        },
        {
          boxes: [v],
          extra: `= ${d} - ${c}`,
          desc: `Tinggal hitung ${d} - ${c} untuk menemukan nilai ${v}!`
        }
      ];
    } else if (resolvedType === 'sub') {
      c = tier === 'easy' ? randInt(2, 5) : (tier === 'hard' ? randInt(5, 11) : randInt(3, 8));
      d = tier === 'easy' ? randInt(2, 7) : (tier === 'hard' ? randInt(6, 14) : randInt(4, 10));
      ans = d + c;
      equation = `${v} - ${c} = ${d}`;
      smartDistractors = [Math.max(1, d - c), ans - 1, ans + 2];
      explainWrong = (p) => `Kalau ${v} = ${p}, maka ${p} - ${c} = ${p - c} (bukan ${d}). Serangan memantul!`;
      hints = [
        {
          boxes: [v],
          extra: `- ${c} = ${d}`,
          desc: `Tambahkan ${c} ke kedua sisi → ${v} = ${d} + ${c}.`
        },
        {
          boxes: [v],
          extra: `= ${d} + ${c}`,
          desc: `Tinggal hitung ${d} + ${c} untuk menemukan nilai ${v}!`
        }
      ];
    } else if (resolvedType === 'div') {
      k = tier === 'easy' ? randInt(2, 3) : (tier === 'hard' ? randInt(4, 6) : randInt(3, 5));
      d = tier === 'easy' ? randInt(2, 5) : (tier === 'hard' ? randInt(4, 9) : randInt(3, 7));
      ans = k * d;
      equation = `${v} ÷ ${k} = ${d}`;
      smartDistractors = [d + k, Math.max(1, Math.round(d / k)), ans + k, Math.max(1, ans - k)];
      explainWrong = (p) => `Kalau ${v} = ${p}, maka ${p} ÷ ${k} = ${Number.isInteger(p / k) ? p / k : (p / k).toFixed(1)} (bukan ${d}). Serangan memantul!`;
      hints = [
        {
          boxes: Array(k).fill(String(d)),
          extra: `= ${v}`,
          desc: `Kotak '${v}' dibagi ${k} bagian bernilai ${d} per bagian. Balikkan jadi perkalian!`
        },
        {
          boxes: [v],
          extra: `= ${d} × ${k}`,
          desc: `Hitung ${d} × ${k} untuk menemukan nilai ${v}!`
        }
      ];
    } else if (resolvedType === 'mul') {
      k = tier === 'easy' ? randInt(2, 3) : (tier === 'hard' ? randInt(4, 7) : randInt(3, 5));
      ans = tier === 'easy' ? randInt(2, 6) : (tier === 'hard' ? randInt(4, 10) : randInt(3, 8));
      d = k * ans;
      equation = `${k}${v} = ${d}`;
      smartDistractors = [Math.max(1, d - k), ans + 1, Math.max(1, ans - 1)];
      explainWrong = (p) => `Kalau ${v} = ${p}, maka ${k} × ${p} = ${k * p} (bukan ${d}). Serangan memantul!`;
      hints = [
        {
          boxes: Array(k).fill(v),
          extra: `= ${d}`,
          desc: `${k}${v} artinya ada ${k} kotak '${v}' yang sama besar, totalnya ${d}.`
        },
        {
          boxes: [v],
          extra: `= ${d} ÷ ${k}`,
          desc: `Bagi rata ${d} ke dalam ${k} kotak → hitung ${d} ÷ ${k}!`
        }
      ];
    } else if (resolvedType === 'linear_add') {
      k = tier === 'easy' ? randInt(2, 3) : (tier === 'hard' ? randInt(3, 5) : randInt(2, 4));
      ans = tier === 'easy' ? randInt(2, 5) : (tier === 'hard' ? randInt(4, 9) : randInt(3, 7));
      c = tier === 'easy' ? randInt(2, 5) : (tier === 'hard' ? randInt(4, 9) : randInt(2, 7));
      d = k * ans + c;
      equation = `${k}${v} + ${c} = ${d}`;
      const afterStep1 = d - c;
      smartDistractors = [Math.round((d + c) / k), afterStep1, ans + 1];
      explainWrong = (p) => `Kalau ${v} = ${p}, maka ${k}(${p}) + ${c} = ${k * p + c} (bukan ${d}). Serangan memantul!`;
      hints = [
        {
          boxes: Array(k).fill(v),
          extra: `+ ${c} = ${d}`,
          desc: `Buang +${c} dulu dari kedua sisi → tersisa ${k}${v} = ${afterStep1}.`
        },
        {
          boxes: [v],
          extra: `= ${afterStep1} ÷ ${k}`,
          desc: `Sekarang ${k} kotak '${v}' bernilai ${afterStep1}. Bagi rata: ${afterStep1} ÷ ${k}!`
        }
      ];
    } else if (resolvedType === 'linear_sub') {
      k = tier === 'easy' ? randInt(2, 3) : (tier === 'hard' ? randInt(3, 5) : randInt(2, 4));
      ans = tier === 'easy' ? randInt(3, 6) : (tier === 'hard' ? randInt(4, 9) : randInt(3, 8));
      c = tier === 'easy' ? randInt(2, 4) : (tier === 'hard' ? randInt(4, 9) : randInt(2, 7));
      d = k * ans - c;
      if (d <= 0) {
        ans += 3;
        d = k * ans - c;
      }
      equation = `${k}${v} - ${c} = ${d}`;
      const afterStep1 = d + c;
      smartDistractors = [Math.max(1, Math.round((d - c) / k)), afterStep1, Math.max(1, ans - 1)];
      explainWrong = (p) => `Kalau ${v} = ${p}, maka ${k}(${p}) - ${c} = ${k * p - c} (bukan ${d}). Serangan memantul!`;
      hints = [
        {
          boxes: Array(k).fill(v),
          extra: `- ${c} = ${d}`,
          desc: `Tambahkan ${c} dulu ke kedua sisi → tersisa ${k}${v} = ${afterStep1}.`
        },
        {
          boxes: [v],
          extra: `= ${afterStep1} ÷ ${k}`,
          desc: `Sekarang ${k} kotak '${v}' bernilai ${afterStep1}. Bagi rata: ${afterStep1} ÷ ${k}!`
        }
      ];
    } else if (resolvedType === 'paren_add') {
      k = tier === 'easy' ? randInt(2, 3) : (tier === 'hard' ? randInt(3, 5) : randInt(2, 4));
      c = tier === 'easy' ? randInt(1, 3) : (tier === 'hard' ? randInt(2, 6) : randInt(1, 5));
      ans = tier === 'easy' ? randInt(2, 5) : (tier === 'hard' ? randInt(4, 8) : randInt(2, 7));
      const inner = ans + c;
      d = k * inner;
      equation = `${k}(${v} + ${c}) = ${d}`;
      smartDistractors = [inner, inner + c, Math.max(1, ans - 1)];
      explainWrong = (p) => `Kalau ${v} = ${p}, maka ${k}(${p} + ${c}) = ${k * (p + c)} (bukan ${d}). Serangan memantul!`;
      hints = [
        {
          boxes: Array(k).fill(`${v} + ${c}`),
          extra: `= ${d}`,
          desc: `Langkah 1: Bagi kedua sisi dengan ${k} → tersisa ${v} + ${c} = ${inner}.`
        },
        {
          boxes: [v],
          extra: `= ${inner} - ${c}`,
          desc: `Langkah 2: Dari ${v} + ${c} = ${inner}, hitung ${inner} - ${c}!`
        }
      ];
    } else if (resolvedType === 'paren_sub') {
      k = tier === 'easy' ? randInt(2, 3) : (tier === 'hard' ? randInt(3, 5) : randInt(2, 4));
      c = tier === 'easy' ? randInt(1, 3) : (tier === 'hard' ? randInt(2, 5) : randInt(1, 4));
      ans = tier === 'easy' ? randInt(c + 2, c + 5) : (tier === 'hard' ? randInt(c + 4, c + 8) : randInt(c + 2, c + 7));
      const inner = ans - c;
      d = k * inner;
      equation = `${k}(${v} - ${c}) = ${d}`;
      smartDistractors = [inner, Math.max(1, inner - c), ans + 1];
      explainWrong = (p) => `Kalau ${v} = ${p}, maka ${k}(${p} - ${c}) = ${k * (p - c)} (bukan ${d}). Serangan memantul!`;
      hints = [
        {
          boxes: Array(k).fill(`${v} - ${c}`),
          extra: `= ${d}`,
          desc: `Langkah 1: Bagi kedua sisi dengan ${k} → tersisa ${v} - ${c} = ${inner}.`
        },
        {
          boxes: [v],
          extra: `= ${inner} + ${c}`,
          desc: `Langkah 2: Dari ${v} - ${c} = ${inner}, hitung ${inner} + ${c}!`
        }
      ];
    } else {
      // bothsides: px = qx + c
      const q = tier === 'easy' ? 1 : (tier === 'hard' ? randInt(2, 3) : randInt(1, 2));
      const diff = tier === 'easy' ? 2 : (tier === 'hard' ? randInt(3, 4) : randInt(2, 3));
      const p = q + diff;
      ans = tier === 'easy' ? randInt(2, 5) : (tier === 'hard' ? randInt(4, 8) : randInt(2, 7));
      c = diff * ans;
      const rightX = q === 1 ? v : `${q}${v}`;
      equation = `${p}${v} = ${rightX} + ${c}`;
      smartDistractors = [c, Math.round(c / p) || ans + 2, ans + 1];
      explainWrong = (val) => `Kalau ${v} = ${val}, kiri = ${p * val} sedangkan kanan = ${q * val + c} (tidak sama!). Serangan memantul!`;
      hints = [
        {
          boxes: Array(p).fill(v),
          extra: `= ${q === 1 ? `[${v}]` : `${q}[${v}]`} + ${c}`,
          desc: `Langkah 1: Buang ${q} kotak [${v}] dari kiri & kanan → tersisa ${diff}${v} = ${c}.`
        },
        {
          boxes: [v],
          extra: `= ${c} ÷ ${diff}`,
          desc: `Langkah 2: Bagi rata ${c} ke ${diff} kotak → hitung ${c} ÷ ${diff}!`
        }
      ];
    }

    const isDuplicate = equation === avoidEquation || (usedEquations && usedEquations.has(equation));
    if (!isDuplicate || attempt === 23) {
      return {
        varName: v,
        equation,
        answer: ans,
        options: buildOptions(ans, smartDistractors),
        isBossPhase2,
        isReview,
        phaseLabel,
        autoTutorial: false,
        explainWrong,
        hints
      };
    }
  }
}

/* =========================================================
 * 5. STATE & ELEMEN DOM
 * ========================================================= */
const state = {
  mode: 'campaign', // 'campaign' | 'endless'
  stageIdx: 0,
  heroHp: 100,
  heroMaxHp: 100,
  monsterHp: 8,
  monsterMaxHp: 8,
  turnInStage: 0,
  usedEquations: new Set(),
  endlessScore: 0,
  endlessSpriteIdx: 0,
  currentProblem: null,
  lastEquation: '',
  hintLevel: 0,
  wrongOnCurrent: 0,
  combo: 0,
  maxCombo: 0,
  isBusy: false,
  stats: {
    correct: 0,
    attempts: 0,
    hintsUsed: 0
  }
};

const el = {
  shell: document.getElementById('game-shell'),
  screenHome: document.getElementById('screen-home'),
  screenStages: document.getElementById('screen-stages'),
  screenBattle: document.getElementById('screen-battle'),
  screenEnd: document.getElementById('screen-end'),
  overlayStageClear: document.getElementById('overlay-stage-clear'),
  modalPause: document.getElementById('modal-pause'),
  modalSettings: document.getElementById('modal-settings'),
  modalGrimoire: document.getElementById('modal-grimoire'),

  menuStarCount: document.getElementById('menu-star-count'),
  menuRankText: document.getElementById('menu-rank-text'),
  btnMenuPlay: document.getElementById('btn-menu-play'),
  btnMenuGrimoire: document.getElementById('btn-menu-grimoire'),
  btnMenuSettings: document.getElementById('btn-menu-settings'),
  btnMenuEndless: document.getElementById('btn-menu-endless'),
  menuEndlessStatus: document.getElementById('menu-endless-status'),
  muteBtnMenu: document.getElementById('mute-btn-menu'),

  btnStagesBack: document.getElementById('btn-stages-back'),
  homeStarCount: document.getElementById('home-star-count'),
  homeHeroRank: document.getElementById('home-hero-rank'),
  homeHeroStatus: document.getElementById('home-hero-status'),
  btnHomeContinue: document.getElementById('btn-home-continue'),
  homeStagesContainer: document.getElementById('home-stages-container'),
  homeEndlessRecord: document.getElementById('home-endless-record'),
  btnEndless: document.getElementById('btn-endless'),
  endlessLockBadge: document.getElementById('endless-lock-badge'),
  btnGrimoire: document.getElementById('btn-grimoire'),
  btnCloseGrimoire: document.getElementById('btn-close-grimoire'),
  btnFreeMode: document.getElementById('btn-free-mode'),
  freeModeDot: document.getElementById('free-mode-dot'),
  freeModeLabel: document.getElementById('free-mode-label'),

  btnCloseSettings: document.getElementById('btn-close-settings'),
  btnSettingSound: document.getElementById('btn-setting-sound'),
  settingSoundVal: document.getElementById('setting-sound-val'),
  btnSettingFreemode: document.getElementById('btn-setting-freemode'),
  settingFreemodeVal: document.getElementById('setting-freemode-val'),
  btnSettingReset: document.getElementById('btn-setting-reset'),

  muteBtnHome: document.getElementById('mute-btn-home'),
  muteBtnBattle: document.getElementById('mute-btn-battle'),
  btnPause: document.getElementById('btn-pause'),
  btnResume: document.getElementById('btn-resume'),
  btnPauseRetry: document.getElementById('btn-pause-retry'),
  btnPauseStages: document.getElementById('btn-pause-stages'),
  btnPauseHome: document.getElementById('btn-pause-home'),

  battleMain: document.getElementById('battle-main'),
  arenaGlowTop: document.getElementById('arena-glow-top'),
  hudStageBadge: document.getElementById('hud-stage-badge'),
  hudMonsterName: document.getElementById('hud-monster-name'),
  hudComboBadge: document.getElementById('hud-combo-badge'),
  hudHeroHpText: document.getElementById('hud-hero-hp-text'),
  hudHeroHpBar: document.getElementById('hud-hero-hp-bar'),
  hudMonsterLabel: document.getElementById('hud-monster-label'),
  hudMonsterHpText: document.getElementById('hud-monster-hp-text'),
  hudMonsterHpBar: document.getElementById('hud-monster-hp-bar'),
  equationShield: document.getElementById('equation-shield'),
  shieldLabel: document.getElementById('shield-label'),
  equationText: document.getElementById('equation-text'),
  shieldCrack: document.getElementById('shield-crack'),
  monsterSvgContainer: document.getElementById('monster-svg-container'),
  monsterDamageLayer: document.getElementById('monster-damage-layer'),
  heroSpriteWrap: document.getElementById('hero-sprite-wrap'),
  heroDamageLayer: document.getElementById('hero-damage-layer'),

  hintVisualPanel: document.getElementById('hint-visual-panel'),
  hintTitle: document.getElementById('hint-title'),
  hintStepLabel: document.getElementById('hint-step-label'),
  hintBoxes: document.getElementById('hint-boxes'),
  hintDesc: document.getElementById('hint-desc'),
  battleLogText: document.getElementById('battle-log-text'),
  answersGrid: document.getElementById('answers-grid'),
  btnAnalisis: document.getElementById('btn-analisis'),
  btnAnalisisText: document.getElementById('btn-analisis-text'),

  clearStageBadge: document.getElementById('clear-stage-badge'),
  clearStars: document.getElementById('clear-stars'),
  clearTitle: document.getElementById('clear-title'),
  clearDesc: document.getElementById('clear-desc'),
  clearHealAmount: document.getElementById('clear-heal-amount'),
  btnNextStage: document.getElementById('btn-next-stage'),
  btnClearStages: document.getElementById('btn-clear-stages'),

  endBadge: document.getElementById('end-badge'),
  endIcon: document.getElementById('end-icon'),
  endStars: document.getElementById('end-stars'),
  endTitle: document.getElementById('end-title'),
  endSubtitle: document.getElementById('end-subtitle'),
  statLabel1: document.getElementById('stat-label-1'),
  statLabel2: document.getElementById('stat-label-2'),
  statCorrect: document.getElementById('stat-correct'),
  statAccuracy: document.getElementById('stat-accuracy'),
  statCombo: document.getElementById('stat-combo'),
  statHints: document.getElementById('stat-hints'),
  btnRetryStage: document.getElementById('btn-retry-stage'),
  btnEndStages: document.getElementById('btn-end-stages'),
  btnEndHome: document.getElementById('btn-end-home')
};

/* =========================================================
 * 6. NAVIGASI & RENDER HOME SCREEN
 * ========================================================= */
function showScreen(name) {
  el.screenHome.classList.add('hidden');
  el.screenStages.classList.add('hidden');
  el.screenBattle.classList.add('hidden');
  el.screenEnd.classList.add('hidden');
  el.overlayStageClear.classList.add('hidden');
  el.modalPause.classList.add('hidden');
  el.modalSettings.classList.add('hidden');
  el.modalGrimoire.classList.add('hidden');
  if (name === 'home') {
    renderHome();
    el.screenHome.classList.remove('hidden');
  }
  if (name === 'stages') {
    renderHome();
    el.screenStages.classList.remove('hidden');
  }
  if (name === 'battle') el.screenBattle.classList.remove('hidden');
  if (name === 'end') el.screenEnd.classList.remove('hidden');
}

function renderStarsInto(container, count, sizeClass = 'w-7 h-7') {
  container.innerHTML = '';
  for (let i = 1; i <= 3; i++) {
    const active = i <= count;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', `${sizeClass} ${active ? 'text-amber-300 drop-shadow-[0_0_6px_rgba(251,191,36,0.6)]' : 'text-slate-700'}`);
    svg.setAttribute('fill', 'currentColor');
    svg.innerHTML = '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>';
    container.appendChild(svg);
  }
}

function syncSettingsUI() {
  const muted = SoundFX.isMuted();
  el.settingSoundVal.textContent = muted ? 'OFF' : 'ON';
  el.settingSoundVal.className = muted
    ? 'px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-400/30'
    : 'px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30';

  el.settingFreemodeVal.textContent = saveData.freeMode ? 'ON' : 'OFF';
  el.settingFreemodeVal.className = saveData.freeMode
    ? 'px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
    : 'px-2 py-0.5 rounded-md bg-slate-700 text-slate-300 border border-slate-600';
}

function renderHome() {
  const totalStars = saveData.stars.reduce((a, b) => a + b, 0);
  const maxStars = STAGES.length * 3;
  el.menuStarCount.textContent = `${totalStars}/${maxStars}`;
  el.homeStarCount.textContent = `${totalStars}/${maxStars}`;
  el.homeEndlessRecord.textContent = `Rekor: ${saveData.bestEndless}`;
  syncSettingsUI();

  // Rank & Continue CTA
  const nextStageIdx = Math.min(saveData.unlockedStage, STAGES.length - 1);
  const nextStage = STAGES[nextStageIdx];
  if (totalStars >= maxStars - 3) {
    el.homeHeroRank.textContent = 'Master Aljabar';
    el.homeHeroStatus.textContent = `Semua bab telah terbuka! Kejar ${maxStars} bintang atau uji diri di Arena.`;
  } else if (saveData.unlockedStage >= 3) {
    el.homeHeroRank.textContent = 'Ksatria Variabel';
    el.homeHeroStatus.textContent = `Bab 2 sudah terbuka! Tantang ${nextStage.name} sekarang.`;
  } else if (saveData.unlockedStage > 0) {
    el.homeHeroRank.textContent = 'Penjelajah Persamaan';
    el.homeHeroStatus.textContent = `Lanjutkan petualangan melawan ${nextStage.name}!`;
  } else {
    el.homeHeroRank.textContent = 'Petualang Pemula';
    el.homeHeroStatus.textContent = 'Baru pertama kali belajar aljabar? Stage 1 dimulai dari kotak misteri!';
  }
  el.btnHomeContinue.textContent = saveData.unlockedStage >= STAGES.length
    ? 'Lawan Ulang Final Boss →'
    : `Lanjut: Stage ${nextStage.id} →`;
  el.btnMenuPlay.textContent = saveData.unlockedStage > 0 ? 'Lanjutkan Petualangan' : 'Mulai Petualangan';
  el.menuRankText.textContent = `${el.homeHeroRank.textContent} • Stage ${nextStage.id} Siap`;

  // Mode Bebas toggle styling
  if (saveData.freeMode) {
    el.freeModeDot.className = 'w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]';
    el.freeModeLabel.textContent = 'Mode Bebas: ON';
    el.btnFreeMode.classList.add('border-emerald-400/50', 'text-emerald-200', 'bg-emerald-500/15');
    el.btnFreeMode.classList.remove('border-slate-700', 'text-slate-300', 'bg-slate-800/90');
  } else {
    el.freeModeDot.className = 'w-2 h-2 rounded-full bg-slate-500';
    el.freeModeLabel.textContent = 'Mode Bebas: OFF';
    el.btnFreeMode.classList.remove('border-emerald-400/50', 'text-emerald-200', 'bg-emerald-500/15');
    el.btnFreeMode.classList.add('border-slate-700', 'text-slate-300', 'bg-slate-800/90');
  }

  // Endless mode lock state
  const endlessUnlocked = saveData.freeMode || saveData.unlockedStage >= STAGES.length;
  el.btnEndless.disabled = !endlessUnlocked;
  el.btnEndless.classList.toggle('opacity-55', !endlessUnlocked);
  el.btnMenuEndless.disabled = !endlessUnlocked;
  el.btnMenuEndless.classList.toggle('opacity-50', !endlessUnlocked);
  if (endlessUnlocked) {
    el.endlessLockBadge.textContent = 'Terbuka';
    el.endlessLockBadge.className = 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-purple-500/25 text-purple-200 border border-purple-400/40';
    el.menuEndlessStatus.textContent = `Rekor: ${saveData.bestEndless}`;
    el.menuEndlessStatus.className = 'text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-500/25 text-purple-200 border border-purple-400/40';
  } else {
    el.endlessLockBadge.textContent = `Tamatkan Stage ${STAGES.length}`;
    el.endlessLockBadge.className = 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-700';
    el.menuEndlessStatus.textContent = 'Terkunci';
    el.menuEndlessStatus.className = 'text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-900/70 text-slate-400 border border-slate-700';
  }

  // Render daftar 6 stage dibagi 2 Bab
  el.homeStagesContainer.innerHTML = '';
  [1, 2].forEach(chap => {
    const chapStages = STAGES.filter(s => s.chapter === chap);
    const section = document.createElement('div');
    section.className = 'space-y-2';

    const header = document.createElement('div');
    header.className = 'text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between';
    header.innerHTML = `<span>${chapStages[0].chapterName}</span><span>${chap === 1 ? '1 Langkah' : '2 Langkah & Boss'}</span>`;
    section.appendChild(header);

    chapStages.forEach(stage => {
      const idx = stage.id - 1;
      const unlocked = saveData.freeMode || idx <= saveData.unlockedStage;
      const earnedStars = saveData.stars[idx] || 0;

      const card = document.createElement('button');
      card.type = 'button';
      card.disabled = !unlocked;
      card.className = `w-full p-3 rounded-2xl border text-left flex items-center gap-3 transition ${
        unlocked
          ? 'bg-slate-900/85 hover:bg-slate-800/90 border-slate-700/80 hover:border-sky-400/60 active:scale-[0.98]'
          : 'bg-slate-900/40 border-slate-800/70 opacity-50 cursor-not-allowed'
      }`;

      const starsHtml = [1, 2, 3].map(n =>
        `<span class="${n <= earnedStars ? 'text-amber-300' : 'text-slate-700'} text-xs">★</span>`
      ).join('');

      card.innerHTML = `
        <div class="w-11 h-11 rounded-xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center shrink-0 p-1">
          ${unlocked ? MONSTER_SVGS[stage.sprite] : '<svg class="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>'}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-1.5">
            <span class="px-1.5 py-0.5 rounded text-[10px] font-bold border ${stage.badgeClass}">S${stage.id}</span>
            <span class="text-xs font-extrabold text-white truncate">${stage.name}</span>
          </div>
          <div class="text-[11px] text-slate-400 font-mono mt-0.5">${stage.formulaLabel} • ${stage.maxHp} Soal</div>
        </div>
        <div class="shrink-0 flex flex-col items-end gap-0.5">
          <div class="flex items-center gap-0.5">${starsHtml}</div>
          <span class="text-[10px] font-semibold ${unlocked ? 'text-sky-300' : 'text-slate-500'}">${unlocked ? (earnedStars > 0 ? 'Main Lagi' : 'Mulai') : 'Terkunci'}</span>
        </div>
      `;

      if (unlocked) {
        card.addEventListener('click', () => startStageFromHome(idx));
      }
      section.appendChild(card);
    });

    el.homeStagesContainer.appendChild(section);
  });
}

/* =========================================================
 * 7. LOGIKA PERTARUNGAN & TUTORIAL BY DESIGN
 * ========================================================= */
function setLog(htmlText) {
  el.battleLogText.innerHTML = htmlText;
}

function spawnFloatingText(container, text, colorClass) {
  const node = document.createElement('div');
  node.className = `text-xl sm:text-2xl font-black drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] anim-damage ${colorClass}`;
  node.textContent = text;
  container.appendChild(node);
  setTimeout(() => node.remove(), 900);
}

function updateHUD() {
  if (state.mode === 'endless') {
    el.hudStageBadge.textContent = 'Arena Endless';
    el.hudMonsterName.textContent = `Skor: ${state.endlessScore}`;
    el.hudMonsterLabel.textContent = 'Target';
  } else {
    const stage = STAGES[state.stageIdx];
    el.hudStageBadge.textContent = `Stage ${stage.id}/${STAGES.length}`;
    el.hudMonsterName.textContent = stage.name;
    el.hudMonsterLabel.textContent = 'Monster';
  }

  el.hudHeroHpText.textContent = `${state.heroHp}/${state.heroMaxHp}`;
  el.hudHeroHpBar.style.width = `${Math.max(0, (state.heroHp / state.heroMaxHp) * 100)}%`;

  el.hudMonsterHpText.textContent = `${state.monsterHp}/${state.monsterMaxHp}`;
  el.hudMonsterHpBar.style.width = `${Math.max(0, (state.monsterHp / state.monsterMaxHp) * 100)}%`;

  if (state.combo >= 2) {
    el.hudComboBadge.classList.remove('hidden');
    el.hudComboBadge.textContent = state.combo >= 3 ? `KRITIS x${state.combo}!` : `Combo x${state.combo}`;
  } else {
    el.hudComboBadge.classList.add('hidden');
  }
}

function renderHintPanel(hintObj, stepNumber, totalSteps, isAutoTutorial = false) {
  el.hintBoxes.innerHTML = '';
  hintObj.boxes.forEach(b => {
    const box = document.createElement('span');
    box.className = 'inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-sky-500/25 border border-sky-400/70 text-sky-200 font-bold';
    box.textContent = `[${b}]`;
    el.hintBoxes.appendChild(box);
  });
  const extraSpan = document.createElement('span');
  extraSpan.className = 'text-amber-200 font-bold ml-1';
  extraSpan.textContent = hintObj.extra;
  el.hintBoxes.appendChild(extraSpan);

  el.hintTitle.textContent = isAutoTutorial ? 'Panduan Otomatis (Gratis)' : 'Analisis Perisai';
  el.hintStepLabel.textContent = `Tahap ${stepNumber}/${totalSteps}`;
  el.hintDesc.textContent = hintObj.desc;
  el.hintVisualPanel.classList.remove('hidden');
  el.battleMain.classList.add('hint-open');
}

function loadStage(idx, keepHeroHp = false) {
  state.mode = 'campaign';
  state.stageIdx = idx;
  const stage = STAGES[idx];
  if (!keepHeroHp) {
    state.heroHp = state.heroMaxHp;
  }
  state.monsterHp = stage.maxHp;
  state.monsterMaxHp = stage.maxHp;
  state.turnInStage = 0;
  state.usedEquations = new Set();
  state.lastEquation = '';
  state.combo = 0;
  state.maxCombo = 0;
  state.stats = { correct: 0, attempts: 0, hintsUsed: 0 };
  state.isBusy = false;

  el.monsterSvgContainer.classList.remove('anim-monster-defeat', 'anim-monster-hit', 'anim-monster-attack');
  el.monsterSvgContainer.innerHTML = MONSTER_SVGS[stage.sprite];
  updateHUD();
  loadNextProblem();
}

function startStageFromHome(idx) {
  SoundFX.click();
  showScreen('battle');
  loadStage(idx, false);
}

function startEndlessMode() {
  SoundFX.click();
  state.mode = 'endless';
  state.heroHp = state.heroMaxHp;
  state.monsterHp = 3;
  state.monsterMaxHp = 3;
  state.endlessScore = 0;
  state.endlessSpriteIdx = randInt(0, STAGES.length - 1);
  state.usedEquations = new Set();
  state.lastEquation = '';
  state.combo = 0;
  state.maxCombo = 0;
  state.stats = { correct: 0, attempts: 0, hintsUsed: 0 };
  state.isBusy = false;

  showScreen('battle');
  el.monsterSvgContainer.classList.remove('anim-monster-defeat', 'anim-monster-hit', 'anim-monster-attack');
  el.monsterSvgContainer.innerHTML = MONSTER_SVGS[STAGES[state.endlessSpriteIdx].sprite];
  updateHUD();
  loadNextProblem();
  setLog('Arena Tanpa Batas dimulai! Pecahkan sebanyak mungkin perisai untuk mencetak rekor baru!');
}

function loadNextProblem() {
  state.turnInStage += 1;
  state.hintLevel = 0;
  state.wrongOnCurrent = 0;

  let stageType = 'endless';
  let stepSpec = null;

  if (state.mode === 'campaign') {
    const stage = STAGES[state.stageIdx];
    stageType = stage.type;
    const curriculum = STAGE_CURRICULA[stage.type];
    if (curriculum && curriculum.length > 0) {
      const stepIdx = Math.min(state.turnInStage - 1, curriculum.length - 1);
      stepSpec = curriculum[stepIdx];
    }
  }

  state.currentProblem = generateProblem(stageType, {
    stepSpec,
    isEndless: state.mode === 'endless',
    avoidEquation: state.lastEquation,
    usedEquations: state.mode === 'campaign' ? state.usedEquations : null
  });
  state.lastEquation = state.currentProblem.equation;
  if (state.mode === 'campaign') {
    state.usedEquations.add(state.currentProblem.equation);
  }

  const isBossPhase2 = Boolean(state.currentProblem.isBossPhase2);
  const isReview = Boolean(state.currentProblem.isReview);

  // Gaya Perisai sesuai fase kurikulum
  el.equationShield.classList.remove(
    'anim-shield-shatter', 'anim-shield-deflect', 'anim-shield', 'anim-shield-boss',
    'border-sky-400/80', 'border-amber-400', 'border-amber-400/80', 'border-emerald-400/80'
  );
  el.shieldCrack.classList.add('hidden');

  if (isBossPhase2) {
    el.equationShield.classList.add('anim-shield-boss', 'border-amber-400');
    el.shieldLabel.textContent = state.currentProblem.phaseLabel || 'PERISAI EMAS BOSS!';
    el.shieldLabel.className = 'text-[10px] uppercase tracking-wider text-amber-300 font-extrabold mb-0.5';
    el.arenaGlowTop.classList.remove('bg-indigo-500/15');
    el.arenaGlowTop.classList.add('bg-rose-500/25');
  } else if (state.currentProblem.autoTutorial) {
    el.equationShield.classList.add('anim-shield', 'border-emerald-400/80');
    el.shieldLabel.textContent = state.currentProblem.phaseLabel || 'Pengenalan Konsep';
    el.shieldLabel.className = 'text-[10px] uppercase tracking-wider text-emerald-300 font-bold mb-0.5';
    el.arenaGlowTop.classList.remove('bg-rose-500/25');
    el.arenaGlowTop.classList.add('bg-indigo-500/15');
  } else if (isReview) {
    el.equationShield.classList.add('anim-shield', 'border-amber-400/80');
    el.shieldLabel.textContent = state.currentProblem.phaseLabel || 'Review Materi Lalu';
    el.shieldLabel.className = 'text-[10px] uppercase tracking-wider text-amber-300 font-bold mb-0.5';
    el.arenaGlowTop.classList.remove('bg-rose-500/25');
    el.arenaGlowTop.classList.add('bg-indigo-500/15');
  } else {
    el.equationShield.classList.add('anim-shield', 'border-sky-400/80');
    el.shieldLabel.textContent = state.currentProblem.phaseLabel || 'Perisai Aljabar';
    el.shieldLabel.className = 'text-[10px] uppercase tracking-wider text-sky-300/90 font-semibold mb-0.5';
    el.arenaGlowTop.classList.remove('bg-rose-500/25');
    el.arenaGlowTop.classList.add('bg-indigo-500/15');
  }

  if (state.currentProblem.displayHtml) {
    el.equationText.innerHTML = state.currentProblem.displayHtml;
  } else {
    el.equationText.textContent = state.currentProblem.equation;
  }

  // Tutorial by Design: buka Tahap 1 otomatis (gratis) di soal konsep baru
  el.btnAnalisis.disabled = false;
  el.btnAnalisis.classList.remove('opacity-40', 'anim-nudge');
  if (state.currentProblem.autoTutorial) {
    state.hintLevel = 1;
    renderHintPanel(state.currentProblem.hints[0], 1, state.currentProblem.hints.length, true);
    el.btnAnalisisText.textContent = `Analisis Lanjutan (1/${state.currentProblem.hints.length})`;
    if (state.currentProblem.tutorialLog) {
      setLog(state.currentProblem.tutorialLog);
    }
  } else {
    el.hintVisualPanel.classList.add('hidden');
    el.battleMain.classList.remove('hint-open');
    el.btnAnalisisText.textContent = 'Skill: Analisis';
    if (state.mode === 'campaign' && state.turnInStage === 1) {
      setLog(STAGES[state.stageIdx].intro);
    } else if (isReview) {
      setLog('Soal <strong class="text-amber-300">Review</strong>! Masih ingat cara memecahkan pola dari materi sebelumnya?');
    }
  }

  const varName = state.currentProblem.varName;
  const prefix = varName === '?' ? '[?] =' : `${varName} =`;
  el.answersGrid.innerHTML = '';
  state.currentProblem.options.forEach(val => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'answer-btn py-3 px-3 rounded-2xl bg-slate-800/90 hover:bg-indigo-600/30 border-2 border-slate-700 hover:border-sky-400 text-white font-extrabold text-lg shadow-md flex items-center justify-center gap-1';
    btn.innerHTML = `<span class="text-sky-400 font-semibold text-sm">${prefix}</span> <span>${val}</span>`;
    btn.addEventListener('click', () => handleAnswer(val, btn));
    el.answersGrid.appendChild(btn);
  });
}

function calcStageStars() {
  const acc = state.stats.attempts > 0 ? Math.round((state.stats.correct / state.stats.attempts) * 100) : 0;
  if (acc >= 85 && state.heroHp >= 70 && state.stats.hintsUsed <= 1) return 3;
  if (acc >= 65 || state.heroHp >= 40) return 2;
  return 1;
}

function showStageClearOverlay() {
  const stage = STAGES[state.stageIdx];
  const nextStage = STAGES[state.stageIdx + 1];
  const stars = calcStageStars();

  // Simpan progres bintang & buka stage berikutnya
  saveData.stars[state.stageIdx] = Math.max(saveData.stars[state.stageIdx], stars);
  saveData.unlockedStage = Math.max(saveData.unlockedStage, state.stageIdx + 1);
  persistSave();

  const healVal = Math.min(30, state.heroMaxHp - state.heroHp);
  state.heroHp = Math.min(state.heroMaxHp, state.heroHp + 30);
  updateHUD();

  SoundFX.stageClear();
  renderStarsInto(el.clearStars, stars, 'w-8 h-8');
  el.clearStageBadge.textContent = `Stage ${stage.id} Selesai!`;
  el.clearTitle.textContent = `${stage.name} Kalah!`;
  el.clearDesc.textContent = stage.clearSummary;
  el.clearHealAmount.textContent = healVal > 0 ? `+${healVal} HP` : 'HP Penuh (100/100)';
  el.btnNextStage.textContent = `Lanjut: ${nextStage.name} →`;
  el.overlayStageClear.classList.remove('hidden');
}

function handleAnswer(selectedVal, btnEl) {
  if (state.isBusy) return;
  state.stats.attempts += 1;

  if (selectedVal === state.currentProblem.answer) {
    state.isBusy = true;
    state.stats.correct += 1;
    state.combo += 1;
    if (state.combo > state.maxCombo) state.maxCombo = state.combo;

    const isCritical = state.combo >= 3;
    // Damage tetap 1 per soal agar setiap langkah kurikulum terselesaikan penuh
    const damage = 1;

    SoundFX.attack();
    setTimeout(() => (isCritical ? SoundFX.critical() : SoundFX.shatter()), 120);

    btnEl.classList.remove('bg-slate-800/90', 'border-slate-700');
    btnEl.classList.add('bg-emerald-500/30', 'border-emerald-400');
    el.btnAnalisis.classList.remove('anim-nudge');

    el.heroSpriteWrap.classList.remove('anim-idle');
    el.heroSpriteWrap.classList.add('anim-hero-attack');
    el.shieldCrack.classList.remove('hidden');
    el.equationShield.classList.remove('anim-shield', 'anim-shield-boss');
    el.equationShield.classList.add('anim-shield-shatter');

    setTimeout(() => {
      state.monsterHp = Math.max(0, state.monsterHp - damage);

      if (state.mode === 'endless') {
        state.endlessScore += isCritical ? 2 : 1;
        if (state.endlessScore > saveData.bestEndless) {
          saveData.bestEndless = state.endlessScore;
          persistSave();
        }
      }

      let healed = 0;
      if (isCritical && state.heroHp < state.heroMaxHp) {
        healed = Math.min(8, state.heroMaxHp - state.heroHp);
        state.heroHp += healed;
        spawnFloatingText(el.heroDamageLayer, `+${healed} HP`, 'text-emerald-300');
      }

      if (state.monsterHp <= 0) {
        el.monsterSvgContainer.classList.add('anim-monster-defeat');
        spawnFloatingText(el.monsterDamageLayer, 'KALAH!', 'text-emerald-300');
      } else {
        el.monsterSvgContainer.classList.add('anim-monster-hit');
        spawnFloatingText(
          el.monsterDamageLayer,
          isCritical ? 'KRITIS! -1' : 'PECAH -1',
          isCritical ? 'text-yellow-300' : 'text-amber-300'
        );
      }

      updateHUD();
      const v = state.currentProblem.varName === '?' ? 'kotak' : state.currentProblem.varName;
      if (isCritical) {
        const bonusNote = state.mode === 'endless'
          ? 'Bonus +2 Skor!'
          : (healed > 0 ? `Bonus pulih +${healed} HP!` : 'Fokus mantap!');
        setLog(`Serangan <strong class="text-yellow-300">KRITIS (Combo x${state.combo})</strong>! ${bonusNote} Nilai <strong class="text-emerald-300">${v} = ${selectedVal}</strong> tepat sekali!`);
      } else {
        setLog(`Tepat sekali! Nilai <strong class="text-emerald-300">${v} = ${selectedVal}</strong> menghancurkan perisai!`);
      }
    }, 160);

    setTimeout(() => {
      el.heroSpriteWrap.classList.remove('anim-hero-attack');
      el.heroSpriteWrap.classList.add('anim-idle');
      el.monsterSvgContainer.classList.remove('anim-monster-hit');
      state.isBusy = false;

      if (state.monsterHp <= 0) {
        if (state.mode === 'endless') {
          // Spawn monster baru & heal kecil di mode Endless
          state.monsterHp = 3;
          state.monsterMaxHp = 3;
          state.heroHp = Math.min(state.heroMaxHp, state.heroHp + 15);
          state.endlessSpriteIdx = (state.endlessSpriteIdx + randInt(1, STAGES.length - 1)) % STAGES.length;
          el.monsterSvgContainer.classList.remove('anim-monster-defeat');
          el.monsterSvgContainer.innerHTML = MONSTER_SVGS[STAGES[state.endlessSpriteIdx].sprite];
          spawnFloatingText(el.heroDamageLayer, '+15 HP', 'text-emerald-300');
          updateHUD();
          loadNextProblem();
        } else if (state.stageIdx + 1 < STAGES.length) {
          showStageClearOverlay();
        } else {
          // Final Boss kalah!
          const stars = calcStageStars();
          saveData.stars[state.stageIdx] = Math.max(saveData.stars[state.stageIdx], stars);
          saveData.unlockedStage = STAGES.length;
          persistSave();
          endGame(true, stars);
        }
      } else {
        loadNextProblem();
      }
    }, 880);

  } else {
    state.isBusy = true;
    state.combo = 0;
    state.wrongOnCurrent += 1;

    SoundFX.wrong();
    btnEl.disabled = true;
    btnEl.classList.add('border-rose-500/70', 'bg-rose-500/15');

    el.equationShield.classList.remove('anim-shield-deflect');
    void el.equationShield.offsetWidth;
    el.equationShield.classList.add('anim-shield-deflect');

    setLog(state.currentProblem.explainWrong(selectedVal));

    setTimeout(() => {
      SoundFX.monsterAttack();
      el.monsterSvgContainer.classList.remove('anim-monster-attack');
      void el.monsterSvgContainer.offsetWidth;
      el.monsterSvgContainer.classList.add('anim-monster-attack');

      el.shell.classList.remove('anim-shake');
      void el.shell.offsetWidth;
      el.shell.classList.add('anim-shake');

      const dmg = 15;
      state.heroHp = Math.max(0, state.heroHp - dmg);
      updateHUD();
      spawnFloatingText(el.heroDamageLayer, `-${dmg}`, 'text-rose-400');

      if (state.wrongOnCurrent >= 2 && state.hintLevel < state.currentProblem.hints.length) {
        el.btnAnalisis.classList.add('anim-nudge');
      }
    }, 180);

    setTimeout(() => {
      el.monsterSvgContainer.classList.remove('anim-monster-attack');
      state.isBusy = false;
      if (state.heroHp <= 0) {
        endGame(false, 0);
      }
    }, 620);
  }
}

function handleAnalisis() {
  if (state.isBusy || !state.currentProblem) return;
  const hints = state.currentProblem.hints;
  if (state.hintLevel >= hints.length) return;

  SoundFX.hint();
  state.stats.hintsUsed += 1;
  const currentHint = hints[state.hintLevel];
  state.hintLevel += 1;
  el.btnAnalisis.classList.remove('anim-nudge');

  renderHintPanel(currentHint, state.hintLevel, hints.length, false);

  if (state.hintLevel < hints.length) {
    el.btnAnalisisText.textContent = `Analisis Lanjutan (${state.hintLevel}/${hints.length})`;
  } else {
    el.btnAnalisisText.textContent = 'Analisis Maksimal';
    el.btnAnalisis.disabled = true;
    el.btnAnalisis.classList.add('opacity-40');
  }
}

function endGame(isWin, starsEarned = 0) {
  state.isBusy = false;
  const accuracy = state.stats.attempts > 0
    ? Math.round((state.stats.correct / state.stats.attempts) * 100)
    : 0;

  el.statCombo.textContent = `${state.maxCombo}x`;
  el.statHints.textContent = `${state.stats.hintsUsed}x`;

  if (state.mode === 'endless') {
    SoundFX.lose();
    el.statLabel1.textContent = 'Skor Arena';
    el.statLabel2.textContent = 'Rekor Terbaik';
    el.statCorrect.textContent = state.endlessScore;
    el.statAccuracy.textContent = saveData.bestEndless;

    el.endStars.classList.add('hidden');
    el.btnRetryStage.classList.remove('hidden');
    el.btnRetryStage.textContent = 'Main Arena Lagi';
    el.endBadge.textContent = 'Arena Selesai';
    el.endBadge.className = 'inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-400/40';
    el.endTitle.textContent = `Skor Akhir: ${state.endlessScore}`;
    el.endSubtitle.textContent = `Akurasi ${accuracy}%. Terus latih refleks aljabarmu di Arena Tanpa Batas!`;
    el.endIcon.innerHTML = `
      <svg class="w-11 h-11 text-purple-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
      </svg>`;
  } else if (isWin) {
    SoundFX.win();
    el.statLabel1.textContent = 'Jawaban Benar';
    el.statLabel2.textContent = 'Akurasi';
    el.statCorrect.textContent = state.stats.correct;
    el.statAccuracy.textContent = `${accuracy}%`;

    renderStarsInto(el.endStars, starsEarned, 'w-8 h-8');
    el.endStars.classList.remove('hidden');
    el.btnRetryStage.classList.add('hidden');

    el.endBadge.textContent = 'Kampanye Tamat!';
    el.endBadge.className = 'inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/40';
    el.endTitle.textContent = 'Golem Aljabar Kalah!';
    el.endSubtitle.textContent = `Luar biasa! Kamu telah menaklukkan semua ${STAGES.length} stage dan membuka Arena Tanpa Batas.`;
    el.endIcon.innerHTML = `
      <svg class="w-11 h-11 text-amber-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M8 21h8m-4-4v4m-5-9a5 5 0 0110 0v1a5 5 0 01-10 0V12zm10-3h2a2 2 0 010 4h-2M7 9H5a2 2 0 000 4h2"></path>
      </svg>`;
  } else {
    SoundFX.lose();
    el.statLabel1.textContent = 'Jawaban Benar';
    el.statLabel2.textContent = 'Akurasi';
    el.statCorrect.textContent = state.stats.correct;
    el.statAccuracy.textContent = `${accuracy}%`;

    const currentStage = STAGES[state.stageIdx];
    el.endStars.classList.add('hidden');
    el.btnRetryStage.classList.remove('hidden');
    el.btnRetryStage.textContent = `Ulangi Stage ${currentStage.id}`;

    el.endBadge.textContent = `Tumbang di Stage ${currentStage.id}`;
    el.endBadge.className = 'inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-400/40';
    el.endTitle.textContent = 'Belum Berhasil!';
    el.endSubtitle.textContent = 'Jangan ragu tekan skill Analisis atau baca Buku Aljabar di Home.';
    el.endIcon.innerHTML = `
      <svg class="w-11 h-11 text-rose-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"></path>
      </svg>`;
  }

  showScreen('end');
}

function toggleMuteUI() {
  const isMuted = SoundFX.toggleMute();
  document.querySelectorAll('.icon-sound-on').forEach(ic => ic.classList.toggle('hidden', isMuted));
  document.querySelectorAll('.icon-sound-off').forEach(ic => ic.classList.toggle('hidden', !isMuted));
  syncSettingsUI();
}

function toggleFreeMode() {
  SoundFX.click();
  saveData.freeMode = !saveData.freeMode;
  persistSave();
  renderHome();
}

/* =========================================================
 * 8. INISIALISASI EVENT
 * ========================================================= */
window.onload = function () {
  let resetConfirmArmed = false;
  renderHome();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Navigasi Menu Utama (Home Screen)
  el.btnMenuPlay.addEventListener('click', () => {
    SoundFX.click();
    showScreen('stages');
  });

  el.btnMenuGrimoire.addEventListener('click', () => {
    SoundFX.click();
    el.modalGrimoire.classList.remove('hidden');
  });

  el.btnMenuSettings.addEventListener('click', () => {
    SoundFX.click();
    resetConfirmArmed = false;
    el.btnSettingReset.textContent = 'Reset Semua Progres';
    syncSettingsUI();
    el.modalSettings.classList.remove('hidden');
  });

  el.btnMenuEndless.addEventListener('click', () => {
    if (!el.btnMenuEndless.disabled) startEndlessMode();
  });

  // Modal Pengaturan
  el.btnCloseSettings.addEventListener('click', () => {
    SoundFX.click();
    el.modalSettings.classList.add('hidden');
  });

  el.btnSettingSound.addEventListener('click', toggleMuteUI);
  el.btnSettingFreemode.addEventListener('click', toggleFreeMode);

  el.btnSettingReset.addEventListener('click', () => {
    SoundFX.click();
    if (!resetConfirmArmed) {
      resetConfirmArmed = true;
      el.btnSettingReset.textContent = 'Yakin Reset? Klik Lagi';
      return;
    }
    resetConfirmArmed = false;
    saveData = { unlockedStage: 0, stars: STAGES.map(() => 0), freeMode: false, bestEndless: 0 };
    persistSave();
    renderHome();
    el.btnSettingReset.textContent = 'Progres Berhasil Direset!';
    setTimeout(() => {
      el.btnSettingReset.textContent = 'Reset Semua Progres';
    }, 1400);
  });

  // Layar Pilih Stage
  el.btnStagesBack.addEventListener('click', () => {
    SoundFX.click();
    showScreen('home');
  });

  el.btnHomeContinue.addEventListener('click', () => {
    const targetIdx = Math.min(saveData.unlockedStage, STAGES.length - 1);
    startStageFromHome(targetIdx);
  });

  el.btnEndless.addEventListener('click', () => {
    if (!el.btnEndless.disabled) startEndlessMode();
  });

  el.btnGrimoire.addEventListener('click', () => {
    SoundFX.click();
    el.modalGrimoire.classList.remove('hidden');
  });

  el.btnCloseGrimoire.addEventListener('click', () => {
    SoundFX.click();
    el.modalGrimoire.classList.add('hidden');
  });

  el.btnFreeMode.addEventListener('click', toggleFreeMode);

  el.muteBtnMenu.addEventListener('click', toggleMuteUI);
  el.muteBtnHome.addEventListener('click', toggleMuteUI);
  el.muteBtnBattle.addEventListener('click', toggleMuteUI);

  // Pause Menu
  el.btnPause.addEventListener('click', () => {
    if (state.isBusy) return;
    SoundFX.click();
    el.modalPause.classList.remove('hidden');
  });

  el.btnResume.addEventListener('click', () => {
    SoundFX.click();
    el.modalPause.classList.add('hidden');
  });

  el.btnPauseRetry.addEventListener('click', () => {
    SoundFX.click();
    el.modalPause.classList.add('hidden');
    if (state.mode === 'endless') startEndlessMode();
    else loadStage(state.stageIdx, false);
  });

  el.btnPauseStages.addEventListener('click', () => {
    SoundFX.click();
    showScreen('stages');
  });

  el.btnPauseHome.addEventListener('click', () => {
    SoundFX.click();
    showScreen('home');
  });

  el.btnAnalisis.addEventListener('click', handleAnalisis);

  // Stage Clear & End Screen
  el.btnNextStage.addEventListener('click', () => {
    SoundFX.click();
    el.overlayStageClear.classList.add('hidden');
    loadStage(state.stageIdx + 1, true);
  });

  el.btnClearStages.addEventListener('click', () => {
    SoundFX.click();
    showScreen('stages');
  });

  el.btnRetryStage.addEventListener('click', () => {
    SoundFX.click();
    if (state.mode === 'endless') startEndlessMode();
    else startStageFromHome(state.stageIdx);
  });

  el.btnEndStages.addEventListener('click', () => {
    SoundFX.click();
    showScreen('stages');
  });

  el.btnEndHome.addEventListener('click', () => {
    SoundFX.click();
    showScreen('home');
  });
};