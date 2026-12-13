/* ============================================================================
   Bio12 Master Platform — Museum-Grade HD Scientific SVG Diagrams
   Chapters 1 & 2 (8 Interactive Anatomical Plates, viewBox: 0 0 800 520)
   Kurdistan Region Grade 12 Scientific Biology (Official Textbook Figures)
   ============================================================================ */

window.BIO12 = window.BIO12 || { chapters: {}, diagrams: [], motionLabs: [], infographics: [] };

window.BIO12.diagrams.push(
  /* ==========================================================================
     DIAGRAM 1-1: Five Main Body Cavities, Diaphragm & Four Primary Tissues
     Figures: شێوە 1-2 (Body Cavities) + شێوە 1-1 (Four Tissues)
     ========================================================================== */
  {
    id: "diag-1-1",
    chapter: 1,
    figRef: "شێوە ١-٢ و ١-١",
    title: "پێنج لەشەکەلێنە سەرەکییەکە، ناوپەنچک و چوار شانەکەی لەش",
    subtitle: "Five Main Body Cavities, Diaphragm & Four Primary Human Tissues",
    priority: "P0",
    testedIn: "٢٠١٨ بەرایی، ٢٠٢٠ خ٣، ٢٠٢٢ بەرایی، ٢٠٢٣ بەرایی، ٢٠٢٤ خ١",
    examTip: "سکە کەلێن تاکە کەلێنە بە ئێسک دەورەنەدراوە (بۆ کشان کاتی خواردن و سکپڕی). سورێنچک لە سنگە کەلێندایە بۆیە کۆئەندامی هەرس لە هەردوو سنگە کەلێن و سکە کەلێن هەیە! ناوپەنچک لە هیچ کەلێنێکدا نییە و پەیکەرە ماسولکەیە.",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="d11-body-sil" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#334155" stop-opacity="0.92"/>
    <stop offset="48%" stop-color="#1e293b" stop-opacity="0.95"/>
    <stop offset="100%" stop-color="#0f172a" stop-opacity="0.96"/>
  </linearGradient>
  <linearGradient id="d11-body-rim" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.75"/>
    <stop offset="50%" stop-color="#94a3b8" stop-opacity="0.45"/>
    <stop offset="100%" stop-color="#818cf8" stop-opacity="0.75"/>
  </linearGradient>
  <radialGradient id="d11-cranial" cx="45%" cy="40%" r="60%">
    <stop offset="0%" stop-color="#c4b5fd"/>
    <stop offset="55%" stop-color="#8b5cf6"/>
    <stop offset="100%" stop-color="#4c1d95"/>
  </radialGradient>
  <linearGradient id="d11-spinal" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#818cf8"/>
    <stop offset="50%" stop-color="#38bdf8"/>
    <stop offset="100%" stop-color="#0284c7"/>
  </linearGradient>
  <radialGradient id="d11-thoracic" cx="45%" cy="42%" r="65%">
    <stop offset="0%" stop-color="#5eead4"/>
    <stop offset="55%" stop-color="#14b8a6"/>
    <stop offset="100%" stop-color="#0f766e"/>
  </radialGradient>
  <linearGradient id="d11-diaphragm" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#ea580c"/>
    <stop offset="50%" stop-color="#fbbf24"/>
    <stop offset="100%" stop-color="#ea580c"/>
  </linearGradient>
  <radialGradient id="d11-abdominal" cx="48%" cy="45%" r="65%">
    <stop offset="0%" stop-color="#fda4af"/>
    <stop offset="55%" stop-color="#f43f5e"/>
    <stop offset="100%" stop-color="#9f1239"/>
  </radialGradient>
  <radialGradient id="d11-pelvic" cx="50%" cy="35%" r="65%">
    <stop offset="0%" stop-color="#f0abfc"/>
    <stop offset="55%" stop-color="#c026d3"/>
    <stop offset="100%" stop-color="#701a75"/>
  </radialGradient>
  <linearGradient id="d11-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152238" stop-opacity="0.94"/>
    <stop offset="100%" stop-color="#0b1322" stop-opacity="0.96"/>
  </linearGradient>
  <linearGradient id="d11-muscle-fib" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fb7185"/>
    <stop offset="50%" stop-color="#e11d48"/>
    <stop offset="100%" stop-color="#9f1239"/>
  </linearGradient>
  <radialGradient id="d11-neuron" cx="45%" cy="45%" r="55%">
    <stop offset="0%" stop-color="#fef08a"/>
    <stop offset="55%" stop-color="#f59e0b"/>
    <stop offset="100%" stop-color="#b45309"/>
  </radialGradient>
  <linearGradient id="d11-epi-cell" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#67e8f9"/>
    <stop offset="100%" stop-color="#0891b2"/>
  </linearGradient>
  <radialGradient id="d11-conn-bg" cx="50%" cy="50%" r="65%">
    <stop offset="0%" stop-color="#1e3a3a"/>
    <stop offset="100%" stop-color="#0c1a24"/>
  </radialGradient>
  <filter id="d11-glow" x="-20%" y="-20%" width="140%" height="140%">
    <feGaussianBlur stdDeviation="4" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>

<rect x="0" y="0" width="800" height="520" fill="none" pointer-events="none"/>

<!-- Subtle scientific grid backdrop on left stage -->
<g opacity="0.14" stroke="#64748b" stroke-width="0.7">
  <line x1="36" y1="72" x2="416" y2="72" stroke-dasharray="3,4"/>
  <line x1="36" y1="222" x2="416" y2="222" stroke-dasharray="3,4"/>
  <line x1="36" y1="281" x2="416" y2="281" stroke-dasharray="3,4"/>
  <line x1="36" y1="344" x2="416" y2="344" stroke-dasharray="3,4"/>
  <line x1="36" y1="424" x2="416" y2="424" stroke-dasharray="3,4"/>
</g>

<!-- LEFT: Lateral Sagittal Human Silhouette (facing LEFT, matching textbook Fig 1-2) -->
<g id="d11-human-figure">
  <!-- Outer soft silhouette halo -->
  <path d="M228 24 C264 24 294 48 298 84 C300 104 292 124 282 138 C280 148 292 158 310 174 C332 194 342 232 338 286 C334 334 320 374 316 404 C314 432 318 468 312 500 L176 500 C172 472 170 444 166 420 C158 394 146 376 146 348 C146 324 152 304 150 282 C146 254 142 224 148 198 C154 176 172 162 186 150 C190 144 188 134 178 132 C164 130 158 122 160 114 C154 110 152 104 156 98 C144 96 142 88 152 78 C154 66 158 54 168 42 C184 28 206 24 228 24 Z"
        fill="url(#d11-body-sil)" stroke="url(#d11-body-rim)" stroke-width="2.4" stroke-linejoin="round"/>

  <!-- Subtle skull bone rim & vertebral column silhouette inside back -->
  <path d="M180 46 C198 30 248 30 274 52 C288 66 290 96 278 118 C272 128 264 134 260 144"
        fill="none" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round" opacity="0.32"/>
  <!-- Ribcage faint bone arcs anteriorly enclosing thoracic cavity -->
  <g fill="none" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round" opacity="0.28">
    <path d="M168 184 Q202 180 244 190"/>
    <path d="M162 204 Q202 200 250 210"/>
    <path d="M159 224 Q204 220 254 230"/>
    <path d="M160 244 Q204 240 256 250"/>
    <path d="M164 264 Q206 260 256 268"/>
  </g>
  <!-- Pelvic bone rim enclosing pelvic cavity -->
  <path d="M276 382 C292 406 290 448 266 468 C242 482 202 474 186 446 C178 430 182 408 194 394"
        fill="none" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round" opacity="0.28"/>

  <!-- 1. CRANIAL CAVITY (کەللە کەلێن) -->
  <path d="M182 68 C184 44 212 36 242 40 C272 44 284 68 278 92 C273 108 256 116 244 114 C228 112 216 106 202 102 C188 98 180 84 182 68 Z"
        fill="url(#d11-cranial)" stroke="#ddd6fe" stroke-width="1.8" filter="url(#d11-glow)"/>
  <!-- Subtle brain gyri lines inside cranial cavity -->
  <g fill="none" stroke="#ede9fe" stroke-width="1.2" opacity="0.52" stroke-linecap="round">
    <path d="M196 66 Q214 52 232 64 Q248 52 264 68"/>
    <path d="M194 82 Q216 74 236 86 Q254 78 268 90"/>
    <path d="M210 96 Q230 92 250 100"/>
  </g>

  <!-- 2. SPINAL CAVITY (دڕکە کەلێن) continuous with cranial cavity -->
  <path d="M262 106 C276 118 286 142 292 174 C300 218 304 264 298 312 C294 342 288 366 284 388 L270 384 C274 362 280 338 284 308 C288 264 284 220 278 178 C272 148 264 128 250 112 Z"
        fill="url(#d11-spinal)" stroke="#bae6fd" stroke-width="1.5" filter="url(#d11-glow)"/>
  <!-- Vertebral segments tick detail -->
  <g stroke="#e0f2fe" stroke-width="1.2" opacity="0.6" stroke-linecap="round">
    <line x1="276" y1="145" x2="288" y2="143"/>
    <line x1="281" y1="168" x2="293" y2="166"/>
    <line x1="285" y1="192" x2="297" y2="190"/>
    <line x1="288" y1="216" x2="300" y2="215"/>
    <line x1="289" y1="242" x2="301" y2="242"/>
    <line x1="288" y1="268" x2="300" y2="269"/>
    <line x1="285" y1="296" x2="297" y2="298"/>
    <line x1="281" y1="324" x2="293" y2="327"/>
    <line x1="276" y1="352" x2="288" y2="356"/>
  </g>

  <!-- 3. THORACIC CAVITY (سنگە کەلێن) -->
  <path d="M196 164 C220 158 248 164 264 180 C272 206 274 246 270 282 C244 264 202 260 166 282 C158 248 160 206 174 182 C180 172 188 166 196 164 Z"
        fill="url(#d11-thoracic)" fill-opacity="0.88" stroke="#99f6e4" stroke-width="1.8"/>
  <!-- Subtle internal organs in Thoracic: Lung lobe, Heart, Esophagus -->
  <path d="M236 164 L242 276" stroke="#fed7aa" stroke-width="3.2" stroke-linecap="round" opacity="0.55"/>
  <path d="M180 198 C184 182 210 180 222 198 C230 214 226 242 214 252 C196 256 178 240 178 218 Z"
        fill="#042f2e" fill-opacity="0.28" stroke="#ccfbf1" stroke-width="1" opacity="0.7"/>
  <path d="M194 228 C194 218 208 216 214 226 C218 238 206 250 198 250 C190 246 190 236 194 228 Z"
        fill="#fb7185" fill-opacity="0.55" stroke="#fecdd3" stroke-width="1"/>

  <!-- 4. DIAPHRAGM (ناوپەنچک) — Muscular Dome separating Thoracic & Abdominal -->
  <path d="M161 288 Q216 256 274 288 Q275 297 268 300 Q216 271 166 299 Q159 296 161 288 Z"
        fill="url(#d11-diaphragm)" stroke="#fef3c7" stroke-width="1.6" filter="url(#d11-glow)"/>
  <path d="M174 290 Q216 266 262 290" fill="none" stroke="#fffbeb" stroke-width="1.1" stroke-dasharray="4,3" opacity="0.7"/>

  <!-- 5. ABDOMINAL CAVITY (سکە کەلێن) — Largest, NO anterior enclosing bone -->
  <path d="M166 301 Q216 274 268 301 C272 332 268 364 260 390 L176 390 C162 366 158 334 166 301 Z"
        fill="url(#d11-abdominal)" fill-opacity="0.86" stroke="#fecdd3" stroke-width="1.8"/>
  <!-- Dashed expansion indicator on anterior abdominal wall (no enclosing bone!) -->
  <path d="M150 314 Q140 345 154 382" fill="none" stroke="#fda4af" stroke-width="2" stroke-dasharray="4,4" stroke-linecap="round"/>
  <!-- Subtle stomach + intestines silhouette -->
  <path d="M188 310 C206 304 224 316 220 330 C216 342 194 344 186 334 C180 326 180 314 188 310 Z"
        fill="#881337" fill-opacity="0.35" stroke="#ffe4e6" stroke-width="1" opacity="0.65"/>
  <path d="M184 352 C196 344 218 358 232 350 C244 344 248 364 234 372 C216 380 190 374 184 364"
        fill="none" stroke="#ffe4e6" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/>

  <!-- 6. PELVIC CAVITY (حەوزە کەلێن) -->
  <path d="M178 394 L258 394 C266 416 262 444 242 458 C222 466 196 456 186 436 C178 420 176 406 178 394 Z"
        fill="url(#d11-pelvic)" fill-opacity="0.88" stroke="#f5d0fe" stroke-width="1.8"/>
  <!-- Subtle bladder/reproductive hint -->
  <ellipse cx="212" cy="428" rx="14" ry="11" fill="#4a044e" fill-opacity="0.32" stroke="#fae8ff" stroke-width="1" opacity="0.65"/>
</g>

<!-- RIGHT PANEL: 2x2 Microscopy Plate of the 4 Primary Human Tissues (شێوە 1-1) -->
<g id="d11-tissues-panel">
  <rect x="436" y="22" width="346" height="476" rx="18" fill="url(#d11-panel)" stroke="#334155" stroke-width="1.6"/>
  <rect x="454" y="34" width="310" height="30" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="1"/>

  <!-- Tile (أ): Muscle Tissue (ماسولکە شانە) -->
  <g transform="translate(454, 78)">
    <rect x="0" y="0" width="148" height="192" rx="14" fill="#18121e" stroke="#f43f5e" stroke-opacity="0.55" stroke-width="1.4"/>
    <g transform="translate(10, 26)">
      <!-- 4 striated cylindrical muscle fibers -->
      <rect x="0" y="6" width="128" height="24" rx="10" fill="url(#d11-muscle-fib)"/>
      <rect x="0" y="38" width="128" height="24" rx="10" fill="url(#d11-muscle-fib)"/>
      <rect x="0" y="70" width="128" height="24" rx="10" fill="url(#d11-muscle-fib)"/>
      <rect x="0" y="102" width="128" height="24" rx="10" fill="url(#d11-muscle-fib)"/>
      <!-- Striations (dark/light sarcomere bands) -->
      <g stroke="#ffe4e6" stroke-width="1.6" opacity="0.52">
        <line x1="16" y1="7" x2="16" y2="125"/><line x1="28" y1="7" x2="28" y2="125"/>
        <line x1="40" y1="7" x2="40" y2="125"/><line x1="52" y1="7" x2="52" y2="125"/>
        <line x1="64" y1="7" x2="64" y2="125"/><line x1="76" y1="7" x2="76" y2="125"/>
        <line x1="88" y1="7" x2="88" y2="125"/><line x1="100" y1="7" x2="100" y2="125"/>
        <line x1="112" y1="7" x2="112" y2="125"/>
      </g>
      <!-- Peripheral flattened multinucleated nuclei -->
      <g fill="#4c1d95" stroke="#c4b5fd" stroke-width="0.9">
        <ellipse cx="24" cy="11" rx="7" ry="3"/><ellipse cx="86" cy="25" rx="7" ry="3"/>
        <ellipse cx="56" cy="43" rx="7" ry="3"/><ellipse cx="108" cy="57" rx="7" ry="3"/>
        <ellipse cx="32" cy="75" rx="7" ry="3"/><ellipse cx="94" cy="89" rx="7" ry="3"/>
        <ellipse cx="66" cy="107" rx="7" ry="3"/><ellipse cx="20" cy="121" rx="7" ry="3"/>
      </g>
    </g>
  </g>

  <!-- Tile (ب): Nervous Tissue (دەمارە شانە) -->
  <g transform="translate(616, 78)">
    <rect x="0" y="0" width="148" height="192" rx="14" fill="#171422" stroke="#f59e0b" stroke-opacity="0.55" stroke-width="1.4"/>
    <!-- Glial support dots -->
    <g fill="#6366f1" opacity="0.45">
      <circle cx="24" cy="50" r="3.2"/><circle cx="124" cy="56" r="2.8"/>
      <circle cx="30" cy="144" r="3"/><circle cx="118" cy="146" r="3.4"/>
      <circle cx="108" cy="112" r="2.4"/>
    </g>
    <!-- Dendrites & long axon -->
    <g fill="none" stroke="#fbbf24" stroke-linecap="round">
      <path d="M68 88 C56 68 42 54 24 44" stroke-width="2.6"/>
      <path d="M44 58 C38 46 38 36 44 30" stroke-width="1.7"/>
      <path d="M74 82 C78 62 90 48 108 38" stroke-width="2.6"/>
      <path d="M88 54 C96 52 108 54 118 48" stroke-width="1.6"/>
      <path d="M62 96 C44 98 30 108 18 122" stroke-width="2.5"/>
      <path d="M66 106 C56 122 46 138 36 154" stroke-width="2.3"/>
      <!-- Axon extending down-right with myelin sheaths -->
      <path d="M82 104 C98 118 114 134 134 156" stroke-width="3.2" stroke="#f59e0b"/>
    </g>
    <g fill="#fde68a" fill-opacity="0.32" stroke="#fbbf24" stroke-width="1">
      <rect x="86" y="108" width="16" height="8" rx="4" transform="rotate(42 94 112)"/>
      <rect x="104" y="126" width="16" height="8" rx="4" transform="rotate(42 112 130)"/>
    </g>
    <!-- Star-shaped Soma (cell body) -->
    <path d="M72 78 L80 88 L92 94 L82 104 L76 116 L66 106 L54 100 L64 90 Z"
          fill="url(#d11-neuron)" stroke="#fef08a" stroke-width="1.3"/>
    <circle cx="72" cy="96" r="6.5" fill="#7c2d12" stroke="#fef08a" stroke-width="1"/>
    <circle cx="72" cy="96" r="2.2" fill="#fef08a"/>
  </g>

  <!-- Tile (ج): Epithelial Tissue (ڕووکەشە شانە) -->
  <g transform="translate(454, 286)">
    <rect x="0" y="0" width="148" height="196" rx="14" fill="#0d1d2b" stroke="#06b6d4" stroke-opacity="0.6" stroke-width="1.4"/>
    <!-- Basement membrane -->
    <rect x="12" y="138" width="124" height="14" rx="5" fill="#475569" stroke="#94a3b8" stroke-width="1"/>
    <!-- Tightly packed multi-layer epithelial sheets -->
    <g stroke="#cffafe" stroke-width="1.1">
      <!-- Bottom cuboidal layer -->
      <rect x="14" y="108" width="24" height="30" rx="3" fill="url(#d11-epi-cell)"/>
      <rect x="38" y="108" width="24" height="30" rx="3" fill="url(#d11-epi-cell)"/>
      <rect x="62" y="108" width="24" height="30" rx="3" fill="url(#d11-epi-cell)"/>
      <rect x="86" y="108" width="24" height="30" rx="3" fill="url(#d11-epi-cell)"/>
      <rect x="110" y="108" width="24" height="30" rx="3" fill="url(#d11-epi-cell)"/>
      <!-- Middle layer -->
      <rect x="14" y="84" width="30" height="24" rx="4" fill="#22d3ee" fill-opacity="0.82"/>
      <rect x="44" y="84" width="30" height="24" rx="4" fill="#22d3ee" fill-opacity="0.82"/>
      <rect x="74" y="84" width="30" height="24" rx="4" fill="#22d3ee" fill-opacity="0.82"/>
      <rect x="104" y="84" width="30" height="24" rx="4" fill="#22d3ee" fill-opacity="0.82"/>
      <!-- Top flattened protective squamous surface cells -->
      <rect x="14" y="68" width="40" height="16" rx="5" fill="#67e8f9" fill-opacity="0.72"/>
      <rect x="54" y="68" width="40" height="16" rx="5" fill="#67e8f9" fill-opacity="0.72"/>
      <rect x="94" y="68" width="40" height="16" rx="5" fill="#67e8f9" fill-opacity="0.72"/>
    </g>
    <!-- Nuclei inside epithelial cells -->
    <g fill="#083344">
      <circle cx="26" cy="123" r="4.5"/><circle cx="50" cy="123" r="4.5"/><circle cx="74" cy="123" r="4.5"/>
      <circle cx="98" cy="123" r="4.5"/><circle cx="122" cy="123" r="4.5"/>
      <ellipse cx="29" cy="96" rx="5" ry="3.5"/><ellipse cx="59" cy="96" rx="5" ry="3.5"/>
      <ellipse cx="89" cy="96" rx="5" ry="3.5"/><ellipse cx="119" cy="96" rx="5" ry="3.5"/>
      <ellipse cx="34" cy="76" rx="6" ry="2.2"/><ellipse cx="74" cy="76" rx="6" ry="2.2"/><ellipse cx="114" cy="76" rx="6" ry="2.2"/>
    </g>
    <!-- Subtle cilia / protective barrier sheen on top -->
    <path d="M18 62 Q74 56 130 62" fill="none" stroke="#a5f3fc" stroke-width="1.4" stroke-dasharray="2,3"/>
  </g>

  <!-- Tile (د): Connective Tissue (بەستەرە شانە) — abundant Matrix + fibers + embedded cells -->
  <g transform="translate(616, 286)">
    <rect x="0" y="0" width="148" height="196" rx="14" fill="url(#d11-conn-bg)" stroke="#10b981" stroke-opacity="0.6" stroke-width="1.4"/>
    <!-- Matrix shimmering dots -->
    <g fill="#34d399" opacity="0.22">
      <circle cx="30" cy="60" r="18"/><circle cx="112" cy="86" r="22"/><circle cx="62" cy="136" r="20"/>
    </g>
    <!-- Wavy collagen & elastic fibers crossing the Matrix -->
    <g fill="none" stroke-linecap="round">
      <path d="M12 68 Q48 52 84 74 T138 66" stroke="#fde68a" stroke-width="4.5" opacity="0.65"/>
      <path d="M10 116 Q54 96 92 122 T138 108" stroke="#fde68a" stroke-width="4" opacity="0.6"/>
      <path d="M22 46 Q68 92 124 152" stroke="#34d399" stroke-width="2" opacity="0.8"/>
      <path d="M126 48 Q74 100 18 150" stroke="#6ee7b7" stroke-width="1.8" opacity="0.75"/>
      <path d="M14 146 Q72 132 136 144" stroke="#a7f3d0" stroke-width="1.5" stroke-dasharray="4,3" opacity="0.7"/>
    </g>
    <!-- Scattered cells embedded inside abundant Matrix -->
    <g>
      <ellipse cx="44" cy="78" rx="11" ry="6.5" fill="#10b981" stroke="#d1fae5" stroke-width="1.2" transform="rotate(-18 44 78)"/>
      <circle cx="44" cy="78" r="2.8" fill="#064e3b"/>
      <ellipse cx="104" cy="70" rx="10" ry="6" fill="#059669" stroke="#d1fae5" stroke-width="1.2" transform="rotate(22 104 70)"/>
      <circle cx="104" cy="70" r="2.6" fill="#064e3b"/>
      <ellipse cx="78" cy="118" rx="12" ry="7" fill="#10b981" stroke="#d1fae5" stroke-width="1.2" transform="rotate(10 78 118)"/>
      <circle cx="78" cy="118" r="3" fill="#064e3b"/>
      <ellipse cx="36" cy="134" rx="9.5" ry="5.5" fill="#34d399" stroke="#ecfdf5" stroke-width="1.1" transform="rotate(-10 36 134)"/>
      <circle cx="36" cy="134" r="2.4" fill="#064e3b"/>
    </g>
  </g>
</g>

<!-- Optional Static Labels (Auto-hidden in Blind Quiz Mode) -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <!-- Main Left Header Pill -->
  <rect x="76" y="12" width="230" height="26" rx="13" fill="#0f172a" fill-opacity="0.86" stroke="#38bdf8" stroke-opacity="0.5"/>
  <text x="191" y="30" fill="#e0f2fe" font-size="12.5">پێنج لەشەکەلێنە سەرەکییەکە (شێوە ١-٢)</text>

  <!-- Right Panel Header -->
  <text x="609" y="54" fill="#bae6fd" font-size="12.5">چوار شانە سەرەکییەکەی لەش (شێوە ١-١)</text>

  <!-- 4 Tissue Tile Labels -->
  <text x="528" y="96" fill="#fda4af" font-size="11.5">(أ) ماسولکە شانە</text>
  <text x="528" y="261" fill="#cbd5e1" font-size="10">گرژبوون و جووڵە</text>

  <text x="690" y="96" fill="#fcd34d" font-size="11.5">(ب) دەمارە شانە</text>
  <text x="690" y="261" fill="#cbd5e1" font-size="10">ڕاگەیاندنی کارەبایی</text>

  <text x="528" y="305" fill="#67e8f9" font-size="11.5">(ج) ڕووکەشە شانە</text>
  <text x="528" y="473" fill="#cbd5e1" font-size="10">ڕووپۆش و پاراستن</text>

  <text x="690" y="305" fill="#6ee7b7" font-size="11.5">(د) بەستەرە شانە</text>
  <text x="690" y="473" fill="#cbd5e1" font-size="10">نێوانە ماددە (Matrix)</text>

  <!-- Anterior Abdominal Expansion Note -->
  <rect x="26" y="328" width="114" height="34" rx="9" fill="#0f172a" fill-opacity="0.86" stroke="#fb7185" stroke-opacity="0.55"/>
  <text x="83" y="343" fill="#fda4af" font-size="10">بێ ئێسک لە پێشەوە</text>
  <text x="83" y="356" fill="#cbd5e1" font-size="9.2">(بۆ کشان)</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 224, y: 72,
        labelKu: "کەللە کەلێن",
        labelEn: "Cranial Cavity",
        desc: "کەلێنی ناو کەللەی سەرە کە دەماخ (تەنها یەک ئەندام) دەپارێزێت و ڕاستەوخۆ بە دڕکە کەلێنەوە بەستراوە.",
        wizariNote: "ناوەندە کۆئەندامی دەمار (CNS) تەنها لە کەللە کەلێن و دڕکە کەلێندایە (وزاری ٢٠١٩ خ١)."
      },
      {
        num: 2, x: 292, y: 218,
        labelKu: "دڕکە کەلێن",
        labelEn: "Spinal Cavity",
        desc: "بە درێژایی بڕبڕەی پشت درێژدەبێتەوە و دڕکەپەتک (تەنها یەک ئەندام) دەپارێزێت و بە کەللە کەلێنەوە بەستراوە.",
        wizariNote: "کەللە کەلێن و دڕکە کەلێن هەردووکیان تەنها یەک ئەندامی ناوەندە کۆئەندامی دەماریان تێدایە."
      },
      {
        num: 3, x: 210, y: 222,
        labelKu: "سنگە کەلێن",
        labelEn: "Thoracic Cavity",
        desc: "کەلێنی سەرەوەی قەدە (نێوان مل و ناوپەنچک)؛ دڵ، سییەکان، بۆڕی هەوا و سورێنچکی تێدایە و بە قەفەزەی سنگ دەورەدراوە.",
        wizariNote: "تەڵەی زێڕینی وزاری (٢٠٢٠ خ٣): سورێنچک لە سنگە کەلێندایە، کەواتە کۆئەندامی هەرس لە سنگە کەلێن و سکە کەلێنیش هەیە! هەروەها تاکە کەلێنە دڵەماسولکەی تێدایە."
      },
      {
        num: 4, x: 218, y: 280,
        labelKu: "ناوپەنچک",
        labelEn: "Diaphragm",
        desc: "دیوارێکی پەیکەرە ماسولکەیی قوببەییە، سنگە کەلێن (لە سەرەوە) و سکە کەلێن (لە خوارەوە) لێک جیادەکاتەوە و ڕۆڵی سەرەکی لە هەناسەداندا هەیە.",
        wizariNote: "ناوپەنچک خۆی لە هیچ کام لە کەلێنەکاندا نییە و پەیکەرە ماسولکەیەکە کە هەم خۆویست و هەم خۆنەویست کاردەکات (وزاری ٢٠٢٤ خ١)."
      },
      {
        num: 5, x: 214, y: 344,
        labelKu: "سکە کەلێن",
        labelEn: "Abdominal Cavity",
        desc: "گەورەترین لەشەکەلێنە (ژێر ناوپەنچک و سەرووی حەوز)؛ گەدە، جگەر، پەنکریاس، ڕیخۆڵەکان و گورچیلەکانی تێدایە.",
        wizariNote: "تاکە لەشەکەلێنی سەرەکییە کە بە ئێسک دەورەنەدراوە بۆ ئەوەی بتوانێت بکشێت کاتی خواردن خواردن یان سکپڕی!"
      },
      {
        num: 6, x: 224, y: 426,
        labelKu: "حەوزە کەلێن",
        labelEn: "Pelvic Cavity",
        desc: "دەکەوێتە ناو ئێسکەکانی پشتێنەی حەوزەوە و ئەندامەکانی کۆئەندامی زاوزێ (منداڵدان، هێلکەدان) و دەرهاویشتن (میزڵدان) دەپارێزێت.",
        wizariNote: "دڵە لوولە (سوڕان) و چێوە کۆئەندامی دەمار لە هەموو ٥ کەلێنەکەدا هەن، بەڵام حەوزە کەلێن تایبەتە بە زاوزێ و دەرهاویشتن."
      },
      {
        num: 7, x: 528, y: 392,
        labelKu: "ڕووکەشە شانە (شێوە ١-١ ج)",
        labelEn: "Epithelial Tissue",
        desc: "لە خانەی بەیەکەوەنووساو پێکدێت کە ڕووە ناوەکی و دەرەکییەکانی لەش دادەپۆشن و ڕژێنەکان پێکدێنن.",
        wizariNote: "سێ نموونەکەی کتێب: ١) ناوپۆشی لوولەی خوێن (١ چین خانەی تەخت)، ٢) ناوپۆشی بۆڕی هەوا (کوڵکدار + لینجە)، ٣) چینی دەرەوەی پێست (تەخت و مردوو)."
      },
      {
        num: 8, x: 690, y: 392,
        labelKu: "بەستەرە شانە (شێوە ١-١ د)",
        labelEn: "Connective Tissue",
        desc: "زۆرترین و هەمەجۆرترین شانەی لەشە؛ خانەکانی لە نێوانە ماددە (Matrix)دا نقوم بوون کە دەکرێت ڕەق، نیمچە ڕەق، یان شل بێت.",
        wizariNote: "سێ جۆری Matrix (تەڵەی ساڵانە): کریستاڵیی ڕەق = ئێسک؛ ڕیشاڵیی نیمچە ڕەق = کڕکڕاگە، ژێ، بەستەر، چەوری؛ شل = خوێن!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 1-2: Axial vs Appendicular Skeleton & All 7 Joint Types
     Figures: شێوە 1-3 (Skeleton Color-Coded) + شێوە 1-7 (Joint Types)
     ========================================================================== */
  {
    id: "diag-1-2",
    chapter: 1,
    figRef: "شێوە ١-٣ و ١-٧",
    title: "ئێسکە پەیکەر (تەوەرە بەرامبەر پەلە) و جۆرەکانی جومگە",
    subtitle: "Axial (Purple) vs Appendicular (Gold) Skeleton & All Joint Types",
    priority: "P0",
    testedIn: "٢٠١٥ خ٢، ٢٠١٧ بەرایی، ٢٠١٩ خ٢، ٢٠٢١ بەرایی، ٢٠٢٤ خ١ و خ٢",
    examTip: "چەڵەمە و دەفە و حەوز (کلۆت و موسڵدان) بە ڕەنگی زەردن واتە سەر بە پەلە پەیکەرن! بەڵام کۆڵەی سنگ و پەراسوو و سێبەندە بڕبڕە ئەرخەوانین (تەوەرە پەیکەر). تەوەرە پەیکەر هەرسێ جۆر جومگەی تێدایە چونکە جومگەی تەوەرەیی بزێو لە ملدایە!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="d12-axial" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#e9d5ff"/>
    <stop offset="45%" stop-color="#a855f7"/>
    <stop offset="100%" stop-color="#6b21a8"/>
  </linearGradient>
  <linearGradient id="d12-axial-soft" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#d8b4fe"/>
    <stop offset="100%" stop-color="#7e22ce"/>
  </linearGradient>
  <linearGradient id="d12-append" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#fef08a"/>
    <stop offset="50%" stop-color="#f59e0b"/>
    <stop offset="100%" stop-color="#b45309"/>
  </linearGradient>
  <linearGradient id="d12-append-h" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#fde047"/>
    <stop offset="50%" stop-color="#eab308"/>
    <stop offset="100%" stop-color="#a16207"/>
  </linearGradient>
  <linearGradient id="d12-card" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#17243a" stop-opacity="0.93"/>
    <stop offset="100%" stop-color="#0b1322" stop-opacity="0.95"/>
  </linearGradient>
  <radialGradient id="d12-center-glow" cx="50%" cy="48%" r="48%">
    <stop offset="0%" stop-color="#a855f7" stop-opacity="0.16"/>
    <stop offset="60%" stop-color="#f59e0b" stop-opacity="0.06"/>
    <stop offset="100%" stop-color="#0b1220" stop-opacity="0"/>
  </radialGradient>
</defs>

<rect x="0" y="0" width="800" height="520" fill="none" pointer-events="none"/>
<ellipse cx="400" cy="260" rx="190" ry="236" fill="url(#d12-center-glow)"/>

<!-- LEADER LINES connecting Joint Medallions to exact skeleton locations -->
<g fill="none" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.72">
  <path d="M196 86 L378 46" stroke="#c084fc"/>
  <path d="M196 186 L390 112" stroke="#38bdf8"/>
  <path d="M196 290 L388 248" stroke="#34d399"/>
  <path d="M196 404 L298 302" stroke="#fbbf24"/>
  <path d="M196 426 L362 476" stroke="#fbbf24" opacity="0.55"/>
  <path d="M604 126 L468 150" stroke="#fb7185"/>
  <path d="M604 150 L446 294" stroke="#fb7185" opacity="0.55"/>
  <path d="M604 238 L488 228" stroke="#22d3ee"/>
  <path d="M604 260 L436 398" stroke="#22d3ee" opacity="0.55"/>
  <path d="M604 352 L512 316" stroke="#f59e0b"/>
</g>

<!-- ======================================================================
     CENTER: FULL HUMAN SKELETON (PURPLE = AXIAL, GOLD = APPENDICULAR)
     ====================================================================== -->
<g id="d12-skeleton" stroke="#1e1b4b" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round">

  <!-- APPENDICULAR (GOLD): Scapulae behind upper ribs -->
  <path d="M332 142 L366 138 L356 188 L334 176 Z" fill="url(#d12-append)" stroke="#78350f"/>
  <path d="M468 142 L434 138 L444 188 L466 176 Z" fill="url(#d12-append)" stroke="#78350f"/>

  <!-- AXIAL (PURPLE): Vertebral Column (Cervical -> Thoracic -> Lumbar -> Sacrum) -->
  <g fill="url(#d12-axial-soft)" stroke="#3b0764">
    <!-- Cervical vertebrae (C1-C7) -->
    <rect x="392" y="102" width="16" height="6" rx="2.5"/>
    <rect x="391" y="110" width="18" height="6" rx="2.5"/>
    <rect x="391" y="118" width="18" height="6" rx="2.5"/>
    <rect x="390" y="126" width="20" height="7" rx="2.5"/>
    <!-- Thoracic behind sternum -->
    <rect x="390" y="136" width="20" height="82" rx="4" opacity="0.72"/>
    <!-- Lumbar vertebrae with cyan cartilage intervertebral discs -->
    <rect x="387" y="220" width="26" height="10" rx="3"/>
    <rect x="386" y="233" width="28" height="10" rx="3"/>
    <rect x="385" y="246" width="30" height="11" rx="3"/>
    <rect x="386" y="260" width="28" height="10" rx="3"/>
    <!-- Sacrum (سێبەندە بڕبڕەکان — AXIAL purple!) -->
    <path d="M385 273 L415 273 L408 302 L400 310 L392 302 Z" fill="url(#d12-axial)"/>
  </g>
  <!-- Semimovable cartilage discs between lumbar vertebrae -->
  <g fill="#5eead4" stroke="none">
    <rect x="388" y="230" width="24" height="3" rx="1.5"/>
    <rect x="387" y="243" width="26" height="3" rx="1.5"/>
    <rect x="387" y="257" width="26" height="3" rx="1.5"/>
    <rect x="388" y="270" width="24" height="3" rx="1.5"/>
  </g>

  <!-- AXIAL (PURPLE): Skull (کەللە + شەویلگەکان) -->
  <g stroke="#3b0764">
    <path d="M372 64 C370 38 384 26 400 26 C416 26 430 38 428 64 C427 76 420 84 416 90 L414 102 C408 106 392 106 386 102 L384 90 C380 84 373 76 372 64 Z"
          fill="url(#d12-axial)"/>
    <!-- Fixed cranial suture zig-zag line -->
    <path d="M382 46 L388 42 L394 47 L400 41 L406 47 L412 42 L418 46"
          fill="none" stroke="#3b0764" stroke-width="1.6"/>
    <!-- Orbits, nasal aperture & teeth -->
    <ellipse cx="389" cy="64" rx="6.5" ry="5.5" fill="#1e1b4b"/>
    <ellipse cx="411" cy="64" rx="6.5" ry="5.5" fill="#1e1b4b"/>
    <path d="M400 69 L397 78 L403 78 Z" fill="#1e1b4b"/>
    <path d="M388 89 Q400 94 412 89" fill="none" stroke="#f3e8ff" stroke-width="2.4" stroke-dasharray="2.5,1.8"/>
  </g>

  <!-- AXIAL (PURPLE): Ribcage (پەراسووەکان) & Sternum (کۆڵەی سنگ) -->
  <g fill="none" stroke="url(#d12-axial)" stroke-width="5" stroke-linecap="round">
    <!-- Left viewer ribs -->
    <path d="M392 142 C362 138 346 146 346 156 C346 164 366 162 391 156"/>
    <path d="M392 156 C356 152 340 164 342 174 C344 182 366 178 391 170"/>
    <path d="M392 170 C354 168 338 182 342 192 C346 200 368 194 391 184"/>
    <path d="M392 184 C354 184 340 198 346 208 C352 216 372 208 391 198"/>
    <path d="M392 198 C358 200 346 212 354 222 C362 228 378 218 392 208"/>
    <path d="M390 212 C366 218 358 228 366 234" stroke-width="4"/>
    <!-- Right viewer ribs -->
    <path d="M408 142 C438 138 454 146 454 156 C454 164 434 162 409 156"/>
    <path d="M408 156 C444 152 460 164 458 174 C456 182 434 178 409 170"/>
    <path d="M408 170 C446 168 462 182 458 192 C454 200 432 194 409 184"/>
    <path d="M408 184 C446 184 460 198 454 208 C448 216 428 208 409 198"/>
    <path d="M408 198 C442 200 454 212 446 222 C438 228 422 218 408 208"/>
    <path d="M410 212 C434 218 442 228 434 234" stroke-width="4"/>
  </g>
  <!-- Costal cartilage translucent cyan strips connecting ribs to sternum -->
  <g fill="none" stroke="#67e8f9" stroke-width="2.2" opacity="0.65">
    <line x1="382" y1="158" x2="393" y2="155"/><line x1="418" y1="158" x2="407" y2="155"/>
    <line x1="380" y1="173" x2="393" y2="169"/><line x1="420" y1="173" x2="407" y2="169"/>
    <line x1="380" y1="188" x2="393" y2="183"/><line x1="420" y1="188" x2="407" y2="183"/>
    <line x1="382" y1="203" x2="394" y2="196"/><line x1="418" y1="203" x2="406" y2="196"/>
  </g>
  <!-- Sternum (کۆڵەی سنگ — AXIAL purple!) -->
  <path d="M391 138 L409 138 L406 152 L407 202 L400 214 L393 202 L394 152 Z"
        fill="url(#d12-axial)" stroke="#3b0764" stroke-width="1.4"/>

  <!-- APPENDICULAR (GOLD): Clavicles (چەڵەمە — TRAP: Appendicular!) -->
  <path d="M392 138 C372 132 352 130 334 140" fill="none" stroke="url(#d12-append-h)" stroke-width="6.5"/>
  <path d="M408 138 C428 132 448 130 466 140" fill="none" stroke="url(#d12-append-h)" stroke-width="6.5"/>

  <!-- APPENDICULAR (GOLD): Pelvic Girdle (کلۆت و موسڵدان) -->
  <g fill="url(#d12-append)" stroke="#78350f" stroke-width="1.3">
    <path d="M385 270 C362 258 344 268 346 288 C348 308 362 320 380 318 C392 316 396 306 398 304 L390 296 C382 302 372 302 368 294 C366 286 376 278 385 276 Z"/>
    <path d="M415 270 C438 258 456 268 454 288 C452 308 438 320 420 318 C408 316 404 306 402 304 L410 296 C418 302 428 302 432 294 C434 286 424 278 415 276 Z"/>
    <!-- Pubic symphysis bridge -->
    <rect x="394" y="302" width="12" height="7" rx="3" fill="#5eead4" stroke="#0f766e" stroke-width="0.9"/>
  </g>

  <!-- APPENDICULAR (GOLD): Upper Limbs (Humerus, Radius, Ulna, Hands) -->
  <g stroke="#78350f" stroke-width="1.2">
    <!-- Viewer-LEFT Arm -->
    <circle cx="332" cy="149" r="9.5" fill="url(#d12-append)"/> <!-- Humeral head -->
    <path d="M326 156 L337 156 L326 226 L314 224 Z" fill="url(#d12-append)"/> <!-- Humerus -->
    <path d="M315 229 L321 231 L302 294 L296 292 Z" fill="url(#d12-append)"/> <!-- Radius (lateral) -->
    <path d="M323 230 L329 231 L312 294 L306 293 Z" fill="url(#d12-append-h)"/> <!-- Ulna (medial) -->
    <!-- Left Carpals (wrist gliding), Metacarpals & Phalanges -->
    <rect x="293" y="294" width="21" height="10" rx="4" fill="#fde047"/>
    <path d="M294 304 L284 320 M298 305 L293 332 M303 305 L302 336 M308 305 L311 334 M313 304 L319 327"
          stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round"/>

    <!-- Viewer-RIGHT Arm (slightly flexed to showcase elbow hinge & thumb saddle!) -->
    <circle cx="468" cy="149" r="9.5" fill="url(#d12-append)"/> <!-- Shoulder ball-and-socket -->
    <path d="M463 156 L474 156 L488 224 L476 226 Z" fill="url(#d12-append)"/> <!-- Humerus -->
    <path d="M482 230 L488 228 L508 292 L502 294 Z" fill="url(#d12-append)"/> <!-- Radius (thumb side) -->
    <path d="M474 231 L480 230 L498 293 L492 294 Z" fill="url(#d12-append-h)"/> <!-- Ulna -->
    <!-- Right Wrist & Open Hand showing prominent Thumb Saddle joint -->
    <rect x="490" y="294" width="21" height="10" rx="4" fill="#fde047"/>
    <path d="M510 304 L524 316" stroke="#fbbf24" stroke-width="4.2" stroke-linecap="round"/> <!-- Thumb -->
    <path d="M505 305 L511 333 M500 305 L502 337 M495 305 L493 334 M491 304 L485 326"
          stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round"/>
  </g>

  <!-- APPENDICULAR (GOLD): Lower Limbs (Femur, Patella, Tibia, Fibula, Feet) -->
  <g stroke="#78350f" stroke-width="1.2">
    <!-- Viewer-LEFT Leg -->
    <circle cx="356" cy="298" r="9.5" fill="url(#d12-append)"/> <!-- Femoral head -->
    <path d="M352 302 L364 306 L374 394 L358 394 Z" fill="url(#d12-append)"/> <!-- Femur -->
    <ellipse cx="366" cy="397" rx="7.5" ry="6.5" fill="#fef08a"/> <!-- Patella -->
    <path d="M362 404 L374 404 L371 474 L361 474 Z" fill="url(#d12-append)"/> <!-- Tibia (thick medial) -->
    <path d="M354 407 L359 407 L357 474 L352 474 Z" fill="url(#d12-append-h)"/> <!-- Fibula (thin lateral) -->
    <path d="M352 476 L373 476 L370 492 L340 496 C336 492 342 482 352 476 Z" fill="url(#d12-append)"/> <!-- Foot -->

    <!-- Viewer-RIGHT Leg -->
    <circle cx="444" cy="298" r="9.5" fill="url(#d12-append)"/> <!-- Hip ball-and-socket -->
    <path d="M448 302 L436 306 L426 394 L442 394 Z" fill="url(#d12-append)"/> <!-- Femur -->
    <ellipse cx="434" cy="397" rx="7.5" ry="6.5" fill="#fef08a"/> <!-- Patella -->
    <path d="M426 404 L438 404 L439 474 L429 474 Z" fill="url(#d12-append)"/> <!-- Tibia -->
    <path d="M441 407 L446 407 L448 474 L443 474 Z" fill="url(#d12-append-h)"/> <!-- Fibula -->
    <path d="M427 476 L448 476 C458 482 464 492 460 496 L430 492 Z" fill="url(#d12-append)"/> <!-- Foot -->
  </g>
</g>

<!-- ======================================================================
     LEFT & RIGHT JOINT BIOMECHANICAL CALLOUT MEDALLIONS (شێوە 1-7)
     ====================================================================== -->
<g id="d12-joint-medallions">
  <!-- Color Legend Box (Top-Right or Top-Left? Put clean legend at bottom-right!) -->
  <rect x="604" y="420" width="176" height="78" rx="14" fill="url(#d12-card)" stroke="#475569" stroke-width="1.3"/>
  <rect x="620" y="438" width="16" height="16" rx="4" fill="url(#d12-axial)"/>
  <rect x="620" y="466" width="16" height="16" rx="4" fill="url(#d12-append)"/>

  <!-- Left 1: Fixed Joint (نەبزێو) -->
  <g transform="translate(22, 42)">
    <rect x="0" y="0" width="174" height="84" rx="14" fill="url(#d12-card)" stroke="#a855f7" stroke-opacity="0.6" stroke-width="1.3"/>
    <!-- Interlocking skull suture icon -->
    <path d="M16 48 L28 48 L34 36 L42 56 L50 36 L58 56 L64 48 L76 48" fill="none" stroke="#d8b4fe" stroke-width="3" stroke-linecap="round"/>
    <path d="M16 32 L76 32 L76 48 L64 48 L58 56 L50 36 L42 56 L34 36 L28 48 L16 48 Z" fill="#a855f7" fill-opacity="0.28"/>
    <path d="M16 64 L76 64 L76 48 L64 48 L58 56 L50 36 L42 56 L34 36 L28 48 L16 48 Z" fill="#7e22ce" fill-opacity="0.32"/>
  </g>

  <!-- Left 2: Pivot Joint (تەوەرەیی) -->
  <g transform="translate(22, 144)">
    <rect x="0" y="0" width="174" height="84" rx="14" fill="url(#d12-card)" stroke="#38bdf8" stroke-opacity="0.6" stroke-width="1.3"/>
    <!-- Atlas ring rotating around Axis peg -->
    <rect x="40" y="22" width="12" height="44" rx="5" fill="#c084fc" stroke="#e9d5ff" stroke-width="1"/>
    <ellipse cx="46" cy="44" rx="22" ry="8" fill="none" stroke="#38bdf8" stroke-width="4"/>
    <path d="M22 30 Q46 18 70 30" fill="none" stroke="#7dd3fc" stroke-width="1.8" stroke-dasharray="3,2"/>
    <polygon points="71,30 64,25 65,33" fill="#7dd3fc"/>
  </g>

  <!-- Left 3: Semimovable Joint (جووڵە سنووردار) -->
  <g transform="translate(22, 246)">
    <rect x="0" y="0" width="174" height="84" rx="14" fill="url(#d12-card)" stroke="#10b981" stroke-opacity="0.6" stroke-width="1.3"/>
    <rect x="24" y="20" width="44" height="16" rx="4" fill="url(#d12-axial)" stroke="#e9d5ff" stroke-width="1"/>
    <rect x="26" y="40" width="40" height="8" rx="4" fill="#34d399"/>
    <rect x="24" y="52" width="44" height="16" rx="4" fill="url(#d12-axial)" stroke="#e9d5ff" stroke-width="1"/>
  </g>

  <!-- Left 4: Gliding Joint (خلیسک) -->
  <g transform="translate(22, 358)">
    <rect x="0" y="0" width="174" height="86" rx="14" fill="url(#d12-card)" stroke="#f59e0b" stroke-opacity="0.6" stroke-width="1.3"/>
    <rect x="18" y="24" width="38" height="16" rx="5" fill="url(#d12-append)"/>
    <rect x="36" y="48" width="38" height="16" rx="5" fill="url(#d12-append)"/>
    <line x1="22" y1="44" x2="70" y2="44" stroke="#5eead4" stroke-width="2" stroke-dasharray="3,2"/>
    <polygon points="72,44 65,40 65,48" fill="#5eead4"/>
    <polygon points="20,44 27,40 27,48" fill="#5eead4"/>
  </g>

  <!-- Right 1: Ball-and-Socket Joint (گۆیی) -->
  <g transform="translate(604, 78)">
    <rect x="0" y="0" width="176" height="86" rx="14" fill="url(#d12-card)" stroke="#fb7185" stroke-opacity="0.65" stroke-width="1.3"/>
    <!-- Socket cup + ball head -->
    <path d="M18 24 C38 24 44 34 44 46 C44 58 38 68 18 68" fill="none" stroke="#fda4af" stroke-width="6" stroke-linecap="round"/>
    <circle cx="48" cy="46" r="13" fill="url(#d12-append)" stroke="#fef08a" stroke-width="1.2"/>
    <rect x="57" y="40" width="22" height="12" rx="4" fill="url(#d12-append)"/>
    <path d="M52 24 A22 22 0 0 1 70 36" fill="none" stroke="#fda4af" stroke-width="1.6"/>
  </g>

  <!-- Right 2: Hinge Joint (ڕێزەیی) -->
  <g transform="translate(604, 192)">
    <rect x="0" y="0" width="176" height="86" rx="14" fill="url(#d12-card)" stroke="#22d3ee" stroke-opacity="0.65" stroke-width="1.3"/>
    <rect x="22" y="20" width="14" height="34" rx="5" fill="url(#d12-append)"/>
    <circle cx="29" cy="54" r="9" fill="#22d3ee" stroke="#cffafe" stroke-width="1.5"/>
    <rect x="33" y="48" width="38" height="12" rx="5" fill="url(#d12-append)"/>
    <path d="M50 32 A22 22 0 0 1 64 46" fill="none" stroke="#67e8f9" stroke-width="1.8"/>
    <polygon points="48,30 56,28 53,36" fill="#67e8f9"/>
  </g>

  <!-- Right 3: Saddle Joint (زینی) -->
  <g transform="translate(604, 306)">
    <rect x="0" y="0" width="176" height="86" rx="14" fill="url(#d12-card)" stroke="#fbbf24" stroke-opacity="0.65" stroke-width="1.3"/>
    <!-- Two interlocking U-saddles -->
    <path d="M22 60 Q44 38 66 60 L66 72 L22 72 Z" fill="url(#d12-append)" stroke="#fef08a" stroke-width="1"/>
    <path d="M28 20 L60 20 L60 44 Q44 56 28 44 Z" fill="#eab308" stroke="#fef08a" stroke-width="1"/>
    <path d="M26 42 Q44 52 62 42" fill="none" stroke="#5eead4" stroke-width="2"/>
  </g>
</g>

<!-- Optional Static Labels (Auto-hidden in Blind Quiz Mode) -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
  <!-- Legend Text -->
  <text x="768" y="451" fill="#e9d5ff" font-size="11.5" text-anchor="end">تەوەرە پەیکەر (ئەرخەوانی)</text>
  <text x="768" y="479" fill="#fde68a" font-size="11.5" text-anchor="end">پەلە پەیکەر (زەرد)</text>

  <!-- Medallion Titles -->
  <text x="184" y="76" fill="#e9d5ff" font-size="11.5" text-anchor="end">نەبزێو</text>
  <text x="184" y="96" fill="#94a3b8" font-size="9.5" text-anchor="end">درزی کەللە</text>

  <text x="184" y="178" fill="#7dd3fc" font-size="11.5" text-anchor="end">تەوەرەیی</text>
  <text x="184" y="198" fill="#94a3b8" font-size="9.5" text-anchor="end">٢ بڕبڕەی مل</text>

  <text x="184" y="280" fill="#6ee7b7" font-size="11" text-anchor="end">جووڵە سنووردار</text>
  <text x="184" y="300" fill="#94a3b8" font-size="9.5" text-anchor="end">بڕبڕە و پەراسوو</text>

  <text x="184" y="394" fill="#fde68a" font-size="11.5" text-anchor="end">خلیسک</text>
  <text x="184" y="414" fill="#94a3b8" font-size="9.5" text-anchor="end">مەچەک و پاژنە</text>

  <text x="768" y="114" fill="#fda4af" font-size="11.5" text-anchor="end">گۆیی</text>
  <text x="768" y="134" fill="#94a3b8" font-size="9.5" text-anchor="end">شان و حەوز</text>

  <text x="768" y="228" fill="#67e8f9" font-size="11.5" text-anchor="end">ڕێزەیی</text>
  <text x="768" y="248" fill="#94a3b8" font-size="9.5" text-anchor="end">ئانیشک و ئەژنۆ</text>

  <text x="768" y="342" fill="#fcd34d" font-size="11.5" text-anchor="end">زینی</text>
  <text x="768" y="362" fill="#94a3b8" font-size="9.5" text-anchor="end">پەنجە گەورە</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 400, y: 46,
        labelKu: "کەللەی سەر و جومگەی نەبزێو",
        labelEn: "Skull & Fixed Joint (Axial)",
        desc: "بەشێکە لە تەوەرە پەیکەر (ئەرخەوانی) و دەماخ دەپارێزێت؛ ئێسکە پەڕەکانی بە جومگەی نەبزێو (درزەکان) بە توندی پێکەوە بەستراون و ڕێگە بە جووڵە نادەن.",
        wizariNote: "هەندێک لە بەشەکانی کەللەی سەر ڕاستەوخۆ بە ئێسکی ڕەق دروستدەبن بێ قۆناغی کڕکڕاگەیی و جومگەی نەبزێو پێکدێنن (وزاری ٢٠٢٣ خ١)."
      },
      {
        num: 2, x: 400, y: 112,
        labelKu: "جومگەی تەوەرەیی (دوو بڕبڕەی سەرەوەی مل)",
        labelEn: "Pivot Joint (Upper Cervical Spine)",
        desc: "جومگەیەکی بزێوە لە نێوان دوو بڕبڕەی سەرەوەی پشت (مل)؛ ڕێگە بە سوڕانەوەی سەر بۆ لایەکان (نەخێر) و جووڵەی سەرەوە و خوارەوە (بەڵێ) دەدات.",
        wizariNote: "تەڵەی گەورە (وزاری ٢٠٢٤ خ١): تاکە جومگەی بزێوە لە تەوەرە پەیکەردا! بۆیە تەوەرە پەیکەر هەرسێ جۆر جومگەی تێدایە."
      },
      {
        num: 3, x: 342, y: 142,
        labelKu: "چەڵەمە و دەفە (پشتێنەی شان — پەلە پەیکەر)",
        labelEn: "Clavicle & Scapula (Appendicular)",
        desc: "بە ڕەنگی زەردن چونکە پشتێنەی شان (چەڵەمە و دەفە) لەگەڵ پشتێنەی حەوز (کلۆت و موسڵدان) هەموویان سەر بە پەلە پەیکەرن.",
        wizariNote: "باوترین تەڵەی وزاری (٢٠١٨–٢٠٢٤): خوێندکاران وا دەزانن چەڵەمە و دەفە و حەوز تەوەرەن — هەڵەیە! ئەوانە پەلە پەیکەرن."
      },
      {
        num: 4, x: 400, y: 178,
        labelKu: "کۆڵەی سنگ و پەراسووەکان (تەوەرە پەیکەر)",
        labelEn: "Sternum & Ribs (Axial Skeleton)",
        desc: "بە ڕەنگی ئەرخەوانین (تەوەرە پەیکەر) و قەفەزەی سنگ پێکدێنن بۆ پاراستنی دڵ و سییەکان؛ دە جووتی سەرەوەی پەراسووەکان بە دەزووە کڕکڕاگەیی بە کۆڵەوە بەستراون.",
        wizariNote: "کۆڵە و پەراسوو تەنها مۆخی سووریان تێدایە (مۆخی زەردیان نییە!) و جومگەی جووڵە سنوورداریان هەیە."
      },
      {
        num: 5, x: 400, y: 248,
        labelKu: "جومگەی جووڵە سنووردار (بڕبڕەی پشت)",
        labelEn: "Semimovable Joint (Vertebral Column)",
        desc: "خەپڵە کڕکڕاگەییەکانی نێوان بڕبڕەکان ڕێگە بە چەمانەوە و سوڕانەوەی سنوورداری لەش دەدەن و بڕبڕەکان جێگیردەکەن.",
        wizariNote: "بڕبڕەی پشت دوو جۆر جومگەی تێدایە: جووڵە سنووردار (زۆربەی بڕبڕەکان) + بزێوی تەوەرەیی (دوو بڕبڕەی سەرەوەی مل) — وزاری ٢٠١٨ خ١."
      },
      {
        num: 6, x: 468, y: 150,
        labelKu: "جومگەی گۆیی (شان و حەوز)",
        labelEn: "Ball-and-Socket Joint (Shoulder & Hip)",
        desc: "فراوانترین جووڵەی هەیە (سەرەوە، خوارەوە، پێشەوە و سوڕێکی تەواو)؛ لە شاندا باڵ دەسوڕێنێت و لە حەوزدا ڕان دەسوڕێنێت.",
        wizariNote: "ئێسکی بازوو و ئێسکی ڕان لە جەمسەری سەرەوەیان جومگەی گۆیی و لە جەمسەری خوارەوەیان جومگەی ڕێزەیی دروستدەکەن (وزاری ٢٠٢٠ خ٢)."
      },
      {
        num: 7, x: 486, y: 228,
        labelKu: "جومگەی ڕێزەیی (ئانیشک و ئەژنۆ)",
        labelEn: "Hinge Joint (Elbow & Knee)",
        desc: "وەک ڕێزەی دەرگا تەنها بەرەو سەرەوە و خوارەوە دەجووڵێت؛ ئانیشک باسک دەجووڵێنێت و ئەژنۆ لاق دەجووڵێنێت.",
        wizariNote: "لە ئانیشکدا بازوو بە کەوەرە و زەند دەگات؛ لە ئەژنۆدا ڕان بە قامیشە و کڵاوەی ئەژنۆ دەگات (تەڵەزم بەشدار نییە!)."
      },
      {
        num: 8, x: 510, y: 316,
        labelKu: "جومگەی زینی (بنکەی پەنجە گەورە)",
        labelEn: "Saddle Joint (Base of Thumb)",
        desc: "لە بنکەی هەر پەنجە گەورەیەکی دەستدا هەیە و ڕێگە بە جووڵاندنی پەنجە گەورە و گرتنی وردی شتەکان دەدات.",
        wizariNote: "تاکە جومگەی بزێوە کە تەنها لە پەلەکانی سەرەوەدا هەیە و لە پەلەکانی خوارەوەدا بوونی نییە!"
      },
      {
        num: 9, x: 300, y: 300,
        labelKu: "جومگەی خلیسک (مەچەک و پاژنە)",
        labelEn: "Gliding Joint (Wrist & Ankle)",
        desc: "لە نێوان ئێسکە بچووکەکانی مەچەک و ئێسکە بچووکەکانی پێ (پاژنە) هەیە و ڕێگە بە خلیسکانى ئێسکەکان لەسەر یەکتر دەدات.",
        wizariNote: "لە شێوە ١-٧دا جومگەی خلیسک لە دوو شوێن نیشاندراوە: مەچەکی دەست و پاژنەی پێ."
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 1-3: Long Bone Structure, Haversian Canal (Osteon) & Knee Joint
     Figures: شێوە 1-4, 1-5, 1-6, 1-8
     ========================================================================== */
  {
    id: "diag-1-3",
    chapter: 1,
    figRef: "شێوە ١-٤، ١-٥، ١-٦ و ١-٨",
    title: "پێکهاتەی ئێسکی درێژ، جۆگەی هاڤەرس و جومگەی ئەژنۆ",
    subtitle: "Long Bone Cutaway, Compact Bone Osteon & Synovial Knee Joint",
    priority: "P0",
    testedIn: "٢٠١٥ خ١، ٢٠١٩ خ١، ٢٠٢٠ خ١ و خ٢، ٢٠٢١ خ٣، ٢٠٢٤ بەرایی و خ٢",
    examTip: "جۆگەی هاڤەرس تەنها لە ئێسکی پتەودایە و لوولەی خوێن و دەماری تێدایە (ئێسکەخانەی تێدا نییە!). مۆخی زەرد لە تەوەرەدایە و کاتی خوێن ونکردنی زۆر دەگۆڕێت بۆ مۆخی سوور. لە ئەژنۆدا تەڵەزم بەشدار نییە!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="d13-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#162339" stop-opacity="0.93"/>
    <stop offset="100%" stop-color="#0b1322" stop-opacity="0.96"/>
  </linearGradient>
  <linearGradient id="d13-bone-ext" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#fef3c7"/>
    <stop offset="45%" stop-color="#e5d0a1"/>
    <stop offset="100%" stop-color="#b59461"/>
  </linearGradient>
  <linearGradient id="d13-compact" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#f5e6c8"/>
    <stop offset="50%" stop-color="#d6ba8a"/>
    <stop offset="100%" stop-color="#a88856"/>
  </linearGradient>
  <radialGradient id="d13-red-marrow" cx="50%" cy="45%" r="58%">
    <stop offset="0%" stop-color="#fb7185"/>
    <stop offset="55%" stop-color="#be123c"/>
    <stop offset="100%" stop-color="#7f1d1d"/>
  </radialGradient>
  <linearGradient id="d13-yellow-marrow" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#fde047"/>
    <stop offset="50%" stop-color="#f59e0b"/>
    <stop offset="100%" stop-color="#b45309"/>
  </linearGradient>
  <linearGradient id="d13-cartilage" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#cffafe"/>
    <stop offset="55%" stop-color="#38bdf8"/>
    <stop offset="100%" stop-color="#0284c7"/>
  </linearGradient>
  <linearGradient id="d13-periosteum" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#f8fafc"/>
    <stop offset="60%" stop-color="#cbd5e1"/>
    <stop offset="100%" stop-color="#94a3b8"/>
  </linearGradient>
  <radialGradient id="d13-osteon-bg" cx="50%" cy="50%" r="52%">
    <stop offset="0%" stop-color="#1e1b2e"/>
    <stop offset="22%" stop-color="#f3e2c0"/>
    <stop offset="48%" stop-color="#dec18f"/>
    <stop offset="76%" stop-color="#c49f68"/>
    <stop offset="100%" stop-color="#967342"/>
  </radialGradient>
  <linearGradient id="d13-synovial" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.72"/>
    <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0.58"/>
  </linearGradient>
  <linearGradient id="d13-ligament" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#5eead4"/>
    <stop offset="50%" stop-color="#0d9488"/>
    <stop offset="100%" stop-color="#115e59"/>
  </linearGradient>
</defs>

<rect x="0" y="0" width="800" height="520" fill="none" pointer-events="none"/>

<!-- ======================================================================
     LEFT PANEL: FEMUR LONG BONE CUTAWAY (شێوە 1-4 & 1-6)
     ====================================================================== -->
<g id="d13-longbone-panel">
  <rect x="20" y="18" width="322" height="484" rx="18" fill="url(#d13-panel)" stroke="#334155" stroke-width="1.5"/>

  <!-- Outer Femur Anatomical Silhouette -->
  <path d="M122 86 C110 64 128 42 154 44 C174 46 184 62 192 70 C206 58 232 58 242 78 C252 98 244 134 226 164 L224 388 C242 406 254 434 244 456 C234 474 206 474 192 464 C184 460 178 460 170 464 C154 474 126 472 118 452 C110 432 122 406 138 388 L138 164 C122 142 132 108 122 86 Z"
        fill="url(#d13-bone-ext)" stroke="#78350f" stroke-width="2"/>

  <!-- Articular Cartilage caps (top head & bottom condyles) -->
  <path d="M121 82 C110 62 128 41 156 44 C170 45 180 54 186 64 C174 56 156 52 140 58 C128 63 125 74 121 82 Z"
        fill="url(#d13-cartilage)" stroke="#0284c7" stroke-width="1"/>
  <path d="M120 456 C130 474 156 476 172 465 C180 461 184 461 192 465 C208 476 234 474 244 456 C232 464 210 464 194 456 C184 452 178 452 170 456 C152 464 132 464 120 456 Z"
        fill="url(#d13-cartilage)" stroke="#0284c7" stroke-width="1"/>

  <!-- Proximal Spongy Bone + Red Bone Marrow Cutaway (ئێسکی ئیسفەنجی و مۆخی سوور) -->
  <path d="M134 86 C132 66 146 56 164 60 C180 64 192 78 206 72 C222 68 236 78 234 102 C232 122 222 138 214 148 L148 148 C142 134 136 112 134 86 Z"
        fill="url(#d13-red-marrow)" stroke="#9f1239" stroke-width="1.3"/>
  <!-- Intricate ivory spongy trabeculae mesh over red marrow -->
  <g fill="none" stroke="#fef3c7" stroke-width="2" stroke-linecap="round" opacity="0.82">
    <path d="M142 74 Q162 88 182 76 Q204 92 224 84"/>
    <path d="M140 94 Q168 106 196 92 Q216 104 230 98"/>
    <path d="M144 114 Q174 124 202 112 Q218 122 226 118"/>
    <path d="M148 134 Q180 142 214 132"/>
    <path d="M156 64 Q162 104 154 144"/>
    <path d="M178 70 Q186 106 178 146"/>
    <path d="M204 74 Q198 110 206 145"/>
    <path d="M222 82 Q216 112 216 142"/>
  </g>

  <!-- Epiphyseal Growth Plate (پەڕەی جەمسەری ئێسک — شێوە 1-6) -->
  <path d="M144 149 Q181 143 218 149 L216 163 Q181 157 146 163 Z"
        fill="url(#d13-cartilage)" stroke="#e0f2fe" stroke-width="1.3"/>
  <!-- Tiny chondrocyte column markers inside epiphyseal plate -->
  <g stroke="#0369a1" stroke-width="1.1" stroke-dasharray="2,2">
    <line x1="158" y1="150" x2="158" y2="161"/><line x1="170" y1="149" x2="170" y2="160"/>
    <line x1="182" y1="148" x2="182" y2="159"/><line x1="194" y1="149" x2="194" y2="160"/>
    <line x1="206" y1="150" x2="206" y2="161"/>
  </g>

  <!-- Distal Spongy Bone + Red Marrow (bottom epiphysis) -->
  <path d="M146 394 L216 394 C232 410 238 432 232 448 C222 460 198 458 182 448 C166 458 140 460 130 446 C124 432 132 410 146 394 Z"
        fill="url(#d13-red-marrow)" stroke="#9f1239" stroke-width="1.2"/>
  <g fill="none" stroke="#fef3c7" stroke-width="1.8" opacity="0.78">
    <path d="M140 412 Q180 422 224 412"/><path d="M132 432 Q180 442 230 432"/>
    <path d="M158 398 L152 450"/><path d="M182 398 L182 446"/><path d="M206 398 L212 450"/>
  </g>

  <!-- Compact Bone Walls (ئێسکی پتەو) flanking Medullary Cavity -->
  <rect x="139" y="166" width="22" height="226" rx="4" fill="url(#d13-compact)" stroke="#78350f" stroke-width="1.2"/>
  <rect x="201" y="166" width="22" height="226" rx="4" fill="url(#d13-compact)" stroke="#78350f" stroke-width="1.2"/>
  <!-- Fine vertical osteon lines inside compact bone walls -->
  <g stroke="#92400e" stroke-width="0.9" opacity="0.45">
    <line x1="145" y1="172" x2="145" y2="386"/><line x1="151" y1="172" x2="151" y2="386"/><line x1="156" y1="172" x2="156" y2="386"/>
    <line x1="206" y1="172" x2="206" y2="386"/><line x1="212" y1="172" x2="212" y2="386"/><line x1="218" y1="172" x2="218" y2="386"/>
  </g>

  <!-- Central Medullary Cavity filled with Yellow Bone Marrow (مۆخی زەرد) -->
  <rect x="162" y="168" width="38" height="222" rx="8" fill="url(#d13-yellow-marrow)" stroke="#92400e" stroke-width="1.2"/>
  <!-- Adipose fat cell globules & nutrient vessels in yellow marrow -->
  <g fill="#fef9c3" opacity="0.42">
    <circle cx="174" cy="196" r="5"/><circle cx="188" cy="212" r="6"/><circle cx="173" cy="236" r="5.5"/>
    <circle cx="187" cy="264" r="5"/><circle cx="175" cy="292" r="6"/><circle cx="189" cy="322" r="5.5"/>
    <circle cx="174" cy="352" r="5"/><circle cx="187" cy="372" r="4.5"/>
  </g>
  <path d="M180 180 Q186 244 178 308 T182 380" fill="none" stroke="#dc2626" stroke-width="2" opacity="0.8"/>
  <path d="M184 184 Q178 248 186 312 T180 380" fill="none" stroke="#2563eb" stroke-width="1.6" opacity="0.8"/>

  <!-- Peeled-back Periosteum (بەرگە ئێسک) on right shaft wall with capillaries & nerves -->
  <path d="M223 266 C244 268 268 278 274 294 C266 322 256 340 223 348 Z"
        fill="url(#d13-periosteum)" stroke="#64748b" stroke-width="1.5"/>
  <path d="M225 276 C242 282 254 292 262 302 M226 300 C240 306 250 314 256 322" fill="none" stroke="#ef4444" stroke-width="1.4"/>
  <path d="M225 288 C242 294 256 302 266 308" fill="none" stroke="#3b82f6" stroke-width="1.2"/>
  <path d="M226 320 C240 322 250 328 258 334" fill="none" stroke="#eab308" stroke-width="1.3"/>
</g>

<!-- Zoom callout beam from Compact Bone to Top-Right Osteon Panel -->
<polygon points="223,200 362,48 362,226 223,234" fill="#fbbf24" fill-opacity="0.09" stroke="#fbbf24" stroke-opacity="0.35" stroke-dasharray="4,4"/>

<!-- ======================================================================
     TOP-RIGHT PANEL: ZOOMED COMPACT BONE OSTEON & HAVERSIAN CANAL (شێوە 1-5)
     ====================================================================== -->
<g id="d13-osteon-panel">
  <rect x="362" y="18" width="418" height="236" rx="18" fill="url(#d13-panel)" stroke="#f59e0b" stroke-opacity="0.45" stroke-width="1.5"/>

  <!-- 3D Cylindrical Osteon Stack Hint on Left of Panel -->
  <g transform="translate(384, 68)">
    <path d="M0 24 L0 120 C0 132 54 132 54 120 L54 24 Z" fill="url(#d13-compact)" stroke="#78350f" stroke-width="1.2"/>
    <ellipse cx="27" cy="24" rx="27" ry="11" fill="#f5e6c8" stroke="#92400e" stroke-width="1.2"/>
    <ellipse cx="27" cy="24" rx="19" ry="7.5" fill="none" stroke="#b45309" stroke-width="1"/>
    <ellipse cx="27" cy="24" rx="11" ry="4.5" fill="none" stroke="#b45309" stroke-width="1"/>
    <ellipse cx="27" cy="24" rx="5" ry="2.2" fill="#1e1b2e"/>
    <!-- Vertical vessels rising out of Haversian canal -->
    <path d="M24 24 L24 -4 M27 24 L27 -6 M30 24 L30 -3" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="24" y1="24" x2="24" y2="-4" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="28" y1="24" x2="28" y2="-7" stroke="#3b82f6" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="31" y1="24" x2="31" y2="-2" stroke="#facc15" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Horizontal Volkmann perforating canal linking to main osteon -->
    <path d="M46 72 L114 72" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M46 77 L114 77" stroke="#3b82f6" stroke-width="2.2" stroke-linecap="round"/>
  </g>

  <!-- Main High-Mag Circular Osteon Microscope Cross-Section (cx=572, cy=142, r=86) -->
  <g transform="translate(572, 142)">
    <circle cx="0" cy="0" r="88" fill="#0b1220" stroke="#fbbf24" stroke-width="2.2"/>
    <circle cx="0" cy="0" r="82" fill="url(#d13-osteon-bg)" stroke="#92400e" stroke-width="1.2"/>
    <!-- Concentric Lamellae Rings (پەڕەکان) -->
    <circle cx="0" cy="0" r="68" fill="none" stroke="#78350f" stroke-width="1.4" opacity="0.68"/>
    <circle cx="0" cy="0" r="53" fill="none" stroke="#78350f" stroke-width="1.4" opacity="0.72"/>
    <circle cx="0" cy="0" r="38" fill="none" stroke="#78350f" stroke-width="1.4" opacity="0.75"/>
    <circle cx="0" cy="0" r="24" fill="none" stroke="#78350f" stroke-width="1.5" opacity="0.82"/>

    <!-- Radiating microscopic canaliculi -->
    <g stroke="#78350f" stroke-width="0.7" opacity="0.45">
      <line x1="-78" y1="0" x2="78" y2="0"/><line x1="0" y1="-78" x2="0" y2="78"/>
      <line x1="-55" y1="-55" x2="55" y2="55"/><line x1="55" y1="-55" x2="-55" y2="55"/>
      <line x1="-72" y1="-30" x2="72" y2="30"/><line x1="72" y1="-30" x2="-72" y2="30"/>
      <line x1="-30" y1="-72" x2="30" y2="72"/><line x1="30" y1="-72" x2="-30" y2="72"/>
    </g>

    <!-- Osteocytes (ئێسکە خانەکان) inside concentric lacunae -->
    <g fill="#451a03" stroke="#fef3c7" stroke-width="0.6">
      <!-- Inner ring -->
      <ellipse cx="0" cy="-31" rx="5.5" ry="2.6"/><ellipse cx="31" cy="0" rx="2.6" ry="5.5"/>
      <ellipse cx="0" cy="31" rx="5.5" ry="2.6"/><ellipse cx="-31" cy="0" rx="2.6" ry="5.5"/>
      <!-- Middle ring -->
      <ellipse cx="34" cy="-33" rx="6" ry="2.8" transform="rotate(44 34 -33)"/>
      <ellipse cx="34" cy="33" rx="6" ry="2.8" transform="rotate(-44 34 33)"/>
      <ellipse cx="-34" cy="33" rx="6" ry="2.8" transform="rotate(44 -34 33)"/>
      <ellipse cx="-34" cy="-33" rx="6" ry="2.8" transform="rotate(-44 -34 -33)"/>
      <!-- Outer ring -->
      <ellipse cx="62" cy="-16" rx="2.8" ry="6.2" transform="rotate(-14 62 -16)"/>
      <ellipse cx="18" cy="-60" rx="6.2" ry="2.8" transform="rotate(16 18 -60)"/>
      <ellipse cx="-58" cy="22" rx="2.8" ry="6.2" transform="rotate(-20 -58 22)"/>
      <ellipse cx="-20" cy="60" rx="6.2" ry="2.8" transform="rotate(18 -20 60)"/>
      <ellipse cx="52" cy="36" rx="2.8" ry="6" transform="rotate(34 52 36)"/>
    </g>

    <!-- Central Haversian Canal (جۆگەی هاڤەرس) with Artery, Vein & Nerve -->
    <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#b45309" stroke-width="2"/>
    <circle cx="-6" cy="-4" r="5.5" fill="#ef4444" stroke="#fecaca" stroke-width="1"/> <!-- Artery -->
    <circle cx="6" cy="-2" r="5.5" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1"/> <!-- Vein -->
    <circle cx="0" cy="7" r="4.2" fill="#facc15" stroke="#fef9c3" stroke-width="1"/> <!-- Nerve -->
  </g>

  <!-- Mini Vessel Key inside Top-Right Panel -->
  <g transform="translate(682, 86)">
    <rect x="0" y="0" width="86" height="106" rx="10" fill="#0b1220" fill-opacity="0.82" stroke="#334155" stroke-width="1"/>
    <circle cx="16" cy="24" r="5" fill="#ef4444"/>
    <circle cx="16" cy="54" r="5" fill="#3b82f6"/>
    <circle cx="16" cy="84" r="4.5" fill="#facc15"/>
  </g>
</g>

<!-- ======================================================================
     BOTTOM-RIGHT PANEL: KNEE JOINT CUTAWAY (جومگەی ئەژنۆ — شێوە 1-8)
     ====================================================================== -->
<g id="d13-knee-panel">
  <rect x="362" y="268" width="418" height="234" rx="18" fill="url(#d13-panel)" stroke="#06b6d4" stroke-opacity="0.48" stroke-width="1.5"/>

  <!-- Joint Capsule Backdrop Glow -->
  <ellipse cx="566" cy="384" rx="76" ry="52" fill="url(#d13-synovial)" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="4,3"/>

  <!-- Distal Femur (ئێسکی ڕان) entering from top -->
  <path d="M530 278 L602 278 L606 330 C618 344 618 364 600 370 C586 374 574 366 566 364 C558 366 546 374 532 370 C514 364 514 344 526 330 Z"
        fill="url(#d13-bone-ext)" stroke="#78350f" stroke-width="1.8"/>

  <!-- Proximal Tibia (قامیشە — participates in knee joint!) -->
  <path d="M522 396 C540 390 592 390 610 396 C616 408 608 424 600 434 L596 492 L536 492 L532 434 C524 424 516 408 522 396 Z"
        fill="url(#d13-bone-ext)" stroke="#78350f" stroke-width="1.8"/>

  <!-- Slender Lateral Fibula (تەڵەزم — DOES NOT participate in knee joint!) -->
  <path d="M634 414 C644 406 660 410 660 424 C660 432 654 438 652 444 L654 492 L634 492 L636 442 C630 434 628 422 634 414 Z"
        fill="url(#d13-compact)" stroke="#78350f" stroke-width="1.6"/>

  <!-- Smooth Articular Cartilage Pads (کڕکڕاگە) on Femur & Tibia articulating surfaces -->
  <path d="M522 363 C536 376 556 372 566 368 C576 372 596 376 610 363 C602 378 580 380 566 375 C552 380 530 378 522 363 Z"
        fill="url(#d13-cartilage)" stroke="#e0f2fe" stroke-width="1"/>
  <path d="M524 394 C544 386 588 386 608 394 C590 398 542 398 524 394 Z"
        fill="url(#d13-cartilage)" stroke="#e0f2fe" stroke-width="1"/>

  <!-- Cruciate & Collateral Ligaments (بەستەر — Bone to Bone!) -->
  <!-- Inner Cruciate X ligaments -->
  <path d="M554 366 L580 392 M580 366 L554 392" stroke="#14b8a6" stroke-width="5" stroke-linecap="round" opacity="0.88"/>
  <!-- Strong Medial Collateral Ligament (Left side of knee, connecting Femur to Tibia) -->
  <path d="M518 338 C504 364 504 400 526 428 L538 422 C520 398 518 366 528 344 Z"
        fill="url(#d13-ligament)" stroke="#99f6e4" stroke-width="1.3"/>
  <!-- Lateral Collateral Ligament -->
  <path d="M614 342 C628 366 636 392 644 416 L634 418 C626 394 618 368 606 348 Z"
        fill="url(#d13-ligament)" stroke="#99f6e4" stroke-width="1.2"/>

  <!-- Patella (کڵاوەی ئەژنۆ) anteriorly-left with patellar tendon band -->
  <path d="M474 332 C486 332 496 346 494 366 C492 382 480 392 468 388 C456 382 454 362 460 346 C464 336 468 332 474 332 Z"
        fill="url(#d13-bone-ext)" stroke="#78350f" stroke-width="1.8"/>
  <path d="M474 302 L476 332 M476 388 L526 436" fill="none" stroke="#cbd5e1" stroke-width="5.5" stroke-linecap="round" opacity="0.72"/>
</g>

<!-- Optional Static Labels (Auto-hidden in Blind Quiz Mode) -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
  <text x="181" y="38" fill="#fde68a" font-size="12" text-anchor="middle">بڕگەی درێژە ئێسکی ڕان (شێوە ١-٤ و ١-٦)</text>
  <text x="571" y="38" fill="#fcd34d" font-size="12" text-anchor="middle">ئێسکی پتەو و جۆگەی هاڤەرس (شێوە ١-٥)</text>
  <text x="571" y="288" fill="#67e8f9" font-size="12" text-anchor="middle">جومگەی ئەژنۆ — جومگەی بزێو (شێوە ١-٨)</text>

  <!-- Vessel legend inside Osteon box -->
  <text x="760" y="114" fill="#fca5a5" font-size="10.5" text-anchor="end">خوێنبەر</text>
  <text x="760" y="144" fill="#93c5fd" font-size="10.5" text-anchor="end">خوێنهێنەر</text>
  <text x="760" y="174" fill="#fde047" font-size="10.5" text-anchor="end">دەمار</text>

  <!-- Knee Trap Badges -->
  <rect x="374" y="346" width="76" height="32" rx="8" fill="#0f172a" fill-opacity="0.88" stroke="#fcd34d" stroke-opacity="0.55"/>
  <text x="412" y="361" fill="#fde68a" font-size="10" text-anchor="middle">کڵاوەی ئەژنۆ</text>
  <text x="412" y="373" fill="#94a3b8" font-size="8.8" text-anchor="middle">Patella</text>

  <rect x="668" y="424" width="102" height="38" rx="8" fill="#0f172a" fill-opacity="0.9" stroke="#f43f5e" stroke-opacity="0.7"/>
  <text x="719" y="440" fill="#fda4af" font-size="10" text-anchor="middle">تەڵەزم (Fibula)</text>
  <text x="719" y="454" fill="#fca5a5" font-size="8.8" text-anchor="middle">بەشدار نییە لە ئەژنۆ!</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 180, y: 102,
        labelKu: "ئێسکی ئیسفەنجی و مۆخی سوور",
        labelEn: "Spongy Bone & Red Bone Marrow",
        desc: "تۆڕێکە لە کەلێنی فراوان و ئێسکە پەڕە لە جەمسەرەکانی درێژە ئێسکدا؛ بەرگەی پەستانی گەورە دەگرێت، کێش کەم دەکاتەوە و مۆخی سووری تێدایە کە خانەکانی خوێن دروست دەکات.",
        wizariNote: "ئێسکی ئیسفەنجی لە ژێر ئێسکی پتەودایە و جۆگەی هاڤەرس و مۆخی زەردی تێدا نییە (وزاری ٢٠٢٠ خ٢ و ٢٠٢١ خ٣)."
      },
      {
        num: 2, x: 182, y: 155,
        labelKu: "پەڕەی جەمسەری ئێسک (شێوە ١-٦)",
        labelEn: "Epiphyseal (Growth) Plate",
        desc: "لە جەمسەری درێژە ئێسکەکانی منداڵ و هەرزەکاردا هەیە؛ کڕکڕاگە خانەکانی دابەشدەبن، کۆڵەکە پێکدێنن و پاڵ بە خانە کۆنەکان دەنێن بەرەو ناوەڕاستی تەوەرە بۆ گەشە بە باری درێژی.",
        wizariNote: "لە کڕکڕاگە خانە پێکدێت نەک ئێسکەخانە! دوای پێگەیشتن کڕکڕاگە خانە نامێنێت و گەشەی درێژی دەوەستێت (وزاری ٢٠٢٤ بەرایی و خ٢)."
      },
      {
        num: 3, x: 150, y: 252,
        labelKu: "ئێسکی پتەو (چڕ)",
        labelEn: "Compact Bone",
        desc: "چینە ڕەق و ئەستوورەکەی ژێر بەرگە ئێسکە لە تەوەرەی درێژە ئێسکدا؛ بەرگەی ماندووبوونی زۆری ڕاهێنان و بازدان دەگرێت و لە لوولە و جۆگەکانی هاڤەرس پێکدێت.",
        wizariNote: "تەڵەی وزاری: ئێسکی پتەو نە مۆخی سووری تێدایە نە مۆخی زەرد؛ بەڵام لەگەڵ ئیسفەنجی هەردووکیان لە ئێسکی درێژدا هەن."
      },
      {
        num: 4, x: 181, y: 312,
        labelKu: "مۆخی زەردی ئێسک",
        labelEn: "Yellow Bone Marrow",
        desc: "کەلێنی ناوەڕاستی (تەوەرەی) درێژە ئێسکەکان پڕدەکاتەوە؛ زۆربەی لە چەورییە خانە پێکهاتووە و وەکو کۆگەی وزەی یەدەگ کاردەکات.",
        wizariNote: "تەنها لە پەلە پەیکەردا (درێژە ئێسکەکان) هەیە؛ کاتی ونکردنی بڕێکی زۆری خوێن دەتوانێت بگۆڕێت بۆ مۆخی سوور!"
      },
      {
        num: 5, x: 248, y: 304,
        labelKu: "بەرگە ئێسک",
        labelEn: "Periosteum",
        desc: "پەردەیەکی دووتوێی بەهێزی سپییە هەموو ڕووی ئێسک دادەپۆشێت (جگە لە ڕووی جومگەکان)؛ تۆڕی موولوولەی خوێن (خۆراک) و دەمار (ئازار)ی تێدایە.",
        wizariNote: "مەرجی چاکبوونەوەی شکان: مانەوەی سوڕی خوێن بە سروشتی + مانەوەی بەرگە ئێسک بە زیندوویی! ئێسکە خانەی تێدا نییە (وزاری ٢٠٢٣ خ٢)."
      },
      {
        num: 6, x: 572, y: 142,
        labelKu: "جۆگەی هاڤەرس",
        labelEn: "Haversian Canal",
        desc: "جۆگەی تەسکی چەقی هەر لوولەیەکی ئێسکی پتەوە؛ خوێنبەر و خوێنهێنەر و دەماری تێدایە و خۆراک و ئۆکسجین دەگوازێتەوە بۆ ئێسکە شانەی زیندوو.",
        wizariNote: "لێکچوونی بەرگە ئێسک و جۆگەی هاڤەرس: هەردووکیان لوولەی خوێن و دەماریان تێدایە (وزاری ٢٠٢٣ خ٢) و هیچیان ئێسکەخانەیان تێدا نییە."
      },
      {
        num: 7, x: 634, y: 112,
        labelKu: "پەڕە هاوچەقەکان و ئێسکە خانەکان",
        labelEn: "Lamellae & Osteocytes",
        desc: "ئەڵقە بازنەییە هاوچەقەکانی خوێی کالسیۆم و فۆسفۆر و ڕیشاڵی پرۆتینین (پەڕەکان)؛ لە لێنەکانی نێوانیاندا ئێسکە خانە زیندووەکان (Osteocytes) هەن.",
        wizariNote: "خوێی کالسیۆم و فۆسفۆر لە شانەی ئێسکدا کۆدەکرێنەوە نەک لە مۆخی ئێسک (وزاری ٢٠٢٢ خ٢)!"
      },
      {
        num: 8, x: 566, y: 382,
        labelKu: "کڕکڕاگە و شلەی جومگەیی",
        labelEn: "Articular Cartilage & Synovial Fluid",
        desc: "سەرینی کڕکڕاگە ڕووی ئێسکەکان لە لێکخشان دەپارێزێت؛ شلەی جومگەیی لینج و خلیسکێنەرە، لێکخشان کەم دەکاتەوە و خۆراک دەدات بە شانەکانی ناوەوەی جومگە.",
        wizariNote: "تەڵەی وزاری (٢٠٢٢ خ٢): شلەی جومگەیی لەلایەن پەردە/شانەی ناوەوەی جومگە دەردەدرێت (نەک کڕکڕاگە!). داخورانی کڕکڕاگە = هەوکردنی جومگەی ئێسک."
      },
      {
        num: 9, x: 516, y: 406,
        labelKu: "بەستەر (Ligament) و پێکهاتەی ئەژنۆ",
        labelEn: "Ligament (Bone-to-Bone) & Knee Anatomy",
        desc: "شریتی بەستەرە شانەی بەتینە کە ئێسک بە ئێسک دەبەستێتەوە و جومگە جێگیر دەکات. جومگەی ئەژنۆ تەنها لە ئێسکی ڕان + قامیشە + کڵاوەی ئەژنۆ پێکدێت.",
        wizariNote: "جیاوازیی بەستەر (ئێسک بە ئێسک) و ژێ (ماسولکە بە ئێسک)! و ئاگاداربە: تەڵەزم لە پێکهاتەی جومگەی ئەژنۆدا بەشدار نییە (وزاری ٢٠٢٤ بەرایی)."
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 1-4: Skeletal Muscle Hierarchy, Sarcomere & Antagonistic Pair
     Figures: شێوە 1-11, 1-12, 1-13
     ========================================================================== */
  {
    id: "diag-1-4",
    chapter: 1,
    figRef: "شێوە ١-١١، ١-١٢ و ١-١٣",
    title: "پێکهاتەی پەیکەرە ماسولکە، پارچە ماسولکە و جووتی هاودژ",
    subtitle: "Skeletal Muscle Zoom, Sliding Filament Sarcomere & Biceps/Triceps Pair",
    priority: "P0",
    testedIn: "٢٠٢٠ خ٢ و خ٣، ٢٠٢١ خ١ و خ٢، ٢٠٢٢ خ٢، ٢٠٢٣ بەرایی و خ٢، ٢٠٢٤ خ١",
    examTip: "لە کاتی گرژبووندا ئەکتین و مایۆسین کورت نابنەوە، تەنها پارچە ماسولکە کورت دەبێتەوە و بۆشایی ناوەڕاست ون دەبێت! ATP بۆ جیابوونەوەی مایۆسین لە ئەکتین بەکاردێت. بنەچەی دووسەر و سێ سەر هەردووکیان دەفەی شانە؛ جێبەستی دووسەر = کەوەرە، سێ سەر = زەند!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="d14-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#162339" stop-opacity="0.93"/>
    <stop offset="100%" stop-color="#0b1322" stop-opacity="0.96"/>
  </linearGradient>
  <linearGradient id="d14-muscle-belly" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fb7185"/>
    <stop offset="45%" stop-color="#e11d48"/>
    <stop offset="100%" stop-color="#881337"/>
  </linearGradient>
  <linearGradient id="d14-muscle-relax" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fda4af" stop-opacity="0.72"/>
    <stop offset="100%" stop-color="#9f1239" stop-opacity="0.65"/>
  </linearGradient>
  <linearGradient id="d14-muscle-active" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fb923c"/>
    <stop offset="50%" stop-color="#ef4444"/>
    <stop offset="100%" stop-color="#991b1b"/>
  </linearGradient>
  <linearGradient id="d14-fascicle" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#f43f5e"/>
    <stop offset="100%" stop-color="#9f1239"/>
  </linearGradient>
  <linearGradient id="d14-fiber" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fb7185"/>
    <stop offset="50%" stop-color="#be123c"/>
    <stop offset="100%" stop-color="#881337"/>
  </linearGradient>
  <linearGradient id="d14-bone" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#fef3c7"/>
    <stop offset="55%" stop-color="#e5d0a1"/>
    <stop offset="100%" stop-color="#b59461"/>
  </linearGradient>
  <linearGradient id="d14-tendon" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#f8fafc"/>
    <stop offset="100%" stop-color="#cbd5e1"/>
  </linearGradient>
  <linearGradient id="d14-myosin" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fde047"/>
    <stop offset="50%" stop-color="#f59e0b"/>
    <stop offset="100%" stop-color="#b45309"/>
  </linearGradient>
</defs>

<rect x="0" y="0" width="800" height="520" fill="none" pointer-events="none"/>

<!-- ======================================================================
     TOP TIER: SKELETAL MUSCLE TELESCOPIC HIERARCHY + SARCOMERE (شێوە 1-11 & 1-12)
     ====================================================================== -->
<g id="d14-top-tier">
  <rect x="18" y="16" width="764" height="242" rx="18" fill="url(#d14-panel)" stroke="#334155" stroke-width="1.5"/>

  <!-- 1. Bone + Tendon + Skeletal Muscle Belly (شۆڕە ماسولکە) -->
  <g transform="translate(30, 56)">
    <!-- Shoulder Humerus tip -->
    <path d="M12 18 C22 10 38 14 40 30 L38 146 C34 154 20 154 16 146 L14 34 Z" fill="url(#d14-bone)" stroke="#78350f" stroke-width="1.3"/>
    <!-- White Tendon attaching muscle to bone -->
    <path d="M36 44 C50 48 60 52 70 54 L70 112 C60 114 50 118 36 122 Z" fill="url(#d14-tendon)" stroke="#94a3b8" stroke-width="1.2"/>
    <!-- Main Skeletal Muscle Belly (cut crosswise at right) -->
    <path d="M68 50 C92 38 118 42 134 52 L134 114 C118 124 92 128 68 116 Z" fill="url(#d14-muscle-belly)" stroke="#fda4af" stroke-width="1.4"/>
    <!-- Connective tissue outer wrap sheen -->
    <path d="M74 56 Q102 48 130 56 M74 110 Q102 118 130 110" fill="none" stroke="#e2e8f0" stroke-width="1.5" opacity="0.55"/>
    <!-- Cross-section oval packed with fascicles -->
    <ellipse cx="134" cy="83" rx="14" ry="31" fill="#4c0519" stroke="#fda4af" stroke-width="1.5"/>
    <circle cx="130" cy="67" r="6" fill="#f43f5e" stroke="#fecdd3" stroke-width="0.9"/>
    <circle cx="138" cy="79" r="6.5" fill="#fb7185" stroke="#fecdd3" stroke-width="0.9"/>
    <circle cx="130" cy="92" r="6" fill="#e11d48" stroke="#fecdd3" stroke-width="0.9"/>
    <circle cx="138" cy="102" r="5" fill="#f43f5e" stroke="#fecdd3" stroke-width="0.9"/>
  </g>

  <!-- 2. Telescoping Fascicle (گورزەی ماسولکەیی) wrapped in connective tissue -->
  <g transform="translate(166, 98)">
    <!-- Connective tissue sheath (بەستەرە شانە) -->
    <rect x="0" y="14" width="84" height="54" rx="14" fill="#cbd5e1" fill-opacity="0.22" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="4,2"/>
    <path d="M4 20 L80 20 L80 62 L4 62 Z" fill="url(#d14-fascicle)" stroke="#fecdd3" stroke-width="1.2"/>
    <!-- Capillary & nerve on fascicle -->
    <path d="M12 22 Q40 28 72 22" fill="none" stroke="#38bdf8" stroke-width="1.3"/>
    <path d="M14 60 Q44 54 74 60" fill="none" stroke="#facc15" stroke-width="1.3"/>
    <!-- Cross-section showing packed muscle fibers -->
    <ellipse cx="80" cy="41" rx="9" ry="21" fill="#4c0519" stroke="#fda4af" stroke-width="1.3"/>
    <circle cx="78" cy="31" r="4" fill="#fb7185"/><circle cx="82" cy="41" r="4.5" fill="#fda4af"/><circle cx="78" cy="51" r="4" fill="#fb7185"/>
  </g>

  <!-- 3. Telescoping Muscle Fiber / Cell (ماسولکە ڕیشاڵ — خانەی فرەناووک) -->
  <g transform="translate(248, 114)">
    <rect x="0" y="10" width="110" height="30" rx="10" fill="url(#d14-fiber)" stroke="#fecdd3" stroke-width="1.4"/>
    <!-- Striation bands on muscle fiber -->
    <g stroke="#ffe4e6" stroke-width="1.5" opacity="0.52">
      <line x1="16" y1="11" x2="16" y2="39"/><line x1="28" y1="11" x2="28" y2="39"/>
      <line x1="40" y1="11" x2="40" y2="39"/><line x1="52" y1="11" x2="52" y2="39"/>
      <line x1="64" y1="11" x2="64" y2="39"/><line x1="76" y1="11" x2="76" y2="39"/>
      <line x1="88" y1="11" x2="88" y2="39"/>
    </g>
    <!-- Peripheral purple nuclei (فرەناووک) -->
    <ellipse cx="32" cy="14" rx="7.5" ry="3.2" fill="#4c1d95" stroke="#ddd6fe" stroke-width="0.9"/>
    <ellipse cx="74" cy="36" rx="7.5" ry="3.2" fill="#4c1d95" stroke="#ddd6fe" stroke-width="0.9"/>
    <!-- Cross-section showing myofibrils -->
    <ellipse cx="106" cy="25" rx="6" ry="15" fill="#4c0519" stroke="#fecdd3" stroke-width="1.2"/>
    <circle cx="105" cy="19" r="3" fill="#fcd34d"/><circle cx="107" cy="26" r="3.2" fill="#fda4af"/><circle cx="105" cy="32" r="2.8" fill="#fcd34d"/>
  </g>

  <!-- 4. Telescoping Myofibril (ماسولکە ڕیشاڵۆچکە) -->
  <g transform="translate(356, 126)">
    <rect x="0" y="6" width="106" height="16" rx="6" fill="#9f1239" stroke="#fda4af" stroke-width="1.2"/>
    <!-- Mini sarcomere alternating dark/light bands -->
    <rect x="14" y="7" width="16" height="14" fill="#f59e0b" fill-opacity="0.72"/>
    <rect x="44" y="7" width="16" height="14" fill="#f59e0b" fill-opacity="0.72"/>
    <rect x="74" y="7" width="16" height="14" fill="#f59e0b" fill-opacity="0.72"/>
    <g stroke="#38bdf8" stroke-width="2">
      <line x1="8" y1="6" x2="8" y2="22"/><line x1="37" y1="6" x2="37" y2="22"/>
      <line x1="67" y1="6" x2="67" y2="22"/><line x1="97" y1="6" x2="97" y2="22"/>
    </g>
  </g>

  <!-- Magnification Cone from Myofibril to Sarcomere Box -->
  <polygon points="452,132 484,42 484,244 452,148" fill="#38bdf8" fill-opacity="0.1" stroke="#38bdf8" stroke-opacity="0.35" stroke-dasharray="3,3"/>

  <!-- 5. ZOOMED SARCOMERE (پارچە ماسولکە — Relaxed vs Contracted — شێوە 1-12) -->
  <g id="d14-sarcomere-box">
    <rect x="484" y="34" width="284" height="212" rx="14" fill="#0c1526" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="1.4"/>

    <!-- UPPER HALF: RELAXED SARCOMERE (خاوبووەوە) -->
    <!-- Left & Right Z-Lines (هێڵی Z) -->
    <path d="M512 62 L518 72 L512 82 L518 92 L512 102 L518 112 L512 122 L518 132 L512 142 L518 152"
          fill="none" stroke="#22d3ee" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M736 62 L742 72 L736 82 L742 92 L736 102 L742 112 L736 122 L742 132 L736 142 L742 152"
          fill="none" stroke="#22d3ee" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Thin ACTIN Filaments (دەزوولە باریکەکان — anchored directly on Z-lines!) -->
    <g stroke="#fb7185" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="3,2.5">
      <!-- Left Actin strands -->
      <line x1="517" y1="74" x2="606" y2="74"/><line x1="517" y1="98" x2="606" y2="98"/>
      <line x1="517" y1="122" x2="606" y2="122"/><line x1="517" y1="146" x2="606" y2="146"/>
      <!-- Right Actin strands -->
      <line x1="648" y1="74" x2="737" y2="74"/><line x1="648" y1="98" x2="737" y2="98"/>
      <line x1="648" y1="122" x2="737" y2="122"/><line x1="648" y1="146" x2="737" y2="146"/>
    </g>

    <!-- Thick MYOSIN Filaments (دەزوولە ئەستوورەکان — central, NOT touching Z-lines!) with oval cross-bridge heads -->
    <g>
      <rect x="562" y="82" width="130" height="8" rx="4" fill="url(#d14-myosin)"/>
      <rect x="562" y="106" width="130" height="8" rx="4" fill="url(#d14-myosin)"/>
      <rect x="562" y="130" width="130" height="8" rx="4" fill="url(#d14-myosin)"/>
      <!-- Oval Cross-bridge Heads (نووکە هێلکەییەکان / پانەپرد) reaching to Actin & bending INWARD -->
      <g fill="#fef08a" stroke="#f59e0b" stroke-width="1">
        <ellipse cx="576" cy="79" rx="4" ry="2.4" transform="rotate(-35 576 79)"/>
        <ellipse cx="596" cy="79" rx="4" ry="2.4" transform="rotate(-35 596 79)"/>
        <ellipse cx="658" cy="79" rx="4" ry="2.4" transform="rotate(35 658 79)"/>
        <ellipse cx="678" cy="79" rx="4" ry="2.4" transform="rotate(35 678 79)"/>

        <ellipse cx="576" cy="103" rx="4" ry="2.4" transform="rotate(-35 576 103)"/>
        <ellipse cx="596" cy="103" rx="4" ry="2.4" transform="rotate(-35 596 103)"/>
        <ellipse cx="658" cy="103" rx="4" ry="2.4" transform="rotate(35 658 103)"/>
        <ellipse cx="678" cy="103" rx="4" ry="2.4" transform="rotate(35 678 103)"/>

        <ellipse cx="576" cy="127" rx="4" ry="2.4" transform="rotate(-35 576 127)"/>
        <ellipse cx="596" cy="127" rx="4" ry="2.4" transform="rotate(-35 596 127)"/>
        <ellipse cx="658" cy="127" rx="4" ry="2.4" transform="rotate(35 658 127)"/>
        <ellipse cx="678" cy="127" rx="4" ry="2.4" transform="rotate(35 678 127)"/>

        <ellipse cx="576" cy="141" rx="4" ry="2.4" transform="rotate(35 576 141)"/>
        <ellipse cx="596" cy="141" rx="4" ry="2.4" transform="rotate(35 596 141)"/>
        <ellipse cx="658" cy="141" rx="4" ry="2.4" transform="rotate(-35 658 141)"/>
        <ellipse cx="678" cy="141" rx="4" ry="2.4" transform="rotate(-35 678 141)"/>
      </g>
    </g>

    <!-- Inward pull arrows (بەرەو ناوەوە!) -->
    <path d="M532 162 L584 162" stroke="#34d399" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="586,162 577,157 577,167" fill="#34d399"/>
    <path d="M722 162 L670 162" stroke="#34d399" stroke-width="2.2" stroke-linecap="round"/>
    <polygon points="668,162 677,157 677,167" fill="#34d399"/>

    <!-- LOWER STRIP: FULLY CONTRACTED SARCOMERE (تەواو گرژبوو — central gap disappears!) -->
    <rect x="498" y="176" width="256" height="58" rx="9" fill="#162238" stroke="#34d399" stroke-opacity="0.45" stroke-width="1.1"/>
    <!-- Z-lines pulled closer together -->
    <line x1="554" y1="184" x2="554" y2="226" stroke="#22d3ee" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="698" y1="184" x2="698" y2="226" stroke="#22d3ee" stroke-width="3.2" stroke-linecap="round"/>
    <!-- Actin strands now overlapping in center (same length!) -->
    <g stroke="#fb7185" stroke-width="2.6" stroke-linecap="round">
      <line x1="556" y1="191" x2="634" y2="191"/><line x1="618" y1="194" x2="696" y2="194"/>
      <line x1="556" y1="208" x2="634" y2="208"/><line x1="618" y1="211" x2="696" y2="211"/>
      <line x1="556" y1="222" x2="634" y2="222"/><line x1="618" y1="225" x2="696" y2="225"/>
    </g>
    <!-- Myosin exact same length! -->
    <rect x="562" y="198" width="130" height="6" rx="3" fill="url(#d14-myosin)"/>
    <rect x="562" y="214" width="130" height="6" rx="3" fill="url(#d14-myosin)"/>
  </g>
</g>

<!-- ======================================================================
     BOTTOM TIER: ANTAGONISTIC PAIR — BICEPS & TRICEPS (شێوە 1-13)
     ====================================================================== -->
<g id="d14-bottom-tier">
  <!-- LEFT CARD: FLEXION (Biceps Contracted / Triceps Relaxed) -->
  <rect x="18" y="272" width="374" height="232" rx="18" fill="url(#d14-panel)" stroke="#f43f5e" stroke-opacity="0.45" stroke-width="1.5"/>

  <g id="d14-arm-flex" stroke-linejoin="round" stroke-linecap="round">
    <!-- Scapula (ئێسکی دەفە — Shared Origin) -->
    <path d="M88 296 L142 308 L134 344 L96 362 Z" fill="url(#d14-bone)" stroke="#78350f" stroke-width="1.5"/>
    <!-- Humerus (بازوو) -->
    <path d="M126 322 C136 318 144 326 142 338 L142 444 C144 454 134 460 124 456 C118 452 118 444 120 436 L120 336 C118 328 120 324 126 322 Z"
          fill="url(#d14-bone)" stroke="#78350f" stroke-width="1.5"/>
    <!-- Flexed Forearm: Radius (upper/thumb side) & Ulna (lower/olecranon) -->
    <!-- Ulna (ئێسکی زەند) -->
    <path d="M114 454 C112 464 124 470 140 466 L284 426 L282 414 L138 450 C130 452 126 446 122 446 Z"
          fill="url(#d14-bone)" stroke="#78350f" stroke-width="1.4"/>
    <!-- Radius (ئێسکی کەوەرە — Biceps Insertion!) -->
    <path d="M144 440 L278 402 L274 390 L142 428 C136 430 136 438 144 440 Z"
          fill="#fef08a" stroke="#78350f" stroke-width="1.4"/>
    <!-- Stylized flexed hand silhouette -->
    <path d="M280 390 L314 380 C324 380 328 394 318 404 L286 424 Z" fill="url(#d14-bone)" stroke="#78350f" stroke-width="1.3"/>

    <!-- Relaxed TRICEPS (سێ سەر — خاو) behind humerus -->
    <path d="M108 334 C94 358 92 406 108 444 L118 448 C116 408 116 364 118 336 Z"
          fill="url(#d14-muscle-relax)" stroke="#fda4af" stroke-width="1.2"/>
    <path d="M108 334 L112 316 M112 446 L116 458" stroke="#e2e8f0" stroke-width="3.6"/>

    <!-- CONTRACTED BICEPS (دووسەر — گرژۆک — bulging!) in front of humerus -->
    <!-- White Origin tendons from Scapula & Insertion tendon to Radius -->
    <path d="M138 318 C154 328 164 340 166 350" fill="none" stroke="url(#d14-tendon)" stroke-width="6"/>
    <path d="M170 416 C174 424 182 424 192 420" fill="none" stroke="url(#d14-tendon)" stroke-width="6"/>
    <path d="M146 346 C168 336 196 354 196 384 C196 410 174 426 150 418 C142 404 140 364 146 346 Z"
          fill="url(#d14-muscle-active)" stroke="#fef08a" stroke-width="1.8"/>
    <!-- Muscle striation lines on bulging biceps -->
    <path d="M156 356 C176 362 182 388 162 412 M166 350 C186 362 190 392 172 412"
          fill="none" stroke="#fecdd3" stroke-width="1.3" opacity="0.68"/>
    <!-- Upward flexion motion arc arrow -->
    <path d="M254 456 A74 74 0 0 0 288 358" fill="none" stroke="#34d399" stroke-width="2.4" stroke-dasharray="4,3"/>
    <polygon points="288,354 281,364 292,365" fill="#34d399"/>
  </g>

  <!-- RIGHT CARD: EXTENSION (Triceps Contracted / Biceps Relaxed) -->
  <rect x="408" y="272" width="374" height="232" rx="18" fill="url(#d14-panel)" stroke="#f59e0b" stroke-opacity="0.45" stroke-width="1.5"/>

  <g id="d14-arm-extend" stroke-linejoin="round" stroke-linecap="round">
    <!-- Scapula (ئێسکی دەفە — Shared Origin) -->
    <path d="M466 296 L518 308 L510 344 L474 362 Z" fill="url(#d14-bone)" stroke="#78350f" stroke-width="1.5"/>
    <!-- Humerus (بازوو) -->
    <path d="M502 322 C512 318 520 326 518 338 L536 426 C538 436 528 442 518 438 C512 434 512 426 514 418 L496 336 C494 328 496 324 502 322 Z"
          fill="url(#d14-bone)" stroke="#78350f" stroke-width="1.5"/>
    <!-- Extended Forearm: Ulna & Radius straightened downward-right -->
    <!-- Ulna (ئێسکی زەند — Triceps Insertion!) -->
    <path d="M512 436 C514 446 528 450 542 448 L678 486 L682 474 L544 434 C536 432 528 426 520 426 Z"
          fill="#fef08a" stroke="#78350f" stroke-width="1.4"/>
    <!-- Radius (ئێسکی کەوەرە) -->
    <path d="M538 424 L682 464 L684 452 L542 414 C534 412 532 420 538 424 Z"
          fill="url(#d14-bone)" stroke="#78350f" stroke-width="1.4"/>
    <!-- Hand silhouette -->
    <path d="M684 452 L722 464 C730 470 726 484 714 486 L678 486 Z" fill="url(#d14-bone)" stroke="#78350f" stroke-width="1.3"/>

    <!-- Relaxed BICEPS (دووسەر — خاو) in front of humerus -->
    <path d="M518 334 C534 356 544 388 544 414 L532 414 C528 388 522 360 514 338 Z"
          fill="url(#d14-muscle-relax)" stroke="#fda4af" stroke-width="1.2"/>
    <path d="M514 322 L518 336 M540 412 L556 420" stroke="#e2e8f0" stroke-width="3.6"/>

    <!-- CONTRACTED TRICEPS (سێ سەر — کشۆک — bulging!) behind humerus -->
    <path d="M484 322 L478 342 M490 424 L518 438" stroke="url(#d14-tendon)" stroke-width="6"/>
    <path d="M492 340 C464 348 450 378 462 406 C472 428 494 434 508 420 C504 396 498 364 492 340 Z"
          fill="url(#d14-muscle-active)" stroke="#fef08a" stroke-width="1.8"/>
    <path d="M484 352 C466 368 468 398 494 416 M476 356 C460 374 464 402 486 420"
          fill="none" stroke="#fecdd3" stroke-width="1.3" opacity="0.68"/>
    <!-- Downward extension motion arc arrow -->
    <path d="M686 382 A76 76 0 0 1 698 446" fill="none" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="4,3"/>
    <polygon points="698,450 692,439 703,440" fill="#fbbf24"/>
  </g>
</g>

<!-- Optional Static Labels (Auto-hidden in Blind Quiz Mode) -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <text x="236" y="38" fill="#fda4af" font-size="12">ڕیزبەندیی پێکهاتەی پەیکەرە ماسولکە (شێوە ١-١١)</text>
  <text x="626" y="54" fill="#67e8f9" font-size="11.5">پارچە ماسولکە — خاوبووەوە vs گرژبوو (شێوە ١-١٢)</text>
  <text x="626" y="170" fill="#6ee7b7" font-size="9.5">نووکەکانی مایۆسین بەرەو ناوەوە دەچەمێنەوە</text>

  <text x="206" y="294" fill="#fda4af" font-size="11.5">(أ) چەمانەوەی ئانیشک: دووسەر گرژ + سێ سەر خاو</text>
  <text x="596" y="294" fill="#fcd34d" font-size="11.5">(ب) ڕاستبوونەوەی باڵ: سێ سەر گرژ + دووسەر خاو</text>

  <!-- Subtle Bone Origin/Insertion tags -->
  <rect x="24" y="302" width="58" height="22" rx="6" fill="#0f172a" fill-opacity="0.86" stroke="#fde047" stroke-opacity="0.5"/>
  <text x="53" y="317" fill="#fef08a" font-size="9.5">دەفە (بنەچە)</text>
  <rect x="210" y="354" width="66" height="22" rx="6" fill="#0f172a" fill-opacity="0.86" stroke="#fde047" stroke-opacity="0.5"/>
  <text x="243" y="369" fill="#fef08a" font-size="9.5">کەوەرە (جێبەست)</text>

  <rect x="572" y="476" width="64" height="20" rx="6" fill="#0f172a" fill-opacity="0.86" stroke="#fde047" stroke-opacity="0.5"/>
  <text x="604" y="490" fill="#fef08a" font-size="9.5">زەند (جێبەست)</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 204, y: 138,
        labelKu: "گورزەی ماسولکەیی و بەستەرە شانە",
        labelEn: "Muscle Fascicle & Connective Tissue",
        desc: "کۆبوونەوەی ڕیشاڵەکانی (خانەکانی) پەیکەرە ماسولکەیە لە کۆمەڵەی چڕدا؛ هەر گورزەیەک بە بەستەرە شانە دەورەدراوە کە لە کۆتاییەکاندا یەکدەگرن بۆ پێکهێنانی ژێ.",
        wizariNote: "تەڵەی وزاری (٢٠٢٣ خ١): گورزەی ماسولکەیی لە کۆبوونەوەی ماسولکە ڕیشاڵەکان پێکدێت نەک ڕیشاڵۆچکەکان! تەنها لە پەیکەرە ماسولکەدا بەستەرەشانە ژێ پێکدێنێت."
      },
      {
        num: 2, x: 304, y: 138,
        labelKu: "ماسولکە ڕیشاڵ (ماسولکە خانە)",
        labelEn: "Muscle Fiber (Multinucleated Cell)",
        desc: "خانەی درێژی لوولەیی و فرەناووک و میلدارە کە بە یاسای «گشت یان هیچ» کاردەکات (یان بە تەواوی گرژدەبێت یان بە خاوی دەمێنێتەوە).",
        wizariNote: "هێزی گرژبوونی ماسولکە تەنها بەندە لەسەر ژمارەی ئەو ماسولکە ڕیشاڵانەی ئاگاداردەکرێنەوە (وزاری ٢٠٢٢ خ١)!"
      },
      {
        num: 3, x: 408, y: 138,
        labelKu: "ماسولکە ڕیشاڵۆچکە",
        labelEn: "Myofibril",
        desc: "گورزە پێکهاتووی دەزوولەییە لە ناو ماسولکە ڕیشاڵدا؛ لە زنجیرەیەک پارچە ماسولکەی یەک بە دوای یەک پێکدێت کە دەزووەکانی ئەکتین و مایۆسینیان تێدایە.",
        wizariNote: "ڕیزبەندیی گەورەوە بۆ بچووک: ماسولکە ← گورزە ← ڕیشاڵ ← ڕیشاڵۆچکە ← پارچە ماسولکە ← ئەکتین و مایۆسین."
      },
      {
        num: 4, x: 516, y: 108,
        labelKu: "هێڵی Z و پارچە ماسولکە",
        labelEn: "Z-Line & Sarcomere",
        desc: "پارچە ماسولکە ناوچەی نێوان دوو هێڵی Zی یەک بە دوای یەکە و یەکەی فرمانی گرژبوونی ماسولکەیە. تەنها دەزوولە باریکەکانی ئەکتین لەسەر هێڵی Z ڕاگیردەبن.",
        wizariNote: "کاتی گرژبوون، هێڵەکانی Z بەرەو ناوەڕاست ڕادەکێشرێن و بۆشایی ناوەڕاست ون دەبێت، بەڵام درێژیی ئەکتین و مایۆسین و هێڵی Z ناگۆڕێت!"
      },
      {
        num: 5, x: 572, y: 74,
        labelKu: "دەزوولەی ئەکتین (باریک)",
        labelEn: "Thin Actin Filament",
        desc: "دەزوولە پرۆتینییە باریکەکانن کە وەک دەزوولەی لوولبوو لە مۆرووەکان دەردەکەون، لەسەر هێڵی Z جێگیردەبن و کاتی گرژبوون بە نێوان مایۆسیندا دەخلیسکن.",
        wizariNote: "نووکە هێلکەییەکانی مایۆسین بە شوێنی نێوان مۆرووەکانی ئەکتینەوە دەبەسترێن (نەک پێچەوانەکەی — وزاری ٢٠٢٤ خ١)."
      },
      {
        num: 6, x: 626, y: 112,
        labelKu: "دەزوولەی مایۆسین و پانەپرد (وزەی ATP)",
        labelEn: "Thick Myosin Filament & Cross-Bridges",
        desc: "دەزوولە پرۆتینییە ئەستوورەکانن و نووکی هێلکەییان هەیە کە لەگەڵ ئەکتیندا پانەپرد پێکدێنن و بەرەو ناوەوە دەچەمێنەوە بۆ ڕاکێشانی ئەکتین.",
        wizariNote: "وزەی ATP بۆ جیاکردنەوەی مایۆسین لە ئەکتین (هەڵوەشاندنی پانەپرد) بەکاردێت؛ نەبوونی ATP دەبێتە هۆی کەشەنگبوون (Rigor) و ڕەقبوونی مردوو!"
      },
      {
        num: 7, x: 170, y: 382,
        labelKu: "ماسولکەی دووسەر (گرژۆکە ماسولکە)",
        labelEn: "Biceps (Flexor Muscle)",
        desc: "لە پێشەوەی ئێسکی بازووە؛ بنەچەکەی لەسەر ئێسکی دەفەی شان و جێبەستەکەی لەسەر ئێسکی کەوەرەیە. کاتی گرژبوونی ئانیشک دەنوشتێنێتەوە و سێ سەر خاودەبێتەوە.",
        wizariNote: "ماسولکە تەنها بە ڕاکێشان ئێسک دەجووڵێنێت نەک پاڵنان! کاتێک دووسەر خاودەبێتەوە باڵ ڕاستدەبێتەوە (وزاری ٢٠٢٤ خ١)."
      },
      {
        num: 8, x: 478, y: 386,
        labelKu: "ماسولکەی سێ سەر (کشۆکە ماسولکە)",
        labelEn: "Triceps (Extensor Muscle)",
        desc: "لە پشتەوەی ئێسکی بازووە؛ هەمان بنەچەی دووسەری هەیە (ئێسکی دەفەی شان) بەڵام جێبەستەکەی لەسەر ئێسکی زەندە. کاتی گرژبوونی باڵ و ئانیشک ڕاستدەکاتەوە.",
        wizariNote: "تەڵەی ساڵانەی وزاری (٢٠٢١ خ١ و ٢٠٢٢ خ٢): بنەچەی هاوبەش = دەفە؛ جیاوازیی جێبەست: دووسەر ← کەوەرە، سێ سەر ← زەند!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 2-1: Heart Cutaway, All 4 Valves & 8-Step Blood Flow Pathway
     Figures: شێوە 2-1 (Heart Cutaway & Valves) + شێوە 2-2 (8 Blood Flow Steps)
     ========================================================================== */
  {
    id: "diag-2-1",
    chapter: 2,
    figRef: "شێوە ٢-١ و ٢-٢",
    title: "درێژەبڕگەی دڵ، چوار زمانەکە و هەشت هەنگاوی سوڕانی خوێن",
    subtitle: "Anatomical Heart Cutaway, All 4 Valves & 8-Step Circulation",
    priority: "P0",
    testedIn: "٢٠١٧ خ١، ٢٠١٩ خ٢، ٢٠٢٠ خ١ و خ٢، ٢٠٢٢ خ١، ٢٠٢٤ خ١ و خ٢",
    examTip: "وێنەی دڵ بەرامبەرتە: لای چەپی شاشە = لای ڕاستی دڵ (شین = کەم O₂)؛ لای ڕاستی شاشە = لای چەپی دڵ (سوور = تێر O₂). دیواری سکۆڵەی چەپ ئەستوورترینە! دەنگی لووب = داخرانی پەڕەییەکان؛ دووب = داخرانی کەوانەییەکان.",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <radialGradient id="d21-pericardium" cx="50%" cy="55%" r="52%">
    <stop offset="72%" stop-color="#f43f5e" stop-opacity="0"/>
    <stop offset="92%" stop-color="#38bdf8" stop-opacity="0.16"/>
    <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="d21-myocardium" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#f43f5e"/>
    <stop offset="50%" stop-color="#be123c"/>
    <stop offset="100%" stop-color="#6b0f2a"/>
  </linearGradient>
  <linearGradient id="d21-septum" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#9f1239"/>
    <stop offset="50%" stop-color="#e11d48"/>
    <stop offset="100%" stop-color="#881337"/>
  </linearGradient>
  <linearGradient id="d21-blue-vessel" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#1d4ed8"/>
    <stop offset="45%" stop-color="#3b82f6"/>
    <stop offset="100%" stop-color="#1e3a8a"/>
  </linearGradient>
  <radialGradient id="d21-blue-chamber" cx="45%" cy="45%" r="60%">
    <stop offset="0%" stop-color="#60a5fa"/>
    <stop offset="60%" stop-color="#2563eb"/>
    <stop offset="100%" stop-color="#1e3a8a"/>
  </radialGradient>
  <linearGradient id="d21-red-vessel" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#dc2626"/>
    <stop offset="45%" stop-color="#f87171"/>
    <stop offset="100%" stop-color="#991b1b"/>
  </linearGradient>
  <radialGradient id="d21-red-chamber" cx="50%" cy="45%" r="60%">
    <stop offset="0%" stop-color="#fb7185"/>
    <stop offset="55%" stop-color="#dc2626"/>
    <stop offset="100%" stop-color="#7f1d1d"/>
  </radialGradient>
  <linearGradient id="d21-valve" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#ffffff"/>
    <stop offset="100%" stop-color="#cbd5e1"/>
  </linearGradient>
  <marker id="d21-arr-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M0 1 L9 5 L0 9 Z" fill="#93c5fd"/>
  </marker>
  <marker id="d21-arr-red" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M0 1 L9 5 L0 9 Z" fill="#fecaca"/>
  </marker>
</defs>

<rect x="0" y="0" width="800" height="520" fill="none" pointer-events="none"/>

<!-- Subtle Pericardium (پەردەی دڵ) translucent double-layer halo -->
<ellipse cx="408" cy="316" rx="228" ry="188" fill="url(#d21-pericardium)" stroke="#38bdf8" stroke-opacity="0.32" stroke-width="1.8" stroke-dasharray="6,4"/>

<!-- ======================================================================
     GREAT VESSELS (Behind & Exiting Heart)
     ====================================================================== -->
<g id="d21-great-vessels" stroke-linecap="round" stroke-linejoin="round">
  <!-- Descending Aorta behind heart (going down to body) -->
  <path d="M440 426 L440 494 L478 494 L478 418 Z" fill="url(#d21-red-vessel)" stroke="#7f1d1d" stroke-width="1.8"/>

  <!-- Inferior Vena Cava (کلۆرە خوێنهێنەری خواروو) entering from lower left -->
  <path d="M244 378 L244 494 L286 494 L286 352 Z" fill="url(#d21-blue-vessel)" stroke="#1e3a8a" stroke-width="1.8"/>

  <!-- Superior Vena Cava (کلۆرە خوێنهێنەری سەروو) entering from upper left -->
  <path d="M244 34 L288 34 L288 184 L244 184 Z" fill="url(#d21-blue-vessel)" stroke="#1e3a8a" stroke-width="1.8"/>
  <ellipse cx="266" cy="34" rx="22" ry="7" fill="#1e40af" stroke="#93c5fd" stroke-width="1.4"/>

  <!-- Pulmonary Veins (سییە خوێنهێنەرەکان — RED, entering Left Atrium from right) -->
  <path d="M554 186 L654 166 L658 192 L560 212 Z" fill="url(#d21-red-vessel)" stroke="#7f1d1d" stroke-width="1.6"/>
  <path d="M558 214 L658 220 L656 244 L556 238 Z" fill="url(#d21-red-vessel)" stroke="#7f1d1d" stroke-width="1.6"/>
  <!-- Left pulmonary veins opening -->
  <ellipse cx="656" cy="179" rx="6" ry="13" fill="#991b1b" stroke="#fecaca" stroke-width="1.2"/>
  <ellipse cx="657" cy="232" rx="6" ry="12" fill="#991b1b" stroke="#fecaca" stroke-width="1.2"/>

  <!-- AORTIC ARCH (شاخوێنبەر — Aorta) towering up with 3 superior branches -->
  <path d="M406 238 L406 118 C406 60 492 56 496 118 L496 164 L462 164 L462 122 C462 96 440 96 440 122 L440 238 Z"
        fill="url(#d21-red-vessel)" stroke="#7f1d1d" stroke-width="2"/>
  <!-- 3 classic superior arterial branches of Aortic Arch -->
  <path d="M424 72 L416 28 L434 26 L440 68 Z" fill="url(#d21-red-vessel)" stroke="#7f1d1d" stroke-width="1.4"/>
  <path d="M446 66 L448 24 L464 24 L462 66 Z" fill="url(#d21-red-vessel)" stroke="#7f1d1d" stroke-width="1.4"/>
  <path d="M470 72 L480 28 L496 32 L484 78 Z" fill="url(#d21-red-vessel)" stroke="#7f1d1d" stroke-width="1.4"/>

  <!-- PULMONARY TRUNK & ARTERIES (سییە خوێنبەرەکان — BLUE, crossing front of aorta!) -->
  <path d="M350 248 L350 156 C350 122 326 118 292 118 L154 118 L154 150 L292 150 C318 150 326 156 326 174 L326 248 Z"
        fill="url(#d21-blue-vessel)" stroke="#1e3a8a" stroke-width="1.8"/>
  <!-- Right-going branch of Pulmonary Artery (to Left Lung) -->
  <path d="M350 130 C376 116 420 118 468 122 L626 118 L626 146 L468 150 C422 148 392 148 378 164 L378 248 L348 248 Z"
        fill="url(#d21-blue-vessel)" stroke="#1e3a8a" stroke-width="1.8"/>
  <ellipse cx="154" cy="134" rx="6" ry="16" fill="#1e3a8a" stroke="#93c5fd" stroke-width="1.3"/>
  <ellipse cx="626" cy="132" rx="6" ry="14" fill="#1e3a8a" stroke="#93c5fd" stroke-width="1.3"/>
</g>

<!-- ======================================================================
     MAIN HEART MYOCARDIUM BODY & CUTAWAY CHAMBERS
     ====================================================================== -->
<g id="d21-heart-body">
  <!-- Outer Muscular Wall (Notice: LEFT ventricle wall on viewer's RIGHT is MUCH THICKER!) -->
  <path d="M244 176 C214 198 202 252 222 308 C246 376 314 440 414 476 C446 488 474 480 508 456 C576 408 606 328 586 246 C576 204 552 174 514 166 C482 160 448 176 424 194 C396 184 358 182 326 190 C298 176 268 164 244 176 Z"
        fill="url(#d21-myocardium)" stroke="#fda4af" stroke-width="2.2"/>

  <!-- RIGHT ATRIUM (گوێچکەڵەی ڕاست — Viewer's LEFT, BLUE) -->
  <path d="M244 190 C272 176 318 184 334 212 C344 232 338 258 326 270 L270 274 C242 260 228 214 244 190 Z"
        fill="url(#d21-blue-chamber)" stroke="#93c5fd" stroke-width="1.6"/>

  <!-- RIGHT VENTRICLE (سکۆڵەی ڕاست — Viewer's LEFT, thinner outer wall, BLUE) -->
  <path d="M276 278 L330 274 C350 288 358 260 364 244 L388 244 C392 316 394 388 394 434 C338 416 286 376 268 328 C262 308 266 290 276 278 Z"
        fill="url(#d21-blue-chamber)" stroke="#93c5fd" stroke-width="1.6"/>

  <!-- LEFT ATRIUM (گوێچکەڵەی چەپ — Viewer's RIGHT, RED) -->
  <path d="M472 192 C494 178 544 180 562 206 C574 228 564 258 534 272 L478 272 C464 252 460 212 472 192 Z"
        fill="url(#d21-red-chamber)" stroke="#fecaca" stroke-width="1.6"/>

  <!-- LEFT VENTRICLE (سکۆڵەی چەپ — Viewer's RIGHT, VERY THICK muscular wall, RED) -->
  <path d="M424 242 L450 242 C456 262 464 278 480 276 L530 276 C544 302 544 352 518 392 C494 424 462 440 432 436 C426 382 424 310 424 242 Z"
        fill="url(#d21-red-chamber)" stroke="#fecaca" stroke-width="1.6"/>

  <!-- Thick Left Ventricular Myocardium Striation Highlights (emphasizing thickest wall!) -->
  <path d="M558 292 C572 346 544 416 474 456 M570 302 C580 354 552 422 486 460"
        fill="none" stroke="#fda4af" stroke-width="2" opacity="0.45" stroke-linecap="round"/>

  <!-- MUSCULAR INTERVENTRICULAR SEPTUM (ستوونە بەربەستی دڵ) -->
  <path d="M392 238 C402 234 416 234 426 238 L434 446 C420 458 402 458 392 444 Z"
        fill="url(#d21-septum)" stroke="#fda4af" stroke-width="1.6"/>

  <!-- ====================================================================
       ALL 4 HEART VALVES (Crisp Ivory One-Way Flaps + Chordae Tendineae)
       ==================================================================== -->
  <g id="d21-valves" stroke="#0f172a" stroke-width="1.2">
    <!-- 1. Tricuspid Valve (زمانەی سێ پەڕەیی — between RA & RV) -->
    <path d="M274 270 Q296 286 306 276 Q316 288 330 272" fill="url(#d21-valve)" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round"/>
    <g stroke="#e2e8f0" stroke-width="1.2" opacity="0.82">
      <line x1="286" y1="280" x2="278" y2="314"/><line x1="306" y1="280" x2="306" y2="318"/><line x1="322" y1="280" x2="334" y2="314"/>
    </g>

    <!-- 2. Pulmonary Semilunar Valve (سییە زمانە — RV -> Pulmonary Artery) -->
    <path d="M350 242 Q364 226 372 246 Q378 226 388 242" fill="url(#d21-valve)" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round"/>

    <!-- 3. Bicuspid / Mitral Valve (زمانەی دووپەڕەیی — between LA & LV) -->
    <path d="M478 272 Q494 290 504 274 Q514 290 532 272" fill="url(#d21-valve)" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round"/>
    <g stroke="#e2e8f0" stroke-width="1.2" opacity="0.82">
      <line x1="490" y1="284" x2="480" y2="322"/><line x1="518" y1="284" x2="524" y2="322"/>
    </g>

    <!-- 4. Aortic Semilunar Valve (شاخوێنبەرە زمانە — LV -> Aorta) -->
    <path d="M412 242 Q424 224 432 244 Q438 224 450 242" fill="url(#d21-valve)" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round"/>
  </g>

  <!-- ====================================================================
       DIRECTIONAL FLOW ARROWS (Blue Right Heart, Red Left Heart)
       ==================================================================== -->
  <g fill="none" stroke-width="3" stroke-linecap="round">
    <!-- Blue Flow Arrows: SVC/IVC -> RA -> RV -> Pulmonary Arteries -->
    <path d="M266 54 L266 156" stroke="#93c5fd" marker-end="url(#d21-arr-blue)"/>
    <path d="M266 474 L266 392" stroke="#93c5fd" marker-end="url(#d21-arr-blue)"/>
    <path d="M282 238 Q296 260 304 304" stroke="#93c5fd" marker-end="url(#d21-arr-blue)"/>
    <path d="M352 384 Q366 334 366 266" stroke="#93c5fd" marker-end="url(#d21-arr-blue)"/>
    <path d="M322 134 L196 134" stroke="#93c5fd" marker-end="url(#d21-arr-blue)"/>
    <path d="M492 134 L596 132" stroke="#93c5fd" marker-end="url(#d21-arr-blue)"/>

    <!-- Red Flow Arrows: Pulmonary Veins -> LA -> LV -> Aorta -->
    <path d="M636 184 L574 196" stroke="#fecaca" marker-end="url(#d21-arr-red)"/>
    <path d="M636 232 L574 226" stroke="#fecaca" marker-end="url(#d21-arr-red)"/>
    <path d="M518 240 Q506 266 502 310" stroke="#fecaca" marker-end="url(#d21-arr-red)"/>
    <path d="M466 392 Q440 342 432 264" stroke="#fecaca" marker-end="url(#d21-arr-red)"/>
    <path d="M424 188 L424 126 C424 90 474 84 478 122" stroke="#fecaca" marker-end="url(#d21-arr-red)"/>
    <path d="M460 442 L460 484" stroke="#fecaca" marker-end="url(#d21-arr-red)"/>
  </g>
</g>

<!-- Optional Static Labels (Auto-hidden in Blind Quiz Mode) -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <!-- Right Heart Side Badge (Viewer's LEFT) -->
  <rect x="24" y="24" width="174" height="58" rx="14" fill="#0f172a" fill-opacity="0.88" stroke="#3b82f6" stroke-opacity="0.7" stroke-width="1.3"/>
  <text x="111" y="47" fill="#93c5fd" font-size="12.5">لای ڕاستی دڵ (شین)</text>
  <text x="111" y="68" fill="#cbd5e1" font-size="10.2">خوێنی کەم ئۆکسجین ← بۆ سییەکان</text>

  <!-- Left Heart Side Badge (Viewer's RIGHT) -->
  <rect x="602" y="24" width="174" height="58" rx="14" fill="#0f172a" fill-opacity="0.88" stroke="#ef4444" stroke-opacity="0.7" stroke-width="1.3"/>
  <text x="689" y="47" fill="#fca5a5" font-size="12.5">لای چەپی دڵ (سوور)</text>
  <text x="689" y="68" fill="#cbd5e1" font-size="10.2">خوێنی تێر ئۆکسجین ← بۆ لەش</text>

  <!-- Lung destination pills -->
  <rect x="24" y="118" width="114" height="30" rx="10" fill="#0f172a" fill-opacity="0.86" stroke="#60a5fa" stroke-opacity="0.6"/>
  <text x="81" y="138" fill="#bfdbfe" font-size="10.5">← بۆ سیی ڕاست</text>
  <rect x="646" y="116" width="128" height="30" rx="10" fill="#0f172a" fill-opacity="0.86" stroke="#60a5fa" stroke-opacity="0.6"/>
  <text x="710" y="136" fill="#bfdbfe" font-size="10.5">بۆ سیی چەپ →</text>

  <!-- Pulmonary Vein Source Pill -->
  <rect x="668" y="190" width="112" height="34" rx="10" fill="#0f172a" fill-opacity="0.86" stroke="#f87171" stroke-opacity="0.6"/>
  <text x="724" y="205" fill="#fecaca" font-size="10">لە سییەکانەوە</text>
  <text x="724" y="218" fill="#fda4af" font-size="9">(خوێنی تێر O₂)</text>

  <!-- Thick Left Ventricular Wall Callout -->
  <rect x="598" y="388" width="176" height="44" rx="12" fill="#0f172a" fill-opacity="0.88" stroke="#fb7185" stroke-opacity="0.65"/>
  <text x="686" y="407" fill="#fda4af" font-size="10.8">ئەستوورترین دیواری دڵ</text>
  <text x="686" y="423" fill="#cbd5e1" font-size="9.5">پەستانی ١٢٠ (نێر) / ١١٠ (مێ)</text>

  <!-- IVC Bottom Left Tag -->
  <rect x="34" y="438" width="186" height="40" rx="10" fill="#0f172a" fill-opacity="0.88" stroke="#3b82f6" stroke-opacity="0.55"/>
  <text x="127" y="456" fill="#93c5fd" font-size="10.5">کلۆرە خوێنهێنەری خواروو</text>
  <text x="127" y="471" fill="#cbd5e1" font-size="9.2">بەشداری ناکات لە گێڕانەوەی لیمف!</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 266, y: 112,
        labelKu: "کلۆرە خوێنهێنەری سەروو (و خواروو)",
        labelEn: "Superior & Inferior Vena Cava",
        desc: "هەنگاوی ١: خوێنی کەم ئۆکسجین (خەستیی بەرزی CO₂) لە هەموو بەشەکانی لەشەوە (جگە لە سییەکان) دەگەڕێننەوە بۆ گوێچکەڵەی ڕاست.",
        wizariNote: "تەڵەی زێڕین (وزاری ٢٠٢٣ خ٢ و ٢٠٢٤ خ٢): تەنها کلۆرە خوێنهێنەری سەروو لیمف دەگەڕێنێتەوە بۆ دڵ (خواروو بەشداری ناکات!)."
      },
      {
        num: 2, x: 280, y: 222,
        labelKu: "گوێچکەڵەی ڕاست",
        labelEn: "Right Atrium",
        desc: "هەنگاوی ٢: ژووری سەرووی لای ڕاستی دڵە؛ خوێنی کەم ئۆکسجین وەردەگرێت و بە زمانەی سێ پەڕەییدا پاڵی پێوە دەنێت بۆ سکۆڵەی ڕاست. گرێ گیرفانی گوێچکەڵە (SA) لێرەدایە.",
        wizariNote: "ئەگەر زمانەی سێ پەڕەیی تێکبچێت، خوێن بە هەڵە دەگەڕێتەوە بۆ گوێچکەڵەی ڕاست."
      },
      {
        num: 3, x: 308, y: 276,
        labelKu: "زمانەی سێ پەڕەیی (گوێچکەڵە-سکۆڵەی ڕاست)",
        labelEn: "Tricuspid Valve (Right AV Valve)",
        desc: "لە نێوان گوێچکەڵەی ڕاست و سکۆڵەی ڕاستدایە؛ ڕێگری لە گەڕانەوەی خوێنی کەم ئۆکسجین دەکات بۆ گوێچکەڵەی ڕاست کاتی گرژبوونی سکۆڵە.",
        wizariNote: "کاتی گرژبوونی سکۆڵە (شەپۆلی QRS) لەگەڵ زمانەی دووپەڕەیی دادەخرێت و دەنگی یەکەمی دڵ «لووب (Lub)» دروست دەکەن."
      },
      {
        num: 4, x: 332, y: 364,
        labelKu: "سکۆڵەی ڕاست",
        labelEn: "Right Ventricle",
        desc: "هەنگاوی ٣: ژووری خوارووی لای ڕاستە؛ گرژدەبێت و بە پەستانی ٢٥ ملم جیوە پاڵ بە خوێنی کەم ئۆکسجینەوە دەنێت بۆ سییە خوێنبەرەکان.",
        wizariNote: "پەستانی گرژبوونی سکۆڵەی ڕاست (٢٥ ملم جیوە) زۆر کەمترە لە سکۆڵەی چەپ (١٢٠/١١٠ ملم جیوە) چونکە تەنها خوێن دەنێرێت بۆ سییە نزیکەکان."
      },
      {
        num: 5, x: 368, y: 222,
        labelKu: "سییە زمانە (کەوانەیی ڕاست) و سییە خوێنبەر",
        labelEn: "Pulmonary Semilunar Valve & Pulmonary Artery",
        desc: "هەنگاوی ٤: سییە زمانە ڕێگری لە گەڕانەوەی خوێنی کەم ئۆکسجین دەکات بۆ سکۆڵەی ڕاست؛ سییە خوێنبەر تاکە خوێنبەرە کە خوێنی کەم ئۆکسجین دەبات بۆ سییەکان.",
        wizariNote: "تەڵەی وزاری (٢٠٢٢ خ١): سییە زمانە لەگەڵ زمانەی سێ پەڕەیی ڕێگری لە گەڕانەوەی خوێنی کەم ئۆکسجین دەکەن!"
      },
      {
        num: 6, x: 522, y: 218,
        labelKu: "سییە خوێنهێنەرەکان و گوێچکەڵەی چەپ",
        labelEn: "Pulmonary Veins & Left Atrium",
        desc: "هەنگاوی ٥ و ٦: سییە خوێنهێنەرەکان خوێنی تێر ئۆکسجین لە سییەکانەوە دەهێننەوە بۆ گوێچکەڵەی چەپ و لەوێوە بە زمانەی دووپەڕەییدا دەچێتە سکۆڵەی چەپ.",
        wizariNote: "سییە خوێنهێنەر خوێنی تێر ئۆکسجین دەگوازێتەوە بەڵام پەستانی خوێن تێیدا نزمە (وزاری ٢٠٢٠ خ١ و ٢٠٢١ خ١)!"
      },
      {
        num: 7, x: 498, y: 276,
        labelKu: "زمانەی دووپەڕەیی (گوێچکەڵە-سکۆڵەی چەپ)",
        labelEn: "Bicuspid / Mitral Valve (Left AV Valve)",
        desc: "لە نێوان گوێچکەڵەی چەپ و سکۆڵەی چەپدایە؛ ڕێگری لە گەڕانەوەی خوێنی تێر ئۆکسجین دەکات بۆ گوێچکەڵەی چەپ کاتی گرژبوونی سکۆڵە.",
        wizariNote: "لەگەڵ زمانەی کەوانەیی چەپ ڕێگری لە گەڕانەوەی خوێنی تێر ئۆکسجین دەکەن (وزاری ٢٠٢٤ خ١)."
      },
      {
        num: 8, x: 484, y: 368,
        labelKu: "سکۆڵەی چەپ (ئەستوورترین دیواری دڵ)",
        labelEn: "Left Ventricle (Thickest Wall)",
        desc: "هەنگاوی ٧: ئەستوورترین دیواری ماسولکەیی هەیە لە دڵدا؛ بە هێزەوە پاڵ بە خوێنی تێر ئۆکسجینەوە دەنێت بۆ شاخوێنبەر و هەموو بەشەکانی لەش.",
        wizariNote: "گرژبوونی سکۆڵەی چەپ هۆکاری شەپۆلی ترپەی خوێنبەرەکان (Pulse) و پەستانی گرژبوونی ١٢٠ (نێر) و ١١٠ (مێ) ملم جیوەیە."
      },
      {
        num: 9, x: 432, y: 222,
        labelKu: "شاخوێنبەرە زمانە (کەوانەیی چەپ) و شاخوێنبەر",
        labelEn: "Aortic Semilunar Valve & Aorta",
        desc: "هەنگاوی ٨: شاخوێنبەر گەورەترین خوێنبەری لەشە و خوێنی تێر ئۆکسجین دەدات بە خوێنبەری کۆرۆنەری و هەموو لەش؛ زمانەکەی ڕێگری لە گەڕانەوەی خوێن دەکات بۆ سکۆڵەی چەپ.",
        wizariNote: "داخرانی زمانە کەوانەییەکان (سییە و شاخوێنبەرە) لە کاتی خاوبوونەوەدا دەنگی «دووب (Dub)» دروستدەکات و کاریگەرییان لەسەر خاوبوونەوە پەستانە (وزاری ٢٠٢٠ خ٣)."
      },
      {
        num: 10, x: 408, y: 382,
        labelKu: "ستوونە بەربەستی دڵ",
        labelEn: "Cardiac Septum",
        desc: "دیوارە ماسولکەییە پتەوەکەی ناوەڕاستی دڵە کە دڵ دەکاتە دوو لا و ڕێگە لە تێکەڵبوونی خوێنی کەم ئۆکسجین و تێر ئۆکسجین دەگرێت.",
        wizariNote: "ئەگەر منداڵێک بە کونی دڵەبەربەستەوە لەدایکبێت، خوێنی تێر و کەم ئۆکسجین تێکەڵ دەبن و خانەکان ئۆکسجینی پێویست وەرناگرن."
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 2-2: Heart Conduction (SA/AV), ECG Trace (P-QRS-T) & Blood Vessels
     Figures: شێوە 2-3 (Nodes + ECG) + شێوە 2-4, 2-5, 2-6 (Artery, Capillary, Vein)
     ========================================================================== */
  {
    id: "diag-2-2",
    chapter: 2,
    figRef: "شێوە ٢-٣، ٢-٤، ٢-٥ و ٢-٦",
    title: "گرێیەکانی دڵ، هێڵکاری P-QRS-T و بەراوردی لوولەکانی خوێن",
    subtitle: "Cardiac Conduction (SA/AV), ECG (0.8s) & 3-Layer Blood Vessel Comparison",
    priority: "P0",
    testedIn: "٢٠١٦ خ١ و بەرایی، ٢٠١٩ خ١ و بەرایی، ٢٠٢١ خ٢ و بەرایی، ٢٠٢٣ خ١، ٢٠٢٤ خ٢",
    examTip: "دڵە سوڕ = ٠.٨ چرکە (P=٠.١ + QRS=٠.٣ + T=٠.٤). تەنها گرێ گیرفانی گوێچکەڵە (SA) پێی دەوترێت هەنگاو دروستکەر! چینەکانی خوێنبەر و خوێنهێنەر لە ناوەوە بۆ دەرەوە: ڕووکەشە ← لووسە ماسولکە ← بەستەرە شانە. موولوولە تەنها ١ چینە و خڕۆکە سوور بە یەک ڕیز تێیدا دەڕۆن!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="d22-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152238" stop-opacity="0.94"/>
    <stop offset="100%" stop-color="#0a1220" stop-opacity="0.96"/>
  </linearGradient>
  <radialGradient id="d22-heart-glass" cx="50%" cy="48%" r="58%">
    <stop offset="0%" stop-color="#f43f5e" stop-opacity="0.45"/>
    <stop offset="65%" stop-color="#881337" stop-opacity="0.72"/>
    <stop offset="100%" stop-color="#4c0519" stop-opacity="0.88"/>
  </radialGradient>
  <radialGradient id="d22-node-glow" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#fef9c3"/>
    <stop offset="45%" stop-color="#facc15"/>
    <stop offset="100%" stop-color="#ea580c" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="d22-art-outer" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fca5a5"/><stop offset="50%" stop-color="#dc2626"/><stop offset="100%" stop-color="#7f1d1d"/>
  </linearGradient>
  <linearGradient id="d22-art-muscle" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fb7185"/><stop offset="50%" stop-color="#be123c"/><stop offset="100%" stop-color="#4c0519"/>
  </linearGradient>
  <linearGradient id="d22-vein-outer" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#93c5fd"/><stop offset="50%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/>
  </linearGradient>
  <linearGradient id="d22-vein-muscle" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#60a5fa"/><stop offset="50%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#172554"/>
  </linearGradient>
  <linearGradient id="d22-cap-grad" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#ef4444" stop-opacity="0.38"/>
    <stop offset="50%" stop-color="#a855f7" stop-opacity="0.32"/>
    <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.38"/>
  </linearGradient>
  <filter id="d22-elec" x="-25%" y="-25%" width="150%" height="150%">
    <feGaussianBlur stdDeviation="3.2" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>

<rect x="0" y="0" width="800" height="520" fill="none" pointer-events="none"/>

<!-- ======================================================================
     LEFT PANEL: HEART CONDUCTION (SA -> AV -> PURKINJE) + ECG MONITOR
     ====================================================================== -->
<g id="d22-left-conduction-ecg">
  <rect x="18" y="18" width="406" height="484" rx="18" fill="url(#d22-panel)" stroke="#334155" stroke-width="1.5"/>

  <!-- UPPER HALF: Translucent Heart with Golden Electrical Conduction System -->
  <g id="d22-conduction-heart">
    <!-- Vessels stub -->
    <rect x="164" y="48" width="22" height="48" rx="6" fill="#2563eb" fill-opacity="0.65" stroke="#60a5fa" stroke-width="1.2"/>
    <path d="M214 96 L214 60 C214 42 254 42 254 64 L254 88" fill="none" stroke="#ef4444" stroke-width="16" stroke-linecap="round" opacity="0.7"/>
    <!-- Translucent Heart Silhouette -->
    <path d="M164 94 C132 110 124 152 138 192 C154 238 198 272 238 282 C274 288 308 246 312 188 C316 142 296 102 262 94 C240 88 222 102 212 108 C198 96 180 86 164 94 Z"
          fill="url(#d22-heart-glass)" stroke="#fda4af" stroke-width="1.8"/>
    <!-- Internal chamber divider lines -->
    <path d="M142 162 Q220 156 306 164" fill="none" stroke="#fecdd3" stroke-width="1.2" opacity="0.35"/>
    <path d="M214 108 L224 274" fill="none" stroke="#fecdd3" stroke-width="2" opacity="0.4"/>

    <!-- Electrical impulse wave arcs radiating from SA Node across atria -->
    <g fill="none" stroke="#fde047" stroke-linecap="round" opacity="0.82" filter="url(#d22-elec)">
      <path d="M174 126 Q204 114 268 128" stroke-width="2" stroke-dasharray="4,3"/>
      <path d="M174 126 Q196 138 214 164" stroke-width="2.6"/>
      <path d="M174 126 Q156 146 164 166" stroke-width="1.8" stroke-dasharray="3,3"/>
      <!-- Bundle of His down septum & Purkinje fibers curving up both ventricles -->
      <path d="M216 168 L222 250 C206 258 172 246 154 202" stroke-width="3"/>
      <path d="M222 250 C248 264 282 244 294 196" stroke-width="3"/>
      <!-- Fine Purkinje terminal twigs -->
      <path d="M178 242 L172 224 M160 218 L174 210 M264 252 L260 232 M286 220 L270 214" stroke-width="1.6"/>
    </g>

    <!-- SA NODE (گرێ گیرفانی گوێچکەڵە — Pacemaker in Right Atrium) -->
    <circle cx="170" cy="124" r="18" fill="url(#d22-node-glow)"/>
    <circle cx="170" cy="124" r="7.5" fill="#fef08a" stroke="#f59e0b" stroke-width="2"/>

    <!-- AV NODE (گرێ گوێچکەڵە سکۆڵە — in Interatrial Septum) -->
    <circle cx="216" cy="166" r="16" fill="url(#d22-node-glow)"/>
    <circle cx="216" cy="166" r="7" fill="#fde047" stroke="#ea580c" stroke-width="2"/>
  </g>

  <!-- LOWER HALF: HOSPITAL ECG MONITOR SCREEN (P = 0.1s, QRS = 0.3s, T = 0.4s) -->
  <g id="d22-ecg-monitor">
    <rect x="32" y="298" width="378" height="190" rx="14" fill="#070e1b" stroke="#06b6d4" stroke-opacity="0.55" stroke-width="1.5"/>

    <!-- Subtle Medical ECG Grid -->
    <g stroke="#1e3a5f" stroke-width="0.65" opacity="0.65">
      <line x1="34" y1="326" x2="408" y2="326"/><line x1="34" y1="354" x2="408" y2="354"/>
      <line x1="34" y1="382" x2="408" y2="382"/><line x1="34" y1="410" x2="408" y2="410"/>
      <line x1="34" y1="438" x2="408" y2="438"/>
      <line x1="74" y1="300" x2="74" y2="454"/><line x1="114" y1="300" x2="114" y2="454"/>
      <line x1="154" y1="300" x2="154" y2="454"/><line x1="194" y1="300" x2="194" y2="454"/>
      <line x1="234" y1="300" x2="234" y2="454"/><line x1="274" y1="300" x2="274" y2="454"/>
      <line x1="314" y1="300" x2="314" y2="454"/><line x1="354" y1="300" x2="354" y2="454"/>
    </g>

    <!-- 3 Color-Coded Phase Shading Bands (matching textbook Fig 2-3!) -->
    <!-- P Phase: 0.1s (Violet — گرژبوونی گوێچکەڵەیی) -->
    <rect x="82" y="314" width="60" height="134" fill="#a855f7" fill-opacity="0.16"/>
    <rect x="82" y="446" width="60" height="8" rx="3" fill="#a855f7"/>
    <!-- QRS Phase: 0.3s (Electric Cyan-Blue — گرژبوونی سکۆڵەیی / لووب) -->
    <rect x="142" y="314" width="110" height="134" fill="#0ea5e9" fill-opacity="0.16"/>
    <rect x="142" y="446" width="110" height="8" rx="3" fill="#0ea5e9"/>
    <!-- T Phase: 0.4s (Emerald Green — خاوبوونەوەی دڵ / دووب) -->
    <rect x="252" y="314" width="134" height="134" fill="#22c55e" fill-opacity="0.15"/>
    <rect x="252" y="446" width="134" height="8" rx="3" fill="#22c55e"/>

    <!-- Baseline + Glowing Color-Segmented ECG Waveform -->
    <g fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#d22-elec)">
      <!-- Pre-beat flatline -->
      <path d="M40 410 L82 410" stroke="#64748b" stroke-width="2.2"/>
      <!-- P wave (0.1s) -->
      <path d="M82 410 L92 410 Q112 378 132 410 L142 410" stroke="#c084fc"/>
      <!-- QRS complex (0.3s): sharp Q dip, towering R peak, deep S dip, ST segment -->
      <path d="M142 410 L158 410 L166 426 L184 326 L198 434 L208 410 L252 410" stroke="#38bdf8"/>
      <!-- T wave & Diastole rest (0.4s) -->
      <path d="M252 410 L264 410 Q296 362 328 410 L386 410" stroke="#4ade80"/>
      <!-- Post-beat tail -->
      <path d="M386 410 L402 410" stroke="#64748b" stroke-width="2.2"/>
    </g>
  </g>
</g>

<!-- ======================================================================
     RIGHT PANEL: 3-LAYER BLOOD VESSEL COMPARISON (شێوە 2-4, 2-5, 2-6)
     ====================================================================== -->
<g id="d22-right-vessels">
  <rect x="440" y="18" width="342" height="484" rx="18" fill="url(#d22-panel)" stroke="#334155" stroke-width="1.5"/>

  <!-- 1. TOP ROW: ARTERY (خوێنبەر — شێوە 2-4) — Thick 3-layer wall, NO valves -->
  <g transform="translate(456, 52)">
    <rect x="0" y="0" width="310" height="132" rx="14" fill="#18101c" stroke="#ef4444" stroke-opacity="0.5" stroke-width="1.3"/>
    <!-- Telescopic 3D Artery Cutaway -->
    <!-- Outer Layer: Connective Tissue (بەستەرە شانە) -->
    <path d="M32 34 L126 34 L126 110 L32 110 Z" fill="url(#d22-art-outer)" stroke="#fecaca" stroke-width="1.2"/>
    <ellipse cx="32" cy="72" rx="14" ry="38" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.4"/>
    <!-- Middle Layer: VERY THICK Smooth Muscle + Elastic Tissue (لووسە ماسولکەی ئەستوور) -->
    <path d="M126 42 L208 42 L208 102 L126 102 Z" fill="url(#d22-art-muscle)" stroke="#fda4af" stroke-width="1.3"/>
    <ellipse cx="126" cy="72" rx="13" ry="38" fill="#dc2626" stroke="#fecaca" stroke-width="1.2"/>
    <!-- Elastic wavy strip highlighting elastic tissue between muscle layers -->
    <path d="M138 48 Q166 44 198 48 M138 96 Q166 100 198 96" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="3,2"/>
    <!-- Inner Layer: Single-cell Endothelium (ڕووکەشە چینی ناوەوە) -->
    <path d="M208 55 L278 55 L278 89 L208 89 Z" fill="#fca5a5" stroke="#ffffff" stroke-width="1.2"/>
    <ellipse cx="208" cy="72" rx="10" ry="30" fill="#be123c" stroke="#fda4af" stroke-width="1.2"/>
    <!-- Narrow high-pressure lumen -->
    <ellipse cx="278" cy="72" rx="7" ry="17" fill="#7f1d1d" stroke="#fecaca" stroke-width="1.3"/>
    <!-- Left-to-right high-pressure blood flow arrow -->
    <path d="M222 72 L262 72" stroke="#fef08a" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="266,72 257,67 257,77" fill="#fef08a"/>
  </g>

  <!-- 2. MIDDLE ROW: VEIN (خوێنهێنەر — شێوە 2-6) — Thinner muscle wall + ONE-WAY VALVE! -->
  <g transform="translate(456, 200)">
    <rect x="0" y="0" width="310" height="136" rx="14" fill="#0d172c" stroke="#3b82f6" stroke-opacity="0.55" stroke-width="1.3"/>
    <!-- Outer Layer: Connective Tissue -->
    <path d="M28 38 L108 38 L108 110 L28 110 Z" fill="url(#d22-vein-outer)" stroke="#bfdbfe" stroke-width="1.2"/>
    <ellipse cx="28" cy="74" rx="12" ry="36" fill="#172554" stroke="#93c5fd" stroke-width="1.4"/>
    <!-- Middle Layer: THINNER Smooth Muscle -->
    <path d="M108 44 L178 44 L178 104 L108 104 Z" fill="url(#d22-vein-muscle)" stroke="#93c5fd" stroke-width="1.2"/>
    <ellipse cx="108" cy="74" rx="11" ry="36" fill="#2563eb" stroke="#bfdbfe" stroke-width="1.1"/>
    <!-- Cutaway Open Vein Interior showing WIDER LUMEN + ONE-WAY VALVE (زمانە) -->
    <path d="M178 48 L282 48 L282 100 L178 100 Z" fill="#1e3a8a" stroke="#93c5fd" stroke-width="1.4"/>
    <!-- Inner endothelial lining strips -->
    <rect x="178" y="48" width="104" height="5" fill="#93c5fd"/>
    <rect x="178" y="95" width="104" height="5" fill="#93c5fd"/>
    <!-- One-Way Pocket Valve Flaps (زمانەی خوێنهێنەر!) pointing in flow direction -->
    <path d="M204 53 C222 57 234 64 244 70" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
    <path d="M204 95 C222 91 234 84 244 78" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
    <!-- One-way flow arrow passing through valve -->
    <path d="M188 74 L268 74" stroke="#67e8f9" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="272,74 263,69 263,79" fill="#67e8f9"/>
  </g>

  <!-- 3. BOTTOM ROW: CAPILLARY (موولوولەی خوێن — شێوە 2-5) — 1-cell wall + single-file RBCs! -->
  <g transform="translate(456, 352)">
    <rect x="0" y="0" width="310" height="136" rx="14" fill="#11192c" stroke="#a855f7" stroke-opacity="0.55" stroke-width="1.3"/>
    <!-- Ultra-thin 1-Cell Epithelial Capillary Wall -->
    <rect x="20" y="54" width="270" height="44" rx="20" fill="url(#d22-cap-grad)" stroke="#e2e8f0" stroke-width="2.2"/>
    <!-- Individual flat endothelial cell boundaries & flattened nuclei along the single-cell wall -->
    <g stroke="#cbd5e1" stroke-width="1" opacity="0.7">
      <line x1="92" y1="54" x2="102" y2="98"/><line x1="176" y1="54" x2="168" y2="98"/><line x1="238" y1="54" x2="246" y2="98"/>
    </g>
    <g fill="#fde047" stroke="#f59e0b" stroke-width="0.7">
      <ellipse cx="64" cy="56" rx="7" ry="2.6"/><ellipse cx="144" cy="96" rx="7" ry="2.6"/><ellipse cx="222" cy="56" rx="7" ry="2.6"/>
    </g>
    <!-- Single-File Biconcave RBCs (خڕۆکە سوورەکان بە یەک ڕیز!) -->
    <g stroke="#fecaca" stroke-width="1.1">
      <ellipse cx="52" cy="76" rx="16" ry="12" fill="#ef4444"/><ellipse cx="52" cy="76" rx="7" ry="4.5" fill="#991b1b" stroke="none"/>
      <ellipse cx="98" cy="76" rx="16" ry="12" fill="#dc2626"/><ellipse cx="98" cy="76" rx="7" ry="4.5" fill="#7f1d1d" stroke="none"/>
      <ellipse cx="144" cy="76" rx="16" ry="12" fill="#e11d48"/><ellipse cx="144" cy="76" rx="7" ry="4.5" fill="#881337" stroke="none"/>
      <ellipse cx="190" cy="76" rx="16" ry="12" fill="#be123c"/><ellipse cx="190" cy="76" rx="7" ry="4.5" fill="#4c0519" stroke="none"/>
      <ellipse cx="236" cy="76" rx="16" ry="12" fill="#9f1239"/><ellipse cx="236" cy="76" rx="7" ry="4.5" fill="#4c0519" stroke="none"/>
    </g>
    <!-- Diffusion exchange micro-arrows across 1-cell wall -->
    <g stroke="#34d399" stroke-width="1.8" stroke-linecap="round">
      <line x1="118" y1="48" x2="118" y2="34"/><polygon points="118,31 114,37 122,37" fill="#34d399" stroke="none"/>
      <line x1="184" y1="104" x2="184" y2="118"/><polygon points="184,121 180,115 188,115" fill="#34d399" stroke="none"/>
    </g>
  </g>
</g>

<!-- Optional Static Labels (Auto-hidden in Blind Quiz Mode) -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <text x="221" y="38" fill="#fde047" font-size="12">گرێیەکانی دڵ و هێڵکاری کارەبایی (شێوە ٢-٣)</text>
  <text x="611" y="38" fill="#67e8f9" font-size="12">بەراوردی سێ جۆر لوولەکانی خوێن (شێوە ٢-٤ تا ٢-٦)</text>

  <!-- ECG Peak Letters & Durations -->
  <text x="112" y="370" fill="#d8b4fe" font-size="13">P</text>
  <text x="112" y="476" fill="#d8b4fe" font-size="10">٠.١ چرکە</text>
  <text x="184" y="320" fill="#38bdf8" font-size="13">R (QRS)</text>
  <text x="197" y="476" fill="#7dd3fc" font-size="10">٠.٣ چرکە (لووب)</text>
  <text x="296" y="356" fill="#4ade80" font-size="13">T</text>
  <text x="319" y="476" fill="#86efac" font-size="10">٠.٤ چرکە (دووب)</text>

  <!-- Vessel Row Titles -->
  <text x="611" y="72" fill="#fca5a5" font-size="11.5">خوێنبەر (Artery) — دیواری ئەستوور، بێ زمانە</text>
  <text x="611" y="220" fill="#93c5fd" font-size="11.5">خوێنهێنەر (Vein) — دیواری تەنکتر، زمانەی هەیە</text>
  <text x="611" y="372" fill="#d8b4fe" font-size="11.5">موولوولەی خوێن (Capillary) — ١ چین خانە + ١ ڕیز RBC</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 170, y: 124,
        labelKu: "گرێ گیرفانی گوێچکەڵە (هەنگاو دروستکەر)",
        labelEn: "Sinoatrial (SA) Node — Pacemaker",
        desc: "کۆمەڵە خانەیەکی دڵە ماسولکەی تایبەتمەندە لە گوێچکەڵەی ڕاستدا؛ هەر ٠.٨ چرکە جارێک تەوژمێکی کارەبایی دەردەپەڕێنێت بۆ هەردوو گوێچکەڵە و تێکڕای لێدانی دڵ (≈٧٠/خولەک) ڕێکدەخات.",
        wizariNote: "تەنها گرێ گیرفانی گوێچکەڵە پێی دەوترێت هەنگاو دروستکەر! کاتێک کەمووکوڕی تێدا بێت هەنگاو دروستکەری دەستکرد دەچێنرێت (وزاری ٢٠٢١ خ٢)."
      },
      {
        num: 2, x: 216, y: 166,
        labelKu: "گرێ گوێچکەڵە سکۆڵە",
        labelEn: "Atrioventricular (AV) Node",
        desc: "کۆمەڵە خانەیەکی دڵە ماسولکەی تایبەتمەندە لە ستوونە بەربەستی نێوان هەردوو گوێچکەڵەدا؛ تەزووە کارەباییەکە لە SA وەردەگرێت و دەینێرێت بۆ ماسولکە خانەکانی هەردوو سکۆڵە.",
        wizariNote: "تەڵەی وزاری (٢٠١٩ بەرایی): شوێنی AV node لە بەربەستی نێوان هەردوو گوێچکەڵەدایە نەک نێوان سکۆڵەکان! هەردوو گرێکە دڵەماسولکەن نەک دەمار."
      },
      {
        num: 3, x: 112, y: 394,
        labelKu: "شەپۆلی P (گرژبوونی گوێچکەڵەیی)",
        labelEn: "P Wave — Auricular Systole (0.1 s)",
        desc: "ماوەی ٠.١ چرکە دەخایەنێت؛ هەردوو گوێچکەڵە گرژدەبن و سکۆڵەکان خاون. زمانە پەڕەییەکان (سێ پەڕەیی و دووپەڕەیی) کراوەن بۆ چوونی خوێن بۆ سکۆڵەکان.",
        wizariNote: "لە هەر دڵە سوڕێکی ٠.٨ چرکەییدا گوێچکەڵەکان تەنها ٠.١ چرکە گرژن و ٠.٧ چرکە لە باری خاوبوونەوەدان!"
      },
      {
        num: 4, x: 184, y: 356,
        labelKu: "شەپۆلی QRS (گرژبوونی سکۆڵەیی — لووب)",
        labelEn: "QRS Complex — Ventricular Systole (0.3 s)",
        desc: "ماوەی ٠.٣ چرکە دەخایەنێت؛ هەردوو سکۆڵە گرژدەبن، زمانە پەڕەییەکان دادەخرێن (دەنگی نزم و درێژی لووب) و زمانە کەوانەییەکان دەکرێنەوە بۆ پاڵنانی خوێن بۆ خوێنبەرەکان.",
        wizariNote: "لەم قۆناغەدا گرژبوونە پەستان (Systolic: ١٢٠ نێر / ١١٠ مێ) دەپێورێت (وزاری ٢٠٢١ خ١ و ٢٠٢٣ خ١)!"
      },
      {
        num: 5, x: 296, y: 392,
        labelKu: "شەپۆلی T (خاوبوونەوەی گوێچکەڵە و سکۆڵە — دووب)",
        labelEn: "T Wave — Cardiac Diastole (0.4 s)",
        desc: "ماوەی ٠.٤ چرکە دەخایەنێت؛ هەرچوار ژوورەکەی دڵ پشوو دەدەن، زمانە کەوانەییەکان دادەخرێن (دەنگی کورت و تیژی دووب)، پەڕەییەکان دەکرێنەوە و خوێن لە خوێنهێنەرەکانەوە دێتە دڵ.",
        wizariNote: "لەم قۆناغەدا خاوبوونەوە پەستان (Diastolic: ٨٠ نێر / ٧٠ مێ) دەپێورێت (وزاری ٢٠٢٣ خ١)."
      },
      {
        num: 6, x: 610, y: 124,
        labelKu: "خوێنبەر (شێوە ٢-٤)",
        labelEn: "Artery (Thick 3-Layer Wall, No Valves)",
        desc: "خوێن بۆ دوور لە دڵ دەگوازێتەوە لە ژێر پەستانێکی بەرزدا. دیواری لە ٣ چین پێکدێت (ناوەوە بۆ دەرەوە): ڕووکەشە خانە ← لووسە ماسولکەی ئەستوور + شانەی جیڕ ← بەستەرە شانە. زمانەی نییە.",
        wizariNote: "بڕانی خوێنبەر: خوێن بە وروژم (پچڕپچڕ) و سووری کاڵ دێتە دەرەوە؛ تەڵەی چینەکان: چینی دەرەوەی بەستەرەشانەیە نەک ڕووکەشە (وزاری ٢٠٢١ بەرایی)!"
      },
      {
        num: 7, x: 678, y: 274,
        labelKu: "خوێنهێنەر و زمانەکەی (شێوە ٢-٦)",
        labelEn: "Vein & One-Way Valve",
        desc: "خوێن بۆ دڵ دەگەڕێنێتەوە بە پەستانێکی کەمتر. هەمان ٣ چینی خوێنبەری هەیە بەڵام لووسە ماسولکەی تەنکترە و زمانەی تاک-ئاراستەی تێدایە ڕێگری لە گەڕانەوەی خوێن دەکات.",
        wizariNote: "لیمفە لوولەکان لە پێکهاتەدا لە خوێنهێنەرەکان دەچن چونکە ئەوانیش زمانەیان تێدایە!"
      },
      {
        num: 8, x: 600, y: 428,
        labelKu: "موولوولەی خوێن (شێوە ٢-٥)",
        labelEn: "Blood Capillary (1-Cell Wall, Single-File RBCs)",
        desc: "خوێنبەرۆکە بە خوێنهێنەرۆکە دەگەیەنێت؛ دیوارەکەی تەنها لە یەک چین ڕووکەشە خانەی تەخت پێکدێت بۆ ئاڵوگۆڕی خێرای گاز و خۆراک و پاشەڕۆ. تیرەی هێندە بچووکە خڕۆکە سوورەکان تەنها بە یەک ڕیز تێیدا دەڕۆن.",
        wizariNote: "موولوولەکانی خوێن ژمارەیان زۆرترین و کۆی قەبارەیان گەورەترینە لە لەشدا و زمانەیان نییە (وزاری ٢٠٢٤ خ٢)."
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 2-3: Pulmonary & Systemic Circuits, Lymphatics, Platelets & ABO
     Figures: شێوە 2-8, 2-9, 2-10, 2-13, 2-15
     ========================================================================== */
  {
    id: "diag-2-3",
    chapter: 2,
    figRef: "شێوە ٢-٨، ٢-٩، ٢-١٠، ٢-١٣ و ٢-١٥",
    title: "سییە سوڕ، کۆئەندامە سوڕ، لیمف و تۆپەڵبوونی خوێن",
    subtitle: "Dual Vascular Circuits, Lymphatic Return, Clotting Platelets & ABO Slide",
    priority: "P0",
    testedIn: "٢٠٢٠ خ١ و خ٢، ٢٠٢١ خ٣، ٢٠٢٣ خ١ و خ٢، ٢٠٢٤ خ١ و خ٢",
    examTip: "لیمف تەنها لە ڕێگەی کلۆرە خوێنهێنەری سەروو دەگەڕێتەوە دڵ (نەک خواروو!). سییە سوڕ و کۆئەندامە سوڕ لەوەدا هاوبەشن کە لە هەردووکیاندا ئاڵوگۆڕی گازی ڕوودەدات. پەڕە چالاکەکان تۆڕی فایبرین پێکدێنن و تۆپەڵبوونی ABO بەهۆی کارلێکی دژەپەیداکەر و دژەتەنەوەیە!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="d23-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152238" stop-opacity="0.93"/>
    <stop offset="100%" stop-color="#0b1322" stop-opacity="0.96"/>
  </linearGradient>
  <linearGradient id="d23-lung" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.82"/>
    <stop offset="50%" stop-color="#a855f7" stop-opacity="0.72"/>
    <stop offset="100%" stop-color="#ef4444" stop-opacity="0.82"/>
  </linearGradient>
  <linearGradient id="d23-liver" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#9a3412"/>
    <stop offset="55%" stop-color="#c2410c"/>
    <stop offset="100%" stop-color="#7c2d12"/>
  </linearGradient>
  <linearGradient id="d23-kidney" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#be123c"/>
    <stop offset="100%" stop-color="#7f1d1d"/>
  </linearGradient>
  <linearGradient id="d23-lymph" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#4ade80"/>
    <stop offset="100%" stop-color="#059669"/>
  </linearGradient>
  <radialGradient id="d23-platelet" cx="45%" cy="45%" r="55%">
    <stop offset="0%" stop-color="#fef08a"/>
    <stop offset="60%" stop-color="#f59e0b"/>
    <stop offset="100%" stop-color="#b45309"/>
  </radialGradient>
  <marker id="d23-arr-b" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
    <path d="M0 1 L9 5 L0 9 Z" fill="#60a5fa"/>
  </marker>
  <marker id="d23-arr-r" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
    <path d="M0 1 L9 5 L0 9 Z" fill="#f87171"/>
  </marker>
  <marker id="d23-arr-g" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
    <path d="M0 1 L9 5 L0 9 Z" fill="#4ade80"/>
  </marker>
</defs>

<rect x="0" y="0" width="800" height="520" fill="none" pointer-events="none"/>

<!-- ======================================================================
     LEFT/CENTER: DUAL CIRCUIT VASCULAR + LYMPHATIC SCHEMATIC (شێوە 2-8, 2-9, 2-10)
     ====================================================================== -->
<g id="d23-circuits">
  <rect x="18" y="18" width="492" height="484" rx="18" fill="url(#d23-panel)" stroke="#334155" stroke-width="1.5"/>

  <!-- 1. TOP: PULMONARY LOOP (سییە سوڕ — Lungs Capillary Bed) -->
  <g id="d23-pulmonary-loop">
    <!-- Lungs shape pair -->
    <path d="M248 48 C218 40 184 56 180 84 C178 104 198 112 224 110 C244 108 254 96 256 76 C256 60 254 50 248 48 Z"
          fill="url(#d23-lung)" stroke="#93c5fd" stroke-width="1.5"/>
    <path d="M292 48 C322 40 356 56 360 84 C362 104 342 112 316 110 C296 108 286 96 284 76 C284 60 286 50 292 48 Z"
          fill="url(#d23-lung)" stroke="#fca5a5" stroke-width="1.5"/>
    <!-- Pulmonary Artery (BLUE, RV -> Lungs) -->
    <path d="M244 194 L244 152 C244 128 214 126 214 106" fill="none" stroke="#3b82f6" stroke-width="8" stroke-linecap="round" marker-end="url(#d23-arr-b)"/>
    <!-- Pulmonary capillary mesh across lungs (Blue -> Red) -->
    <path d="M214 82 C242 68 298 68 326 82 M214 92 C244 82 296 82 326 92" fill="none" stroke="url(#d23-lung)" stroke-width="4" stroke-linecap="round"/>
    <!-- Pulmonary Vein (RED, Lungs -> LA) -->
    <path d="M326 106 C326 126 296 128 296 152 L296 194" fill="none" stroke="#ef4444" stroke-width="8" stroke-linecap="round" marker-end="url(#d23-arr-r)"/>
  </g>

  <!-- 2. CENTER: 4-CHAMBER HEART + CORONARY CIRCULATION (دڵ و سوڕی کۆرۆنەری) -->
  <g id="d23-heart-mini">
    <!-- Blue Right Heart (RA + RV) -->
    <path d="M222 184 C222 174 252 172 268 182 L268 258 C242 254 222 230 222 184 Z"
          fill="#2563eb" stroke="#93c5fd" stroke-width="1.6"/>
    <!-- Red Left Heart (LA + LV) -->
    <path d="M272 182 C288 172 318 174 318 184 C318 230 298 256 272 262 Z"
          fill="#dc2626" stroke="#fecaca" stroke-width="1.6"/>
    <!-- Internal chamber lines -->
    <line x1="226" y1="212" x2="314" y2="212" stroke="#ffffff" stroke-width="1.2" opacity="0.45"/>
    <line x1="270" y1="180" x2="270" y2="260" stroke="#0f172a" stroke-width="2.6"/>
    <!-- Coronary Artery (خوێنبەری کۆرۆنەری) hugging heart exterior -->
    <path d="M294 218 C306 226 300 246 284 252 M296 232 L278 238" fill="none" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="292" cy="232" r="4" fill="#ef4444" stroke="#fde047" stroke-width="1.4"/>
  </g>

  <!-- 3. SYSTEMIC LOOP VESSELS (کۆئەندامە سوڕ — Red Aorta right, Blue Vena Cava left) -->
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- Superior Vena Cava (entering RA from upper-left — RECEIVES LYMPH!) -->
    <path d="M158 122 L158 176 C158 192 182 196 220 196" stroke="#3b82f6" stroke-width="9" marker-end="url(#d23-arr-b)"/>
    <!-- Inferior Vena Cava (ascending along left from lower organs -> RA) -->
    <path d="M158 462 L158 216 C158 202 182 200 220 200" stroke="#2563eb" stroke-width="9" marker-end="url(#d23-arr-b)"/>
    <!-- Systemic Aorta (descending along right from LV -> organs) -->
    <path d="M320 206 C378 206 392 222 392 256 L392 462" stroke="#ef4444" stroke-width="9"/>
    <!-- Upper systemic head branch -->
    <path d="M376 212 C384 176 390 144 390 120" stroke="#ef4444" stroke-width="5.5"/>

    <!-- Horizontal Systemic Capillary Beds (Red right -> Blue left) -->
    <!-- Bed A: Liver & Intestine (جگەر و ڕیخۆڵە — Hepatic Portal Loop) -->
    <path d="M392 326 L334 326" stroke="#ef4444" stroke-width="5" marker-end="url(#d23-arr-r)"/>
    <path d="M208 326 L164 326" stroke="#3b82f6" stroke-width="5" marker-end="url(#d23-arr-b)"/>

    <!-- Bed B: Kidneys (گورچیلەکان — Renal Circulation) -->
    <path d="M392 398 L334 398" stroke="#ef4444" stroke-width="5" marker-end="url(#d23-arr-r)"/>
    <path d="M208 398 L164 398" stroke="#3b82f6" stroke-width="5" marker-end="url(#d23-arr-b)"/>

    <!-- Bed C: Lower Body & Legs Capillaries (موولوولەکانی لەش و لاق) -->
    <path d="M392 462 L322 462" stroke="#ef4444" stroke-width="5" marker-end="url(#d23-arr-r)"/>
    <path d="M218 462 L158 462" stroke="#3b82f6" stroke-width="5" marker-end="url(#d23-arr-b)"/>
  </g>

  <!-- Systemic Organ Icons in Center Column -->
  <!-- Liver & Intestine Organ Box -->
  <g transform="translate(208, 300)">
    <rect x="0" y="0" width="124" height="52" rx="12" fill="#1e1518" stroke="#f97316" stroke-opacity="0.65" stroke-width="1.3"/>
    <!-- Liver wedge -->
    <path d="M18 14 C36 8 62 12 64 22 C64 30 34 34 18 28 Z" fill="url(#d23-liver)" stroke="#fdba74" stroke-width="1"/>
    <!-- Intestine coils below -->
    <path d="M74 16 C92 12 106 18 104 24 C102 30 76 28 76 34 C76 40 104 42 108 36" fill="none" stroke="#fb923c" stroke-width="3.2" stroke-linecap="round"/>
    <!-- Hepatic portal vein link -->
    <path d="M74 26 L56 26" stroke="#a855f7" stroke-width="2.4" stroke-dasharray="2,2"/>
  </g>

  <!-- Twin Kidneys Organ Box -->
  <g transform="translate(208, 372)">
    <rect x="0" y="0" width="124" height="50" rx="12" fill="#1b1220" stroke="#f43f5e" stroke-opacity="0.65" stroke-width="1.3"/>
    <path d="M36 12 C22 12 18 38 36 38 C46 38 44 30 40 25 C44 20 46 12 36 12 Z" fill="url(#d23-kidney)" stroke="#fda4af" stroke-width="1.2"/>
    <path d="M88 12 C102 12 106 38 88 38 C78 38 80 30 84 25 C80 20 78 12 88 12 Z" fill="url(#d23-kidney)" stroke="#fda4af" stroke-width="1.2"/>
    <path d="M44 25 L80 25" stroke="#c084fc" stroke-width="2.2" stroke-dasharray="3,2"/>
  </g>

  <!-- Lower Body Capillary Mesh -->
  <g transform="translate(216, 444)">
    <rect x="0" y="0" width="108" height="36" rx="12" fill="#161b30" stroke="#a855f7" stroke-opacity="0.6" stroke-width="1.2"/>
    <path d="M12 18 Q36 8 54 18 T96 18 M12 18 Q36 28 54 18 T96 18" fill="none" stroke="url(#d23-lung)" stroke-width="2.6"/>
  </g>

  <!-- 4. FAR-LEFT: LYMPHATIC SYSTEM (لیمفە کۆئەندام — ONE-WAY -> SUPERIOR VENA CAVA!) -->
  <g id="d23-lymphatic">
    <!-- Blind-ended Lymphatic Capillaries draining tissue fluid from lower capillary bed -->
    <path d="M214 468 L94 468 C74 468 68 456 68 438 L68 176 C68 158 76 150 96 150 L152 150"
          fill="none" stroke="url(#d23-lymph)" stroke-width="5" stroke-linecap="round" marker-end="url(#d23-arr-g)"/>
    <!-- Secondary lymph capillary roots -->
    <path d="M114 456 L94 468 M104 478 L84 468 M92 398 L68 398" fill="none" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round"/>
    <!-- One-way Lymphatic Valves (Chevron ticks pointing UPWARD only!) -->
    <path d="M62 418 L68 410 L74 418 M62 246 L68 238 L74 246" fill="none" stroke="#ecfdf5" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Lymph Nodes (لیمفە گرێ) along the lymphatic vessel -->
    <ellipse cx="68" cy="364" rx="12" ry="16" fill="#059669" stroke="#a7f3d0" stroke-width="1.8"/>
    <circle cx="68" cy="360" r="3" fill="#d1fae5"/><circle cx="65" cy="368" r="2.5" fill="#d1fae5"/><circle cx="72" cy="367" r="2.5" fill="#d1fae5"/>
    <ellipse cx="68" cy="296" rx="12" ry="16" fill="#059669" stroke="#a7f3d0" stroke-width="1.8"/>
    <circle cx="68" cy="292" r="3" fill="#d1fae5"/><circle cx="65" cy="300" r="2.5" fill="#d1fae5"/><circle cx="72" cy="299" r="2.5" fill="#d1fae5"/>
    <!-- Highlight Glow Ring at Superior Vena Cava Junction! -->
    <circle cx="158" cy="150" r="14" fill="#22c55e" fill-opacity="0.25" stroke="#4ade80" stroke-width="2" stroke-dasharray="3,2"/>
  </g>
</g>

<!-- ======================================================================
     TOP-RIGHT INSET: INACTIVE vs ACTIVATED PLATELET + FIBRIN MESH (شێوە 2-13)
     ====================================================================== -->
<g id="d23-platelets-inset">
  <rect x="526" y="18" width="256" height="234" rx="18" fill="url(#d23-panel)" stroke="#f59e0b" stroke-opacity="0.55" stroke-width="1.5"/>

  <!-- Circle (أ): Inactive Platelet (پەڕەی ناچالاک) -->
  <g transform="translate(592, 146)">
    <circle cx="0" cy="0" r="52" fill="#16101e" stroke="#64748b" stroke-width="1.5"/>
    <!-- Two smooth RBCs -->
    <ellipse cx="-22" cy="-16" rx="16" ry="12" fill="#dc2626" stroke="#fca5a5" stroke-width="1" transform="rotate(-18 -22 -16)"/>
    <ellipse cx="-22" cy="-16" rx="7" ry="4.5" fill="#7f1d1d" transform="rotate(-18 -22 -16)"/>
    <ellipse cx="20" cy="20" rx="16" ry="12" fill="#dc2626" stroke="#fca5a5" stroke-width="1" transform="rotate(15 20 20)"/>
    <ellipse cx="20" cy="20" rx="7" ry="4.5" fill="#7f1d1d" transform="rotate(15 20 20)"/>
    <!-- Inactive smooth golden saucer-like Platelet -->
    <ellipse cx="6" cy="-4" rx="11" ry="6.5" fill="url(#d23-platelet)" stroke="#fef08a" stroke-width="1.3"/>
  </g>

  <!-- Arrow from (أ) -> (ب) -->
  <path d="M647 146 L659 146" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/>
  <polygon points="662,146 655,142 655,150" fill="#fbbf24"/>

  <!-- Circle (ب): Activated Spiky Platelet + Fibrin Mesh trapping RBCs -->
  <g transform="translate(716, 146)">
    <circle cx="0" cy="0" r="52" fill="#1c1118" stroke="#f59e0b" stroke-width="1.8"/>
    <!-- Trapped RBCs -->
    <ellipse cx="-18" cy="-12" rx="15" ry="11" fill="#dc2626" stroke="#fca5a5" stroke-width="1"/>
    <ellipse cx="16" cy="18" rx="15" ry="11" fill="#b91c1c" stroke="#fca5a5" stroke-width="1"/>
    <ellipse cx="-12" cy="24" rx="13" ry="10" fill="#dc2626" stroke="#fca5a5" stroke-width="1"/>
    <!-- Activated Spiky Star-Shaped Platelets -->
    <path d="M10 -24 L14 -12 L28 -16 L17 -4 L28 6 L12 2 L6 14 L4 0 L-10 -2 L4 -10 Z"
          fill="url(#d23-platelet)" stroke="#fef08a" stroke-width="1"/>
    <path d="M-24 4 L-14 8 L-18 18 L-8 12 L0 20 L-4 8 L4 2 L-10 4 Z"
          fill="url(#d23-platelet)" stroke="#fef08a" stroke-width="0.9"/>
    <!-- Sticky Golden Fibrin Strand Mesh (تۆڕی فایبرین) -->
    <g stroke="#fde68a" stroke-width="1.8" opacity="0.86" stroke-linecap="round">
      <line x1="-40" y1="-26" x2="36" y2="28"/>
      <line x1="-34" y1="32" x2="38" y2="-24"/>
      <line x1="-44" y1="4" x2="44" y2="-4"/>
      <line x1="-10" y1="-44" x2="12" y2="44"/>
      <line x1="-28" y1="-36" x2="18" y2="40"/>
    </g>
  </g>
</g>

<!-- ======================================================================
     BOTTOM-RIGHT INSET: ABO BLOOD AGGLUTINATION SLIDE (شێوە 2-15)
     ====================================================================== -->
<g id="d23-abo-inset">
  <rect x="526" y="268" width="256" height="234" rx="18" fill="url(#d23-panel)" stroke="#ec4899" stroke-opacity="0.55" stroke-width="1.5"/>

  <!-- Glass Microscope Slide Plate -->
  <rect x="538" y="322" width="232" height="128" rx="12" fill="#e2e8f0" fill-opacity="0.12" stroke="#94a3b8" stroke-width="1.5"/>

  <!-- Left Well (أ): Compatible / Smooth (هەمان کۆمەڵە — بێ تۆپەڵبوون) -->
  <g transform="translate(594, 386)">
    <circle cx="0" cy="0" r="46" fill="#fecdd3" fill-opacity="0.18" stroke="#34d399" stroke-width="2"/>
    <!-- Smooth evenly dispersed RBCs -->
    <g fill="#ef4444" stroke="#fca5a5" stroke-width="0.7">
      <circle cx="-24" cy="-16" r="5"/><circle cx="-6" cy="-26" r="5"/><circle cx="18" cy="-22" r="5"/>
      <circle cx="-28" cy="4" r="5"/><circle cx="-8" cy="-4" r="5"/><circle cx="14" cy="-2" r="5"/>
      <circle cx="28" cy="8" r="5"/><circle cx="-18" cy="22" r="5"/><circle cx="4" cy="20" r="5"/>
      <circle cx="22" cy="24" r="4.8"/><circle cx="-2" cy="34" r="4.5"/><circle cx="28" cy="-10" r="4.5"/>
    </g>
  </g>

  <!-- Right Well (ب): Incompatible / Agglutinated Clumps (کۆمەڵەی جیاواز — تۆپەڵبوون!) -->
  <g transform="translate(714, 386)">
    <circle cx="0" cy="0" r="46" fill="#fef2f2" fill-opacity="0.14" stroke="#f43f5e" stroke-width="2.2"/>
    <!-- Dense Dark Crimson Clumps separated by clear plasma gaps -->
    <g fill="#991b1b" stroke="#fda4af" stroke-width="0.8">
      <!-- Clump 1 -->
      <circle cx="-20" cy="-16" r="6"/><circle cx="-12" cy="-12" r="6"/><circle cx="-18" cy="-6" r="5.5"/><circle cx="-10" cy="-20" r="5"/>
      <!-- Clump 2 -->
      <circle cx="18" cy="-14" r="6"/><circle cx="24" cy="-6" r="5.5"/><circle cx="14" cy="-6" r="5.5"/><circle cx="20" cy="2" r="5"/>
      <!-- Clump 3 -->
      <circle cx="-6" cy="20" r="6.5"/><circle cx="4" cy="22" r="6"/><circle cx="-2" cy="12" r="5.5"/><circle cx="8" cy="14" r="5"/>
    </g>
    <!-- Y-shaped Antibodies (دژەتەن) cross-linking clumps -->
    <g stroke="#fde047" stroke-width="1.6" fill="none" stroke-linecap="round">
      <path d="M-14 -14 L-8 -8 M16 -10 L22 -4 M-2 16 L4 20"/>
    </g>
  </g>
</g>

<!-- Optional Static Labels (Auto-hidden in Blind Quiz Mode) -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <text x="264" y="38" fill="#67e8f9" font-size="11.5">سییە سوڕ (سەرەوە) + کۆئەندامە سوڕ + لیمف (چەپ)</text>

  <text x="654" y="42" fill="#fcd34d" font-size="11.5">خوێنمەیین: پەڕە و فایبرین (شێوە ٢-١٣)</text>
  <text x="592" y="218" fill="#cbd5e1" font-size="10">(أ) پەڕەی ناچالاک</text>
  <text x="716" y="218" fill="#fde68a" font-size="10">(ب) چالاک + تۆڕی فایبرین</text>

  <text x="654" y="294" fill="#f9a8d4" font-size="11.5">تۆپەڵبوونی خوێن ABO (شێوە ٢-١٥)</text>
  <text x="594" y="472" fill="#6ee7b7" font-size="10">(أ) گونجاو — بێ تۆپەڵبوون</text>
  <text x="714" y="472" fill="#fda4af" font-size="10">(ب) نەگونجاو — تۆپەڵبوو!</text>

  <!-- Circuit side labels -->
  <text x="450" y="346" fill="#fca5a5" font-size="10.2">شاخوێنبەر</text>
  <text x="116" y="346" fill="#93c5fd" font-size="9.5">کلۆرەی خواروو</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 270, y: 78,
        labelKu: "سییە سوڕ (دڵ ⇄ سییەکان)",
        labelEn: "Pulmonary Circulation (Fig 2-8)",
        desc: "گواستنەوەی خوێنی کەم ئۆکسجین لە سکۆڵەی ڕاستەوە بە سییە خوێنبەر بۆ سییەکان (ئاڵوگۆڕی گازی)، پاشان گەڕانەوەی خوێنی تێر ئۆکسجین بە سییە خوێنهێنەرەکان بۆ گوێچکەڵەی چەپ.",
        wizariNote: "لێکچوونی سییە سوڕ و کۆئەندامە سوڕ: لە هەردووکیاندا ئاڵوگۆڕی گازی ڕوودەدات (وزاری ٢٠٢٣ خ١)!"
      },
      {
        num: 2, x: 292, y: 232,
        labelKu: "سوڕی کۆرۆنەری (خوێنبەرەکانی دڵ)",
        labelEn: "Coronary Circulation",
        desc: "بەشێکی لاوەکیی کۆئەندامە سوڕە کە خوێنبەرەکانی کۆرۆنەری تێیدا خوێنی تێر ئۆکسجین دەبەخشنە ماسولکەی دڵ خۆی.",
        wizariNote: "داخرانی خوێنبەری کۆرۆنەری بە خوێنمەیین یان ڕەقبوونی خوێنبەرەکان (کەڵەکەبوونی چەوری/کۆلیسترۆڵ) دەبێتە هۆی مردنی ماسولکەخانەی دڵ ← نۆرەدڵی!"
      },
      {
        num: 3, x: 270, y: 326,
        labelKu: "کۆئەندامە سوڕ — سوڕە خوێنی جگەر و ڕیخۆڵە",
        labelEn: "Systemic Loop — Hepatic & Intestinal Circulation",
        desc: "بەشێکە لە کۆئەندامە سوڕ کە خوێن لە شاخوێنبەرەوە دەدات بە ڕیخۆڵەکان و جگەر بۆ مژین و ڕێکخستنی خۆراکە ماددەکان، پاشان بە کلۆرە خوێنهێنەری خواروو دەگەڕێتەوە دڵ.",
        wizariNote: "سێ بەشە لاوەکییەکەی کۆئەندامە سوڕ لە شێوە ٢-٩: سوڕی کۆرۆنەری، سوڕە خوێنی جگەر، و سوڕە خوێنی گورچیلە."
      },
      {
        num: 4, x: 270, y: 398,
        labelKu: "سوڕە خوێنی گورچیلەکان",
        labelEn: "Renal Circulation",
        desc: "خوێنی تێر ئۆکسجین لە شاخوێنبەرەوە دەگاتە موولوولەکانی هەردوو گورچیلە بۆ پاڵاوتنی پاشەڕۆ و ڕێکخستنی هاوسەنگی ئاو و خوێ.",
        wizariNote: "لە هەموو موولوولەکانی کۆئەندامە سوڕدا (جگەر، گورچیلە، لاق) هەناسەدانی ناوەوە ڕوودەدات: O₂ دەچێتە خانەکان و CO₂ دەچێتە خوێن."
      },
      {
        num: 5, x: 68, y: 330,
        labelKu: "لیمفە لوولە و لیمفە گرێ (شێوە ٢-١٠)",
        labelEn: "Lymphatic Vessels & Lymph Nodes",
        desc: "شلەی شانەیی بێ پرۆتین (لیمف) بە تاک-ئاراستە بەرەو دڵ دەگوازنەوە. لیمفە لوولەکان وەک خوێنهێنەر زمانەیان هەیە؛ لیمفە گرێکان لیمف پاکدەکەنەوە و لیمفەخانەی بەرگری کۆدەکەنەوە.",
        wizariNote: "لیمفە کۆئەندام بەشێکە لە کۆئەندامی سوڕان بەڵام بەشێک نییە لە دڵە لوولە کۆئەندام! کاتی هەوکردن لیمفە گرێکان هەڵدەئاوسێن بەهۆی زیادبوونی لیمفەخانەکان."
      },
      {
        num: 6, x: 158, y: 150,
        labelKu: "گەڕانەوەی لیمف بۆ کلۆرە خوێنهێنەری سەروو",
        labelEn: "Lymphatic Return into Superior Vena Cava",
        desc: "تۆڕی لیمفە لوولەکان تەنها لە ڕێگەی کلۆرە خوێنهێنەری سەرووەوە لیمف دەگەڕێننەوە بۆ ناو سوڕی خوێن و دڵ.",
        wizariNote: "تەڵەی ساڵانەی وزاری (٢٠٢٣ خ٢ و ٢٠٢٤ خ٢): کلۆرە خوێنهێنەری سەروو (نەک خواروو و نەک سییە سوڕ!) تاکە خاڵی گێڕانەوەی لیمفە بۆ دڵ!"
      },
      {
        num: 7, x: 716, y: 146,
        labelKu: "پەڕەکانی خوێن و تۆڕی فایبرین (شێوە ٢-١٣)",
        labelEn: "Activated Platelets & Fibrin Clot Mesh",
        desc: "پەڕە ناچالاکەکان (أ) وەک دەفری بچووکن (٥٠٠,٠٠٠/ملم³، تەمەن ٧–١٢ ڕۆژ). کاتی دڕانی لوولە (ب) شێوە دەگۆڕن، ئەنزیمی مەیین دەردەدەن و تۆڕی فایبرین دروستدەبێت خڕۆکە سوورەکان گلدەداتەوە.",
        wizariNote: "فایبرین لە باری ئاساییدا لە پلازمادا نییە (وزاری ٢٠٢٣ خ١)! کەمی پرۆتینی مەیین = هیمۆفیلیا؛ ئەنزیمی DSPA (دراکولین) فایبرین دەتوێنێتەوە!"
      },
      {
        num: 8, x: 714, y: 386,
        labelKu: "تۆپەڵبوونی خوێن — سیستەمی ABO و Rh (شێوە ٢-١٥)",
        labelEn: "ABO & Rh Blood Agglutination",
        desc: "کاتێک خوێنی نەگونجاو تێکەڵ دەکرێت، دژەتەنەکانی پلازما لەگەڵ دژەپەیداکەری سەر خڕۆکە سوورەکان کارلێک دەکەن و خڕۆکە سوورەکان تۆپەڵ دەبن (ب) و لوولەی خوێن دەگرن.",
        wizariNote: "یاسای زێڕین: AB+ باشترین وەرگرە (٣ دژەپەیداکەر، بێ دژەتەن)؛ O- باشترین بەخشەرە (بێ هیچ دژەپەیداکەرێک). دایکی Rh- بە کۆرپەلەی Rh+ ← دەرزی دژەتەنی Rh لێدەدرێت!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 2-4: Respiratory System, Alveoli Cluster & O2/CO2 Gas Exchange
     Figures: شێوە 2-16, 2-17, 2-18
     ========================================================================== */
  {
    id: "diag-2-4",
    chapter: 2,
    figRef: "شێوە ٢-١٦، ٢-١٧ و ٢-١٨",
    title: "کۆئەندامی هەناسە، هێشووی سیکڵدانۆچکە و ئاڵوگۆڕی گازەکان",
    subtitle: "Respiratory Tract, Pleura, Alveolar Cluster & O₂/CO₂ Diffusion",
    priority: "P0",
    testedIn: "٢٠١٧ خ١، ٢٠٢١ خ١ و خ٣، ٢٠٢٢ بەرایی و خ١ و خ٢، ٢٠٢٣ بەرایی، ٢٠٢٤ خ١",
    examTip: "کڕکڕاگە لە بۆڕیچکە و سیکڵدانۆچکەدا نییە! کوڵک و لینجە ماددە تەنها لە سیکڵدانۆچکەدا نییە! ئاڵوگۆڕی گازی تەنها لە سیکڵدانۆچکەدا بە خەستەلێژی ڕوودەدات (٣٠٠ ملیۆن = ٧٠ م² = ٤٠× پێست). سیی ڕاست ٣ پل و سیی چەپ ٢ پلە.",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="d24-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152238" stop-opacity="0.94"/>
    <stop offset="100%" stop-color="#0b1322" stop-opacity="0.96"/>
  </linearGradient>
  <linearGradient id="d24-lung-fill" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#fda4af"/>
    <stop offset="50%" stop-color="#fb7185"/>
    <stop offset="100%" stop-color="#be123c"/>
  </linearGradient>
  <linearGradient id="d24-trachea" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#94a3b8"/>
    <stop offset="45%" stop-color="#e2e8f0"/>
    <stop offset="100%" stop-color="#64748b"/>
  </linearGradient>
  <linearGradient id="d24-diaph" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#c2410c"/>
    <stop offset="50%" stop-color="#f59e0b"/>
    <stop offset="100%" stop-color="#c2410c"/>
  </linearGradient>
  <radialGradient id="d24-alveolus" cx="40%" cy="35%" r="60%">
    <stop offset="0%" stop-color="#ffe4e6"/>
    <stop offset="55%" stop-color="#fda4af"/>
    <stop offset="100%" stop-color="#e11d48"/>
  </radialGradient>
  <linearGradient id="d24-cap-shift" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#2563eb"/>
    <stop offset="50%" stop-color="#a855f7"/>
    <stop offset="100%" stop-color="#ef4444"/>
  </linearGradient>
  <marker id="d24-arr-o2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M0 1 L9 5 L0 9 Z" fill="#38bdf8"/>
  </marker>
  <marker id="d24-arr-co2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M0 1 L9 5 L0 9 Z" fill="#fbbf24"/>
  </marker>
</defs>

<rect x="0" y="0" width="800" height="520" fill="none" pointer-events="none"/>

<!-- ======================================================================
     LEFT PANEL: FULL HUMAN RESPIRATORY SYSTEM (شێوە 2-16 & 2-18)
     ====================================================================== -->
<g id="d24-left-respiratory">
  <rect x="18" y="18" width="414" height="484" rx="18" fill="url(#d24-panel)" stroke="#334155" stroke-width="1.5"/>

  <!-- Subtle Head / Neck / Thorax Contour Silhouette -->
  <path d="M162 46 C178 30 226 30 248 48 C264 62 266 96 254 118 L254 176 C296 186 356 202 384 236 C404 268 412 368 402 468 L52 468 C42 368 50 268 70 236 C98 202 158 186 196 176 L196 132 C178 134 166 126 164 116 C152 114 148 104 156 96 C144 90 144 76 156 68 C156 58 158 50 162 46 Z"
        fill="#1e293b" fill-opacity="0.52" stroke="#475569" stroke-width="1.4"/>

  <!-- Upper Airway: Nasal Cavity (لووتە کەلێن) + Oral Cavity + Pharynx (گەروو) -->
  <path d="M158 76 C170 60 202 58 226 68 C236 74 238 92 238 144 L214 144 L214 116 C198 118 176 116 164 108 C174 102 198 100 214 102 L214 88 C196 86 172 86 158 76 Z"
        fill="#fb7185" fill-opacity="0.72" stroke="#fecdd3" stroke-width="1.3"/>

  <!-- Epiglottis (زمانەی زوڕنایی — leaf-shaped cartilage flap!) -->
  <path d="M214 134 C224 126 234 130 232 142 C226 144 218 140 214 134 Z"
        fill="#fde047" stroke="#b45309" stroke-width="1.3"/>

  <!-- Larynx (قوڕگ) with horizontal Vocal Cords (دەنگەژێیەکان) -->
  <path d="M208 144 L242 144 L238 176 L212 176 Z" fill="#67e8f9" fill-opacity="0.78" stroke="#e0f2fe" stroke-width="1.4"/>
  <path d="M216 158 Q225 162 234 158 M216 164 Q225 160 234 164" fill="none" stroke="#083344" stroke-width="2" stroke-linecap="round"/>

  <!-- Trachea (بۆڕی هەوا — 10-12 cm with C-shaped cartilage rings) -->
  <rect x="213" y="176" width="24" height="82" rx="4" fill="url(#d24-trachea)" stroke="#475569" stroke-width="1.3"/>
  <!-- Cartilage C-rings along Trachea -->
  <g stroke="#0f172a" stroke-width="2.2" opacity="0.58" stroke-linecap="round">
    <line x1="215" y1="186" x2="235" y2="186"/><line x1="215" y1="196" x2="235" y2="196"/>
    <line x1="215" y1="206" x2="235" y2="206"/><line x1="215" y1="216" x2="235" y2="216"/>
    <line x1="215" y1="226" x2="235" y2="226"/><line x1="215" y1="236" x2="235" y2="236"/>
    <line x1="215" y1="246" x2="235" y2="246"/>
  </g>

  <!-- Double-Layered Pleura (پلوورە) glowing outer protective sac around BOTH lungs -->
  <path d="M196 220 C142 212 88 264 74 342 C66 392 78 424 114 426 C158 428 192 414 204 396 C212 364 210 264 196 220 Z"
        fill="none" stroke="#38bdf8" stroke-width="5" opacity="0.34"/>
  <path d="M254 224 C308 216 362 268 376 344 C384 394 372 424 338 426 C298 428 272 406 266 382 C258 358 242 272 254 224 Z"
        fill="none" stroke="#38bdf8" stroke-width="5" opacity="0.34"/>

  <!-- RIGHT LUNG (سیی ڕاست — Viewer's LEFT — 3 LOBES!) -->
  <path d="M194 226 C148 220 96 268 82 342 C74 388 86 418 118 420 C158 422 188 408 198 392 C204 362 204 268 194 226 Z"
        fill="url(#d24-lung-fill)" stroke="#fecdd3" stroke-width="1.8"/>
  <!-- 2 fissures clearly dividing Right Lung into 3 LOBES (٣ پل) -->
  <path d="M98 308 Q144 304 198 314" fill="none" stroke="#881337" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M84 368 Q138 354 196 322" fill="none" stroke="#881337" stroke-width="2.2" stroke-linecap="round"/>

  <!-- LEFT LUNG (سیی چەپ — Viewer's RIGHT — 2 LOBES + Cardiac Notch!) -->
  <path d="M256 230 C302 224 352 270 366 342 C374 388 362 418 332 420 C298 422 278 404 274 384 C272 362 252 356 250 326 C248 294 248 252 256 230 Z"
        fill="url(#d24-lung-fill)" stroke="#fecdd3" stroke-width="1.8"/>
  <!-- 1 fissure clearly dividing Left Lung into 2 LOBES (٢ پل) -->
  <path d="M256 324 Q314 344 364 374" fill="none" stroke="#881337" stroke-width="2.2" stroke-linecap="round"/>

  <!-- Subtle Heart silhouette sitting in Left Lung's cardiac notch -->
  <path d="M214 326 C214 308 238 308 246 324 C256 344 252 380 232 394 C212 384 206 350 214 326 Z"
        fill="#9f1239" fill-opacity="0.58" stroke="#fda4af" stroke-width="1.1"/>

  <!-- Primary Bronchi (دوو لقە بۆڕی هەوا — WITH cartilage!) + Bronchioles (بۆڕیچکەکان — NO cartilage!) -->
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- Primary Bronchi -->
    <path d="M222 254 L164 282 M228 254 L286 282" stroke="#cbd5e1" stroke-width="11"/>
    <path d="M210 260 L196 268 M188 272 L174 278 M242 260 L256 268 M264 272 L278 278" stroke="#475569" stroke-width="1.8" stroke-dasharray="2,4"/>
    <!-- Right Lung internal bronchial tree -->
    <path d="M164 282 L126 268 M164 282 L116 324 M164 282 L144 374 M144 374 L118 392 M144 374 L166 394"
          stroke="#e2e8f0" stroke-width="4.2" opacity="0.72"/>
    <!-- Left Lung Bronchioles (thin smooth-muscle branches without cartilage -> alveoli!) -->
    <path d="M286 282 L322 270 M286 282 L332 324 M286 282 L310 368 M310 368 L342 364 M310 368 L302 396 M332 324 L350 342"
          stroke="#fef08a" stroke-width="3.2" opacity="0.86"/>
  </g>
  <!-- Highlighted tiny alveoli cluster inside Left Lung that zooms to Right Panel -->
  <circle cx="346" cy="364" r="14" fill="#ffe4e6" fill-opacity="0.3" stroke="#fde047" stroke-width="2" stroke-dasharray="3,2"/>

  <!-- DIAPHRAGM (ناوپەنچک) Dome + Breathing Direction Arrows (شێوە 2-18) -->
  <path d="M72 454 Q225 410 378 454 Q382 468 370 472 Q225 432 80 472 Q68 468 72 454 Z"
        fill="url(#d24-diaph)" stroke="#fef3c7" stroke-width="1.6"/>
  <!-- Inspiration ↓ (flatten) / Expiration ↑ (dome) indicator arrows -->
  <path d="M148 456 L148 484 M302 456 L302 484" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
  <polygon points="148,487 143,479 153,479" fill="#38bdf8"/>
  <polygon points="302,487 297,479 307,479" fill="#38bdf8"/>
</g>

<!-- Zoom cone from Left Lung Alveoli to Right Panel -->
<polygon points="360,356 452,48 452,294 360,372" fill="#fde047" fill-opacity="0.08" stroke="#fde047" stroke-opacity="0.32" stroke-dasharray="4,4"/>

<!-- ======================================================================
     TOP-RIGHT PANEL: ZOOMED ALVEOLI CLUSTER & CAPILLARY MESH (شێوە 2-16)
     ====================================================================== -->
<g id="d24-alveoli-cluster">
  <rect x="452" y="18" width="330" height="284" rx="18" fill="url(#d24-panel)" stroke="#fb7185" stroke-opacity="0.52" stroke-width="1.5"/>

  <!-- Terminal Bronchiole entering from top (Smooth muscle spiral bands, NO cartilage!) -->
  <path d="M600 48 L600 112 L578 136 L654 136 L632 112 L632 48 Z" fill="#fda4af" stroke="#ffe4e6" stroke-width="1.4"/>
  <!-- Smooth muscle rings wrapping bronchiole -->
  <g fill="none" stroke="#be123c" stroke-width="3.2" stroke-linecap="round">
    <path d="M598 62 Q616 68 634 62"/><path d="M598 76 Q616 82 634 76"/><path d="M598 90 Q616 96 634 90"/>
  </g>

  <!-- Grape-like Cluster of 3D Alveoli (هێشووی سیکڵدانۆچکەکانی هەوا) -->
  <g stroke="#9f1239" stroke-width="1.4">
    <circle cx="562" cy="170" r="24" fill="url(#d24-alveolus)"/>
    <circle cx="670" cy="170" r="24" fill="url(#d24-alveolus)"/>
    <circle cx="548" cy="212" r="25" fill="url(#d24-alveolus)"/>
    <circle cx="684" cy="212" r="25" fill="url(#d24-alveolus)"/>
    <circle cx="584" cy="252" r="26" fill="url(#d24-alveolus)"/>
    <circle cx="648" cy="252" r="26" fill="url(#d24-alveolus)"/>
    <circle cx="616" cy="158" r="26" fill="url(#d24-alveolus)"/>
    <circle cx="586" cy="204" r="28" fill="url(#d24-alveolus)"/>
    <circle cx="646" cy="204" r="28" fill="url(#d24-alveolus)"/>
    <circle cx="616" cy="236" r="26" fill="url(#d24-alveolus)"/>
  </g>

  <!-- Pulmonary Capillary Network wrapping Alveoli (BLUE artery left -> RED vein right!) -->
  <g fill="none" stroke-linecap="round">
    <!-- Incoming deoxygenated blue arteriole from left -->
    <path d="M472 128 C510 132 532 152 546 174" stroke="#2563eb" stroke-width="8"/>
    <path d="M546 174 C562 204 590 248 616 254" stroke="url(#d24-cap-shift)" stroke-width="5.5"/>
    <path d="M540 166 C586 154 636 164 686 176" stroke="url(#d24-cap-shift)" stroke-width="5"/>
    <path d="M538 206 C588 194 644 216 692 206" stroke="url(#d24-cap-shift)" stroke-width="5"/>
    <path d="M562 246 C606 232 642 252 678 240" stroke="url(#d24-cap-shift)" stroke-width="4.5"/>
    <!-- Outgoing oxygenated red venule to right -->
    <path d="M686 176 C708 156 728 136 762 128" stroke="#ef4444" stroke-width="8"/>
    <path d="M678 240 C708 228 724 180 732 146" stroke="#ef4444" stroke-width="5.5"/>
  </g>
</g>

<!-- ======================================================================
     BOTTOM-RIGHT PANEL: HIGH-MAG GAS EXCHANGE WALL (شێوە 2-17)
     ====================================================================== -->
<g id="d24-gas-exchange">
  <rect x="452" y="316" width="330" height="186" rx="18" fill="url(#d24-panel)" stroke="#06b6d4" stroke-opacity="0.58" stroke-width="1.5"/>

  <!-- Left/Top: Alveolus Air Space (High O2, Low CO2) -->
  <path d="M466 346 L618 346 C628 386 628 446 618 486 L466 486 Z"
        fill="#fda4af" fill-opacity="0.22" stroke="#fda4af" stroke-width="2.2"/>
  <!-- 1-cell Alveolar Wall -->
  <path d="M618 346 C628 386 628 446 618 486" fill="none" stroke="#fecdd3" stroke-width="5"/>

  <!-- Right: Pulmonary Capillary Blood Stream (Blue bottom -> Red top as O2 enters!) -->
  <path d="M634 346 L768 346 L768 486 L634 486 C642 446 642 386 634 346 Z"
        fill="url(#d24-cap-shift)" fill-opacity="0.34" stroke="#93c5fd" stroke-width="2.2"/>
  <!-- 1-cell Capillary Endothelial Wall -->
  <path d="M634 346 C642 386 642 446 634 486" fill="none" stroke="#bae6fd" stroke-width="4.5"/>

  <!-- Flowing RBCs inside capillary transitioning Blue-Purple -> Bright Scarlet (HbO8) -->
  <g stroke="#fecaca" stroke-width="1.1">
    <ellipse cx="702" cy="462" rx="22" ry="13" fill="#4f46e5"/>
    <ellipse cx="702" cy="462" rx="10" ry="5" fill="#312e81" stroke="none"/>
    <ellipse cx="706" cy="416" rx="22" ry="13" fill="#be123c"/>
    <ellipse cx="706" cy="416" rx="10" ry="5" fill="#7f1d1d" stroke="none"/>
    <ellipse cx="702" cy="370" rx="22" ry="13" fill="#ef4444"/>
    <ellipse cx="702" cy="370" rx="10" ry="5" fill="#991b1b" stroke="none"/>
  </g>

  <!-- O2 DIFFUSION ARROW: Alveolus -> Capillary/RBC (95-98% binds Hemoglobin -> HbO8) -->
  <path d="M558 384 L672 384" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" marker-end="url(#d24-arr-o2)"/>
  <circle cx="536" cy="380" r="6" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1"/>
  <circle cx="546" cy="384" r="6" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1"/>

  <!-- CO2 DIFFUSION ARROW: Capillary/Plasma -> Alveolus (70% from HCO3- -> H2CO3 -> CO2) -->
  <path d="M674 440 L558 440" stroke="#fbbf24" stroke-width="4" stroke-linecap="round" marker-end="url(#d24-arr-co2)"/>
  <circle cx="690" cy="440" r="5" fill="#fbbf24" stroke="#fef9c3" stroke-width="1"/>
  <circle cx="700" cy="440" r="6.5" fill="#475569" stroke="#fef9c3" stroke-width="1"/>
  <circle cx="710" cy="440" r="5" fill="#fbbf24" stroke="#fef9c3" stroke-width="1"/>
</g>

<!-- Optional Static Labels (Auto-hidden in Blind Quiz Mode) -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <text x="225" y="38" fill="#fda4af" font-size="12">کۆئەندامی هەناسە و ناوپەنچک (شێوە ٢-١٦ و ٢-١٨)</text>
  <text x="617" y="38" fill="#fecdd3" font-size="11.5">هێشووی سیکڵدانۆچکەکان و موولوولە (شێوە ٢-١٦)</text>
  <text x="617" y="336" fill="#67e8f9" font-size="11.2">ئاڵوگۆڕی گازەکان بە خەستەلێژی (شێوە ٢-١٧)</text>

  <!-- Right 3-lobe & Left 2-lobe badges -->
  <rect x="34" y="256" width="66" height="32" rx="8" fill="#0f172a" fill-opacity="0.88" stroke="#fda4af" stroke-opacity="0.6"/>
  <text x="67" y="270" fill="#fecdd3" font-size="9.5">سیی ڕاست</text>
  <text x="67" y="283" fill="#fde047" font-size="9">(٣ پل)</text>

  <rect x="352" y="256" width="66" height="32" rx="8" fill="#0f172a" fill-opacity="0.88" stroke="#fda4af" stroke-opacity="0.6"/>
  <text x="385" y="270" fill="#fecdd3" font-size="9.5">سیی چەپ</text>
  <text x="385" y="283" fill="#fde047" font-size="9">(٢ پل)</text>

  <!-- Gas Exchange O2/CO2 labels -->
  <text x="518" y="366" fill="#7dd3fc" font-size="11">O₂ ← HbO₈</text>
  <text x="518" y="466" fill="#fcd34d" font-size="10.5">CO₂ (دەرچوون)</text>
  <text x="706" y="492" fill="#93c5fd" font-size="9.5">خوێنی کەم O₂ → تێر O₂</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 214, y: 92,
        labelKu: "لووتە کەلێن و گەروو",
        labelEn: "Nasal Cavity & Pharynx",
        desc: "وردە مووەکانی لووت هەوا پاکدەکەنەوە و لینجە پەردەکان گەرم و شێداری دەکەن؛ گەروو ڕێڕەوێکی هاوبەشە بۆ هەوا و خۆراک بەیەکەوە.",
        wizariNote: "دەم و گەروو دوو ئەندامی هاوبەشن لە نێوان کۆئەندامی هەناسە و کۆئەندامی هەرسدا."
      },
      {
        num: 2, x: 226, y: 152,
        labelKu: "زمانەی زوڕنایی و قوڕگ (دەنگەژێیەکان)",
        labelEn: "Epiglottis & Larynx (Vocal Cords)",
        desc: "زمانەی زوڕنایی پارچە کڕکڕاگەیەکە کاتی قووتدان کونی ڕێڕەوی هەوا دادەپۆشێت؛ قوڕگ دەنگەژێیەکانی تێدایە کە کاتی دەرچوونی هەوا دەلەرنەوە و دەنگ دەردەکەن.",
        wizariNote: "تەڵەی وزاری (٢٠١٦ خ١): دەنگ تەنها لە کاتی هەناسەدانەوەدا دروست دەبێت (کاتێک ناوپەنچک و ماسولکەی پەراسووەکان خاودەبنەوە)!"
      },
      {
        num: 3, x: 225, y: 214,
        labelKu: "بۆڕی هەوا (ئەڵقە کڕکڕاگەییەکان)",
        labelEn: "Trachea (10–12 cm Cartilage Rings)",
        desc: "بۆڕییەکی کڕکڕاگەییە درێژییەکەی ١٠ تا ١٢ سمە؛ ناوپۆشەکەی لە خانەی کوڵکن و لینجەدەردەر پێکدێت بۆ گلدانەوە و دوورخستنەوەی وردیلە هەڵواسراوەکان بەرەو گەروو.",
        wizariNote: "بۆڕی هەوا هەرسێ پێکهاتەکەی هەیە (کڕکڕاگە + لووسە ماسولکە + کوڵک و لینجە) بەڵام ئاڵوگۆڕی گازی ناکات."
      },
      {
        num: 4, x: 184, y: 274,
        labelKu: "دوو لقە بۆڕی هەوا",
        labelEn: "Primary Bronchi",
        desc: "بۆڕی هەوا دابەش دەبێت بۆ دوو لقە بۆڕی، هەر لقێک دەچێتە سییەکەوە؛ دیوارەکانیان کڕکڕاگە، لووسە ماسولکە، و کوڵک و لینجە ماددەیان تێدایە.",
        wizariNote: "ئاگاداری ڕێبازی پێچەوانە بە (وزاری ٢٠٢١ خ٢): لە کاتی هەناسەدانەوەدا هەوا پێش بۆڕی هەوا بە دوو لقە بۆڕی هەوادا تێدەپەڕێت!"
      },
      {
        num: 5, x: 122, y: 338,
        labelKu: "سیی ڕاست (٣ پل) و پەردەی پلوورە",
        labelEn: "Right Lung (3 Lobes) & Pleura",
        desc: "سیی ڕاست لە ٣ پل پێکدێت و کەمێک لە سیی چەپ قورسترە. هەردوو سی بە پەردەی دووتوێی پلوورە داپۆشراون کە شلەیەک دەردەدات لێکخشان کاتی هەناسەدان کەم دەکاتەوە.",
        wizariNote: "بەراوردی زێڕین: پەردەی دڵ (Pericardium) بۆ دڵ؛ پلوورە (Pleura) بۆ سییەکان — هەردووکیان دووتوێن و شلەی کەمکەرەوەی لێکخشان دەردەدەن."
      },
      {
        num: 6, x: 326, y: 338,
        labelKu: "سیی چەپ (٢ پل) و بۆڕیچکەکانی هەوا",
        labelEn: "Left Lung (2 Lobes) & Bronchioles",
        desc: "سیی چەپ لە ٢ پل پێکدێت (بۆ جێگەی دڵ کەمێک بچووکترە). بۆڕیچکەکان لقە زۆر بچووکەکانن کە لووسە ماسولکە و کوڵک و لینجە ماددەیان هەیە بەڵام بێ کڕکڕاگەن!",
        wizariNote: "تەڵەی ساڵانەی وزاری (٢٠١٤ خ١ و ٢٠٢١ خ٣): بۆڕیچکەکانی هەوا کڕکڕاگەیان نییە بەڵام کوڵک و لینجە و لووسەماسولکەیان هەیە!"
      },
      {
        num: 7, x: 225, y: 444,
        labelKu: "ناوپەنچک و میکانیزمی هەناسەدان (شێوە ٢-١٨)",
        labelEn: "Diaphragm — Inspiration vs Expiration",
        desc: "هەناسە وەرگرتن: ناوپەنچک و ماسولکەی پەراسوو گرژدەبن ← ناوپەنچک تەخت و بۆ خوارەوە ← قەبارەی سییەکان زیاد ← پەستان کەمتر لە دەرەوە ← هەوا دێتە ژوورەوە. هەناسەدانەوە پێچەوانەیە.",
        wizariNote: "تێکڕای هەناسەدان لەلایەن دەماخ و قەدی دەماخەوە کۆنترۆڵ دەکرێت بە چاودێریکردنی خەستیی CO₂ لە خوێندا (نەک O₂! — وزاری ٢٠٢٤ خ١)."
      },
      {
        num: 8, x: 616, y: 194,
        labelKu: "هێشووی سیکڵدانۆچکەکانی هەوا و موولوولەی خوێن",
        labelEn: "Alveoli Cluster & Pulmonary Capillaries",
        desc: "یەکەی فرمانی کۆئەندامی هەناسەن (٣٠٠ ملیۆن سیکڵدانۆچکە، ڕووبەری ٧٠ م² = ٤٠ جاری پێست)؛ بە تۆڕی موولوولەی خوێن دەورەدراون و تاکە شوێنن ئاڵوگۆڕی گازی تێدا ڕوودەدات.",
        wizariNote: "سیکڵدانۆچکەکان بێ کڕکڕاگە، بێ لووسە ماسولکە و بێ کوڵک و لینجە ماددەن! خوێن لە موولوولەی دەوریان لە شینەوە (سییە خوێنبەر) دەگۆڕێت بۆ سوور (سییە خوێنهێنەر)."
      },
      {
        num: 9, x: 626, y: 412,
        labelKu: "ئاڵوگۆڕی گازەکان (O₂ و CO₂) بە خەستەلێژی",
        labelEn: "Gas Exchange by Concentration Gradient (Fig 2-17)",
        desc: "بە خەستەلێژی: O₂ دەچێتە خوێن (٩٥–٩٨٪ بە هیمۆگلۆبینەوە وەک HbO₈؛ ١ هیمۆگلۆبین = ٤ ئاسن = ٤ گەرد O₂) و CO₂ دەردەچێت (٧٠٪ لە بیکاربۆنات HCO₃⁻، ٢٣٪ بە هیمۆگلۆبین، ٧٪ تواوە لە پلازما).",
        wizariNote: "هاوکێشەی لای سییەکان: HCO₃⁻ + H⁺ → H₂CO₃ → H₂O + CO₂. تەڵەی وزاری (٢٠٢٣ خ١): ترشی کاربۆنیک H₂CO₃ لە هەردوو لای شانەکان و سییەکاندا دروستدەبێت!"
      }
    ]
  }
);
