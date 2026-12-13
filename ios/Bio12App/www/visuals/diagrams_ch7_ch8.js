/* ============================================================================
   Bio12 Master Platform — Museum-Grade HD Interactive SVG Diagram Atlas
   Chapters 7 & 8: Fundamentals of Genetics & Nucleic Acids / Protein Synthesis
   Kurdistan Region Grade 12 Scientific Biology (STRICTLY Ch 7 & Ch 8 ONLY)
   ============================================================================ */

window.BIO12 = window.BIO12 || { chapters: {}, diagrams: [], motionLabs: [], infographics: [] };

window.BIO12.diagrams.push(
  /* ==========================================================================
     DIAGRAM 7-1: Artificial Cross-Pollination & Mendel's 3-Step Experiment
     Textbook Ref: شێوە 7-2 & 7-3 (Pages 126–127)
     ========================================================================== */
  {
    id: "diag-7-1",
    chapter: 7,
    figRef: "شێوە 7-2 & 7-3",
    title: "تێکەڵە پەڕینی دەستکرد و ٣ هەنگاوەکەی تاقیکردنەوەی مەندل",
    subtitle: "Artificial Cross-Pollination & Mendel's 3-Step Pea Experiment (P → F1 → F2)",
    priority: "P0",
    testedIn: "٢٠١٥ خ١، ٢٠١٨ خ٢، ٢٠٢٠ خ١، ٢٠٢٣ بەرایی و خ١",
    examTip: "تەڵەی زۆر دووبارەی وزاری: مەندل پەڕینی خۆیی بەکارهێنا بۆ بەدەستهێنانی وەچەی باوان (P) و وەچەی دووەم (F2)، بەڵام تێکەڵە پەڕینی تەنها بۆ بەدەستهێنانی وەچەی یەکەم (F1) ئەنجام دا! لابردنی پۆرگەکان هەمیشە بۆ ڕێگریکردنە لە پەڕینی خۆیی.",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d71-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#132238"/>
          <stop offset="100%" stop-color="#0b1324"/>
        </linearGradient>
        <linearGradient id="d71-tier" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#182942"/>
          <stop offset="100%" stop-color="#0f1b30"/>
        </linearGradient>
        <radialGradient id="d71-purple-petal" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stop-color="#e879f9"/>
          <stop offset="48%" stop-color="#a855f7"/>
          <stop offset="100%" stop-color="#581c87"/>
        </radialGradient>
        <radialGradient id="d71-purple-wing" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#c084fc"/>
          <stop offset="65%" stop-color="#7e22ce"/>
          <stop offset="100%" stop-color="#3b0764"/>
        </radialGradient>
        <radialGradient id="d71-white-petal" cx="35%" cy="28%" r="75%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="62%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </radialGradient>
        <linearGradient id="d71-stem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#4ade80"/>
          <stop offset="55%" stop-color="#16a34a"/>
          <stop offset="100%" stop-color="#14532d"/>
        </linearGradient>
        <radialGradient id="d71-pollen" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="55%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#ca8a04"/>
        </radialGradient>
        <linearGradient id="d71-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f59e0b"/>
          <stop offset="50%" stop-color="#b45309"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>
        <linearGradient id="d71-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="50%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#475569"/>
        </linearGradient>
        <filter id="d71-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <marker id="d71-arrow-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#facc15"/>
        </marker>
        <marker id="d71-arrow-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#34d399"/>
        </marker>
      </defs>

      <!-- Main Dual Specimen Panels -->
      <rect x="16" y="16" width="380" height="488" rx="18" fill="url(#d71-panel)" stroke="#a855f7" stroke-opacity="0.42" stroke-width="1.6"/>
      <rect x="408" y="16" width="376" height="488" rx="18" fill="url(#d71-panel)" stroke="#22c55e" stroke-opacity="0.42" stroke-width="1.6"/>

      <!-- ==================== LEFT PANEL: ARTIFICIAL CROSS-POLLINATION (FIG 7-2) ==================== -->
      <!-- Subtle decorative botanical aura -->
      <circle cx="122" cy="166" r="88" fill="#a855f7" opacity="0.08"/>
      <circle cx="294" cy="346" r="90" fill="#e2e8f0" opacity="0.07"/>

      <!-- 1. PURPLE DONOR PEA FLOWER (Top-Left) -->
      <g id="d71-purple-flower">
        <!-- Stem & leaf -->
        <path d="M46,282 C54,242 74,218 96,198" fill="none" stroke="url(#d71-stem)" stroke-width="7" stroke-linecap="round"/>
        <path d="M62,250 C34,242 26,214 48,204 C66,210 72,232 62,250 Z" fill="url(#d71-stem)" stroke="#86efac" stroke-width="0.9"/>
        <!-- Banner (Standard) Petal -->
        <path d="M98,176 C64,132 76,68 134,68 C178,68 198,108 170,152 C152,174 122,184 98,176 Z" fill="url(#d71-purple-petal)" stroke="#f5d0fe" stroke-width="1.2"/>
        <!-- Inner vein detail -->
        <path d="M126,154 C122,126 128,96 138,80 M120,154 C104,132 98,110 104,92 M138,150 C152,132 162,112 160,96" fill="none" stroke="#f5d0fe" stroke-opacity="0.35" stroke-width="1.1"/>
        <!-- Lower Wing & Keel Petals (cutaway open to reveal stamens) -->
        <path d="M96,184 C118,214 166,222 192,196 C198,186 184,166 154,168 Z" fill="url(#d71-purple-wing)" stroke="#d8b4fe" stroke-width="1"/>
        <path d="M92,192 C110,224 148,236 172,216 C158,202 128,192 92,192 Z" fill="#4c1d95" stroke="#a855f7" stroke-width="0.9"/>
        <!-- Calyx (Sepals) -->
        <path d="M84,188 L112,174 L106,196 L124,206 L90,208 Z" fill="url(#d71-stem)" stroke="#86efac" stroke-width="0.9"/>
        <!-- Stamen Filaments & Golden Anthers (پۆرگ) -->
        <g stroke="#dcfce7" stroke-width="1.8" fill="none" stroke-linecap="round">
          <path d="M104,186 C118,176 128,166 142,158"/>
          <path d="M106,188 C124,182 136,176 154,172"/>
          <path d="M108,191 C126,190 142,188 158,186"/>
          <path d="M106,184 C114,170 122,158 130,148"/>
          <path d="M110,192 C126,196 138,198 150,196"/>
        </g>
        <!-- Anther sacs with golden pollen glow -->
        <g filter="url(#d71-glow)">
          <ellipse cx="144" cy="156" rx="7" ry="4.5" transform="rotate(-24 144 156)" fill="url(#d71-pollen)" stroke="#fef9c3" stroke-width="0.8"/>
          <ellipse cx="156" cy="171" rx="7" ry="4.5" transform="rotate(-10 156 171)" fill="url(#d71-pollen)" stroke="#fef9c3" stroke-width="0.8"/>
          <ellipse cx="160" cy="186" rx="7" ry="4.5" transform="rotate(6 160 186)" fill="url(#d71-pollen)" stroke="#fef9c3" stroke-width="0.8"/>
          <ellipse cx="131" cy="146" rx="6.5" ry="4.2" transform="rotate(-38 131 146)" fill="url(#d71-pollen)" stroke="#fef9c3" stroke-width="0.8"/>
          <ellipse cx="152" cy="197" rx="6.5" ry="4.2" transform="rotate(14 152 197)" fill="url(#d71-pollen)" stroke="#fef9c3" stroke-width="0.8"/>
        </g>
      </g>

      <!-- 2. WHITE EMASCULATED RECIPIENT PEA FLOWER (Bottom-Right of Left Panel) -->
      <g id="d71-white-flower">
        <!-- Stem & leaf -->
        <path d="M362,462 C354,424 342,396 322,374" fill="none" stroke="url(#d71-stem)" stroke-width="7" stroke-linecap="round"/>
        <path d="M352,430 C378,418 386,390 364,382 C348,390 344,412 352,430 Z" fill="url(#d71-stem)" stroke="#86efac" stroke-width="0.9"/>
        <!-- White Standard Petal -->
        <path d="M324,352 C368,314 360,248 302,244 C256,242 232,278 258,324 C274,348 300,360 324,352 Z" fill="url(#d71-white-petal)" stroke="#cbd5e1" stroke-width="1.3"/>
        <path d="M298,328 C302,298 300,270 292,256 M306,330 C324,306 330,282 324,264" fill="none" stroke="#94a3b8" stroke-opacity="0.4" stroke-width="1.1"/>
        <!-- Lower White Petals (cutaway open) -->
        <path d="M324,360 C302,394 252,402 224,376 C218,366 236,348 266,348 Z" fill="url(#d71-white-petal)" stroke="#94a3b8" stroke-width="1.1"/>
        <!-- Calyx -->
        <path d="M336,364 L308,350 L314,374 L298,384 L332,386 Z" fill="url(#d71-stem)" stroke="#86efac" stroke-width="0.9"/>
        <!-- Central Green Carpel (Ovary + Style + Sticky Stigma) -->
        <path d="M318,362 C298,368 278,364 268,348 C262,338 266,326 276,320" fill="none" stroke="#22c55e" stroke-width="7.5" stroke-linecap="round"/>
        <ellipse cx="304" cy="361" rx="17" ry="10" transform="rotate(-10 304 361)" fill="#16a34a" stroke="#86efac" stroke-width="1.1"/>
        <!-- Tiny ovules inside ovary cutaway -->
        <circle cx="297" cy="362" r="2.6" fill="#bbf7d0"/>
        <circle cx="304" cy="361" r="2.6" fill="#bbf7d0"/>
        <circle cx="311" cy="360" r="2.6" fill="#bbf7d0"/>
        <!-- Sticky Stigma Head (کۆسپ) -->
        <ellipse cx="276" cy="318" rx="9" ry="6.5" transform="rotate(-32 276 318)" fill="#4ade80" stroke="#dcfce7" stroke-width="1.2"/>
        <!-- Landed Golden Pollen Grains on Stigma -->
        <circle cx="272" cy="316" r="2.4" fill="#facc15"/>
        <circle cx="278" cy="314" r="2.2" fill="#fef08a"/>
        <circle cx="281" cy="320" r="2.2" fill="#facc15"/>
        <!-- Clipped/Removed Stamen Stubs (Emasculation!) -->
        <g stroke="#fca5a5" stroke-width="2" stroke-linecap="round" stroke-dasharray="3,2">
          <line x1="292" y1="372" x2="262" y2="386"/>
          <line x1="296" y1="376" x2="270" y2="396"/>
          <line x1="286" y1="368" x2="256" y2="378"/>
        </g>
        <!-- Falling detached anthers & Silver Scissors Icon -->
        <g transform="translate(208, 396)">
          <!-- Scissors -->
          <line x1="16" y1="18" x2="46" y2="-4" stroke="url(#d71-metal)" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="16" y1="12" x2="46" y2="26" stroke="url(#d71-metal)" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="27" cy="14" r="2.5" fill="#e2e8f0"/>
          <circle cx="10" cy="22" r="7" fill="none" stroke="#f87171" stroke-width="2.6"/>
          <circle cx="10" cy="8" r="7" fill="none" stroke="#f87171" stroke-width="2.6"/>
          <!-- Snipped falling anthers -->
          <ellipse cx="52" cy="26" rx="5" ry="3" fill="#eab308" opacity="0.7" transform="rotate(28 52 26)"/>
          <ellipse cx="62" cy="38" rx="5" ry="3" fill="#eab308" opacity="0.55" transform="rotate(-18 62 38)"/>
        </g>
      </g>

      <!-- 3. POLLEN TRANSFER ARC & CAMEL-HAIR BRUSH -->
      <path d="M168,186 C224,200 256,248 272,304" fill="none" stroke="#facc15" stroke-width="2.6" stroke-dasharray="6,5" marker-end="url(#d71-arrow-gold)"/>
      <!-- Floating pollen sparkles along arc -->
      <circle cx="192" cy="198" r="2.8" fill="#fef08a"/>
      <circle cx="216" cy="216" r="2.4" fill="#facc15"/>
      <circle cx="242" cy="246" r="2.8" fill="#fef08a"/>
      <circle cx="258" cy="276" r="2.3" fill="#facc15"/>
      <!-- Artist Brush angled into the pollen transfer path -->
      <g transform="translate(226, 250) rotate(-32)">
        <!-- Wooden Handle -->
        <path d="M-8,-6 L96,-11 C104,-11 106,-4 106,0 C106,4 104,11 96,11 L-8,6 Z" fill="url(#d71-wood)" stroke="#fde68a" stroke-opacity="0.45" stroke-width="1"/>
        <!-- Metal Ferrule -->
        <rect x="-28" y="-6.5" width="22" height="13" rx="2" fill="url(#d71-metal)" stroke="#cbd5e1" stroke-width="0.8"/>
        <!-- Bristles dusted in golden pollen -->
        <path d="M-28,-6 C-42,-8 -54,-3 -60,0 C-54,3 -42,8 -28,6 Z" fill="#fef3c7" stroke="#eab308" stroke-width="1"/>
        <path d="M-44,-5 C-52,-3 -57,-1 -60,0 C-57,1 -52,3 -44,5 Z" fill="#facc15"/>
      </g>

      <!-- ==================== RIGHT PANEL: MENDEL'S 3 STEPS (FIG 7-3) ==================== -->
      <!-- STEP 1 TIER: P GENERATION -->
      <rect x="424" y="60" width="344" height="108" rx="14" fill="url(#d71-tier)" stroke="#c084fc" stroke-opacity="0.38" stroke-width="1.3"/>
      <!-- Mini Purple Pea Flower (PP) -->
      <g transform="translate(502, 114)">
        <line x1="0" y1="16" x2="0" y2="38" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="-10" cy="28" rx="9" ry="4.5" transform="rotate(-24 -10 28)" fill="#16a34a"/>
        <ellipse cx="10" cy="28" rx="9" ry="4.5" transform="rotate(24 10 28)" fill="#16a34a"/>
        <circle cx="0" cy="-4" r="18" fill="url(#d71-purple-petal)" stroke="#f5d0fe" stroke-width="1"/>
        <ellipse cx="-11" cy="6" rx="10" ry="8" fill="url(#d71-purple-wing)"/>
        <ellipse cx="11" cy="6" rx="10" ry="8" fill="url(#d71-purple-wing)"/>
        <circle cx="0" cy="4" r="4.5" fill="#facc15"/>
      </g>
      <!-- Cross Symbol -->
      <circle cx="596" cy="114" r="16" fill="#0f172a" stroke="#facc15" stroke-width="1.6"/>
      <path d="M590,108 L602,120 M602,108 L590,120" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Mini White Pea Flower (pp) -->
      <g transform="translate(690, 114)">
        <line x1="0" y1="16" x2="0" y2="38" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="-10" cy="28" rx="9" ry="4.5" transform="rotate(-24 -10 28)" fill="#16a34a"/>
        <ellipse cx="10" cy="28" rx="9" ry="4.5" transform="rotate(24 10 28)" fill="#16a34a"/>
        <circle cx="0" cy="-4" r="18" fill="url(#d71-white-petal)" stroke="#cbd5e1" stroke-width="1.1"/>
        <ellipse cx="-11" cy="6" rx="10" ry="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.7"/>
        <ellipse cx="11" cy="6" rx="10" ry="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.7"/>
        <circle cx="0" cy="4" r="4.5" fill="#facc15"/>
      </g>

      <!-- Arrow P → F1 -->
      <line x1="596" y1="170" x2="596" y2="199" stroke="#facc15" stroke-width="2.8" marker-end="url(#d71-arrow-gold)"/>

      <!-- STEP 2 TIER: F1 GENERATION -->
      <rect x="424" y="206" width="344" height="106" rx="14" fill="url(#d71-tier)" stroke="#a855f7" stroke-opacity="0.55" stroke-width="1.4"/>
      <!-- 3 Identical Purple F1 Flowers (100% Pp) -->
      <g transform="translate(514, 258)">
        <line x1="0" y1="14" x2="0" y2="34" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
        <circle cx="0" cy="-4" r="16" fill="url(#d71-purple-petal)" stroke="#f5d0fe" stroke-width="0.9"/>
        <ellipse cx="-9" cy="5" rx="8.5" ry="7" fill="url(#d71-purple-wing)"/>
        <ellipse cx="9" cy="5" rx="8.5" ry="7" fill="url(#d71-purple-wing)"/>
        <circle cx="0" cy="4" r="3.8" fill="#facc15"/>
      </g>
      <g transform="translate(596, 256)">
        <circle cx="0" cy="2" r="32" fill="#a855f7" opacity="0.16"/>
        <line x1="0" y1="16" x2="0" y2="36" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="0" cy="-4" r="18" fill="url(#d71-purple-petal)" stroke="#f5d0fe" stroke-width="1.1"/>
        <ellipse cx="-10" cy="6" rx="9.5" ry="8" fill="url(#d71-purple-wing)"/>
        <ellipse cx="10" cy="6" rx="9.5" ry="8" fill="url(#d71-purple-wing)"/>
        <circle cx="0" cy="4" r="4.2" fill="#facc15"/>
      </g>
      <g transform="translate(678, 258)">
        <line x1="0" y1="14" x2="0" y2="34" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
        <circle cx="0" cy="-4" r="16" fill="url(#d71-purple-petal)" stroke="#f5d0fe" stroke-width="0.9"/>
        <ellipse cx="-9" cy="5" rx="8.5" ry="7" fill="url(#d71-purple-wing)"/>
        <ellipse cx="9" cy="5" rx="8.5" ry="7" fill="url(#d71-purple-wing)"/>
        <circle cx="0" cy="4" r="3.8" fill="#facc15"/>
      </g>

      <!-- Arrow F1 → F2 (Self-Pollination) -->
      <line x1="596" y1="314" x2="596" y2="345" stroke="#34d399" stroke-width="2.8" marker-end="url(#d71-arrow-em)"/>

      <!-- STEP 3 TIER: F2 GENERATION (3:1 = 705 Purple : 224 White) -->
      <rect x="424" y="352" width="344" height="136" rx="14" fill="url(#d71-tier)" stroke="#22c55e" stroke-opacity="0.52" stroke-width="1.4"/>
      <!-- 3 Purple Flowers + 1 White Flower -->
      <g transform="translate(476, 404)">
        <line x1="0" y1="12" x2="0" y2="30" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
        <circle cx="0" cy="-4" r="15" fill="url(#d71-purple-petal)" stroke="#f5d0fe" stroke-width="0.9"/>
        <ellipse cx="-8" cy="4" rx="8" ry="6.5" fill="url(#d71-purple-wing)"/>
        <ellipse cx="8" cy="4" rx="8" ry="6.5" fill="url(#d71-purple-wing)"/>
        <circle cx="0" cy="3" r="3.4" fill="#facc15"/>
      </g>
      <g transform="translate(550, 404)">
        <line x1="0" y1="12" x2="0" y2="30" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
        <circle cx="0" cy="-4" r="15" fill="url(#d71-purple-petal)" stroke="#f5d0fe" stroke-width="0.9"/>
        <ellipse cx="-8" cy="4" rx="8" ry="6.5" fill="url(#d71-purple-wing)"/>
        <ellipse cx="8" cy="4" rx="8" ry="6.5" fill="url(#d71-purple-wing)"/>
        <circle cx="0" cy="3" r="3.4" fill="#facc15"/>
      </g>
      <g transform="translate(624, 404)">
        <line x1="0" y1="12" x2="0" y2="30" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
        <circle cx="0" cy="-4" r="15" fill="url(#d71-purple-petal)" stroke="#f5d0fe" stroke-width="0.9"/>
        <ellipse cx="-8" cy="4" rx="8" ry="6.5" fill="url(#d71-purple-wing)"/>
        <ellipse cx="8" cy="4" rx="8" ry="6.5" fill="url(#d71-purple-wing)"/>
        <circle cx="0" cy="3" r="3.4" fill="#facc15"/>
      </g>
      <!-- Divider -->
      <line x1="666" y1="376" x2="666" y2="438" stroke="#64748b" stroke-dasharray="3,3" stroke-width="1.2"/>
      <!-- 1 Recessive White Flower (pp) -->
      <g transform="translate(714, 404)">
        <line x1="0" y1="12" x2="0" y2="30" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
        <circle cx="0" cy="-4" r="15" fill="url(#d71-white-petal)" stroke="#cbd5e1" stroke-width="1"/>
        <ellipse cx="-8" cy="4" rx="8" ry="6.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.7"/>
        <ellipse cx="8" cy="4" rx="8" ry="6.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.7"/>
        <circle cx="0" cy="3" r="3.4" fill="#facc15"/>
      </g>
      <!-- Ratio Proportion Bar -->
      <rect x="442" y="452" width="232" height="22" rx="6" fill="#7e22ce" stroke="#d8b4fe" stroke-width="0.9"/>
      <rect x="678" y="452" width="74" height="22" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.9"/>

      <!-- ==================== STATIC LABELS (Hidden automatically in Quiz Mode) ==================== -->
      <g class="svg-static-labels" font-family="Noto Sans Arabic, Segoe UI, sans-serif">
        <!-- Panel Headers -->
        <rect x="34" y="26" width="344" height="28" rx="9" fill="#0f172a" stroke="#a855f7" stroke-opacity="0.5"/>
        <text x="206" y="45" text-anchor="middle" fill="#e9d5ff" font-size="13" font-weight="800">شێوە 7-2: تێکەڵە پەڕینی دەستکرد</text>

        <rect x="424" y="26" width="344" height="28" rx="9" fill="#0f172a" stroke="#22c55e" stroke-opacity="0.5"/>
        <text x="596" y="45" text-anchor="middle" fill="#bbf7d0" font-size="13" font-weight="800">شێوە 7-3: سێ هەنگاوەکەی تاقیکردنەوەی مەندل</text>

        <!-- Left Panel Callout Pills -->
        <rect x="28" y="72" width="90" height="22" rx="6" fill="#0f172a" fill-opacity="0.9" stroke="#a855f7"/>
        <text x="73" y="87" text-anchor="middle" fill="#f3e8ff" font-size="11" font-weight="700">گوڵی ئەرخەوانی (PP)</text>

        <rect x="172" y="138" width="84" height="22" rx="6" fill="#0f172a" fill-opacity="0.92" stroke="#facc15"/>
        <text x="214" y="153" text-anchor="middle" fill="#fef08a" font-size="11" font-weight="800">پۆرگ (نێرە)</text>

        <rect x="278" y="220" width="96" height="22" rx="6" fill="#0f172a" fill-opacity="0.9" stroke="#cbd5e1"/>
        <text x="326" y="235" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">گوڵی سپی (pp)</text>

        <rect x="304" y="294" width="78" height="22" rx="6" fill="#0f172a" fill-opacity="0.92" stroke="#4ade80"/>
        <text x="343" y="309" text-anchor="middle" fill="#86efac" font-size="11" font-weight="800">کۆسپ (مێیە)</text>

        <rect x="32" y="454" width="214" height="36" rx="9" fill="#450a0a" fill-opacity="0.88" stroke="#f87171"/>
        <text x="139" y="470" text-anchor="middle" fill="#fecaca" font-size="10.5" font-weight="800">لابردنی پۆرگەکان بە مقەست</text>
        <text x="139" y="484" text-anchor="middle" fill="#fca5a5" font-size="9.5">بۆ ڕێگریکردن لە پەڕینی خۆیی</text>

        <!-- Right Panel Step Labels -->
        <rect x="434" y="67" width="114" height="20" rx="6" fill="#0f172a" stroke="#c084fc"/>
        <text x="491" y="81" text-anchor="middle" fill="#e9d5ff" font-size="10.5" font-weight="800">١) وەچەی باوان (P)</text>
        <text x="502" y="162" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="800">PP یەکڕەگ</text>
        <text x="690" y="162" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="800">pp یەکڕەگ</text>

        <rect x="614" y="175" width="110" height="20" rx="6" fill="#422006" stroke="#facc15"/>
        <text x="669" y="189" text-anchor="middle" fill="#fde047" font-size="10.5" font-weight="800">تێکەڵە پەڕین</text>

        <rect x="434" y="213" width="128" height="20" rx="6" fill="#0f172a" stroke="#a855f7"/>
        <text x="498" y="227" text-anchor="middle" fill="#f3e8ff" font-size="10.5" font-weight="800">٢) وەچەی یەکەم (F1)</text>
        <text x="596" y="305" text-anchor="middle" fill="#e9d5ff" font-size="11.5" font-weight="800">100% ئەرخەوانی دووڕەگ (Pp)</text>

        <rect x="614" y="320" width="120" height="20" rx="6" fill="#064e3b" stroke="#34d399"/>
        <text x="674" y="334" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-weight="800">پەڕینی خۆیی (F1 × F1)</text>

        <rect x="434" y="359" width="128" height="20" rx="6" fill="#0f172a" stroke="#22c55e"/>
        <text x="498" y="373" text-anchor="middle" fill="#bbf7d0" font-size="10.5" font-weight="800">٣) وەچەی دووەم (F2)</text>

        <text x="476" y="445" text-anchor="middle" fill="#d8b4fe" font-size="10" font-weight="700">PP</text>
        <text x="550" y="445" text-anchor="middle" fill="#d8b4fe" font-size="10" font-weight="700">Pp</text>
        <text x="624" y="445" text-anchor="middle" fill="#d8b4fe" font-size="10" font-weight="700">Pp</text>
        <text x="714" y="445" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="700">pp</text>

        <text x="558" y="467" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">705 ئەرخەوانی (75% ≈ 3)</text>
        <text x="715" y="467" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="900">224 سپی (1)</text>
      </g>
    `,
    hotspots: [
      {
        num: 1,
        x: 152,
        y: 174,
        labelKu: "پۆرگ (بەشی نێرەی گوڵ)",
        labelEn: "Anthers (Male Reproductive Organ)",
        desc: "بەشی زۆربوونی نێرەی گوڵە کە دەنکە هەڵاڵە (Pollen) بەرهەم دەهێنێت؛ مەندل دەنکە هەڵاڵەی گوڵە ئەرخەوانییەکەی بە فڵچە لێ وەرگرت.",
        wizariNote: "پەڕین کاتێک ڕوودەدات کە دەنکە هەڵاڵە لە پۆرگەوە دەگوازرێتەوە بۆ کۆسپ (ل ١٢٦)."
      },
      {
        num: 2,
        x: 222,
        y: 252,
        labelKu: "فڵچەی تێکەڵە پەڕینی دەستکرد",
        labelEn: "Cross-Pollination Brush",
        desc: "مەندل فڵچەی بەکارهێنا بۆ گواستنەوەی دەنکە هەڵاڵە لە پۆرگی ڕووەکێکەوە بۆ کۆسپی گوڵی ڕووەکێکی تر (تێکەڵە پەڕین) بە شێوەی کۆنترۆڵکراو.",
        wizariNote: "تێکەڵە پەڕین لە نێوان دوو ڕووەکی جیاوازی هەمان جۆردا ڕوودەدات و بەکاردێت بۆ دروستکردنی F1."
      },
      {
        num: 3,
        x: 276,
        y: 318,
        labelKu: "کۆسپ (بەشی مێیەی گوڵ)",
        labelEn: "Stigma (Female Reproductive Organ)",
        desc: "بەشی زۆربوونی مێیەی گوڵە کە دەنکە هەڵاڵەی گواستراوە وەردەگرێت تا کرداری پیتێن لە هێلکەداندا ڕووبدات و تۆو دروست ببێت.",
        wizariNote: "لە تێکەڵە پەڕیندا کۆسپ لانابرێت، تەنها پۆرگەکان لادەبرێن!"
      },
      {
        num: 4,
        x: 236,
        y: 406,
        labelKu: "لابردنی پۆرگەکان (ڕێگری لە پەڕینی خۆیی)",
        labelEn: "Removal of Anthers (Preventing Self-Pollination)",
        desc: "پۆڵکە بە سروشتی بە پەڕینی خۆیی زۆردەبێت؛ بۆیە مەندل سەرەتا پۆرگەکانی گوڵە وەرگرەکەی لابرد تا دڵنیابێت تەنها دەنکە هەڵاڵەی خوازراو بیپیتێنێت.",
        wizariNote: "تەڵەی ٢٠٢٣ بەرایی: لە نموونەی ل ١٢٧ مەندل سەرەتا پۆرگی ڕووەکە کەلوو سەوزەکانی لابرد!"
      },
      {
        num: 5,
        x: 596,
        y: 114,
        labelKu: "هەنگاوی ١: وەچەی باوان (P) تیرە یەکڕەگ",
        labelEn: "Step 1: True-Breeding P Generation",
        desc: "مەندل بۆ چەند وەچەیەک پەڕینی خۆیی کرد تا ١٤ تیرەی یەکڕەگ (True-breeding)ـی بەدەستهێنا کە لە پەڕینی خۆییدا هەمیشە هەمان ڕووخسار دەدەن (PP × pp).",
        wizariNote: "وەچەی P بە پەڕینی خۆیی بۆ چەند وەچەیەک پەیداکراوە و هەموو تاکەکانی یەکڕەگن."
      },
      {
        num: 6,
        x: 596,
        y: 256,
        labelKu: "هەنگاوی ٢: وەچەی یەکەم (F1) — 100% زاڵی دووڕەگ",
        labelEn: "Step 2: F1 Generation (100% Purple Pp)",
        desc: "لە ئەنجامی تێکەڵە پەڕینی دوو باوانی Pـی هاودژدا، ١٠٠٪ـی تاکەکانی F1 تەنها ڕووخساری زاڵ (ئەرخەوانی Pp)ـیان دەرکەوت و ڕووخسارە بەزیوەکە ونبوو.",
        wizariNote: "تاکەکانی F1 تەنها ١ ڕووخسارەبابەت و ١ بۆماوەبابەت (دووڕەگ)ـیان هەیە."
      },
      {
        num: 7,
        x: 596,
        y: 406,
        labelKu: "هەنگاوی ٣: وەچەی دووەم (F2) — ڕێژەی 3:1",
        labelEn: "Step 3: F2 Generation (705 Purple : 224 White)",
        desc: "بە پەڕینی خۆیی تاکەکانی F1، ڕووخساری سپی دووبارە دەرکەوتەوە: ٧٠٥ ئەرخەوانی (٧٥٪) بەرامبەر ٢٢٤ سپی (٢٥٪) بە ڕێژەی ڕاستەقینەی 3.15:1 (چاوەڕوانکراو 3:1).",
        wizariNote: "لە F2ـدا ٢ ڕووخسارەبابەت، ٣ بۆماوەبابەت (1PP:2Pp:1pp)، و ٥٠٪ یەکڕەگ : ٥٠٪ دووڕەگ هەن!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 7-2: Visual Atlas of All 7 Contrasting Pea Traits
     Textbook Ref: خشتەی 7-1 (Page 128)
     ========================================================================== */
  {
    id: "diag-7-2",
    chapter: 7,
    figRef: "خشتەی 7-1",
    title: "ئەتڵەسی بینراوی هەر ٧ سیفەتە دژبەیەکەکەی ڕووەکی پۆڵکە",
    subtitle: "Botanical Atlas of All 7 Contrasting Traits of Pisum sativum (Dominant vs Recessive)",
    priority: "P0",
    testedIn: "٢٠١٧ خ٢، ٢٠٢١ خ٢، ٢٠٢٣ بەرایی، ٢٠٢٤ خ١ و خ٢",
    examTip: "گەورەترین تەڵەی خشتەی ٧-١: لە ڕەنگی تۆودا زەرد زاڵە و سەوز بەزیووە، بەڵام لە ڕەنگی کەلوودا بەپێچەوانەوە سەوز زاڵە و زەرد بەزیووە! تۆوی زەرد (3.01:1) لە هەموو سیفەتەکان نزیکتر بوو لە 3:1.",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d72-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#111d33"/>
          <stop offset="100%" stop-color="#0a1120"/>
        </linearGradient>
        <linearGradient id="d72-row" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#16243d"/>
          <stop offset="100%" stop-color="#111d33"/>
        </linearGradient>
        <linearGradient id="d72-trap-row" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#2c1912"/>
          <stop offset="50%" stop-color="#1f1b2e"/>
          <stop offset="100%" stop-color="#2c1912"/>
        </linearGradient>
        <radialGradient id="d72-purple" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#e879f9"/>
          <stop offset="55%" stop-color="#9333ea"/>
          <stop offset="100%" stop-color="#581c87"/>
        </radialGradient>
        <radialGradient id="d72-white" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="65%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </radialGradient>
        <radialGradient id="d72-seed-y" cx="32%" cy="28%" r="70%">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="45%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#b45309"/>
        </radialGradient>
        <radialGradient id="d72-seed-g" cx="32%" cy="28%" r="70%">
          <stop offset="0%" stop-color="#bbf7d0"/>
          <stop offset="48%" stop-color="#22c55e"/>
          <stop offset="100%" stop-color="#14532d"/>
        </radialGradient>
        <linearGradient id="d72-pod-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#86efac"/>
          <stop offset="45%" stop-color="#16a34a"/>
          <stop offset="100%" stop-color="#14532d"/>
        </linearGradient>
        <linearGradient id="d72-pod-y" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="48%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#a16207"/>
        </linearGradient>
      </defs>

      <!-- Main Frame -->
      <rect x="14" y="12" width="772" height="496" rx="18" fill="url(#d72-bg)" stroke="#22c55e" stroke-opacity="0.4" stroke-width="1.5"/>

      <!-- Column Header Strip -->
      <rect x="26" y="20" width="166" height="30" rx="8" fill="#1e293b" stroke="#475569"/>
      <rect x="198" y="20" width="234" height="30" rx="8" fill="#064e3b" stroke="#22c55e"/>
      <rect x="438" y="20" width="234" height="30" rx="8" fill="#334155" stroke="#94a3b8"/>
      <rect x="678" y="20" width="96" height="30" rx="8" fill="#312e81" stroke="#818cf8"/>

      <!-- 7 Horizontal Botanical Comparison Rows -->
      <!-- Row 1: Flower Color (y=56..114, center 85) -->
      <rect x="26" y="56" width="748" height="58" rx="10" fill="url(#d72-row)" stroke="#334155" stroke-width="1"/>
      <!-- Dominant: Purple Flower -->
      <g transform="translate(314, 86)">
        <line x1="-26" y1="14" x2="-4" y2="4" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
        <circle cx="0" cy="-6" r="15" fill="url(#d72-purple)" stroke="#f5d0fe" stroke-width="0.9"/>
        <ellipse cx="-10" cy="4" rx="9.5" ry="7" fill="#7e22ce"/>
        <ellipse cx="10" cy="4" rx="9.5" ry="7" fill="#7e22ce"/>
        <circle cx="0" cy="3" r="3.5" fill="#facc15"/>
      </g>
      <!-- Recessive: White Flower -->
      <g transform="translate(556, 86)">
        <line x1="-26" y1="14" x2="-4" y2="4" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
        <circle cx="0" cy="-6" r="15" fill="url(#d72-white)" stroke="#cbd5e1" stroke-width="1"/>
        <ellipse cx="-10" cy="4" rx="9.5" ry="7" fill="#cbd5e1"/>
        <ellipse cx="10" cy="4" rx="9.5" ry="7" fill="#cbd5e1"/>
        <circle cx="0" cy="3" r="3.5" fill="#facc15"/>
      </g>

      <!-- Row 2: Flower Position (y=120..178, center 149) -->
      <rect x="26" y="120" width="748" height="58" rx="10" fill="url(#d72-row)" stroke="#334155" stroke-width="1"/>
      <!-- Dominant: Axial Flowers (along side stems) -->
      <g transform="translate(314, 150)">
        <line x1="-42" y1="8" x2="42" y2="8" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M-24,8 L-32,-4 M0,8 L-6,-6 M22,8 L16,-4" stroke="#4ade80" stroke-width="2"/>
        <ellipse cx="-14" cy="15" rx="9" ry="4" fill="#16a34a"/>
        <ellipse cx="14" cy="15" rx="9" ry="4" fill="#16a34a"/>
        <!-- Side/axial blooms -->
        <circle cx="-32" cy="-7" r="7.5" fill="url(#d72-purple)" stroke="#f5d0fe" stroke-width="0.7"/>
        <circle cx="-6" cy="-10" r="8" fill="url(#d72-purple)" stroke="#f5d0fe" stroke-width="0.7"/>
        <circle cx="16" cy="-7" r="7.5" fill="url(#d72-purple)" stroke="#f5d0fe" stroke-width="0.7"/>
        <path d="M42,8 L52,4 L48,11 Z" fill="#4ade80"/>
      </g>
      <!-- Recessive: Terminal Flowers (at very tip only) -->
      <g transform="translate(556, 150)">
        <line x1="-42" y1="8" x2="26" y2="8" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="-24" cy="0" rx="9" ry="4" transform="rotate(-18 -24 0)" fill="#16a34a"/>
        <ellipse cx="-14" cy="15" rx="9" ry="4" transform="rotate(14 -14 15)" fill="#16a34a"/>
        <ellipse cx="4" cy="0" rx="9" ry="4" transform="rotate(-14 4 0)" fill="#16a34a"/>
        <!-- Clustered strictly at stem tip -->
        <circle cx="32" cy="1" r="8.5" fill="url(#d72-purple)" stroke="#f5d0fe" stroke-width="0.8"/>
        <circle cx="40" cy="11" r="7.5" fill="url(#d72-purple)" stroke="#f5d0fe" stroke-width="0.8"/>
        <circle cx="24" cy="13" r="6.5" fill="#7e22ce"/>
      </g>

      <!-- Row 3: Seed Color — TRAP HIGHLIGHT (y=184..242, center 213) -->
      <rect x="26" y="184" width="748" height="58" rx="10" fill="url(#d72-trap-row)" stroke="#f59e0b" stroke-width="1.5"/>
      <!-- Dominant: Yellow Seed -->
      <g transform="translate(314, 213)">
        <circle cx="0" cy="0" r="19" fill="url(#d72-seed-y)" stroke="#fef08a" stroke-width="1.2"/>
        <ellipse cx="-6" cy="-7" rx="5.5" ry="3.2" transform="rotate(-25 -6 -7)" fill="#ffffff" opacity="0.55"/>
      </g>
      <!-- Recessive: Green Seed -->
      <g transform="translate(556, 213)">
        <circle cx="0" cy="0" r="19" fill="url(#d72-seed-g)" stroke="#86efac" stroke-width="1.2"/>
        <ellipse cx="-6" cy="-7" rx="5.5" ry="3.2" transform="rotate(-25 -6 -7)" fill="#ffffff" opacity="0.48"/>
      </g>

      <!-- Row 4: Seed Shape (y=248..306, center 277) -->
      <rect x="26" y="248" width="748" height="58" rx="10" fill="url(#d72-row)" stroke="#334155" stroke-width="1"/>
      <!-- Dominant: Round/Smooth Seed -->
      <g transform="translate(314, 277)">
        <circle cx="0" cy="0" r="19" fill="url(#d72-seed-y)" stroke="#fef08a" stroke-width="1.1"/>
        <ellipse cx="-6" cy="-6" rx="6" ry="3.4" transform="rotate(-28 -6 -6)" fill="#ffffff" opacity="0.58"/>
      </g>
      <!-- Recessive: Wrinkled Seed -->
      <g transform="translate(556, 277)">
        <path d="M-16,-9 C-18,-17 -6,-21 2,-16 C11,-20 20,-13 17,-4 C22,4 16,16 7,15 C0,21 -12,18 -14,10 C-21,5 -21,-4 -16,-9 Z" fill="url(#d72-seed-y)" stroke="#fde047" stroke-width="1.1"/>
        <path d="M-8,-8 C-2,-2 -5,6 -11,8 M4,-10 C0,-2 6,4 11,2 M-4,2 C1,7 5,9 3,13" fill="none" stroke="#92400e" stroke-width="1.7" stroke-linecap="round"/>
      </g>

      <!-- Row 5: Pod Color — TRAP HIGHLIGHT INVERSION! (y=312..370, center 341) -->
      <rect x="26" y="312" width="748" height="58" rx="10" fill="url(#d72-trap-row)" stroke="#f59e0b" stroke-width="1.5"/>
      <!-- Inversion Trap Connector Arc on Left Margin linking Row 3 & Row 5 -->
      <path d="M24,213 C14,213 14,341 24,341" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
      <circle cx="19" cy="277" r="9" fill="#ef4444" stroke="#fef2f2" stroke-width="1.2"/>
      <text x="19" y="281" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="900">⇅</text>
      <!-- Dominant: Green Pod -->
      <g transform="translate(314, 341)">
        <path d="M-54,4 C-32,-16 24,-18 54,-2 C34,18 -22,20 -54,4 Z" fill="url(#d72-pod-g)" stroke="#86efac" stroke-width="1.2"/>
        <path d="M-46,2 C-20,-8 18,-9 44,-2" fill="none" stroke="#bbf7d0" stroke-opacity="0.55" stroke-width="1.5"/>
        <path d="M-54,4 L-62,1" stroke="#4ade80" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <!-- Recessive: Yellow Pod -->
      <g transform="translate(556, 341)">
        <path d="M-54,4 C-32,-16 24,-18 54,-2 C34,18 -22,20 -54,4 Z" fill="url(#d72-pod-y)" stroke="#fef08a" stroke-width="1.2"/>
        <path d="M-46,2 C-20,-8 18,-9 44,-2" fill="none" stroke="#fef9c3" stroke-opacity="0.55" stroke-width="1.5"/>
        <path d="M-54,4 L-62,1" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
      </g>

      <!-- Row 6: Pod Shape (y=376..434, center 405) -->
      <rect x="26" y="376" width="748" height="58" rx="10" fill="url(#d72-row)" stroke="#334155" stroke-width="1"/>
      <!-- Dominant: Inflated Smooth Pod -->
      <g transform="translate(314, 405)">
        <path d="M-54,3 C-34,-17 26,-18 54,-1 C34,18 -24,19 -54,3 Z" fill="url(#d72-pod-g)" stroke="#86efac" stroke-width="1.2"/>
        <ellipse cx="-16" cy="-4" rx="22" ry="4" fill="#bbf7d0" opacity="0.28"/>
      </g>
      <!-- Recessive: Constricted Bumpy Pod -->
      <g transform="translate(556, 405)">
        <path d="M-54,2 C-44,-14 -26,-14 -18,-4 C-10,-15 8,-15 16,-4 C24,-14 42,-12 54,0 C44,15 26,15 16,6 C8,17 -10,17 -18,6 C-26,16 -44,15 -54,2 Z" fill="url(#d72-pod-g)" stroke="#86efac" stroke-width="1.2"/>
        <circle cx="-35" cy="1" r="6" fill="#4ade80" opacity="0.26"/>
        <circle cx="-1" cy="1" r="6.5" fill="#4ade80" opacity="0.26"/>
        <circle cx="33" cy="1" r="6" fill="#4ade80" opacity="0.26"/>
      </g>

      <!-- Row 7: Stem Length (y=440..498, center 469) -->
      <rect x="26" y="440" width="748" height="58" rx="10" fill="url(#d72-row)" stroke="#334155" stroke-width="1"/>
      <!-- Dominant: Tall Stem -->
      <g transform="translate(314, 469)">
        <line x1="-58" y1="22" x2="58" y2="22" stroke="#475569" stroke-width="1.2"/>
        <path d="M0,22 C-2,6 2,-10 0,-23" fill="none" stroke="#4ade80" stroke-width="3.6" stroke-linecap="round"/>
        <ellipse cx="-13" cy="8" rx="11" ry="4.5" transform="rotate(-18 -13 8)" fill="#22c55e"/>
        <ellipse cx="13" cy="2" rx="11" ry="4.5" transform="rotate(18 13 2)" fill="#22c55e"/>
        <ellipse cx="-12" cy="-8" rx="10" ry="4" transform="rotate(-22 -12 -8)" fill="#4ade80"/>
        <ellipse cx="12" cy="-14" rx="10" ry="4" transform="rotate(20 12 -14)" fill="#4ade80"/>
        <circle cx="0" cy="-23" r="4.5" fill="#c084fc"/>
      </g>
      <!-- Recessive: Short/Dwarf Stem -->
      <g transform="translate(556, 469)">
        <line x1="-58" y1="22" x2="58" y2="22" stroke="#475569" stroke-width="1.2"/>
        <path d="M0,22 L0,2" stroke="#4ade80" stroke-width="3.4" stroke-linecap="round"/>
        <ellipse cx="-11" cy="13" rx="9.5" ry="4" transform="rotate(-15 -11 13)" fill="#22c55e"/>
        <ellipse cx="11" cy="11" rx="9.5" ry="4" transform="rotate(15 11 11)" fill="#22c55e"/>
        <circle cx="0" cy="0" r="4.5" fill="#c084fc"/>
      </g>

      <!-- Vertical column dividers -->
      <line x1="194" y1="56" x2="194" y2="498" stroke="#334155" stroke-width="1.2"/>
      <line x1="435" y1="56" x2="435" y2="498" stroke="#334155" stroke-width="1.2"/>
      <line x1="675" y1="56" x2="675" y2="498" stroke="#334155" stroke-width="1.2"/>

      <!-- ==================== STATIC LABELS ==================== -->
      <g class="svg-static-labels" font-family="Noto Sans Arabic, Segoe UI, sans-serif">
        <!-- Column Headers -->
        <text x="109" y="39" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="800">سیفەت (خشتەی ٧-١)</text>
        <text x="315" y="39" text-anchor="middle" fill="#86efac" font-size="12" font-weight="800">ڕووخساری زاڵ (F1: 100%)</text>
        <text x="555" y="39" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="800">ڕووخساری بەزیوو (F2: 25%)</text>
        <text x="726" y="39" text-anchor="middle" fill="#c7d2fe" font-size="11.5" font-weight="800">ڕێژەی F2</text>

        <!-- Row 1 Labels -->
        <text x="109" y="82" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">١. ڕەنگی گوڵ</text>
        <text x="109" y="100" text-anchor="middle" fill="#94a3b8" font-size="10">705 : 224</text>
        <text x="234" y="90" text-anchor="middle" fill="#e9d5ff" font-size="11" font-weight="800">ئەرخەوانی</text>
        <text x="480" y="90" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700">سپی</text>
        <text x="726" y="90" text-anchor="middle" fill="#a5b4fc" font-size="12" font-weight="800">3.15 : 1</text>

        <!-- Row 2 Labels -->
        <text x="109" y="146" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">٢. شوێنی گوڵ</text>
        <text x="109" y="164" text-anchor="middle" fill="#94a3b8" font-size="10">651 : 207</text>
        <text x="234" y="154" text-anchor="middle" fill="#86efac" font-size="11" font-weight="800">تەوەرەیی</text>
        <text x="480" y="154" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="700">لوتکەیی</text>
        <text x="726" y="154" text-anchor="middle" fill="#a5b4fc" font-size="12" font-weight="800">3.14 : 1</text>

        <!-- Row 3 Labels (TRAP) -->
        <text x="109" y="209" text-anchor="middle" fill="#fde047" font-size="12" font-weight="900">٣. ڕەنگی تۆو ⚠️</text>
        <text x="109" y="227" text-anchor="middle" fill="#fcd34d" font-size="10">6022 : 2001</text>
        <text x="234" y="218" text-anchor="middle" fill="#fef08a" font-size="11.5" font-weight="900">زەرد (زاڵ)</text>
        <text x="480" y="218" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">سەوز (بەزیوو)</text>
        <text x="726" y="218" text-anchor="middle" fill="#fde047" font-size="12" font-weight="900">3.01 : 1 ★</text>

        <!-- Row 4 Labels -->
        <text x="109" y="274" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">٤. ڕووی تۆو</text>
        <text x="109" y="292" text-anchor="middle" fill="#94a3b8" font-size="10">5474 : 1850</text>
        <text x="234" y="282" text-anchor="middle" fill="#86efac" font-size="11" font-weight="800">لووس</text>
        <text x="480" y="282" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="700">چرچ</text>
        <text x="726" y="282" text-anchor="middle" fill="#a5b4fc" font-size="12" font-weight="800">2.96 : 1</text>

        <!-- Row 5 Labels (TRAP INVERSION) -->
        <text x="109" y="337" text-anchor="middle" fill="#fde047" font-size="12" font-weight="900">٥. ڕەنگی کەلوو ⚠️</text>
        <text x="109" y="355" text-anchor="middle" fill="#fcd34d" font-size="10">428 : 152 (پێچەوانە!)</text>
        <text x="230" y="346" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="900">سەوز (زاڵ)</text>
        <text x="476" y="346" text-anchor="middle" fill="#fde047" font-size="11" font-weight="700">زەرد (بەزیوو)</text>
        <text x="726" y="346" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="900">2.82 : 1</text>

        <!-- Row 6 Labels -->
        <text x="109" y="401" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">٦. شێوەی کەلوو</text>
        <text x="109" y="419" text-anchor="middle" fill="#94a3b8" font-size="10">882 : 299</text>
        <text x="230" y="410" text-anchor="middle" fill="#86efac" font-size="11" font-weight="800">هەڵئاوساو</text>
        <text x="478" y="410" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">کەمەریەکهاتوو</text>
        <text x="726" y="410" text-anchor="middle" fill="#a5b4fc" font-size="12" font-weight="800">2.95 : 1</text>

        <!-- Row 7 Labels -->
        <text x="109" y="465" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">٧. درێژی قەد</text>
        <text x="109" y="483" text-anchor="middle" fill="#94a3b8" font-size="10">787 : 277</text>
        <text x="234" y="474" text-anchor="middle" fill="#86efac" font-size="11" font-weight="800">درێژ</text>
        <text x="480" y="474" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="700">کورت</text>
        <text x="726" y="474" text-anchor="middle" fill="#a5b4fc" font-size="12" font-weight="800">2.84 : 1</text>
      </g>
    `,
    hotspots: [
      {
        num: 1,
        x: 400,
        y: 85,
        labelKu: "ڕەنگی گوڵ: ئەرخەوانی (زاڵ) × سپی (بەزیوو)",
        labelEn: "Flower Color: Purple (Dominant) vs White (Recessive)",
        desc: "لە وەچەی یەکەمدا ١٠٠٪ ئەرخەوانی و لە وەچەی دووەمدا ٧٠٥ ئەرخەوانی بەرامبەر ٢٢٤ سپی (ڕێژەی 3.15 : 1).",
        wizariNote: "بۆماوەبابەتی سپی هەمیشە ppـە (یەکڕەگ) و ئەرخەوانی PP یان Ppـە."
      },
      {
        num: 2,
        x: 400,
        y: 149,
        labelKu: "شوێنی گوڵ: تەوەرەیی (زاڵ) × لوتکەیی (بەزیوو)",
        labelEn: "Flower Position: Axial (Dominant) vs Terminal (Recessive)",
        desc: "تەوەرەیی واتە گوڵەکان بەدرێژایی تەنیشتەکانی قەد دەردەکەون؛ لوتکەیی واتە تەنها لە سەرەوەی لوتکەی قەدەکەن (٦٥١ : ٢٠٧ = 3.14 : 1).",
        wizariNote: "گوڵی لوتکەیی بەزیووە، کەواتە هەرگیز تاکی دووڕەگی نییە! (وزاری ٢٠٢٤ خ١ و خ٢)."
      },
      {
        num: 3,
        x: 400,
        y: 213,
        labelKu: "ڕەنگی تۆو ⚠️: زەرد (زاڵ) × سەوز (بەزیوو)",
        labelEn: "Seed Color: Yellow (Dominant) vs Green (Recessive)",
        desc: "تۆوی زەرد زاڵە بەسەر تۆوی سەوزدا. مەندل ٦٬٠٢٢ تۆوی زەرد و ٢٬٠٠١ تۆوی سەوزی ژمارد بە ڕێژەی 3.01 : 1.",
        wizariNote: "ئەم سیفەتە ڕێژە ڕاستەقینەکەی (3.01:1) لە هەموو ٧ سیفەتەکە نزیکتر بوو لە ڕێژەی چاوەڕوانکراوی 3:1 (کۆی ٨٠٢٣ تۆو)!"
      },
      {
        num: 4,
        x: 400,
        y: 277,
        labelKu: "ڕووی تۆو: لووس (زاڵ) × چرچ (بەزیوو)",
        labelEn: "Seed Shape: Round/Smooth (Dominant) vs Wrinkled (Recessive)",
        desc: "ڕووی لووس زاڵە بەسەر ڕووی چرچدا؛ لە F2ـدا ٥٬٤٧٤ تۆوی لووس و ١٬٨٥٠ تۆوی چرچ پەیدابوون (2.96 : 1).",
        wizariNote: "لە پرسیاری ٩ـی ل ١٤٠ـدا: rr بۆماوەبابەتە، بەڵام «چرچ» ڕووخسارەبابەتە!"
      },
      {
        num: 5,
        x: 400,
        y: 341,
        labelKu: "ڕەنگی کەلوو ⚠️ (تەڵەی پێچەوانە!): سەوز (زاڵ) × زەرد (بەزیوو)",
        labelEn: "Pod Color (INVERSION TRAP!): Green (Dominant) vs Yellow (Recessive)",
        desc: "بەتەواوی پێچەوانەی ڕەنگی تۆوە! لە کەلوودا ڕەنگی سەوز زاڵە و زەرد بەزیووە (٤٢٨ سەوز : ١٥٢ زەرد = 2.82 : 1).",
        wizariNote: "تەڵەی کلاسیکی ٢٠١٧ خ٢ و ٢٠٢٣ بەرایی: لە تۆو زەرد زاڵە، لە کەلوو سەوز زاڵە! هەردووکیان بە وردی جیابکەرەوە."
      },
      {
        num: 6,
        x: 400,
        y: 405,
        labelKu: "شێوەی کەلوو: هەڵئاوساو (زاڵ) × کەمەریەکهاتوو (بەزیوو)",
        labelEn: "Pod Shape: Inflated (Dominant) vs Constricted (Recessive)",
        desc: "کەلووی هەڵئاوساوی ساف زاڵە بەسەر کەلووی کەمەریەکهاتوودا (٨٨٢ هەڵئاوساو : ٢٩٩ کەمەریەکهاتوو = 2.95 : 1).",
        wizariNote: "لە وزاری ٢٠٢٤ خ٢ پرسیاری ٦٤٠ ڕووەکی هەڵئاوساو و کەمەریەکهاتوو هاتبووەوە (پ١٦٠)."
      },
      {
        num: 7,
        x: 400,
        y: 469,
        labelKu: "درێژی قەد: درێژ (زاڵ) × کورت (بەزیوو)",
        labelEn: "Stem Length: Tall (Dominant) vs Short (Recessive)",
        desc: "قەد درێژ زاڵە بەسەر قەد کورتدا (٧٨٧ درێژ : ٢٧٧ کورت = 2.84 : 1). بەڵام هۆکاری ژینگەیی (وەک کەمی خۆراک) دەتوانێت کار لە درێژییەکەی بکات بێ گۆڕینی بۆماوەبابەت.",
        wizariNote: "پۆڵکەی باخچە ٧ سیفەت، ١٤ ڕووخساری هاودژ، ١٤ تیرەی یەکڕەگ و ٢١ بۆماوەبابەتی جیاوازی هەیە!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 7-3: Independent Assortment & Rabbit Testcross
     Textbook Ref: شێوە 7-5 & 7-10 (Pages 130 & 135)
     ========================================================================== */
  {
    id: "diag-7-3",
    chapter: 7,
    figRef: "شێوە 7-5 & 7-10",
    title: "دابەشکردنی سەربەخۆی کرۆمۆسۆمەکان و لێکدانی تاقیکاری",
    subtitle: "Independent Assortment of Homologous Chromosomes & Dual Rabbit Testcross",
    priority: "P0",
    testedIn: "٢٠٢١ خ١ و خ٢، ٢٠٢٣ خ١، ٢٠٢٤ خ١ و خ٢",
    examTip: "دوو یاسای زێڕین: (١) یاسای دابەشکردنی سەربەخۆ تەنها لەسەر ئەو بۆهێڵانە جێبەجێ دەبێت کە دەکەونە سەر کرۆمۆسۆمە جیاکان! (٢) هەرگیز لێکدانی تاقیکاری بۆ تاکی ڕووخسار بەزیوو (موو قاوەیی bb) ناکرێت چونکە بەدڵنیاییەوە یەکڕەگە.",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d73-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#132238"/>
          <stop offset="100%" stop-color="#0b1324"/>
        </linearGradient>
        <radialGradient id="d73-cell" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#1e3a5f"/>
          <stop offset="100%" stop-color="#0f1d35"/>
        </radialGradient>
        <linearGradient id="d73-chr-P" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#c084fc"/>
          <stop offset="50%" stop-color="#9333ea"/>
          <stop offset="100%" stop-color="#581c87"/>
        </linearGradient>
        <linearGradient id="d73-chr-p" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f1f5f9"/>
          <stop offset="55%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
        <linearGradient id="d73-chr-Y" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#a16207"/>
        </linearGradient>
        <linearGradient id="d73-chr-y" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#86efac"/>
          <stop offset="50%" stop-color="#16a34a"/>
          <stop offset="100%" stop-color="#14532d"/>
        </linearGradient>
        <linearGradient id="d73-rab-blk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="45%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#020617"/>
        </linearGradient>
        <linearGradient id="d73-rab-brn" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#d97706"/>
          <stop offset="55%" stop-color="#92400e"/>
          <stop offset="100%" stop-color="#451a03"/>
        </linearGradient>
        <marker id="d73-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#38bdf8"/>
        </marker>
      </defs>

      <!-- Dual Panels -->
      <rect x="16" y="16" width="380" height="488" rx="18" fill="url(#d73-panel)" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.6"/>
      <rect x="408" y="16" width="376" height="488" rx="18" fill="url(#d73-panel)" stroke="#f59e0b" stroke-opacity="0.45" stroke-width="1.6"/>

      <!-- ==================== LEFT PANEL: INDEPENDENT ASSORTMENT (FIG 7-5) ==================== -->
      <!-- Diploid Parent Cell (2n = PpYy) -->
      <ellipse cx="206" cy="150" rx="146" ry="82" fill="url(#d73-cell)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6,3"/>
      <ellipse cx="206" cy="150" rx="136" ry="74" fill="none" stroke="#38bdf8" stroke-opacity="0.25" stroke-width="1"/>

      <!-- Pair 1: Long Homologous Chromosomes (P & p) -->
      <!-- Chromosome P (Long Purple) -->
      <g transform="translate(116, 150)">
        <rect x="-8" y="-54" width="16" height="48" rx="8" fill="url(#d73-chr-P)" stroke="#f5d0fe" stroke-width="0.9"/>
        <rect x="-8" y="4" width="16" height="48" rx="8" fill="url(#d73-chr-P)" stroke="#f5d0fe" stroke-width="0.9"/>
        <circle cx="0" cy="0" r="6" fill="#0f172a" stroke="#e879f9" stroke-width="1.8"/>
        <!-- Gene Band P -->
        <rect x="-8" y="-34" width="16" height="10" rx="2" fill="#f0abfc"/>
      </g>
      <!-- Chromosome p (Long Pale White-Slate) -->
      <g transform="translate(162, 150)">
        <rect x="-8" y="-54" width="16" height="48" rx="8" fill="url(#d73-chr-p)" stroke="#ffffff" stroke-width="0.9"/>
        <rect x="-8" y="4" width="16" height="48" rx="8" fill="url(#d73-chr-p)" stroke="#ffffff" stroke-width="0.9"/>
        <circle cx="0" cy="0" r="6" fill="#0f172a" stroke="#cbd5e1" stroke-width="1.8"/>
        <!-- Gene Band p -->
        <rect x="-8" y="-34" width="16" height="10" rx="2" fill="#ffffff"/>
      </g>

      <!-- Pair 2: Short Homologous Chromosomes (Y & y) -->
      <!-- Chromosome Y (Short Gold) -->
      <g transform="translate(248, 154)">
        <rect x="-7.5" y="-34" width="15" height="30" rx="7.5" fill="url(#d73-chr-Y)" stroke="#fef9c3" stroke-width="0.9"/>
        <rect x="-7.5" y="4" width="15" height="30" rx="7.5" fill="url(#d73-chr-Y)" stroke="#fef9c3" stroke-width="0.9"/>
        <circle cx="0" cy="0" r="5.5" fill="#0f172a" stroke="#facc15" stroke-width="1.8"/>
        <rect x="-7.5" y="12" width="15" height="9" rx="2" fill="#fef08a"/>
      </g>
      <!-- Chromosome y (Short Emerald) -->
      <g transform="translate(290, 154)">
        <rect x="-7.5" y="-34" width="15" height="30" rx="7.5" fill="url(#d73-chr-y)" stroke="#bbf7d0" stroke-width="0.9"/>
        <rect x="-7.5" y="4" width="15" height="30" rx="7.5" fill="url(#d73-chr-y)" stroke="#bbf7d0" stroke-width="0.9"/>
        <circle cx="0" cy="0" r="5.5" fill="#0f172a" stroke="#4ade80" stroke-width="1.8"/>
        <rect x="-7.5" y="12" width="15" height="9" rx="2" fill="#86efac"/>
      </g>

      <!-- Meiosis Distribution Arrows to 4 Gametes -->
      <path d="M168,236 C120,276 80,296 68,334" fill="none" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#d73-arr)"/>
      <path d="M192,238 C178,278 168,302 160,334" fill="none" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#d73-arr)"/>
      <path d="M220,238 C234,278 244,302 252,334" fill="none" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#d73-arr)"/>
      <path d="M244,236 C292,276 332,296 344,334" fill="none" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#d73-arr)"/>

      <!-- 4 Haploid Gamete Cells (PY, Py, pY, py) -->
      <!-- Gamete 1: PY -->
      <g transform="translate(68, 384)">
        <circle cx="0" cy="0" r="39" fill="url(#d73-cell)" stroke="#c084fc" stroke-width="2"/>
        <rect x="-15" y="-26" width="10" height="52" rx="5" fill="url(#d73-chr-P)"/>
        <rect x="-15" y="-16" width="10" height="6" fill="#f0abfc"/>
        <rect x="6" y="-17" width="10" height="34" rx="5" fill="url(#d73-chr-Y)"/>
        <rect x="6" y="4" width="10" height="6" fill="#fef08a"/>
      </g>
      <!-- Gamete 2: Py -->
      <g transform="translate(160, 384)">
        <circle cx="0" cy="0" r="39" fill="url(#d73-cell)" stroke="#4ade80" stroke-width="2"/>
        <rect x="-15" y="-26" width="10" height="52" rx="5" fill="url(#d73-chr-P)"/>
        <rect x="-15" y="-16" width="10" height="6" fill="#f0abfc"/>
        <rect x="6" y="-17" width="10" height="34" rx="5" fill="url(#d73-chr-y)"/>
        <rect x="6" y="4" width="10" height="6" fill="#86efac"/>
      </g>
      <!-- Gamete 3: pY -->
      <g transform="translate(252, 384)">
        <circle cx="0" cy="0" r="39" fill="url(#d73-cell)" stroke="#facc15" stroke-width="2"/>
        <rect x="-15" y="-26" width="10" height="52" rx="5" fill="url(#d73-chr-p)"/>
        <rect x="-15" y="-16" width="10" height="6" fill="#ffffff"/>
        <rect x="6" y="-17" width="10" height="34" rx="5" fill="url(#d73-chr-Y)"/>
        <rect x="6" y="4" width="10" height="6" fill="#fef08a"/>
      </g>
      <!-- Gamete 4: py -->
      <g transform="translate(344, 384)">
        <circle cx="0" cy="0" r="39" fill="url(#d73-cell)" stroke="#94a3b8" stroke-width="2"/>
        <rect x="-15" y="-26" width="10" height="52" rx="5" fill="url(#d73-chr-p)"/>
        <rect x="-15" y="-16" width="10" height="6" fill="#ffffff"/>
        <rect x="6" y="-17" width="10" height="34" rx="5" fill="url(#d73-chr-y)"/>
        <rect x="6" y="4" width="10" height="6" fill="#86efac"/>
      </g>

      <!-- Bottom Formula Banner (Left Panel) -->
      <rect x="36" y="454" width="340" height="36" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.5"/>

      <!-- ==================== RIGHT PANEL: RABBIT TESTCROSS (FIG 7-10) ==================== -->
      <!-- CASE A BOX: BB x bb -> 100% Bb -->
      <rect x="422" y="64" width="348" height="206" rx="14" fill="#16243d" stroke="#22c55e" stroke-opacity="0.5" stroke-width="1.4"/>
      <!-- Black Rabbit Icon (BB) -->
      <g transform="translate(466, 138)">
        <ellipse cx="0" cy="14" rx="22" ry="15" fill="url(#d73-rab-blk)" stroke="#94a3b8" stroke-width="1.1"/>
        <circle cx="14" cy="0" r="12" fill="url(#d73-rab-blk)" stroke="#94a3b8" stroke-width="1"/>
        <ellipse cx="9" cy="-18" rx="4" ry="13" transform="rotate(-14 9 -18)" fill="#1e293b" stroke="#94a3b8" stroke-width="0.9"/>
        <ellipse cx="18" cy="-17" rx="4" ry="12" transform="rotate(10 18 -17)" fill="#1e293b" stroke="#94a3b8" stroke-width="0.9"/>
        <circle cx="-21" cy="10" r="6" fill="#334155" stroke="#94a3b8" stroke-width="0.8"/>
        <circle cx="19" cy="-2" r="2" fill="#f8fafc"/>
      </g>
      <text x="506" y="144" text-anchor="middle" fill="#facc15" font-size="16" font-weight="900">×</text>
      <!-- Brown Rabbit Icon (bb) -->
      <g transform="translate(544, 138)">
        <ellipse cx="0" cy="14" rx="22" ry="15" fill="url(#d73-rab-brn)" stroke="#fcd34d" stroke-width="1.1"/>
        <circle cx="-14" cy="0" r="12" fill="url(#d73-rab-brn)" stroke="#fcd34d" stroke-width="1"/>
        <ellipse cx="-9" cy="-18" rx="4" ry="13" transform="rotate(14 -9 -18)" fill="#92400e" stroke="#fcd34d" stroke-width="0.9"/>
        <ellipse cx="-18" cy="-17" rx="4" ry="12" transform="rotate(-10 -18 -17)" fill="#92400e" stroke="#fcd34d" stroke-width="0.9"/>
        <circle cx="21" cy="10" r="6" fill="#b45309" stroke="#fcd34d" stroke-width="0.8"/>
        <circle cx="-19" cy="-2" r="2" fill="#0f172a"/>
      </g>

      <!-- Punnett Square A (BB x bb) -->
      <g transform="translate(612, 102)">
        <rect x="0" y="0" width="136" height="120" rx="10" fill="#0f172a" stroke="#475569" stroke-width="1.4"/>
        <!-- 4 Cells: all Bb (Black) -->
        <rect x="6" y="6" width="60" height="52" rx="6" fill="#1e293b" stroke="#22c55e" stroke-opacity="0.7"/>
        <rect x="70" y="6" width="60" height="52" rx="6" fill="#1e293b" stroke="#22c55e" stroke-opacity="0.7"/>
        <rect x="6" y="62" width="60" height="52" rx="6" fill="#1e293b" stroke="#22c55e" stroke-opacity="0.7"/>
        <rect x="70" y="62" width="60" height="52" rx="6" fill="#1e293b" stroke="#22c55e" stroke-opacity="0.7"/>
        <!-- Mini black rabbit badges in all 4 cells -->
        <circle cx="36" cy="24" r="8" fill="#020617" stroke="#94a3b8" stroke-width="1"/>
        <circle cx="100" cy="24" r="8" fill="#020617" stroke="#94a3b8" stroke-width="1"/>
        <circle cx="36" cy="80" r="8" fill="#020617" stroke="#94a3b8" stroke-width="1"/>
        <circle cx="100" cy="80" r="8" fill="#020617" stroke="#94a3b8" stroke-width="1"/>
      </g>

      <!-- CASE B BOX: Bb x bb -> 50% Bb : 50% bb -->
      <rect x="422" y="284" width="348" height="206" rx="14" fill="#16243d" stroke="#f59e0b" stroke-opacity="0.55" stroke-width="1.4"/>
      <!-- Black Rabbit Icon (Bb) -->
      <g transform="translate(466, 358)">
        <ellipse cx="0" cy="14" rx="22" ry="15" fill="url(#d73-rab-blk)" stroke="#94a3b8" stroke-width="1.1"/>
        <circle cx="14" cy="0" r="12" fill="url(#d73-rab-blk)" stroke="#94a3b8" stroke-width="1"/>
        <ellipse cx="9" cy="-18" rx="4" ry="13" transform="rotate(-14 9 -18)" fill="#1e293b" stroke="#94a3b8" stroke-width="0.9"/>
        <ellipse cx="18" cy="-17" rx="4" ry="12" transform="rotate(10 18 -17)" fill="#1e293b" stroke="#94a3b8" stroke-width="0.9"/>
        <circle cx="-21" cy="10" r="6" fill="#334155" stroke="#94a3b8" stroke-width="0.8"/>
        <circle cx="19" cy="-2" r="2" fill="#f8fafc"/>
      </g>
      <text x="506" y="364" text-anchor="middle" fill="#facc15" font-size="16" font-weight="900">×</text>
      <!-- Brown Rabbit Icon (bb) -->
      <g transform="translate(544, 358)">
        <ellipse cx="0" cy="14" rx="22" ry="15" fill="url(#d73-rab-brn)" stroke="#fcd34d" stroke-width="1.1"/>
        <circle cx="-14" cy="0" r="12" fill="url(#d73-rab-brn)" stroke="#fcd34d" stroke-width="1"/>
        <ellipse cx="-9" cy="-18" rx="4" ry="13" transform="rotate(14 -9 -18)" fill="#92400e" stroke="#fcd34d" stroke-width="0.9"/>
        <ellipse cx="-18" cy="-17" rx="4" ry="12" transform="rotate(-10 -18 -17)" fill="#92400e" stroke="#fcd34d" stroke-width="0.9"/>
        <circle cx="21" cy="10" r="6" fill="#b45309" stroke="#fcd34d" stroke-width="0.8"/>
        <circle cx="-19" cy="-2" r="2" fill="#0f172a"/>
      </g>

      <!-- Punnett Square B (Bb x bb) -->
      <g transform="translate(612, 322)">
        <rect x="0" y="0" width="136" height="120" rx="10" fill="#0f172a" stroke="#475569" stroke-width="1.4"/>
        <!-- Top row: Bb (Black) -->
        <rect x="6" y="6" width="60" height="52" rx="6" fill="#1e293b" stroke="#94a3b8"/>
        <rect x="70" y="6" width="60" height="52" rx="6" fill="#1e293b" stroke="#94a3b8"/>
        <!-- Bottom row: bb (Brown) -->
        <rect x="6" y="62" width="60" height="52" rx="6" fill="#451a03" stroke="#f59e0b"/>
        <rect x="70" y="62" width="60" height="52" rx="6" fill="#451a03" stroke="#f59e0b"/>
        <circle cx="36" cy="24" r="8" fill="#020617" stroke="#94a3b8" stroke-width="1"/>
        <circle cx="100" cy="24" r="8" fill="#020617" stroke="#94a3b8" stroke-width="1"/>
        <circle cx="36" cy="80" r="8" fill="#b45309" stroke="#fcd34d" stroke-width="1"/>
        <circle cx="100" cy="80" r="8" fill="#b45309" stroke="#fcd34d" stroke-width="1"/>
      </g>

      <!-- ==================== STATIC LABELS ==================== -->
      <g class="svg-static-labels" font-family="Noto Sans Arabic, Segoe UI, sans-serif">
        <!-- Panel Headers -->
        <rect x="32" y="26" width="348" height="28" rx="9" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.5"/>
        <text x="206" y="45" text-anchor="middle" fill="#bae6fd" font-size="12.5" font-weight="800">شێوە 7-5: دابەشکردنی سەربەخۆی کرۆمۆسۆمەکان</text>

        <rect x="422" y="26" width="348" height="28" rx="9" fill="#0f172a" stroke="#f59e0b" stroke-opacity="0.5"/>
        <text x="596" y="45" text-anchor="middle" fill="#fde68a" font-size="12.5" font-weight="800">شێوە 7-10: لێکدانی تاقیکاری (کەروێشک)</text>

        <!-- Chromosome Labels -->
        <text x="116" y="124" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="900">P</text>
        <text x="162" y="124" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="900">p</text>
        <text x="248" y="174" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="900">Y</text>
        <text x="290" y="174" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="900">y</text>

        <text x="139" y="88" text-anchor="middle" fill="#e9d5ff" font-size="10.5" font-weight="800">جووتی ١ (P/p)</text>
        <text x="269" y="106" text-anchor="middle" fill="#fef08a" font-size="10.5" font-weight="800">جووتی ٢ (Y/y)</text>

        <rect x="132" y="258" width="148" height="24" rx="7" fill="#0f172a" stroke="#38bdf8"/>
        <text x="206" y="274" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800">کەمەدابەشبوون (Meiosis)</text>

        <!-- Gamete Labels -->
        <text x="68" y="438" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="900">PY (25%)</text>
        <text x="160" y="438" text-anchor="middle" fill="#86efac" font-size="12" font-weight="900">Py (25%)</text>
        <text x="252" y="438" text-anchor="middle" fill="#fde047" font-size="12" font-weight="900">pY (25%)</text>
        <text x="344" y="438" text-anchor="middle" fill="#cbd5e1" font-size="12" font-weight="900">py (25%)</text>

        <text x="206" y="476" text-anchor="middle" fill="#e0f2fe" font-size="11" font-weight="800">مەرج: تەنها بۆ بۆهێڵەکانی سەر کرۆمۆسۆمە جیاکان (2² = 4 گەمیت)</text>

        <!-- Testcross A Labels -->
        <text x="506" y="86" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="800">ئەگەری ١: باوان یەکڕەگە (BB × bb)</text>
        <text x="466" y="176" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="800">BB (ڕەش)</text>
        <text x="544" y="176" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="800">bb (قاوەیی)</text>
        <text x="648" y="96" text-anchor="middle" fill="#fcd34d" font-size="12" font-weight="800">b</text>
        <text x="712" y="96" text-anchor="middle" fill="#fcd34d" font-size="12" font-weight="800">b</text>
        <text x="602" y="136" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="800">B</text>
        <text x="602" y="192" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="800">B</text>
        <text x="648" y="152" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="900">Bb</text>
        <text x="712" y="152" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="900">Bb</text>
        <text x="648" y="208" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="900">Bb</text>
        <text x="712" y="208" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="900">Bb</text>
        <rect x="436" y="234" width="320" height="24" rx="7" fill="#064e3b" stroke="#22c55e"/>
        <text x="596" y="250" text-anchor="middle" fill="#bbf7d0" font-size="11" font-weight="800">ئەنجام: 100% موو ڕەش (Bb) ← باوانە نادیارەکە BBـە</text>

        <!-- Testcross B Labels -->
        <text x="506" y="306" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="800">ئەگەری ٢: باوان دووڕەگە (Bb × bb)</text>
        <text x="466" y="396" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="800">Bb (ڕەش)</text>
        <text x="544" y="396" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="800">bb (قاوەیی)</text>
        <text x="648" y="316" text-anchor="middle" fill="#fcd34d" font-size="12" font-weight="800">b</text>
        <text x="712" y="316" text-anchor="middle" fill="#fcd34d" font-size="12" font-weight="800">b</text>
        <text x="602" y="356" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="800">B</text>
        <text x="602" y="412" text-anchor="middle" fill="#fcd34d" font-size="12" font-weight="800">b</text>
        <text x="648" y="372" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="900">Bb</text>
        <text x="712" y="372" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="900">Bb</text>
        <text x="648" y="428" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="900">bb</text>
        <text x="712" y="428" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="900">bb</text>
        <rect x="436" y="454" width="320" height="24" rx="7" fill="#451a03" stroke="#f59e0b"/>
        <text x="596" y="470" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="800">ئەنجام: 50% ڕەش (Bb) : 50% قاوەیی (bb) ← باوان Bbـە</text>
      </g>
    `,
    hotspots: [
      {
        num: 1,
        x: 139,
        y: 148,
        labelKu: "جووتە کرۆمۆسۆمی درێژی لێکچوو (P / p)",
        labelEn: "Long Homologous Chromosome Pair (P / p)",
        desc: "جووتێک کرۆمۆسۆمی لێکچوون کە دوو ئەلیلی سیفەتی ڕەنگی گوڵ (P زاڵی ئەرخەوانی، p بەزیووی سپی) هەڵدەگرن و لە کەمەدابەشبووندا بەپێی یاسای جیابوونەوە لێکجیادەبنەوە.",
        wizariNote: "یاسای جیابوونەوە لەسەر جووتە کرۆمۆسۆمە لێکچووەکان ڕوودەدات (ل ١٣٠)."
      },
      {
        num: 2,
        x: 269,
        y: 154,
        labelKu: "جووتە کرۆمۆسۆمی کورت (Y / y) — کرۆمۆسۆمی جیاواز",
        labelEn: "Short Homologous Pair (Y / y) on Separate Chromosomes",
        desc: "بۆهێڵی ڕەنگی تۆو (Y زەرد، y سەوز) دەکەوێتە سەر جووتە کرۆمۆسۆمێکی جیاواز لە P/p؛ ئەمە مەرجی بنەڕەتیی دابەشکردنی سەربەخۆیە.",
        wizariNote: "تەڵەی ٢٠٢١ خ٢ و ٢٠٢٤ خ١: یاسای دابەشکردنی سەربەخۆ تەنها بۆ ئەو بۆهێڵانە ڕاستە کە لەسەر کرۆمۆسۆمە جیاکانن!"
      },
      {
        num: 3,
        x: 206,
        y: 270,
        labelKu: "کەمەدابەشبوون و یاسای دابەشکردنی سەربەخۆ",
        labelEn: "Meiosis & Law of Independent Assortment",
        desc: "لە کاتی کەمەدابەشبووندا، هۆکارەکانی بۆماوە لە یەکتری جیادەبنەوە بە شێوەیەکی سەربەخۆ؛ بۆمانەوەی ڕەنگی گوڵ کاریگەری نییە لەسەر ڕەنگی تۆو.",
        wizariNote: "ئەگەر هەردوو بۆهێڵەکە لەسەر هەمان کرۆمۆسۆم بوونایە، مەندل نەیدەتوانی ئەم یاسایە بدۆزێتەوە!"
      },
      {
        num: 4,
        x: 206,
        y: 384,
        labelKu: "چوار جۆر گەمیتی یەکسان (PY, Py, pY, py)",
        labelEn: "Four Equal Haploid Gametes (25% Each)",
        desc: "تاکێکی دووڕەگ بۆ هەردوو سیفەت (PpYy) بەپێی یاسای 2^n = 2² چوار جۆر گەمیت دروست دەکات و هەر گەمیتێک تەنها ١ پیت لە هەر سیفەتێکی تێدایە (٢٥٪ هەریەکە).",
        wizariNote: "گەمیتێک ٢ پیتی هەمان سیفەتی تێدابێت (وەک PpY) نائاسایییە! (وزاری ٢٠١٧ خ١، ٢٠٢٤ خ١)."
      },
      {
        num: 5,
        x: 506,
        y: 138,
        labelKu: "بنەمای لێکدانی تاقیکاری (Testcross)",
        labelEn: "Testcross Principle (Unknown Dominant × bb)",
        desc: "جووتبوونی تاکێکی بۆماوەبابەت نادیار کە ڕووخساری زاڵی هەیە (کەروێشکی موو ڕەش B?) لەگەڵ تاکێکی یەکڕەگی بەزیوو (موو قاوەیی bb).",
        wizariNote: "هەرگیز لێکدانی تاقیکاری بۆ تاکی ڕووخسار بەزیوو (موو قاوەیی bb) ئەنجام نادرێت چونکە بۆماوەبابەتەکەی زانراوە!"
      },
      {
        num: 6,
        x: 680,
        y: 162,
        labelKu: "ئەنجامی ١: 100% زاڵ (Bb) ← باوان یەکڕەگە (BB)",
        labelEn: "Case 1: 100% Black (Bb) → Parent is Homozygous (BB)",
        desc: "ئەگەر هەموو وەچەکان موو ڕەش بوون (100% Bb)، ئەوا دڵنیا دەبینەوە کە باوانە نادیارەکە زاڵی یەکڕەگە (BB).",
        wizariNote: "لێرەدا ڕێژەی بۆماوەبابەت و ڕووخسارەبابەت هەردووکیان 1:0 (١٠٠٪)ـن."
      },
      {
        num: 7,
        x: 680,
        y: 382,
        labelKu: "ئەنجامی ٢: 50% ڕەش (Bb) : 50% قاوەیی (bb) ← باوان Bbـە",
        labelEn: "Case 2: 50% Black : 50% Brown → Parent is Heterozygous (Bb)",
        desc: "ئەگەر تەنانەت یەک بێچووش موو قاوەیی بوو (نزیکەی ١ ڕەش : ١ قاوەیی)، ئەوا باوانە نادیارەکە بەدڵنیاییەوە زاڵی دووڕەگە (Bb).",
        wizariNote: "لە Bb × bbدا ڕێژەی بۆماوەبابەت (1Bb:1bb) و ڕووخسارەبابەت (١ ڕەش:١ قاوەیی) یەکسانن (1:1)."
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 7-4: Incomplete Dominance, MN Codominance & 9:3:3:1 Dihybrid Cross
     Textbook Ref: شێوە 7-11 & 7-13 (Pages 136 & 138)
     ========================================================================== */
  {
    id: "diag-7-4",
    chapter: 7,
    figRef: "شێوە 7-11 & 7-13",
    title: "زاڵبوونی ناتەواو، هاوزاڵبوون و جووتە دووڕەگبوونی 9:3:3:1",
    subtitle: "Incomplete Dominance (Four O'Clock), MN Codominance & 4×4 Dihybrid Punnett Square",
    priority: "P0",
    testedIn: "٢٠٢١ خ١، ٢٠٢٣ خ١ و خ٢، ٢٠٢٤ خ١ و خ٢",
    examTip: "جیاوازی زێڕین: لە زاڵبوونی ناتەواودا ڕووخسارێکی مامناوەند (تێکەڵ) پەیدادەبێت وەک گوڵی پەمەیی (RW)، بەڵام لە هاوزاڵبووندا هیچ تێکەڵبوونێک نییە و هەردوو گەردی M و N پێکەوە دەردەکەون! لە RrYy × RrYyدا ٢٥٪ دووڕەگی هەردوو سیفەتن (4/16).",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d74-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#132238"/>
          <stop offset="100%" stop-color="#0b1324"/>
        </linearGradient>
        <radialGradient id="d74-red-fl" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fb7185"/>
          <stop offset="55%" stop-color="#e11d48"/>
          <stop offset="100%" stop-color="#881337"/>
        </radialGradient>
        <radialGradient id="d74-pink-fl" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fbcfe8"/>
          <stop offset="58%" stop-color="#f472b6"/>
          <stop offset="100%" stop-color="#be185d"/>
        </radialGradient>
        <radialGradient id="d74-white-fl" cx="40%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="65%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </radialGradient>
        <radialGradient id="d74-rbc" cx="38%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#f87171"/>
          <stop offset="45%" stop-color="#dc2626"/>
          <stop offset="80%" stop-color="#7f1d1d"/>
          <stop offset="100%" stop-color="#450a0a"/>
        </radialGradient>
        <radialGradient id="d74-sy" cx="32%" cy="28%" r="70%">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="48%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#b45309"/>
        </radialGradient>
        <radialGradient id="d74-sg" cx="32%" cy="28%" r="70%">
          <stop offset="0%" stop-color="#bbf7d0"/>
          <stop offset="48%" stop-color="#22c55e"/>
          <stop offset="100%" stop-color="#14532d"/>
        </radialGradient>
      </defs>

      <!-- Left-Top: Incomplete Dominance Panel -->
      <rect x="14" y="14" width="328" height="314" rx="16" fill="url(#d74-panel)" stroke="#f472b6" stroke-opacity="0.48" stroke-width="1.5"/>
      <!-- Left-Bottom: MN Codominance Panel -->
      <rect x="14" y="338" width="328" height="168" rx="16" fill="url(#d74-panel)" stroke="#ef4444" stroke-opacity="0.48" stroke-width="1.5"/>
      <!-- Right: 4x4 Dihybrid Punnett Square Panel -->
      <rect x="352" y="14" width="434" height="492" rx="16" fill="url(#d74-panel)" stroke="#facc15" stroke-opacity="0.45" stroke-width="1.5"/>

      <!-- ==================== LEFT-TOP: FOUR O'CLOCK INCOMPLETE DOMINANCE (FIG 7-11) ==================== -->
      <!-- Top Parents: RW x RW (Pink x Pink) -->
      <g transform="translate(114, 78)">
        <circle cx="0" cy="-9" r="8" fill="url(#d74-pink-fl)"/>
        <circle cx="9" cy="-2" r="8" fill="url(#d74-pink-fl)"/>
        <circle cx="5" cy="8" r="8" fill="url(#d74-pink-fl)"/>
        <circle cx="-6" cy="8" r="8" fill="url(#d74-pink-fl)"/>
        <circle cx="-9" cy="-2" r="8" fill="url(#d74-pink-fl)"/>
        <circle cx="0" cy="0" r="4.5" fill="#fde047"/>
      </g>
      <text x="178" y="84" text-anchor="middle" fill="#facc15" font-size="16" font-weight="900">×</text>
      <g transform="translate(242, 78)">
        <circle cx="0" cy="-9" r="8" fill="url(#d74-pink-fl)"/>
        <circle cx="9" cy="-2" r="8" fill="url(#d74-pink-fl)"/>
        <circle cx="5" cy="8" r="8" fill="url(#d74-pink-fl)"/>
        <circle cx="-6" cy="8" r="8" fill="url(#d74-pink-fl)"/>
        <circle cx="-9" cy="-2" r="8" fill="url(#d74-pink-fl)"/>
        <circle cx="0" cy="0" r="4.5" fill="#fde047"/>
      </g>

      <!-- 2x2 Punnett Square (RW x RW) -->
      <g transform="translate(76, 126)">
        <rect x="0" y="0" width="212" height="156" rx="10" fill="#0f172a" stroke="#475569" stroke-width="1.4"/>
        <!-- Cell 1,1: RR (Red) -->
        <rect x="6" y="6" width="97" height="70" rx="7" fill="#4c0519" stroke="#fb7185"/>
        <g transform="translate(54, 34)">
          <circle cx="0" cy="-9" r="8.5" fill="url(#d74-red-fl)"/>
          <circle cx="9" cy="-2" r="8.5" fill="url(#d74-red-fl)"/>
          <circle cx="5" cy="8" r="8.5" fill="url(#d74-red-fl)"/>
          <circle cx="-6" cy="8" r="8.5" fill="url(#d74-red-fl)"/>
          <circle cx="-9" cy="-2" r="8.5" fill="url(#d74-red-fl)"/>
          <circle cx="0" cy="0" r="4" fill="#fef08a"/>
        </g>
        <!-- Cell 1,2: RW (Pink) -->
        <rect x="109" y="6" width="97" height="70" rx="7" fill="#500724" stroke="#f472b6"/>
        <g transform="translate(157, 34)">
          <circle cx="0" cy="-9" r="8.5" fill="url(#d74-pink-fl)"/>
          <circle cx="9" cy="-2" r="8.5" fill="url(#d74-pink-fl)"/>
          <circle cx="5" cy="8" r="8.5" fill="url(#d74-pink-fl)"/>
          <circle cx="-6" cy="8" r="8.5" fill="url(#d74-pink-fl)"/>
          <circle cx="-9" cy="-2" r="8.5" fill="url(#d74-pink-fl)"/>
          <circle cx="0" cy="0" r="4" fill="#fef08a"/>
        </g>
        <!-- Cell 2,1: RW (Pink) -->
        <rect x="6" y="80" width="97" height="70" rx="7" fill="#500724" stroke="#f472b6"/>
        <g transform="translate(54, 108)">
          <circle cx="0" cy="-9" r="8.5" fill="url(#d74-pink-fl)"/>
          <circle cx="9" cy="-2" r="8.5" fill="url(#d74-pink-fl)"/>
          <circle cx="5" cy="8" r="8.5" fill="url(#d74-pink-fl)"/>
          <circle cx="-6" cy="8" r="8.5" fill="url(#d74-pink-fl)"/>
          <circle cx="-9" cy="-2" r="8.5" fill="url(#d74-pink-fl)"/>
          <circle cx="0" cy="0" r="4" fill="#fef08a"/>
        </g>
        <!-- Cell 2,2: WW (White) -->
        <rect x="109" y="80" width="97" height="70" rx="7" fill="#1e293b" stroke="#cbd5e1"/>
        <g transform="translate(157, 108)">
          <circle cx="0" cy="-9" r="8.5" fill="url(#d74-white-fl)"/>
          <circle cx="9" cy="-2" r="8.5" fill="url(#d74-white-fl)"/>
          <circle cx="5" cy="8" r="8.5" fill="url(#d74-white-fl)"/>
          <circle cx="-6" cy="8" r="8.5" fill="url(#d74-white-fl)"/>
          <circle cx="-9" cy="-2" r="8.5" fill="url(#d74-white-fl)"/>
          <circle cx="0" cy="0" r="4" fill="#fef08a"/>
        </g>
      </g>

      <!-- ==================== LEFT-BOTTOM: HUMAN M / MN / N CODOMINANCE ==================== -->
      <!-- RBC 1: Group M (L^M L^M) — Cyan triangles only -->
      <g transform="translate(76, 426)">
        <circle cx="0" cy="0" r="26" fill="url(#d74-rbc)" stroke="#fca5a5" stroke-width="1"/>
        <ellipse cx="0" cy="0" rx="13" ry="11" fill="#7f1d1d" opacity="0.72"/>
        <!-- M markers (cyan triangles) -->
        <polygon points="0,-34 -5,-25 5,-25" fill="#22d3ee"/>
        <polygon points="34,0 25,-5 25,5" fill="#22d3ee"/>
        <polygon points="0,34 -5,25 5,25" fill="#22d3ee"/>
        <polygon points="-34,0 -25,-5 -25,5" fill="#22d3ee"/>
      </g>
      <!-- RBC 2: Group MN (L^M L^N) — BOTH Cyan triangles & Gold circles! -->
      <g transform="translate(178, 426)">
        <circle cx="0" cy="0" r="36" fill="#facc15" opacity="0.12" stroke="#facc15" stroke-dasharray="4,3"/>
        <circle cx="0" cy="0" r="26" fill="url(#d74-rbc)" stroke="#fde047" stroke-width="1.3"/>
        <ellipse cx="0" cy="0" rx="13" ry="11" fill="#7f1d1d" opacity="0.72"/>
        <!-- M markers (cyan triangles) -->
        <polygon points="0,-34 -5,-25 5,-25" fill="#22d3ee"/>
        <polygon points="0,34 -5,25 5,25" fill="#22d3ee"/>
        <polygon points="-24,-24 -16,-20 -20,-14" fill="#22d3ee"/>
        <!-- N markers (gold circles) -->
        <circle cx="30" cy="0" r="4.5" fill="#facc15" stroke="#fef9c3" stroke-width="0.7"/>
        <circle cx="-30" cy="0" r="4.5" fill="#facc15" stroke="#fef9c3" stroke-width="0.7"/>
        <circle cx="21" cy="-21" r="4.5" fill="#facc15" stroke="#fef9c3" stroke-width="0.7"/>
      </g>
      <!-- RBC 3: Group N (L^N L^N) — Gold circles only -->
      <g transform="translate(280, 426)">
        <circle cx="0" cy="0" r="26" fill="url(#d74-rbc)" stroke="#fca5a5" stroke-width="1"/>
        <ellipse cx="0" cy="0" rx="13" ry="11" fill="#7f1d1d" opacity="0.72"/>
        <!-- N markers (gold circles) -->
        <circle cx="0" cy="-30" r="4.5" fill="#facc15"/>
        <circle cx="30" cy="0" r="4.5" fill="#facc15"/>
        <circle cx="0" cy="30" r="4.5" fill="#facc15"/>
        <circle cx="-30" cy="0" r="4.5" fill="#facc15"/>
      </g>

      <!-- ==================== RIGHT PANEL: 4x4 DIHYBRID PUNNETT SQUARE (RrYy x RrYy, FIG 7-13) ==================== -->
      <!-- Grid Origin: (424, 92), Cell Size: 84 x 84, 4x4 = 336 x 336 -->
      <g id="d74-dihybrid-grid">
        <!-- Row 0 (RY): RRYY, RRYy, RrYY, RrYy — ALL 4 Round Yellow -->
        <rect x="424" y="92" width="80" height="80" rx="8" fill="#422006" stroke="#facc15" stroke-width="1.3"/>
        <rect x="510" y="92" width="80" height="80" rx="8" fill="#422006" stroke="#facc15" stroke-width="1.3"/>
        <rect x="596" y="92" width="80" height="80" rx="8" fill="#422006" stroke="#facc15" stroke-width="1.3"/>
        <rect x="682" y="92" width="80" height="80" rx="8" fill="#422006" stroke="#facc15" stroke-width="1.3"/>
        <!-- Row 1 (Ry): RRYy(RY), RRyy(RG), RrYy(RY), Rryy(RG) -->
        <rect x="424" y="178" width="80" height="80" rx="8" fill="#422006" stroke="#facc15" stroke-width="1.3"/>
        <rect x="510" y="178" width="80" height="80" rx="8" fill="#052e16" stroke="#22c55e" stroke-width="1.3"/>
        <rect x="596" y="178" width="80" height="80" rx="8" fill="#422006" stroke="#facc15" stroke-width="1.3"/>
        <rect x="682" y="178" width="80" height="80" rx="8" fill="#052e16" stroke="#22c55e" stroke-width="1.3"/>
        <!-- Row 2 (rY): RrYY(RY), RrYy(RY), rrYY(WY), rrYy(WY) -->
        <rect x="424" y="264" width="80" height="80" rx="8" fill="#422006" stroke="#facc15" stroke-width="1.3"/>
        <rect x="510" y="264" width="80" height="80" rx="8" fill="#422006" stroke="#facc15" stroke-width="1.3"/>
        <rect x="596" y="264" width="80" height="80" rx="8" fill="#3b1d0a" stroke="#fb923c" stroke-width="1.3"/>
        <rect x="682" y="264" width="80" height="80" rx="8" fill="#3b1d0a" stroke="#fb923c" stroke-width="1.3"/>
        <!-- Row 3 (ry): RrYy(RY), Rryy(RG), rrYy(WY), rryy(WG) -->
        <rect x="424" y="350" width="80" height="80" rx="8" fill="#422006" stroke="#facc15" stroke-width="1.3"/>
        <rect x="510" y="350" width="80" height="80" rx="8" fill="#052e16" stroke="#22c55e" stroke-width="1.3"/>
        <rect x="596" y="350" width="80" height="80" rx="8" fill="#3b1d0a" stroke="#fb923c" stroke-width="1.3"/>
        <rect x="682" y="350" width="80" height="80" rx="8" fill="#0c2a3a" stroke="#38bdf8" stroke-width="1.6"/>

        <!-- 9 ROUND YELLOW SEEDS -->
        <g fill="url(#d74-sy)" stroke="#fef08a" stroke-width="1">
          <circle cx="464" cy="122" r="15"/><circle cx="550" cy="122" r="15"/><circle cx="636" cy="122" r="15"/><circle cx="722" cy="122" r="15"/>
          <circle cx="464" cy="208" r="15"/><circle cx="636" cy="208" r="15"/>
          <circle cx="464" cy="294" r="15"/><circle cx="550" cy="294" r="15"/>
          <circle cx="464" cy="380" r="15"/>
        </g>
        <!-- 3 ROUND GREEN SEEDS -->
        <g fill="url(#d74-sg)" stroke="#86efac" stroke-width="1">
          <circle cx="550" cy="208" r="15"/>
          <circle cx="722" cy="208" r="15"/>
          <circle cx="550" cy="380" r="15"/>
        </g>
        <!-- 3 WRINKLED YELLOW SEEDS -->
        <g fill="url(#d74-sy)" stroke="#fdba74" stroke-width="1.1">
          <path d="M623,287 C621,280 631,277 638,281 C645,278 652,284 649,291 C653,298 648,307 641,306 C635,311 625,308 624,302 C618,298 619,290 623,287 Z"/>
          <path d="M709,287 C707,280 717,277 724,281 C731,278 738,284 735,291 C739,298 734,307 727,306 C721,311 711,308 710,302 C704,298 705,290 709,287 Z"/>
          <path d="M623,373 C621,366 631,363 638,367 C645,364 652,370 649,377 C653,384 648,393 641,392 C635,397 625,394 624,388 C618,384 619,376 623,373 Z"/>
        </g>
        <!-- 1 WRINKLED GREEN SEED (rryy) -->
        <path d="M709,373 C707,366 717,363 724,367 C731,364 738,370 735,377 C739,384 734,393 727,392 C721,397 711,394 710,388 C704,384 705,376 709,373 Z" fill="url(#d74-sg)" stroke="#7dd3fc" stroke-width="1.3"/>
        <!-- Specular highlights on smooth seeds -->
        <g fill="#ffffff" opacity="0.45">
          <circle cx="459" cy="117" r="3.2"/><circle cx="545" cy="117" r="3.2"/><circle cx="631" cy="117" r="3.2"/><circle cx="717" cy="117" r="3.2"/>
          <circle cx="459" cy="203" r="3.2"/><circle cx="545" cy="203" r="3.2"/><circle cx="631" cy="203" r="3.2"/><circle cx="717" cy="203" r="3.2"/>
          <circle cx="459" cy="289" r="3.2"/><circle cx="545" cy="289" r="3.2"/>
          <circle cx="459" cy="375" r="3.2"/><circle cx="545" cy="375" r="3.2"/>
        </g>
      </g>

      <!-- Bottom Legend Chips (Right Panel) -->
      <rect x="366" y="446" width="98" height="44" rx="9" fill="#422006" stroke="#facc15"/>
      <rect x="470" y="446" width="98" height="44" rx="9" fill="#052e16" stroke="#22c55e"/>
      <rect x="574" y="446" width="98" height="44" rx="9" fill="#3b1d0a" stroke="#fb923c"/>
      <rect x="678" y="446" width="94" height="44" rx="9" fill="#0c2a3a" stroke="#38bdf8"/>

      <!-- ==================== STATIC LABELS ==================== -->
      <g class="svg-static-labels" font-family="Noto Sans Arabic, Segoe UI, sans-serif">
        <!-- Headers -->
        <rect x="28" y="22" width="300" height="26" rx="8" fill="#0f172a" stroke="#f472b6" stroke-opacity="0.5"/>
        <text x="178" y="40" text-anchor="middle" fill="#fbcfe8" font-size="11.5" font-weight="800">شێوە 7-11: زاڵبوونی ناتەواو (شەوبۆ RW × RW)</text>

        <rect x="28" y="346" width="300" height="26" rx="8" fill="#0f172a" stroke="#ef4444" stroke-opacity="0.5"/>
        <text x="178" y="364" text-anchor="middle" fill="#fecaca" font-size="11.5" font-weight="800">هاوزاڵبوون: خوێنی مرۆڤ (M، MN، N)</text>

        <rect x="366" y="22" width="406" height="26" rx="8" fill="#0f172a" stroke="#facc15" stroke-opacity="0.5"/>
        <text x="569" y="40" text-anchor="middle" fill="#fef08a" font-size="12" font-weight="800">شێوە 7-13: جووتە دووڕەگبوون (RrYy × RrYy ← 9:3:3:1)</text>

        <!-- Incomplete dominance alleles & cells -->
        <text x="130" y="120" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="900">R</text>
        <text x="234" y="120" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="900">W</text>
        <text x="64" y="168" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="900">R</text>
        <text x="64" y="242" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="900">W</text>

        <text x="130" y="194" text-anchor="middle" fill="#fecdd3" font-size="11" font-weight="900">RR (سوور)</text>
        <text x="233" y="194" text-anchor="middle" fill="#fbcfe8" font-size="11" font-weight="900">RW (پەمەیی)</text>
        <text x="130" y="268" text-anchor="middle" fill="#fbcfe8" font-size="11" font-weight="900">RW (پەمەیی)</text>
        <text x="233" y="268" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="900">WW (سپی)</text>
        <text x="178" y="308" text-anchor="middle" fill="#fbcfe8" font-size="11" font-weight="800">ڕێژە = 1 سوور : 2 پەمەیی : 1 سپی (1:2:1)</text>

        <!-- Codominance RBC labels -->
        <text x="76" y="476" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="900">کۆمەڵەی M</text>
        <text x="76" y="492" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">LᴹLᴹ (تەنها M)</text>
        <text x="178" y="476" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="900">کۆمەڵەی MN ★</text>
        <text x="178" y="492" text-anchor="middle" fill="#fef08a" font-size="10" font-weight="700">LᴹLᴺ (M + N پێکەوە)</text>
        <text x="280" y="476" text-anchor="middle" fill="#fde047" font-size="11" font-weight="900">کۆمەڵەی N</text>
        <text x="280" y="492" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">LᴺLᴺ (تەنها N)</text>

        <!-- 4x4 Gamete Headers -->
        <text x="464" y="78" text-anchor="middle" fill="#fef08a" font-size="12.5" font-weight="900">RY</text>
        <text x="550" y="78" text-anchor="middle" fill="#86efac" font-size="12.5" font-weight="900">Ry</text>
        <text x="636" y="78" text-anchor="middle" fill="#fdba74" font-size="12.5" font-weight="900">rY</text>
        <text x="722" y="78" text-anchor="middle" fill="#7dd3fc" font-size="12.5" font-weight="900">ry</text>

        <text x="394" y="138" text-anchor="middle" fill="#fef08a" font-size="12.5" font-weight="900">RY</text>
        <text x="394" y="224" text-anchor="middle" fill="#86efac" font-size="12.5" font-weight="900">Ry</text>
        <text x="394" y="310" text-anchor="middle" fill="#fdba74" font-size="12.5" font-weight="900">rY</text>
        <text x="394" y="396" text-anchor="middle" fill="#7dd3fc" font-size="12.5" font-weight="900">ry</text>

        <!-- 16 Genotypes -->
        <g font-size="11" font-weight="900" text-anchor="middle">
          <text x="464" y="162" fill="#fef9c3">RRYY</text><text x="550" y="162" fill="#fef9c3">RRYy</text><text x="636" y="162" fill="#fef9c3">RrYY</text><text x="722" y="162" fill="#fef9c3">RrYy</text>
          <text x="464" y="248" fill="#fef9c3">RRYy</text><text x="550" y="248" fill="#bbf7d0">RRyy</text><text x="636" y="248" fill="#fef9c3">RrYy</text><text x="722" y="248" fill="#bbf7d0">Rryy</text>
          <text x="464" y="334" fill="#fef9c3">RrYY</text><text x="550" y="334" fill="#fef9c3">RrYy</text><text x="636" y="334" fill="#fed7aa">rrYY</text><text x="722" y="334" fill="#fed7aa">rrYy</text>
          <text x="464" y="420" fill="#fef9c3">RrYy</text><text x="550" y="420" fill="#bbf7d0">Rryy</text><text x="636" y="420" fill="#fed7aa">rrYy</text><text x="722" y="420" fill="#bae6fd">rryy</text>
        </g>

        <!-- Legend Bar Text -->
        <text x="415" y="464" text-anchor="middle" fill="#fef08a" font-size="12" font-weight="900">9 / 16</text>
        <text x="415" y="481" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">لووس زەرد</text>
        <text x="519" y="464" text-anchor="middle" fill="#86efac" font-size="12" font-weight="900">3 / 16</text>
        <text x="519" y="481" text-anchor="middle" fill="#bbf7d0" font-size="10" font-weight="700">لووس سەوز</text>
        <text x="623" y="464" text-anchor="middle" fill="#fdba74" font-size="12" font-weight="900">3 / 16</text>
        <text x="623" y="481" text-anchor="middle" fill="#fed7aa" font-size="10" font-weight="700">چرچ زەرد</text>
        <text x="725" y="464" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="900">1 / 16</text>
        <text x="725" y="481" text-anchor="middle" fill="#bae6fd" font-size="10" font-weight="700">چرچ سەوز</text>
      </g>
    `,
    hotspots: [
      {
        num: 1,
        x: 130,
        y: 162,
        labelKu: "گوڵی سووری یەکڕەگ (RR)",
        labelEn: "Homozygous Red Four O'Clock (RR)",
        desc: "لە زاڵبوونی ناتەواودا گوڵی سوور تەنها لە باری یەکڕەگدا (RR) دەردەکەوێت و پشکی لە لێکدانی RW × RW بریتییە لە ٢٥٪ (١/٤).",
        wizariNote: "لە زاڵبوونی ناتەواودا لە هەموو لێکدانێکدا ڕێژەی ڕووخسارەبابەت و بۆماوەبابەت یەکسانن!"
      },
      {
        num: 2,
        x: 233,
        y: 162,
        labelKu: "زاڵبوونی ناتەواو: گوڵی پەمەیی (RW)",
        labelEn: "Incomplete Dominance: Pink Intermediate (RW)",
        desc: "ڕووخسارەبابەتی تاکی دووڕەگ مامناوەندە لە نێوان سوور و سپیدا چونکە هیچ ئەلیلێک زاڵبوونی تەواوی نییە (٥٠٪ لە RW × RW).",
        wizariNote: "نموونەکانی تری زاڵبوونی ناتەواو: پشیلەی کلک کورت (ل ١٣٨ پ٦) و قژی شەپۆلدار لای قەفقاسییەکان! لە RW × RR ڕێژە 1:1ـە (وزاری ٢٠٢٤ خ١)."
      },
      {
        num: 3,
        x: 233,
        y: 236,
        labelKu: "گوڵی سپیی یەکڕەگ (WW)",
        labelEn: "Homozygous White Four O'Clock (WW)",
        desc: "گوڵی سپی لە شەوبۆدا تەنها لە باری یەکڕەگدا (WW) دەردەکەوێت (٢٥٪ لە RW × RW)، بەڵام نە ئەلیلی R نە W بەتەواوی زاڵ نین.",
        wizariNote: "دەرکەوتنی گوڵی پەمەیی تەنها لە باری دووڕەگدایە، و سوور و سپی تەنها لە باری یەکڕەگدا (وزاری ٢٠٢٣ خ١ و خ٢)."
      },
      {
        num: 4,
        x: 178,
        y: 426,
        labelKu: "هاوزاڵبوون: کۆمەڵەی خوێنی MN (LᴹLᴺ)",
        labelEn: "Codominance: Human MN Blood Group RBC",
        desc: "لە کۆمەڵەی خوێنی MNـدا هەردوو ئەلیلەکە (Lᴹ و Lᴺ) بێ هیچ تێکەڵبوونێک دەردەبڕدرێن و هەردوو گەردی M و N لەسەر پەردەی خڕۆکە سوورەکە هەن.",
        wizariNote: "تەڵەی ٢٠٢٤ خ١ و خ٢: لە هاوزاڵبووندا تێکەڵبوون ڕوونادات و هیچ ئەلیلێک زاڵ یان بەزیوو نابێت (تەنها ٢ ئەلیلی هەیە!)."
      },
      {
        num: 5,
        x: 464,
        y: 122,
        labelKu: "9/16 تۆو لووسی زەرد (R_Y_)",
        labelEn: "9/16 Round & Yellow Seeds (R_Y_)",
        desc: "هەردوو ڕووخسارە زاڵەکە پێکەوە دەردەکەون لە ٩ خانەدا (1 RRYY + 2 RRYy + 2 RrYY + 4 RrYy). ئەگەری هەمان بۆماوەبابەتی باوان (RrYy) تەنها 4/16 = 25%ـە.",
        wizariNote: "جیاوازیی باو: هەمان ڕووخسارەبابەتی باوان = 9/16، بەڵام هەمان بۆماوەبابەتی باوان (RrYy) = 4/16 = 1/4!"
      },
      {
        num: 6,
        x: 550,
        y: 208,
        labelKu: "3/16 تۆو لووسی سەوز (R_yy)",
        labelEn: "3/16 Round & Green Seeds (RRyy, Rryy)",
        desc: "ڕووخسارێکی زاڵ (لووس) و ڕووخسارێکی بەزیوو (سەوز) تێکەڵ دەبنەوە لە ٣ خانەدا: 1 RRyy و 2 Rryy — بەڵگەی دابەشکردنی سەربەخۆ.",
        wizariNote: "کورتەڕێی ژمارەیی (٢٠٢١ خ١): ئەگەر کۆی گشتی ٣٢٠ ڕووەک بێت ← (3/16) × 320 = 60 ڕووەک!"
      },
      {
        num: 7,
        x: 636,
        y: 294,
        labelKu: "3/16 تۆو چرچی زەرد (rrY_)",
        labelEn: "3/16 Wrinkled & Yellow Seeds (rrYY, rrYy)",
        desc: "تۆوی چرچی بەزیوو (rr) لەگەڵ ڕەنگی زەردی زاڵ (YY یان Yy) لە ٣ خانەدا دەردەکەوێت: 1 rrYY و 2 rrYy.",
        wizariNote: "لەم ١٦ خانەیەدا ٩ بۆماوەبابەتی جیاواز و ٤ ڕووخسارەبابەتی جیاواز هەن."
      },
      {
        num: 8,
        x: 722,
        y: 380,
        labelKu: "1/16 تۆو چرچی سەوز (rryy)",
        labelEn: "1/16 Wrinkled & Green Seed (Double Recessive rryy)",
        desc: "تەنها ١ خانە لە کۆی ١٦ خانە هەردوو سیفەتەکەی بەزیووی یەکڕەگە (rryy). هەروەها کۆی تاکە یەکڕەگەکان بۆ هەردوو سیفەت (RRYY+RRyy+rrYY+rryy) = 4/16 = 25%ـە!",
        wizariNote: "دوو لێکدانە تایبەتەکەی ڕێژەی 1:1:1:1 لە وزاری ٢٠٢٣: RrYy × rryy و Rryy × rrYy!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 8-1: Griffith's 4 Mouse Panels & Hershey-Chase (35S vs 32P)
     Textbook Ref: شێوە 8-2 & 8-3 (Pages 144–145)
     ========================================================================== */
  {
    id: "diag-8-1",
    chapter: 8,
    figRef: "شێوە 8-2 & 8-3",
    title: "تاقیکردنەوەکانی گریفیس (٤ مشک) و هێرشی و چەیس (³⁵S و ³²P)",
    subtitle: "Griffith's Transformation (1928) & Hershey-Chase T2 Bacteriophage Experiment (1952)",
    priority: "P0",
    testedIn: "٢٠١٥ خ١، ٢٠٢٢ خ٢، ٢٠٢٣ بەرایی، ٢٠٢٤ خ١ و خ٢",
    examTip: "جیاوازیی هەر ٣ زانا و ٢ ئامێرەکە لەبیر مەکە: گریفیس «گۆڕان»ـی دۆزییەوە؛ ئاڤری بە DNase سەلماندی DNA بۆماوە ماددەیە لە بەکتریادا؛ هێرشی و چەیس لە ڤایرۆسدا سەلماندیان. تێکەڵکەرەوە بەرگی خۆرکە لادەبات؛ سەنتەرفیوج بەکتریا قورسەکان جیادەکاتەوە!",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d81-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#132238"/>
          <stop offset="100%" stop-color="#0b1324"/>
        </linearGradient>
        <linearGradient id="d81-card-dead" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#2c121b"/>
          <stop offset="100%" stop-color="#161426"/>
        </linearGradient>
        <linearGradient id="d81-card-live" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#0d2822"/>
          <stop offset="100%" stop-color="#111d30"/>
        </linearGradient>
        <radialGradient id="d81-cap-s" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#f0abfc"/>
          <stop offset="55%" stop-color="#9333ea"/>
          <stop offset="100%" stop-color="#581c87"/>
        </radialGradient>
        <radialGradient id="d81-mouse" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="65%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#64748b"/>
        </radialGradient>
        <linearGradient id="d81-s35" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="50%" stop-color="#f97316"/>
          <stop offset="100%" stop-color="#c2410c"/>
        </linearGradient>
        <linearGradient id="d81-p32" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f472b6"/>
          <stop offset="50%" stop-color="#ec4899"/>
          <stop offset="100%" stop-color="#9d174d"/>
        </linearGradient>
        <linearGradient id="d81-ecoli" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="50%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#0c4a6e"/>
        </linearGradient>
        <linearGradient id="d81-tube" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.35"/>
          <stop offset="30%" stop-color="#ffffff" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#475569" stop-opacity="0.35"/>
        </linearGradient>
        <filter id="d81-glow-o" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <marker id="d81-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#94a3b8"/>
        </marker>
      </defs>

      <!-- Dual Panels -->
      <rect x="14" y="14" width="382" height="492" rx="18" fill="url(#d81-panel)" stroke="#c084fc" stroke-opacity="0.45" stroke-width="1.5"/>
      <rect x="406" y="14" width="380" height="492" rx="18" fill="url(#d81-panel)" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.5"/>

      <!-- ==================== LEFT PANEL: GRIFFITH'S 4 MOUSE EXPERIMENTS (FIG 8-2) ==================== -->
      <!-- PANEL 1: Live S -> Mouse DIES -->
      <rect x="26" y="58" width="358" height="102" rx="12" fill="url(#d81-card-dead)" stroke="#ef4444" stroke-opacity="0.65" stroke-width="1.3"/>
      <!-- Live S Bacteria (encapsulated smooth cocci pair) -->
      <g transform="translate(74, 108)">
        <ellipse cx="0" cy="0" rx="28" ry="19" fill="#a855f7" fill-opacity="0.28" stroke="#e879f9" stroke-width="1.8"/>
        <circle cx="-8" cy="0" r="8" fill="url(#d81-cap-s)"/>
        <circle cx="8" cy="0" r="8" fill="url(#d81-cap-s)"/>
      </g>
      <!-- Syringe 1 -->
      <g transform="translate(132, 108)">
        <rect x="0" y="-6" width="34" height="12" rx="2" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
        <rect x="6" y="-4" width="18" height="8" fill="#c084fc"/>
        <line x1="-10" y1="0" x2="0" y2="0" stroke="#cbd5e1" stroke-width="3"/>
        <line x1="-10" y1="-6" x2="-10" y2="6" stroke="#cbd5e1" stroke-width="2.5"/>
        <line x1="34" y1="0" x2="54" y2="0" stroke="#f8fafc" stroke-width="2"/>
      </g>
      <!-- Dead Mouse 1 (upside-down with X eye) -->
      <g transform="translate(262, 118)">
        <path d="M-28,0 C-42,-8 -48,4 -42,10" fill="none" stroke="#f9a8d4" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="0" cy="0" rx="26" ry="14" fill="url(#d81-mouse)" stroke="#94a3b8"/>
        <circle cx="26" cy="4" r="10" fill="url(#d81-mouse)" stroke="#94a3b8"/>
        <circle cx="19" cy="11" r="6" fill="#fbcfe8" stroke="#94a3b8"/>
        <!-- Feet sticking up -->
        <line x1="-12" y1="-13" x2="-15" y2="-22" stroke="#f9a8d4" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="8" y1="-13" x2="11" y2="-22" stroke="#f9a8d4" stroke-width="2.4" stroke-linecap="round"/>
        <!-- X eye -->
        <path d="M27,2 L31,6 M31,2 L27,6" stroke="#ef4444" stroke-width="1.8"/>
      </g>
      <circle cx="352" cy="108" r="16" fill="#7f1d1d" stroke="#ef4444" stroke-width="1.8"/>
      <path d="M346,102 L358,114 M358,102 L346,114" stroke="#fca5a5" stroke-width="2.8" stroke-linecap="round"/>

      <!-- PANEL 2: Live R -> Mouse LIVES -->
      <rect x="26" y="168" width="358" height="102" rx="12" fill="url(#d81-card-live)" stroke="#22c55e" stroke-opacity="0.65" stroke-width="1.3"/>
      <!-- Live R Bacteria (rough unencapsulated) -->
      <g transform="translate(74, 218)">
        <polygon points="-16,-8 -6,-12 2,-6 12,-11 18,-2 13,9 3,12 -7,8 -17,11 -20,1" fill="#0891b2" stroke="#67e8f9" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="-6" cy="0" r="4" fill="#cffafe" opacity="0.65"/>
        <circle cx="7" cy="1" r="4" fill="#cffafe" opacity="0.65"/>
      </g>
      <!-- Syringe 2 -->
      <g transform="translate(132, 218)">
        <rect x="0" y="-6" width="34" height="12" rx="2" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
        <rect x="6" y="-4" width="18" height="8" fill="#22d3ee"/>
        <line x1="-10" y1="0" x2="0" y2="0" stroke="#cbd5e1" stroke-width="3"/>
        <line x1="-10" y1="-6" x2="-10" y2="6" stroke="#cbd5e1" stroke-width="2.5"/>
        <line x1="34" y1="0" x2="54" y2="0" stroke="#f8fafc" stroke-width="2"/>
      </g>
      <!-- Live Mouse 2 (upright alert) -->
      <g transform="translate(262, 224)">
        <path d="M-26,4 C-42,10 -46,-2 -38,-8" fill="none" stroke="#f9a8d4" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="0" cy="0" rx="26" ry="15" fill="url(#d81-mouse)" stroke="#94a3b8"/>
        <circle cx="25" cy="-4" r="10.5" fill="url(#d81-mouse)" stroke="#94a3b8"/>
        <circle cx="19" cy="-13" r="6.5" fill="#fbcfe8" stroke="#94a3b8"/>
        <circle cx="29" cy="-6" r="2.2" fill="#0f172a"/>
        <circle cx="35" cy="-2" r="2.2" fill="#f472b6"/>
        <line x1="-10" y1="14" x2="-12" y2="20" stroke="#f9a8d4" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="10" y1="14" x2="12" y2="20" stroke="#f9a8d4" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      <circle cx="352" cy="218" r="16" fill="#064e3b" stroke="#22c55e" stroke-width="1.8"/>
      <path d="M344,218 L350,224 L361,212" fill="none" stroke="#86efac" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- PANEL 3: Heat-Killed S -> Mouse LIVES -->
      <rect x="26" y="278" width="358" height="102" rx="12" fill="url(#d81-card-live)" stroke="#22c55e" stroke-opacity="0.65" stroke-width="1.3"/>
      <!-- Heat-Killed S (cracked capsule + orange heat flames) -->
      <g transform="translate(74, 328)">
        <ellipse cx="0" cy="0" rx="26" ry="17" fill="#a855f7" fill-opacity="0.14" stroke="#f97316" stroke-width="1.6" stroke-dasharray="4,3"/>
        <path d="M-12,-4 Q-4,-10 4,-3 Q10,4 16,-2" fill="none" stroke="#f472b6" stroke-width="2"/>
        <!-- Tiny heat waves underneath -->
        <path d="M-14,22 Q-10,16 -6,22 M-2,22 Q2,16 6,22 M10,22 Q14,16 18,22" fill="none" stroke="#fb923c" stroke-width="1.8" stroke-linecap="round"/>
      </g>
      <!-- Syringe 3 -->
      <g transform="translate(132, 328)">
        <rect x="0" y="-6" width="34" height="12" rx="2" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
        <rect x="6" y="-4" width="18" height="8" fill="#fb923c"/>
        <line x1="-10" y1="0" x2="0" y2="0" stroke="#cbd5e1" stroke-width="3"/>
        <line x1="-10" y1="-6" x2="-10" y2="6" stroke="#cbd5e1" stroke-width="2.5"/>
        <line x1="34" y1="0" x2="54" y2="0" stroke="#f8fafc" stroke-width="2"/>
      </g>
      <!-- Live Mouse 3 -->
      <g transform="translate(262, 334)">
        <path d="M-26,4 C-42,10 -46,-2 -38,-8" fill="none" stroke="#f9a8d4" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="0" cy="0" rx="26" ry="15" fill="url(#d81-mouse)" stroke="#94a3b8"/>
        <circle cx="25" cy="-4" r="10.5" fill="url(#d81-mouse)" stroke="#94a3b8"/>
        <circle cx="19" cy="-13" r="6.5" fill="#fbcfe8" stroke="#94a3b8"/>
        <circle cx="29" cy="-6" r="2.2" fill="#0f172a"/>
        <circle cx="35" cy="-2" r="2.2" fill="#f472b6"/>
        <line x1="-10" y1="14" x2="-12" y2="20" stroke="#f9a8d4" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="10" y1="14" x2="12" y2="20" stroke="#f9a8d4" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      <circle cx="352" cy="328" r="16" fill="#064e3b" stroke="#22c55e" stroke-width="1.8"/>
      <path d="M344,328 L350,334 L361,322" fill="none" stroke="#86efac" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- PANEL 4: Live R + Heat-Killed S -> TRANSFORMATION! Mouse DIES -->
      <rect x="26" y="388" width="358" height="108" rx="12" fill="url(#d81-card-dead)" stroke="#f59e0b" stroke-width="1.8"/>
      <!-- Mixture icon: R + DNA from Heat-killed S -->
      <g transform="translate(72, 434)">
        <polygon points="-24,-10 -15,-14 -7,-9 -12,1 -22,0" fill="#0891b2" stroke="#67e8f9" stroke-width="1.2"/>
        <text x="0" y="-2" text-anchor="middle" fill="#facc15" font-size="13" font-weight="900">+</text>
        <ellipse cx="18" cy="-4" rx="14" ry="10" fill="#a855f7" fill-opacity="0.16" stroke="#f97316" stroke-dasharray="3,2"/>
        <path d="M12,-4 Q18,-9 24,-4" fill="none" stroke="#f472b6" stroke-width="1.8"/>
      </g>
      <!-- Syringe 4 -->
      <g transform="translate(132, 434)">
        <rect x="0" y="-6" width="34" height="12" rx="2" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
        <rect x="6" y="-4" width="18" height="8" fill="#f59e0b"/>
        <line x1="-10" y1="0" x2="0" y2="0" stroke="#cbd5e1" stroke-width="3"/>
        <line x1="-10" y1="-6" x2="-10" y2="6" stroke="#cbd5e1" stroke-width="2.5"/>
        <line x1="34" y1="0" x2="54" y2="0" stroke="#f8fafc" stroke-width="2"/>
      </g>
      <!-- Dead Mouse 4 + Recovered Live S glowing badge -->
      <g transform="translate(262, 438)">
        <path d="M-28,0 C-42,-8 -48,4 -42,10" fill="none" stroke="#f9a8d4" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="0" cy="0" rx="26" ry="14" fill="url(#d81-mouse)" stroke="#f59e0b" stroke-width="1.3"/>
        <circle cx="26" cy="4" r="10" fill="url(#d81-mouse)" stroke="#f59e0b" stroke-width="1.3"/>
        <circle cx="19" cy="11" r="6" fill="#fbcfe8" stroke="#94a3b8"/>
        <line x1="-12" y1="-13" x2="-15" y2="-22" stroke="#f9a8d4" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="8" y1="-13" x2="11" y2="-22" stroke="#f9a8d4" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M27,2 L31,6 M31,2 L27,6" stroke="#ef4444" stroke-width="1.8"/>
      </g>
      <circle cx="352" cy="434" r="16" fill="#7f1d1d" stroke="#f59e0b" stroke-width="1.8"/>
      <path d="M346,428 L358,440 M358,428 L346,440" stroke="#fde047" stroke-width="2.8" stroke-linecap="round"/>

      <!-- ==================== RIGHT PANEL: HERSHEY & CHASE (FIG 8-3, 1952) ==================== -->
      <!-- UPPER TRACK: 35S RADIOACTIVE PROTEIN COAT -->
      <rect x="418" y="58" width="356" height="212" rx="14" fill="#17233a" stroke="#f97316" stroke-opacity="0.6" stroke-width="1.4"/>
      <!-- Step 1 (35S): T2 Phage with glowing ORANGE coat on E. coli -->
      <g transform="translate(476, 158)">
        <!-- E. coli bacterium -->
        <rect x="-38" y="16" width="76" height="36" rx="18" fill="url(#d81-ecoli)" stroke="#7dd3fc" stroke-width="1.4"/>
        <!-- Non-radioactive blue viral DNA entering -->
        <path d="M0,12 C-4,24 6,28 0,38 C-4,44 6,46 10,42" fill="none" stroke="#bae6fd" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Glowing Orange 35S T2 Phage -->
        <g filter="url(#d81-glow-o)">
          <polygon points="0,-46 16,-36 16,-16 0,-6 -16,-16 -16,-36" fill="url(#d81-s35)" stroke="#fef08a" stroke-width="1.2"/>
          <rect x="-4" y="-6" width="8" height="20" fill="#f97316" stroke="#fef08a" stroke-width="0.9"/>
          <!-- Tail fibers -->
          <path d="M-4,12 L-22,22 M-2,14 L-14,24 M4,12 L22,22 M2,14 L14,24" stroke="#fb923c" stroke-width="2" stroke-linecap="round"/>
        </g>
        <!-- Non-radioactive DNA coiled in head -->
        <path d="M-6,-32 Q0,-38 6,-30 Q0,-22 -6,-26" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
      </g>
      <line x1="528" y1="168" x2="554" y2="168" stroke="#94a3b8" stroke-width="2" marker-end="url(#d81-arr)"/>

      <!-- Step 2 (35S): Blender Shearing Empty Orange Coats -->
      <g transform="translate(596, 168)">
        <path d="M-24,-34 L24,-34 L18,28 L-18,28 Z" fill="#0f172a" stroke="#94a3b8" stroke-width="1.6"/>
        <rect x="-22" y="28" width="44" height="12" rx="4" fill="#334155" stroke="#64748b"/>
        <!-- Swirling vortex -->
        <path d="M-12,-14 C-4,-20 6,-20 12,-12 C6,-4 -6,-4 -12,4 C-4,12 8,12 12,4" fill="none" stroke="#fb923c" stroke-width="2" stroke-dasharray="4,2"/>
        <!-- Detached phage coat & bacterium -->
        <polygon points="-8,-22 -2,-26 4,-22 4,-16 -2,-12 -8,-16" fill="#f97316"/>
        <rect x="-8" y="6" width="20" height="10" rx="5" fill="#0284c7"/>
      </g>
      <line x1="634" y1="168" x2="660" y2="168" stroke="#94a3b8" stroke-width="2" marker-end="url(#d81-arr)"/>

      <!-- Step 3 (35S): Centrifuge Tube — Orange Radioactivity in LIQUID SUPERNATANT -->
      <g transform="translate(716, 162)">
        <!-- Supernatant filled with glowing orange 35S -->
        <path d="M-24,-36 L24,-36 L24,26 C24,42 12,50 0,50 C-12,50 -24,42 -24,26 Z" fill="#f97316" fill-opacity="0.48"/>
        <!-- Glowing radioactivity dots in liquid -->
        <g fill="#fef08a" filter="url(#d81-glow-o)">
          <circle cx="-10" cy="-20" r="2.6"/><circle cx="8" cy="-14" r="2.6"/><circle cx="-4" cy="-2" r="2.8"/>
          <circle cx="12" cy="8" r="2.4"/><circle cx="-12" cy="14" r="2.4"/><circle cx="2" cy="18" r="2.5"/>
        </g>
        <!-- Bottom Bacterial Pellet (NON-radioactive blue) -->
        <path d="M-22,28 C-18,44 -8,49 0,49 C8,49 18,44 22,28 Z" fill="#0369a1" stroke="#38bdf8" stroke-width="1.2"/>
        <!-- Glass tube outline -->
        <path d="M-24,-46 L-24,26 C-24,42 -12,50 0,50 C12,50 24,42 24,26 L24,-46" fill="url(#d81-tube)" stroke="#cbd5e1" stroke-width="1.8"/>
        <ellipse cx="0" cy="-46" rx="24" ry="5" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>
      </g>

      <!-- LOWER TRACK: 32P RADIOACTIVE DNA CORE -->
      <rect x="418" y="282" width="356" height="212" rx="14" fill="#17233a" stroke="#ec4899" stroke-opacity="0.7" stroke-width="1.5"/>
      <!-- Step 1 (32P): T2 Phage injecting glowing PINK 32P DNA into E. coli -->
      <g transform="translate(476, 382)">
        <!-- E. coli bacterium -->
        <rect x="-38" y="16" width="76" height="36" rx="18" fill="url(#d81-ecoli)" stroke="#f472b6" stroke-width="1.5"/>
        <!-- Glowing Pink 32P Viral DNA INJECTED INSIDE E. coli -->
        <path d="M0,10 C-6,22 8,28 0,38 C-6,44 10,46 16,38" fill="none" stroke="#f472b6" stroke-width="3.2" stroke-linecap="round" filter="url(#d81-glow-o)"/>
        <!-- Neutral Silver Protein Coat -->
        <polygon points="0,-46 16,-36 16,-16 0,-6 -16,-16 -16,-36" fill="#475569" stroke="#cbd5e1" stroke-width="1.2"/>
        <rect x="-4" y="-6" width="8" height="20" fill="#64748b" stroke="#cbd5e1" stroke-width="0.9"/>
        <path d="M-4,12 L-22,22 M-2,14 L-14,24 M4,12 L22,22 M2,14 L14,24" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
        <!-- Glowing Pink 32P DNA inside head -->
        <path d="M-6,-32 Q0,-38 6,-30 Q0,-22 -6,-26" fill="none" stroke="#f472b6" stroke-width="2.4"/>
      </g>
      <line x1="528" y1="392" x2="554" y2="392" stroke="#94a3b8" stroke-width="2" marker-end="url(#d81-arr)"/>

      <!-- Step 2 (32P): Blender Shearing Empty Silver Coats while Pink DNA stays in E. coli -->
      <g transform="translate(596, 392)">
        <path d="M-24,-34 L24,-34 L18,28 L-18,28 Z" fill="#0f172a" stroke="#94a3b8" stroke-width="1.6"/>
        <rect x="-22" y="28" width="44" height="12" rx="4" fill="#334155" stroke="#64748b"/>
        <path d="M-12,-14 C-4,-20 6,-20 12,-12 C6,-4 -6,-4 -12,4 C-4,12 8,12 12,4" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,2"/>
        <polygon points="-8,-22 -2,-26 4,-22 4,-16 -2,-12 -8,-16" fill="#64748b"/>
        <rect x="-8" y="6" width="20" height="10" rx="5" fill="#0284c7" stroke="#f472b6" stroke-width="1.2"/>
        <circle cx="2" cy="11" r="2.8" fill="#f472b6"/>
      </g>
      <line x1="634" y1="392" x2="660" y2="392" stroke="#94a3b8" stroke-width="2" marker-end="url(#d81-arr)"/>

      <!-- Step 3 (32P): Centrifuge Tube — Pink Radioactivity in BOTTOM PELLET! -->
      <g transform="translate(716, 386)">
        <!-- Clear non-radioactive liquid supernatant -->
        <path d="M-24,-36 L24,-36 L24,26 C24,42 12,50 0,50 C-12,50 -24,42 -24,26 Z" fill="#1e293b" fill-opacity="0.55"/>
        <!-- GLOWING PINK 32P BACTERIAL PELLET! -->
        <path d="M-22,26 C-18,44 -8,49 0,49 C8,49 18,44 22,26 Z" fill="url(#d81-p32)" stroke="#fbcfe8" stroke-width="1.5" filter="url(#d81-glow-o)"/>
        <circle cx="-8" cy="37" r="2.4" fill="#ffffff"/>
        <circle cx="6" cy="39" r="2.4" fill="#ffffff"/>
        <circle cx="0" cy="33" r="2.4" fill="#fef08a"/>
        <!-- Glass tube outline -->
        <path d="M-24,-46 L-24,26 C-24,42 -12,50 0,50 C12,50 24,42 24,26 L24,-46" fill="url(#d81-tube)" stroke="#cbd5e1" stroke-width="1.8"/>
        <ellipse cx="0" cy="-46" rx="24" ry="5" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>
      </g>

      <!-- ==================== STATIC LABELS ==================== -->
      <g class="svg-static-labels" font-family="Noto Sans Arabic, Segoe UI, sans-serif">
        <!-- Panel Headers -->
        <rect x="28" y="22" width="354" height="28" rx="9" fill="#0f172a" stroke="#c084fc" stroke-opacity="0.5"/>
        <text x="205" y="41" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="800">شێوە 8-2: تاقیکردنەوەکانی گریفیس (١٩٢٨)</text>

        <rect x="418" y="22" width="356" height="28" rx="9" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.5"/>
        <text x="596" y="41" text-anchor="middle" fill="#bae6fd" font-size="12" font-weight="800">شێوە 8-3: تاقیکردنەوەکانی هێرشی و چەیس (١٩٥٢)</text>

        <!-- Griffith Panel Labels -->
        <text x="112" y="75" text-anchor="middle" fill="#f5d0fe" font-size="11" font-weight="800">١) خانەکانی Sـی زیندوو (کەپسولدار)</text>
        <text x="278" y="75" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="900">مشک دەکوژرێت ✕</text>

        <text x="112" y="185" text-anchor="middle" fill="#a5f3fc" font-size="11" font-weight="800">٢) خانەکانی Rـی زیندوو (بێ کەپسول)</text>
        <text x="278" y="185" text-anchor="middle" fill="#86efac" font-size="11" font-weight="900">مشک نەکوژرا ✓</text>

        <text x="116" y="295" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="800">٣) Sـی بە گەرمی کوژراو</text>
        <text x="278" y="295" text-anchor="middle" fill="#86efac" font-size="11" font-weight="900">مشک نەکوژرا ✓</text>

        <text x="122" y="405" text-anchor="middle" fill="#fde047" font-size="11" font-weight="900">٤) Rـی زیندوو + Sـی کوژراو</text>
        <text x="282" y="405" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="900">گۆڕان ← مشک کوژرا!</text>
        <rect x="40" y="468" width="330" height="22" rx="6" fill="#451a03" stroke="#f59e0b"/>
        <text x="205" y="483" text-anchor="middle" fill="#fef08a" font-size="10.5" font-weight="800">بەکتریای Sـی زیندوو دۆزرایەوە = دیاردەی گۆڕان (Transformation)</text>

        <!-- Hershey & Chase Track 1 Labels -->
        <rect x="428" y="66" width="336" height="22" rx="6" fill="#431407" stroke="#f97316"/>
        <text x="596" y="81" text-anchor="middle" fill="#fed7aa" font-size="11" font-weight="800">تاقیکردنەوەی ١: گۆگردی تیشکاوەر ³⁵S (پرۆتین)</text>
        <text x="476" y="226" text-anchor="middle" fill="#fdba74" font-size="10" font-weight="800">بەرگی ³⁵S لە دەرەوە</text>
        <text x="596" y="226" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="800">تێکەڵکەرەوە</text>
        <text x="716" y="226" text-anchor="middle" fill="#fde047" font-size="10" font-weight="900">³⁵S لە شلەی سەرەوە</text>
        <rect x="434" y="238" width="324" height="22" rx="6" fill="#0f172a" stroke="#f97316" stroke-opacity="0.7"/>
        <text x="596" y="253" text-anchor="middle" fill="#fdba74" font-size="10.5" font-weight="800">³⁵S نەچووەتە ناو E. coli ← پرۆتین بۆماوە ماددە نییە</text>

        <!-- Hershey & Chase Track 2 Labels -->
        <rect x="428" y="290" width="336" height="22" rx="6" fill="#500724" stroke="#ec4899"/>
        <text x="596" y="305" text-anchor="middle" fill="#fbcfe8" font-size="11" font-weight="800">تاقیکردنەوەی ٢: فۆسفۆری تیشکاوەر ³²P (DNA)</text>
        <text x="476" y="450" text-anchor="middle" fill="#f9a8d4" font-size="10" font-weight="800">³²P چووە ناو E. coli</text>
        <text x="596" y="450" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="800">تێکەڵکەرەوە</text>
        <text x="716" y="450" text-anchor="middle" fill="#f472b6" font-size="10" font-weight="900">³²P لە نیشتووی خوارەوە!</text>
        <rect x="434" y="462" width="324" height="22" rx="6" fill="#0f172a" stroke="#ec4899" stroke-opacity="0.8"/>
        <text x="596" y="477" text-anchor="middle" fill="#fbcfe8" font-size="10.5" font-weight="900">³²P چووەتە ناو خانە ← DNA بۆماوە ماددەیە لە ڤایرۆسدا!</text>
      </g>
    `,
    hotspots: [
      {
        num: 1,
        x: 74,
        y: 108,
        labelKu: "بەکتریای Sـی زیندوو (توندڕەو و کەپسولدار)",
        labelEn: "Live S-strain Streptococcus pneumoniae",
        desc: "جۆری S (Smooth) بە کەپسولێکی فرەشەکرەیی دەوردراوە کە لە بەرگرییە کۆئەندامی لەش دەیپارێزێت و دەبێتە هۆی هەوکردنی سی و مردنی مشکەکە.",
        wizariNote: "کەپسولی جۆری S لە فرەشەکرەکان پێکهاتووە و مۆڵگەکانی لێوار لووسن (ل ١٤٣)."
      },
      {
        num: 2,
        x: 74,
        y: 218,
        labelKu: "بەکتریای Rـی زیندوو (بێ کەپسول و بێ زیان)",
        labelEn: "Live R-strain (Rough, Harmless)",
        desc: "جۆری R (Rough) کەپسولی نییە، بۆیە بەرگرییە کۆئەندامی مشکەکە بە ئاسانی لەناوی دەبات و مشکەکە بە زیندوویی دەمێنێتەوە.",
        wizariNote: "بۆ دۆزینەوەی کوتاوێک دژ بە هەوکردنی سی، گریفیس لە ساڵی ١٩٢٨ ئەم تاقیکردنەوەیەی ئەنجام دا."
      },
      {
        num: 3,
        x: 74,
        y: 328,
        labelKu: "بەکتریای Sـی بە گەرمی کوژراو",
        labelEn: "Heat-Killed S-strain",
        desc: "گەرمی بووە هۆی گۆڕینی پێکهاتەی ئەنزیم و پرۆتینە پێویستەکانی مانەوە لە ژیان، بۆیە بەکتریاکە مرد و مشکەکە نەکوژرا — بەڵام DNAـەکەی نەتێکشکا!",
        wizariNote: "پرسیاری ٤ ل ١٤٥: گەرمی پێکهاتەی پرۆتین و ئەنزیمەکانی بەکتریای گۆڕی."
      },
      {
        num: 4,
        x: 262,
        y: 438,
        labelKu: "دیاردەی گۆڕان (Transformation) — مردنی مشک",
        labelEn: "Bacterial Transformation (Live R + Heat-Killed S)",
        desc: "بۆماوە هۆکارێک (DNA) لە خانە مردووەکانی Sـەوە گوازرایەوە بۆ خانە زیندووەکانی R و گۆڕییان بۆ جۆری Sـی زیانبەخش کە مشکەکەی کوشت!",
        wizariNote: "دواتر ئۆزواڵد ئاڤری بە بەکارهێنانی ئەنزیمی DNase سەلماندی کە ڕەگەزی گۆڕاو DNAـیە نەک پرۆتین یان RNA (وزاری ٢٠٢٤ خ١)."
      },
      {
        num: 5,
        x: 476,
        y: 144,
        labelKu: "خۆرکەی T2 بە گۆگردی تیشکاوەر (³⁵S)",
        labelEn: "³⁵S-Labeled Bacteriophage Protein Coat",
        desc: "گۆگردی تیشکاوەر (³⁵S) بۆ جیاکردنەوەی بەرگی پرۆتینی بەکتریاخۆرکەکان بەکارهات چونکە پرۆتین گۆگردی تێدایە بەڵام DNA گۆگردی تێدا نییە.",
        wizariNote: "بەکتریاخۆرکەکان (Phages) ئەو ڤایرۆسانەن کە تووشی بەکتریای E. coli دەبن (١٩٥٢)."
      },
      {
        num: 6,
        x: 596,
        y: 168,
        labelKu: "تێکەڵکەرەوە (Blender) — لابردنی بەرگەکان",
        labelEn: "Blender Step (Shearing Viral Coats)",
        desc: "هەنگاوی دووەمی هێرشی و چەیس: بەکارهێنانی تێکەڵکەرەوە بۆ لابردنی بەرگی پرۆتینیی خۆرکەکان لەسەر ڕووی خانەی بەکتریای E. coli.",
        wizariNote: "تەڵەی ٢٠٢٢ خ٢ و ٢٠٢٣ بەرایی: تێکەڵکەرەوە بەرگ لادەبات؛ سەنتەرفیوج بەکتریا قورسەکان لە خۆرکە سووکەکان جیادەکاتەوە!"
      },
      {
        num: 7,
        x: 716,
        y: 146,
        labelKu: "ئەنجامی ³⁵S لە سەنتەرفیوج (شلەی سەرەوە)",
        labelEn: "³⁵S Radioactivity Remains in Supernatant Liquid",
        desc: "پاش سەنتەرفیوج، زۆربەی تیشکی ³⁵S لە دەرەوەی خانەی بەکتریا (شلەی سەرەوە) مایەوە ← سەلمێنرا پرۆتین بۆماوە ماددە نییە.",
        wizariNote: "ئەگەر ³²P و ³⁵S پێکەوە لەناو بەکتریا ببینرانایە، نەیاندەتوانی بزانن کامیان بۆماوە ماددەیە (ل ١٤٥ پ٥)."
      },
      {
        num: 8,
        x: 716,
        y: 424,
        labelKu: "ئەنجامی ³²P لە سەنتەرفیوج (نیشتووی بەکتریا)",
        labelEn: "³²P Radioactive DNA Enters E. coli Pellet",
        desc: "فۆسفۆری تیشکاوەر (³²P) تایبەتە بە DNA؛ تیشکەکە لەناو خانە قورسەکانی بەکتریای E. coli لە بنی لوولەکەدا بینرا ← DNA بۆماوە ماددەیە لە ڤایرۆسەکاندا!",
        wizariNote: "DNA فۆسفۆری تێدایە بەڵام پرۆتین فۆسفۆری تێدا نییە."
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 8-2: Nucleotide, Purines/Pyrimidines & DNA vs RNA + 3 RNAs
     Textbook Ref: شێوە 8-5, 8-6, 8-12, 8-13 (Pages 147–148 & 155)
     ========================================================================== */
  {
    id: "diag-8-2",
    chapter: 8,
    figRef: "شێوە 8-5, 8-6, 8-12, 8-13",
    title: "پێکهاتەی نیوکلیۆتاید، پیورین/پریمیدین و بەراوردی DNA و RNA",
    subtitle: "DNA Nucleotide & Bonds, Purines vs Pyrimidines, DNA vs RNA & the 3 RNA Types",
    priority: "P0",
    testedIn: "٢٠١٧ خ١، ٢٠٢٢ بەرایی و خ٢، ٢٠٢٣ بەرایی، ٢٠٢٤ خ١",
    examTip: "٣ تەڵەی زێڕین: (١) کۆمەڵەی فۆسفاتی (١P + ٤O) لە هەردوو DNA و RNA ناگۆڕێت! (٢) تەنها ئەدینین (A) گەردیلەی ئۆکسجینی نییە! (٣) RNA لە باری ئاساییدا بەندی هایدرۆجینی نییە چونکە تاک زنجیرەیە.",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d82-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#132238"/>
          <stop offset="100%" stop-color="#0b1324"/>
        </linearGradient>
        <radialGradient id="d82-phos" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="55%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </radialGradient>
        <linearGradient id="d82-sugar" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#67e8f9"/>
          <stop offset="55%" stop-color="#06b6d4"/>
          <stop offset="100%" stop-color="#155e75"/>
        </linearGradient>
        <linearGradient id="d82-base-a" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#60a5fa"/>
          <stop offset="100%" stop-color="#1d4ed8"/>
        </linearGradient>
        <linearGradient id="d82-base-t" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f87171"/>
          <stop offset="100%" stop-color="#b91c1c"/>
        </linearGradient>
        <linearGradient id="d82-base-g" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#c084fc"/>
          <stop offset="100%" stop-color="#7e22ce"/>
        </linearGradient>
        <linearGradient id="d82-base-c" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#4ade80"/>
          <stop offset="100%" stop-color="#15803d"/>
        </linearGradient>
        <linearGradient id="d82-base-u" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fb923c"/>
          <stop offset="100%" stop-color="#c2410c"/>
        </linearGradient>
        <linearGradient id="d82-ribo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#1e40af"/>
        </linearGradient>
      </defs>

      <!-- Three Modular Scientific Panels -->
      <!-- Top-Left: Nucleotide & Bonds (Fig 8-5) -->
      <rect x="14" y="14" width="408" height="270" rx="16" fill="url(#d82-panel)" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.5"/>
      <!-- Bottom-Left: Purines vs Pyrimidines (Fig 8-6) -->
      <rect x="14" y="294" width="408" height="212" rx="16" fill="url(#d82-panel)" stroke="#c084fc" stroke-opacity="0.45" stroke-width="1.5"/>
      <!-- Right: DNA vs RNA & 3 RNA Types (Fig 8-12 & 8-13) -->
      <rect x="432" y="14" width="354" height="492" rx="16" fill="url(#d82-panel)" stroke="#f97316" stroke-opacity="0.45" stroke-width="1.5"/>

      <!-- ==================== TOP-LEFT: ZOOMED DNA NUCLEOTIDE & BONDS (FIG 8-5) ==================== -->
      <!-- Dashed Highlight Box around Single Nucleotide (Top-Left) -->
      <rect x="38" y="64" width="212" height="94" rx="12" fill="#38bdf8" fill-opacity="0.08" stroke="#38bdf8" stroke-dasharray="5,4" stroke-width="1.4"/>

      <!-- LEFT BACKBONE: Covalent Sugar-Phosphate Backbone -->
      <!-- Covalent Bond lines (solid strong bars) -->
      <line x1="74" y1="92" x2="120" y2="122" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
      <line x1="120" y1="138" x2="74" y2="188" stroke="#facc15" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="74" y1="188" x2="120" y2="220" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
      <!-- Phosphate 1 (1P + 4O) -->
      <circle cx="74" cy="92" r="18" fill="url(#d82-phos)" stroke="#fef9c3" stroke-width="1.5"/>
      <!-- Deoxyribose Pentagon 1 -->
      <polygon points="124,104 146,120 138,146 110,146 102,120" fill="url(#d82-sugar)" stroke="#cffafe" stroke-width="1.4"/>
      <!-- Phosphate 2 -->
      <circle cx="74" cy="188" r="18" fill="url(#d82-phos)" stroke="#fef9c3" stroke-width="1.5"/>
      <!-- Deoxyribose Pentagon 2 -->
      <polygon points="124,202 146,218 138,244 110,244 102,218" fill="url(#d82-sugar)" stroke="#cffafe" stroke-width="1.4"/>

      <!-- RIGHT BACKBONE (Antiparallel) -->
      <line x1="364" y1="158" x2="318" y2="128" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
      <line x1="318" y1="224" x2="364" y2="158" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
      <line x1="364" y1="252" x2="318" y2="224" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
      <circle cx="364" cy="158" r="16" fill="url(#d82-phos)" stroke="#fef9c3" stroke-width="1.3"/>
      <circle cx="364" cy="252" r="16" fill="url(#d82-phos)" stroke="#fef9c3" stroke-width="1.3"/>
      <!-- Inverted Pentagons on Right Strand -->
      <polygon points="314,148 292,132 300,106 328,106 336,132" fill="url(#d82-sugar)" stroke="#cffafe" stroke-width="1.3"/>
      <polygon points="314,244 292,228 300,202 328,202 336,228" fill="url(#d82-sugar)" stroke="#cffafe" stroke-width="1.3"/>

      <!-- RUNG 1: ADENINE (Purine, 2-ring) == 2 H-Bonds == THYMINE (Pyrimidine, 1-ring) -->
      <line x1="146" y1="126" x2="162" y2="126" stroke="#94a3b8" stroke-width="3"/>
      <path d="M162,110 L216,110 L228,126 L216,142 L162,142 Z" fill="url(#d82-base-a)" stroke="#bfdbfe" stroke-width="1.2"/>
      <!-- 2 Hydrogen Bonds (Dashed Gold) -->
      <line x1="230" y1="119" x2="256" y2="119" stroke="#facc15" stroke-width="2.8" stroke-dasharray="4,3"/>
      <line x1="230" y1="133" x2="256" y2="133" stroke="#facc15" stroke-width="2.8" stroke-dasharray="4,3"/>
      <!-- Thymine -->
      <path d="M258,110 L294,110 L294,142 L258,142 L248,126 Z" fill="url(#d82-base-t)" stroke="#fecaca" stroke-width="1.2"/>

      <!-- RUNG 2: GUANINE (Purine, 2-ring) === 3 H-Bonds === CYTOSINE (Pyrimidine, 1-ring) -->
      <line x1="146" y1="224" x2="162" y2="224" stroke="#94a3b8" stroke-width="3"/>
      <path d="M162,208 L216,208 L228,224 L216,240 L162,240 Z" fill="url(#d82-base-g)" stroke="#e9d5ff" stroke-width="1.2"/>
      <!-- 3 Hydrogen Bonds (Dashed Cyan) -->
      <line x1="230" y1="214" x2="256" y2="214" stroke="#22d3ee" stroke-width="2.6" stroke-dasharray="4,3"/>
      <line x1="230" y1="224" x2="256" y2="224" stroke="#22d3ee" stroke-width="2.6" stroke-dasharray="4,3"/>
      <line x1="230" y1="234" x2="256" y2="234" stroke="#22d3ee" stroke-width="2.6" stroke-dasharray="4,3"/>
      <!-- Cytosine -->
      <path d="M258,208 L294,208 L294,240 L258,240 L248,224 Z" fill="url(#d82-base-c)" stroke="#bbf7d0" stroke-width="1.2"/>

      <!-- ==================== BOTTOM-LEFT: PURINES vs PYRIMIDINES (FIG 8-6) ==================== -->
      <!-- Purines Sub-box (Double Ring: A & G) -->
      <rect x="26" y="336" width="186" height="156" rx="12" fill="#17233a" stroke="#60a5fa" stroke-opacity="0.55" stroke-width="1.3"/>
      <!-- Adenine (Fused Hex + Pent, NO Oxygen!) -->
      <g transform="translate(86, 396)">
        <polygon points="-24,-10 -12,-18 2,-10 2,8 -12,16 -24,8" fill="#1d4ed8" fill-opacity="0.45" stroke="#60a5fa" stroke-width="2"/>
        <polygon points="2,-10 17,-14 25,-1 17,12 2,8" fill="#1d4ed8" fill-opacity="0.45" stroke="#60a5fa" stroke-width="2"/>
        <line x1="-12" y1="-18" x2="-12" y2="-28" stroke="#93c5fd" stroke-width="2"/>
      </g>
      <!-- Guanine (Fused Hex + Pent, WITH =O) -->
      <g transform="translate(86, 456)">
        <polygon points="-24,-10 -12,-18 2,-10 2,8 -12,16 -24,8" fill="#7e22ce" fill-opacity="0.45" stroke="#c084fc" stroke-width="2"/>
        <polygon points="2,-10 17,-14 25,-1 17,12 2,8" fill="#7e22ce" fill-opacity="0.45" stroke="#c084fc" stroke-width="2"/>
        <line x1="-14" y1="-18" x2="-14" y2="-27" stroke="#f472b6" stroke-width="1.8"/>
        <line x1="-10" y1="-18" x2="-10" y2="-27" stroke="#f472b6" stroke-width="1.8"/>
      </g>

      <!-- Pyrimidines Sub-box (Single Ring: C, T, U) -->
      <rect x="222" y="336" width="188" height="156" rx="12" fill="#17233a" stroke="#4ade80" stroke-opacity="0.55" stroke-width="1.3"/>
      <!-- Cytosine (1 ring, green) -->
      <g transform="translate(262, 396)">
        <polygon points="-14,-8 0,-16 14,-8 14,8 0,16 -14,8" fill="#15803d" fill-opacity="0.45" stroke="#4ade80" stroke-width="2"/>
      </g>
      <!-- Thymine (1 ring, red, DNA only) -->
      <g transform="translate(318, 396)">
        <polygon points="-14,-8 0,-16 14,-8 14,8 0,16 -14,8" fill="#b91c1c" fill-opacity="0.45" stroke="#f87171" stroke-width="2"/>
      </g>
      <!-- Uracil (1 ring, orange, RNA only) -->
      <g transform="translate(374, 396)">
        <polygon points="-14,-8 0,-16 14,-8 14,8 0,16 -14,8" fill="#c2410c" fill-opacity="0.45" stroke="#fb923c" stroke-width="2"/>
      </g>

      <!-- ==================== RIGHT PANEL: DNA vs RNA + 3 RNA TYPES (FIG 8-12 & 8-13) ==================== -->
      <!-- Upper-Right: DNA Double Helix vs RNA Single Strand -->
      <rect x="446" y="54" width="158" height="206" rx="12" fill="#16243d" stroke="#38bdf8" stroke-opacity="0.5"/>
      <rect x="614" y="54" width="158" height="206" rx="12" fill="#16243d" stroke="#fb923c" stroke-opacity="0.55"/>

      <!-- DNA Double Helix Ribbon (x=525) -->
      <g transform="translate(525, 166)">
        <!-- Paired rungs -->
        <line x1="-22" y1="-64" x2="22" y2="-64" stroke="#60a5fa" stroke-width="4.5"/>
        <line x1="0" y1="-64" x2="22" y2="-64" stroke="#f87171" stroke-width="4.5"/>
        <line x1="-18" y1="-40" x2="18" y2="-40" stroke="#c084fc" stroke-width="4.5"/>
        <line x1="0" y1="-40" x2="18" y2="-40" stroke="#4ade80" stroke-width="4.5"/>
        <line x1="-20" y1="8" x2="20" y2="8" stroke="#f87171" stroke-width="4.5"/>
        <line x1="0" y1="8" x2="20" y2="8" stroke="#60a5fa" stroke-width="4.5"/>
        <line x1="-22" y1="32" x2="22" y2="32" stroke="#4ade80" stroke-width="4.5"/>
        <line x1="0" y1="32" x2="22" y2="32" stroke="#c084fc" stroke-width="4.5"/>
        <line x1="-16" y1="54" x2="16" y2="54" stroke="#60a5fa" stroke-width="4.5"/>
        <line x1="0" y1="54" x2="16" y2="54" stroke="#f87171" stroke-width="4.5"/>
        <!-- Two twisting strands -->
        <path d="M-24,-74 C-24,-40 24,-24 24,0 C24,24 -24,40 -24,72" fill="none" stroke="#38bdf8" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M24,-74 C24,-40 -24,-24 -24,0 C-24,24 24,40 24,72" fill="none" stroke="#818cf8" stroke-width="6.5" stroke-linecap="round"/>
      </g>

      <!-- RNA Single Strand Ribbon (x=693) -->
      <g transform="translate(693, 166)">
        <!-- Unpaired single protruding bases (A, G, C, U!) -->
        <line x1="-14" y1="-58" x2="16" y2="-58" stroke="#60a5fa" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="-6" y1="-34" x2="24" y2="-34" stroke="#c084fc" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="4" y1="-8" x2="34" y2="-8" stroke="#fb923c" stroke-width="6" stroke-linecap="round"/>
        <line x1="2" y1="18" x2="32" y2="18" stroke="#4ade80" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="-10" y1="44" x2="20" y2="44" stroke="#fb923c" stroke-width="6" stroke-linecap="round"/>
        <!-- Single wavy orange-amber ribbon -->
        <path d="M-16,-74 C-16,-40 8,-22 8,4 C8,30 -16,44 -16,72" fill="none" stroke="#fb923c" stroke-width="7" stroke-linecap="round"/>
      </g>

      <!-- Lower-Right: 3 RNA TYPES (Fig 8-13) -->
      <rect x="446" y="272" width="326" height="222" rx="12" fill="#16243d" stroke="#22d3ee" stroke-opacity="0.45"/>
      <!-- 1. mRNA (Linear Straight Strand) -->
      <g transform="translate(466, 330)">
        <line x1="0" y1="0" x2="148" y2="0" stroke="#fb923c" stroke-width="5" stroke-linecap="round"/>
        <line x1="16" y1="0" x2="16" y2="14" stroke="#60a5fa" stroke-width="3.5"/>
        <line x1="30" y1="0" x2="30" y2="14" stroke="#fb923c" stroke-width="3.5"/>
        <line x1="44" y1="0" x2="44" y2="14" stroke="#c084fc" stroke-width="3.5"/>
        <line x1="72" y1="0" x2="72" y2="14" stroke="#4ade80" stroke-width="3.5"/>
        <line x1="86" y1="0" x2="86" y2="14" stroke="#4ade80" stroke-width="3.5"/>
        <line x1="100" y1="0" x2="100" y2="14" stroke="#fb923c" stroke-width="3.5"/>
        <line x1="126" y1="0" x2="126" y2="14" stroke="#c084fc" stroke-width="3.5"/>
        <line x1="140" y1="0" x2="140" y2="14" stroke="#60a5fa" stroke-width="3.5"/>
      </g>
      <!-- 2. rRNA (Globular inside Ribosome) -->
      <g transform="translate(534, 428)">
        <!-- Ribosome Large & Small Subunits -->
        <path d="M-46,4 C-46,-32 46,-32 46,4 Z" fill="url(#d82-ribo)" stroke="#7dd3fc" stroke-width="1.3"/>
        <ellipse cx="0" cy="18" rx="38" ry="14" fill="#1e3a8a" stroke="#7dd3fc" stroke-width="1.2"/>
        <!-- Folded rRNA coil inside -->
        <path d="M-24,-6 C-16,-22 0,-2 8,-18 C16,-24 26,-8 18,0" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
      </g>
      <!-- 3. tRNA (Cloverleaf / Folded Hairpin with Amino Acid & 3-nt Anticodon) -->
      <g transform="translate(696, 412)">
        <!-- Amino Acid Sphere on top -->
        <circle cx="0" cy="-46" r="12" fill="#22c55e" stroke="#bbf7d0" stroke-width="1.4"/>
        <!-- tRNA Cloverleaf Stem & 3 Loops -->
        <path d="M-5,-34 L-5,-12 C-24,-18 -34,-6 -26,6 C-20,14 -8,8 -8,18 C-14,30 -12,42 0,44 C12,42 14,30 8,18 C8,8 20,14 26,6 C34,-6 24,-18 5,-12 L5,-34" fill="none" stroke="#c084fc" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- 3 Exposed Anticodon Bases at bottom -->
        <line x1="-8" y1="43" x2="-8" y2="55" stroke="#fb923c" stroke-width="4" stroke-linecap="round"/>
        <line x1="0" y1="44" x2="0" y2="56" stroke="#60a5fa" stroke-width="4" stroke-linecap="round"/>
        <line x1="8" y1="43" x2="8" y2="55" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/>
      </g>

      <!-- ==================== STATIC LABELS ==================== -->
      <g class="svg-static-labels" font-family="Noto Sans Arabic, Segoe UI, sans-serif">
        <!-- Headers -->
        <rect x="26" y="22" width="384" height="26" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.5"/>
        <text x="218" y="40" text-anchor="middle" fill="#bae6fd" font-size="12" font-weight="800">شێوە 8-5: پێکهاتەی نیوکلیۆتاید و بەندەکانی DNA</text>

        <rect x="26" y="302" width="384" height="26" rx="8" fill="#0f172a" stroke="#c084fc" stroke-opacity="0.5"/>
        <text x="218" y="320" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="800">شێوە 8-6: پیورین (٢ ئەڵقە) بەرامبەر پریمیدین (١ ئەڵقە)</text>

        <rect x="446" y="22" width="326" height="26" rx="8" fill="#0f172a" stroke="#fb923c" stroke-opacity="0.5"/>
        <text x="609" y="40" text-anchor="middle" fill="#fed7aa" font-size="11.5" font-weight="800">شێوە 8-12 &amp; 8-13: بەراوردی DNA/RNA و ٣ جۆری RNA</text>

        <!-- Nucleotide Letters -->
        <text x="74" y="96" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="900">P</text>
        <text x="74" y="192" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="900">P</text>
        <text x="364" y="162" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="900">P</text>
        <text x="364" y="256" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="900">P</text>
        <text x="124" y="131" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="900">D</text>
        <text x="124" y="229" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="900">D</text>
        <text x="192" y="131" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="900">A</text>
        <text x="275" y="131" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="900">T</text>
        <text x="192" y="229" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="900">G</text>
        <text x="275" y="229" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="900">C</text>

        <text x="243" y="106" text-anchor="middle" fill="#fde047" font-size="10" font-weight="900">٢ بەند</text>
        <text x="243" y="204" text-anchor="middle" fill="#67e8f9" font-size="10" font-weight="900">٣ بەند</text>
        <text x="58" y="156" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="800">هاوبەش</text>
        <text x="218" y="274" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-weight="700">نیوکلیۆتاید = فۆسفات (1P+4O) + ڕایبۆزی کەم ئۆکسجین + تفت</text>

        <!-- Purines / Pyrimidines Labels -->
        <text x="119" y="355" text-anchor="middle" fill="#93c5fd" font-size="11.5" font-weight="900">پیورینەکان (٢ ئەڵقە)</text>
        <text x="164" y="394" text-anchor="middle" fill="#bfdbfe" font-size="11" font-weight="800">ئەدینین (A)</text>
        <text x="164" y="409" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="800">بێ ئۆکسجین!</text>
        <text x="164" y="454" text-anchor="middle" fill="#e9d5ff" font-size="11" font-weight="800">گوانین (G)</text>
        <text x="164" y="469" text-anchor="middle" fill="#f9a8d4" font-size="9.5" font-weight="700">ئۆکسجینی هەیە</text>

        <text x="316" y="355" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="900">پریمیدینەکان (١ ئەڵقە)</text>
        <text x="262" y="430" text-anchor="middle" fill="#86efac" font-size="11" font-weight="900">C</text>
        <text x="318" y="430" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="900">T</text>
        <text x="374" y="430" text-anchor="middle" fill="#fdba74" font-size="11" font-weight="900">U</text>
        <text x="262" y="446" text-anchor="middle" fill="#94a3b8" font-size="9">DNA+RNA</text>
        <text x="318" y="446" text-anchor="middle" fill="#fca5a5" font-size="9">تەنها DNA</text>
        <text x="374" y="446" text-anchor="middle" fill="#fdba74" font-size="9">تەنها RNA</text>
        <text x="316" y="480" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">پانی جێگیر = ١ پیورین + ١ پریمیدین</text>

        <!-- DNA vs RNA Labels -->
        <text x="525" y="75" text-anchor="middle" fill="#7dd3fc" font-size="12.5" font-weight="900">DNA (٢ زنجیرە)</text>
        <text x="525" y="252" text-anchor="middle" fill="#bae6fd" font-size="10" font-weight="700">کەم ئۆکسجین • A,G,C,T</text>
        <text x="693" y="75" text-anchor="middle" fill="#fdba74" font-size="12.5" font-weight="900">RNA (١ زنجیرە)</text>
        <text x="693" y="252" text-anchor="middle" fill="#fed7aa" font-size="10" font-weight="700">ڕایبۆز (+O) • A,G,C,U</text>
        <text x="736" y="162" text-anchor="middle" fill="#fb923c" font-size="11" font-weight="900">U</text>

        <!-- 3 RNA Types Labels -->
        <text x="609" y="293" text-anchor="middle" fill="#67e8f9" font-size="11.5" font-weight="900">سێ جۆرە سەرەکییەکەی RNA</text>
        <text x="540" y="318" text-anchor="middle" fill="#fed7aa" font-size="11" font-weight="800">١) mRNA (ڕاست و هەڵگری کۆدۆن)</text>
        <text x="534" y="476" text-anchor="middle" fill="#93c5fd" font-size="10.5" font-weight="800">٢) rRNA (بەشێک لە ڕایبۆسۆم)</text>
        <text x="696" y="352" text-anchor="middle" fill="#86efac" font-size="10" font-weight="800">ترشی ئەمینی</text>
        <text x="696" y="484" text-anchor="middle" fill="#e9d5ff" font-size="10.5" font-weight="800">٣) tRNA (دژەکۆدۆن: UAC)</text>
      </g>
    `,
    hotspots: [
      {
        num: 1,
        x: 74,
        y: 92,
        labelKu: "کۆمەڵەی فۆسفاتی (1 فۆسفۆر + 4 ئۆکسجین)",
        labelEn: "Phosphate Group (PO₄ — 1P + 4O)",
        desc: "لە ١ گەردیلە فۆسفۆر بەستراو بە ٤ گەردیلە ئۆکسجین پێکدێت و لە هەموو نیوکلیۆتایدێکی DNA و RNAـدا چوونیەکە و ناگۆڕێت.",
        wizariNote: "تەڵەی ٢٠٢٢ بەرایی و خ٢: کۆمەڵەی فۆسفاتی لە نێوان DNA و RNA ناگۆڕێت (هەمیشە ٤ ئۆکسجینە)!"
      },
      {
        num: 2,
        x: 124,
        y: 126,
        labelKu: "شەکری ڕایبۆزی کەم ئۆکسجین (Deoxyribose)",
        labelEn: "5-Carbon Deoxyribose Sugar (C₅H₁₀O₄)",
        desc: "شەکرێکی پێنج کاربۆنییە لە DNAـدا کە گەردیلەیەک ئۆکسجینی کەمترە لە شەکری ڕایبۆزی RNA؛ ناوی DNA لەم شەکرەوە هاتووە.",
        wizariNote: "تەڵەی ٢٠١٧ خ١ و ٢٠٢٣ خ١: نیوکلیۆتایدی «ئەدینین + ڕایبۆز + P» لە DNAـدا نییە!"
      },
      {
        num: 3,
        x: 96,
        y: 162,
        labelKu: "هاوبەشە بەند (پەیکەری شەکر – فۆسفاتی)",
        labelEn: "Covalent Bond (Sugar-Phosphate Backbone)",
        desc: "بەندێکی بەهێزە لە هەردوو تەنیشتەکانی پەیژەی DNA، شەکری نیوکلیۆتایدێک بە فۆسفاتی نیوکلیۆتایدە هاوسێکەی دەبەستێت و لە دووهێندبووندا هەڵناوەشێتەوە.",
        wizariNote: "هاوبەشە بەند ڕیزبەندیی نیوکلیۆتایدەکان بە جێگیری دەهێڵێتەوە و لە هەردوو DNA و RNA هەیە."
      },
      {
        num: 4,
        x: 243,
        y: 126,
        labelKu: "بەندە هایدرۆجینییەکان (A=T دوو بەند، G≡C سێ بەند)",
        labelEn: "Hydrogen Bonds (2 in A=T, 3 in G≡C)",
        desc: "بەندە لاوازەکانی ناوەندی پەیژەی DNAـن کە دوو تفتە تەواوکارەکە پێکەوە دەبەستن و لە دووهێندبوون و لەبەرگرتنەوەدا هەڵدەوەشێنەوە.",
        wizariNote: "یاسای ژماردنی بەندە هایدرۆجینییەکان = (2 × جووتی A-T) + (3 × جووتی C-G)."
      },
      {
        num: 5,
        x: 92,
        y: 416,
        labelKu: "پیورینەکان (دوو ئەڵقەیی: ئەدینین A و گوانین G)",
        labelEn: "Purines (Double-Ring Bases: A & G)",
        desc: "تفتە نایترۆجینییە دوو ئەڵقەیییەکانن و لە هەردوو DNA و RNAـدا هەن. بەپێی یاسای شارگاف لە دوو زنجیرەی DNAـدا ٪پیورین = ٪پریمیدین = ٥٠٪ (ڕێژەی 1:1).",
        wizariNote: "وردەکاری شێوەی ٨-٦ (ل ١٤٨): ئەدینین (A) تاکە تفتە گەردیلەی ئۆکسجینی تێدا نییە!"
      },
      {
        num: 6,
        x: 318,
        y: 400,
        labelKu: "پریمیدینەکان (تاک ئەڵقەیی: C، T و U)",
        labelEn: "Pyrimidines (Single-Ring Bases: C, T & U)",
        desc: "تفتە تاک ئەڵقەیییەکانن: سایتۆسین (C) لە DNA و RNA، ثایمین (T) تەنها لە DNA، یۆراسیل (U) تەنها لە RNA. جووتبوونی ١ پیورین + ١ پریمیدین پانیی DNA جێگیر دەکات.",
        wizariNote: "ئەگەر لە یەک زنجیرەدا ٣٥٪ پیورین هەبێت، لە زنجیرە بەرامبەرەکەیدا ٦٥٪ پیورین هەیە (وزاری ٢٠١٧ خ٢)!"
      },
      {
        num: 7,
        x: 693,
        y: 162,
        labelKu: "چوار جیاوازییەکەی RNA بەرامبەر DNA",
        labelEn: "RNA vs DNA (4 Structural Differences)",
        desc: "RNA شەکری ڕایبۆزی هەیە (١ ئۆکسجین زیاتر)، یۆراسیل (U)ـی هەیە لە جیاتی ثایمین (T)، ئاسایی تاک زنجیرەیە، و زۆر کورتترە (نزیکەی ١ بۆهێڵ).",
        wizariNote: "تەڵەی ٢٠٢٣ بەرایی: RNA لە باری ئاساییدا بەندی هایدرۆجینی تێدا نییە (تەنها لە ناوچە چەماوەکانی تردا)!"
      },
      {
        num: 8,
        x: 534,
        y: 382,
        labelKu: "جۆرەکانی mRNA (نێردراو) و rRNA (ڕایبۆسۆمی)",
        labelEn: "mRNA (Linear Codon Carrier) & rRNA (Ribosome Core)",
        desc: "mRNA زنجیرەیەکی ڕاستە و نامەی بۆماوەیی لە ناووکەوە دەگوازێتەوە بۆ سایتۆسۆڵ؛ rRNA شێوەی گۆیییە و لەگەڵ پرۆتینەکاندا ئەندامۆچکەی ڕایبۆسۆم پێکدەهێنێت.",
        wizariNote: "هەرسێ جۆرەکەی RNA بە کرداری لەبەرگرتنەوە لە DNA دروست دەبن و هەرسێکیان بەشداری وەرگێڕان دەکەن!"
      },
      {
        num: 9,
        x: 696,
        y: 416,
        labelKu: "RNAـی گوێزەرەوە (tRNA — ترشی ئەمینی + دژە کۆدۆن)",
        labelEn: "Transfer RNA (tRNA with Amino Acid & Anticodon)",
        desc: "تاک زنجیرەیەکی چەماوەیە کە لە لایەک ترشی ئەمینیی دیاریکراو دەگوازێتەوە و لە لایەکەی تر ٣ نیوکلیۆتایدی دژە کۆدۆن (Anticodon) هەڵدەگرێت بۆ جووتبوون لەگەڵ کۆدۆنی mRNA.",
        wizariNote: "٦١ جۆر دژە کۆدۆنی tRNA هەن بەرامبەر ٦١ کۆدۆنی ترشە ئەمینییەکان (٣ وەستانە کۆدۆن tRNAـیان نییە)."
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 8-3: DNA Replication Fork & UV Thymine Dimer Kink
     Textbook Ref: شێوە 8-9 & خوێندنەوەی زانستی UV (Pages 151 & 153)
     ========================================================================== */
  {
    id: "diag-8-3",
    chapter: 8,
    figRef: "شێوە 8-9 + UV",
    title: "دووڕێیانی دووهێندبوونی DNA و گرێی دوو ثایمینی تیشکی UV",
    subtitle: "DNA Replication Fork (Helicase, 2 Polymerases, Ligase) & UV Thymine-Thymine Dimer",
    priority: "P0",
    testedIn: "٢٠١٩ خ٢، ٢٠٢٢ خ٢، ٢٠٢٣ خ١، ٢٠٢٤ خ١ و خ٢",
    examTip: "٣ تەڵەی زێڕینی وزاری ٢٠٢٣–٢٠٢٤: (١) لە دووهێندبووندا هەردوو زنجیرەکەی DNA بەتەواوی جیادەبنەوە نەک بەشێک! (٢) ٢ ئەنزیمی پەڵمەرەی DNA لە هەر دووڕێیانێکدا هەن؛ بەستەری DNA تەنها کەلێنەکان دەبەستێت! (٣) ئەنزیمی فۆتۆلایز بە ڕۆشنایی چالاک دەبێت و لە چاکسازیی ڕیشەکێشان کاراترە.",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d83-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#132238"/>
          <stop offset="100%" stop-color="#0b1324"/>
        </linearGradient>
        <linearGradient id="d83-uv-panel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#221338"/>
          <stop offset="50%" stop-color="#1a1834"/>
          <stop offset="100%" stop-color="#132238"/>
        </linearGradient>
        <linearGradient id="d83-parent" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#60a5fa"/>
          <stop offset="50%" stop-color="#2563eb"/>
          <stop offset="100%" stop-color="#1d4ed8"/>
        </linearGradient>
        <linearGradient id="d83-new" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#4ade80"/>
          <stop offset="50%" stop-color="#10b981"/>
          <stop offset="100%" stop-color="#059669"/>
        </linearGradient>
        <radialGradient id="d83-heli" cx="38%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#67e8f9"/>
          <stop offset="55%" stop-color="#06b6d4"/>
          <stop offset="100%" stop-color="#0e7490"/>
        </radialGradient>
        <radialGradient id="d83-poly" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="55%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </radialGradient>
        <radialGradient id="d83-lig" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stop-color="#f0abfc"/>
          <stop offset="55%" stop-color="#a855f7"/>
          <stop offset="100%" stop-color="#6b21a8"/>
        </radialGradient>
        <filter id="d83-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="3.5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <marker id="d83-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#22d3ee"/>
        </marker>
        <marker id="d83-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#4ade80"/>
        </marker>
        <marker id="d83-arr-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#e879f9"/>
        </marker>
      </defs>

      <!-- Upper Main Panel: Replication Fork (Fig 8-9) -->
      <rect x="14" y="14" width="772" height="346" rx="18" fill="url(#d83-panel)" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.5"/>
      <!-- Lower Inset Panel: UV Thymine Dimer (Page 153) -->
      <rect x="14" y="370" width="772" height="136" rx="18" fill="url(#d83-uv-panel)" stroke="#c084fc" stroke-opacity="0.6" stroke-width="1.5"/>

      <!-- ==================== UPPER MAIN: Y-SHAPED REPLICATION FORK ==================== -->
      <!-- 1. Intact Parent Double Helix on Left (x: 34..274, centered y=194) -->
      <g id="d83-parent-helix">
        <!-- Base-pair rungs inside parent helix -->
        <g stroke-width="3.6" stroke-linecap="round">
          <line x1="60" y1="176" x2="60" y2="212" stroke="#f87171"/>
          <line x1="84" y1="168" x2="84" y2="220" stroke="#4ade80"/>
          <line x1="108" y1="178" x2="108" y2="210" stroke="#c084fc"/>
          <line x1="156" y1="176" x2="156" y2="212" stroke="#60a5fa"/>
          <line x1="180" y1="168" x2="180" y2="220" stroke="#facc15"/>
          <line x1="204" y1="178" x2="204" y2="210" stroke="#4ade80"/>
          <line x1="246" y1="176" x2="246" y2="212" stroke="#f87171"/>
        </g>
        <!-- Parent Strand Top-to-Upper-Fork (Royal Blue) -->
        <path d="M36,194 C64,154 104,154 132,194 C160,234 200,234 228,194 C244,174 264,172 288,166 C348,148 398,104 494,104 L736,104" fill="none" stroke="url(#d83-parent)" stroke-width="8" stroke-linecap="round"/>
        <!-- Parent Strand Bottom-to-Lower-Fork (Royal Blue) -->
        <path d="M36,194 C64,234 104,234 132,194 C160,154 200,154 228,194 C244,214 264,216 288,222 C348,240 398,292 494,292 L736,292" fill="none" stroke="url(#d83-parent)" stroke-width="8" stroke-linecap="round"/>
      </g>

      <!-- Broken Hydrogen Bonds being unzipped right behind Helicase -->
      <g stroke="#facc15" stroke-width="2" stroke-dasharray="3,3" opacity="0.85">
        <line x1="312" y1="164" x2="312" y2="224"/>
        <line x1="334" y1="156" x2="334" y2="232"/>
      </g>

      <!-- 2. HELICASE ENZYME (Unzipping the Y-Fork at x=284, y=194) -->
      <g transform="translate(284, 194)" filter="url(#d83-glow)">
        <polygon points="-28,0 -10,-28 24,-22 30,0 24,22 -10,28" fill="url(#d83-heli)" stroke="#cffafe" stroke-width="1.8"/>
        <circle cx="-4" cy="0" r="8" fill="#083344" stroke="#67e8f9" stroke-width="1.4"/>
      </g>
      <!-- Unwinding direction arrow (leftward into helix) -->
      <line x1="252" y1="194" x2="206" y2="194" stroke="#22d3ee" stroke-width="3" marker-end="url(#d83-arr-c)"/>

      <!-- 3. UPPER BRANCH: CONTINUOUS NEW STRAND (Leading, toward fork) -->
      <!-- Base-pair teeth between Upper Parent (y=104) and Upper New (y=136) -->
      <g stroke="#94a3b8" stroke-width="3" stroke-linecap="round">
        <line x1="478" y1="108" x2="478" y2="132"/><line x1="504" y1="108" x2="504" y2="132"/>
        <line x1="530" y1="108" x2="530" y2="132"/><line x1="556" y1="108" x2="556" y2="132"/>
        <line x1="582" y1="108" x2="582" y2="132"/><line x1="608" y1="108" x2="608" y2="132"/>
        <line x1="634" y1="108" x2="634" y2="132"/><line x1="660" y1="108" x2="660" y2="132"/>
        <line x1="686" y1="108" x2="686" y2="132"/><line x1="712" y1="108" x2="712" y2="132"/>
      </g>
      <!-- Continuous New Emerald Strand (NO gaps!) -->
      <path d="M736,136 L444,136 C418,136 392,146 376,154" fill="none" stroke="url(#d83-new)" stroke-width="7.5" stroke-linecap="round"/>
      <!-- Direction Arrow: Toward Fork (Leftward) -->
      <line x1="576" y1="154" x2="498" y2="154" stroke="#4ade80" stroke-width="2.6" marker-end="url(#d83-arr-g)"/>

      <!-- DNA Polymerase #1 (Clamped on Upper Strand at x=448, y=126) -->
      <g transform="translate(448, 126)" filter="url(#d83-glow)">
        <ellipse cx="0" cy="0" rx="34" ry="24" fill="url(#d83-poly)" fill-opacity="0.92" stroke="#fef9c3" stroke-width="1.6"/>
        <ellipse cx="-6" cy="-4" rx="14" ry="8" fill="#78350f" opacity="0.35"/>
      </g>
      <!-- Free Incoming Nucleotides floating into Polymerase #1 -->
      <g transform="translate(388, 178)">
        <rect x="0" y="0" width="16" height="9" rx="3" fill="#4ade80" stroke="#bbf7d0"/>
        <rect x="24" y="-8" width="16" height="9" rx="3" fill="#60a5fa" stroke="#bfdbfe"/>
        <rect x="12" y="14" width="16" height="9" rx="3" fill="#f87171" stroke="#fecaca"/>
      </g>

      <!-- Proofreading Badge above Upper Branch -->
      <g transform="translate(612, 76)">
        <rect x="-78" y="-16" width="156" height="28" rx="14" fill="#064e3b" stroke="#34d399" stroke-width="1.3"/>
      </g>

      <!-- 4. LOWER BRANCH: OPPOSITE-DIRECTION NEW STRAND WITH GAPS + DNA LIGASE -->
      <!-- Base-pair teeth between Lower Parent (y=292) and Lower New Fragments (y=260) -->
      <g stroke="#94a3b8" stroke-width="3" stroke-linecap="round">
        <line x1="414" y1="264" x2="414" y2="288"/><line x1="440" y1="264" x2="440" y2="288"/>
        <line x1="466" y1="264" x2="466" y2="288"/><line x1="492" y1="264" x2="492" y2="288"/>
        <line x1="538" y1="264" x2="538" y2="288"/><line x1="564" y1="264" x2="564" y2="288"/>
        <line x1="590" y1="264" x2="590" y2="288"/>
        <line x1="642" y1="264" x2="642" y2="288"/><line x1="668" y1="264" x2="668" y2="288"/>
        <line x1="694" y1="264" x2="694" y2="288"/><line x1="720" y1="264" x2="720" y2="288"/>
      </g>
      <!-- Discontinuous New Emerald Segments WITH VISIBLE GAPS! -->
      <line x1="398" y1="260" x2="504" y2="260" stroke="url(#d83-new)" stroke-width="7.5" stroke-linecap="round"/>
      <!-- Gap 1 highlight between 504 and 526 -->
      <circle cx="515" cy="260" r="6" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="2,2"/>
      <line x1="526" y1="260" x2="604" y2="260" stroke="url(#d83-new)" stroke-width="7.5" stroke-linecap="round"/>
      <!-- Gap 2 being sealed by DNA Ligase at x=618! -->
      <line x1="630" y1="260" x2="736" y2="260" stroke="url(#d83-new)" stroke-width="7.5" stroke-linecap="round"/>
      <!-- Direction Arrow: Away from Fork (Rightward) -->
      <line x1="484" y1="240" x2="562" y2="240" stroke="#4ade80" stroke-width="2.6" marker-end="url(#d83-arr-g)"/>

      <!-- DNA Polymerase #2 (Clamped on Lower Strand at x=448, y=274) -->
      <g transform="translate(448, 274)" filter="url(#d83-glow)">
        <ellipse cx="0" cy="0" rx="34" ry="24" fill="url(#d83-poly)" fill-opacity="0.92" stroke="#fef9c3" stroke-width="1.6"/>
        <ellipse cx="-6" cy="4" rx="14" ry="8" fill="#78350f" opacity="0.35"/>
      </g>

      <!-- DNA LIGASE ENZYME sealing Gap 2 at (618, 268) -->
      <g transform="translate(618, 268)" filter="url(#d83-glow)">
        <rect x="-24" y="-22" width="48" height="44" rx="16" fill="url(#d83-lig)" stroke="#f5d0fe" stroke-width="1.6"/>
        <path d="M-8,0 L8,0 M0,-8 L0,8" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
      </g>

      <!-- Semi-Conservative Right Bracket -->
      <path d="M746,96 L760,96 L760,300 L746,300" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linecap="round"/>

      <!-- ==================== LOWER INSET: UV RADIATION & THYMINE-THYMINE DIMER ==================== -->
      <!-- Glowing UV Sun Rays (Left) -->
      <g transform="translate(86, 438)">
        <circle cx="-18" cy="-16" r="24" fill="#a855f7" fill-opacity="0.22" stroke="#e879f9" stroke-width="1.8"/>
        <circle cx="-18" cy="-16" r="13" fill="#fde047"/>
        <!-- Wavy UV Rays striking DNA -->
        <path d="M10,-16 Q26,-26 42,-14 Q58,-4 76,-12" fill="none" stroke="#e879f9" stroke-width="2.6" marker-end="url(#d83-arr-v)"/>
        <path d="M8,2 Q26,-6 44,6 Q60,16 78,8" fill="none" stroke="#c084fc" stroke-width="2.6" marker-end="url(#d83-arr-v)"/>
      </g>

      <!-- Kinked DNA Strand with Covalent T=T Dimer (Center) -->
      <g transform="translate(364, 444)">
        <!-- Bottom intact strand -->
        <line x1="-156" y1="26" x2="156" y2="26" stroke="#3b82f6" stroke-width="6.5" stroke-linecap="round"/>
        <!-- Top strand BUCKLED UPWARD into a Kink at T=T! -->
        <path d="M-156,-14 L-62,-14 C-38,-14 -24,-34 0,-34 C24,-34 38,-14 62,-14 L156,-14" fill="none" stroke="#3b82f6" stroke-width="6.5" stroke-linecap="round"/>
        <!-- Normal flanking pairs (C-G, G-C) -->
        <rect x="-126" y="-11" width="16" height="17" rx="3" fill="#4ade80"/>
        <rect x="-126" y="7" width="16" height="16" rx="3" fill="#c084fc"/>
        <rect x="-92" y="-11" width="16" height="17" rx="3" fill="#c084fc"/>
        <rect x="-92" y="7" width="16" height="16" rx="3" fill="#4ade80"/>
        <rect x="78" y="-11" width="16" height="17" rx="3" fill="#4ade80"/>
        <rect x="78" y="7" width="16" height="16" rx="3" fill="#c084fc"/>
        <rect x="112" y="-11" width="16" height="17" rx="3" fill="#60a5fa"/>
        <rect x="112" y="7" width="16" height="16" rx="3" fill="#f87171"/>
        <!-- Unpaired opposite Adenines on bottom -->
        <rect x="-32" y="8" width="22" height="15" rx="3" fill="#60a5fa" stroke="#bfdbfe"/>
        <rect x="10" y="8" width="22" height="15" rx="3" fill="#60a5fa" stroke="#bfdbfe"/>
        <!-- THYMINE-THYMINE COVALENT DIMER KINK! -->
        <g filter="url(#d83-glow)">
          <rect x="-34" y="-30" width="24" height="22" rx="4" fill="#ef4444" stroke="#fef08a" stroke-width="1.5"/>
          <rect x="10" y="-30" width="24" height="22" rx="4" fill="#ef4444" stroke="#fef08a" stroke-width="1.5"/>
          <!-- Abnormal covalent double link between adjacent Ts -->
          <line x1="-10" y1="-23" x2="10" y2="-23" stroke="#facc15" stroke-width="3.2"/>
          <line x1="-10" y1="-15" x2="10" y2="-15" stroke="#facc15" stroke-width="3.2"/>
        </g>
      </g>

      <!-- Twin Repair Mechanism Cards (Right of Inset) -->
      <rect x="546" y="388" width="224" height="46" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.7"/>
      <rect x="546" y="444" width="224" height="46" rx="10" fill="#064e3b" stroke="#34d399" stroke-opacity="0.8"/>

      <!-- ==================== STATIC LABELS ==================== -->
      <g class="svg-static-labels" font-family="Noto Sans Arabic, Segoe UI, sans-serif">
        <!-- Main Header -->
        <rect x="28" y="22" width="744" height="26" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.5"/>
        <text x="400" y="40" text-anchor="middle" fill="#bae6fd" font-size="12.5" font-weight="800">شێوە 8-9: دووڕێیانی دووهێندبوونی DNA (نیوە پارێزراو — Semi-Conservative)</text>

        <text x="132" y="148" text-anchor="middle" fill="#93c5fd" font-size="11.5" font-weight="800">گەردی DNAـی بنەڕەتی</text>
        <text x="132" y="248" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="700">ئاراستەی کرانەوە ←</text>

        <rect x="234" y="232" width="102" height="22" rx="6" fill="#083344" stroke="#22d3ee"/>
        <text x="285" y="247" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="900">ئەنزیمی هیلیکێز</text>

        <text x="448" y="129" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="900">پەڵمەرەی DNA</text>
        <text x="448" y="277" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="900">پەڵمەرەی DNA</text>
        <text x="618" y="308" text-anchor="middle" fill="#f0abfc" font-size="10.5" font-weight="900">ئەنزیمی بەستەری DNA</text>

        <text x="612" y="80" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-weight="800">چاکسازی: ١ هەڵە / ١ ملیار جووت</text>
        <text x="540" y="172" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="800">زنجیرەی نوێ (بەردەوام بێ کەلێن ←)</text>
        <text x="530" y="226" text-anchor="middle" fill="#fca5a5" font-size="10.5" font-weight="800">ئاراستەی پێچەوانە → (کەلێن دروست دەبێت!)</text>

        <rect x="652" y="182" width="122" height="32" rx="8" fill="#064e3b" stroke="#34d399"/>
        <text x="713" y="196" text-anchor="middle" fill="#bbf7d0" font-size="10" font-weight="900">٢ DNAـی چوونیەک</text>
        <text x="713" y="209" text-anchor="middle" fill="#86efac" font-size="9.5" font-weight="700">١ بنەڕەتی + ١ نوێ</text>

        <!-- UV Inset Labels -->
        <text x="86" y="484" text-anchor="middle" fill="#e9d5ff" font-size="11" font-weight="900">تیشکی سەروو وەنەوشەیی (UV)</text>
        <text x="342" y="429" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900">T</text>
        <text x="386" y="429" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900">T</text>
        <text x="343" y="464" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="900">A</text>
        <text x="385" y="464" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="900">A</text>
        <text x="364" y="396" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="900">گرێی جووتە ثایمین (Thymine Dimer Kink)</text>
        <text x="364" y="492" text-anchor="middle" fill="#fca5a5" font-size="10" font-weight="700">دوو ثایمینی هاوسێ بە بەندی هاوبەش پێکەوە دەبەسترێن (شێرپەنجەی پێست)</text>

        <text x="658" y="407" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="900">١) چاکسازی ڕیشەکێشان (Excision)</text>
        <text x="658" y="424" text-anchor="middle" fill="#cbd5e1" font-size="9.5">لە خانەکانی پێستی مرۆڤدا هەیە</text>
        <text x="658" y="463" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="900">٢) ئەنزیمی فۆتۆلایز (Photolyase)</text>
        <text x="658" y="480" text-anchor="middle" fill="#a7f3d0" font-size="9.5">بە ڕۆشنایی چالاک دەبێت و کاراترە!</text>
      </g>
    `,
    hotspots: [
      {
        num: 1,
        x: 132,
        y: 194,
        labelKu: "گەردی DNAـی بنەڕەتی (هەردوو زنجیرە قاڵبن)",
        labelEn: "Parent DNA Double Helix (Full Separation)",
        desc: "لە کاتی دووهێندبوونی DNAـدا پێش دابەشبوونی خانە، هەردوو زنجیرەکە بەتەواوی بە باری درێژییاندا لێکجیادەبنەوە و هەردووکیان وەک قاڵب کاردەکەن.",
        wizariNote: "تەڵەی ٢٠٢٤ خ١ و خ٢: لە دووهێندبووندا DNA بەتەواوی جیادەبێتەوە، بەڵام لە لەبەرگرتنەوەی RNAـدا تەنها بەشێکی جیادەبێتەوە!"
      },
      {
        num: 2,
        x: 284,
        y: 194,
        labelKu: "ئەنزیمی هیلیکێز و دووڕێیانی دووهێندبوون",
        labelEn: "Helicase Enzyme & Y-Shaped Replication Fork",
        desc: "ئەنزیمی هیلیکێز بە درێژایی DNA دەجووڵێت و بەندە هایدرۆجینییەکانی نێوان تفتە تەواوکارەکان هەڵدەوەشێنێت و ناوچەیەکی شێوە پیتی Y دروست دەکات.",
        wizariNote: "لە پرسیاری ١١ـی ل ١٦٢ـدا: هیلیکێز دەکەوێتە سەری دووڕێیانەکە و بەندی هایدرۆجینی دەپچڕێنێت (بۆ لەبەرگرتنەوە پێویست نییە!)."
      },
      {
        num: 3,
        x: 448,
        y: 126,
        labelKu: "ئەنزیمی پەڵمەرەی DNAـی یەکەم (زنجیرەی بەردەوام)",
        labelEn: "DNA Polymerase #1 (Continuous Leading Strand)",
        desc: "نیوکلیۆتایدە سەربەستە تەواوکارەکانی ناووک زیاد دەکات و بە بەردەوامی شانبەشانی جووڵەی دووڕێیانی دووهێندبوون زنجیرەیەکی نوێی بێ کەلێن دروست دەکات.",
        wizariNote: "تەڵەی ٢٠٢٣ خ١: هاوبەشە بەند لە نێوان ڕایبۆزی کەم ئۆکسجین و فۆسفات دروست دەبێت نەک ڕایبۆز!"
      },
      {
        num: 4,
        x: 448,
        y: 274,
        labelKu: "ئەنزیمی پەڵمەرەی DNAـی دووەم (ئاراستەی پێچەوانە)",
        labelEn: "DNA Polymerase #2 (Opposite Direction with Gaps)",
        desc: "لە هەر دووڕێیانێکدا ٢ ئەنزیمی پەڵمەرەی DNA هەن؛ ئەمیان بە ئاراستەی پێچەوانە و دوور لە دووڕێیانەکە زنجیرەی نوێ دروست دەکات و کەلێن (Gaps) بەجێدەهێڵێت.",
        wizariNote: "کەلێن تەنها لە زنجیرە نوێیەکەی ئاراستەی پێچەوانەدا دروست دەبێت!"
      },
      {
        num: 5,
        x: 618,
        y: 268,
        labelKu: "ئەنزیمی بەستەری DNA (DNA Ligase)",
        labelEn: "DNA Ligase (Sealing Backbone Gaps)",
        desc: "تەنها کاری ئەم ئەنزیمە پێکەوەبەستنەوەی کەلێنەکانی زنجیرە نوێیەکەیە کە بە ئاراستەی پێچەوانەی جووڵەی دووڕێیانەکە دروستبووە.",
        wizariNote: "تەڵەی ٢٠٢٢ خ٢ و ٢٠٢٤ خ٢: بەستەری DNA هەڵەکان چاک ناکاتەوە؛ چاکسازی کاری ئەنزیمی پەڵمەرەی DNAـیە!"
      },
      {
        num: 6,
        x: 612,
        y: 76,
        labelKu: "فرمانی چاکسازی و وردبینی (Proofreading)",
        labelEn: "Proofreading (1 Error per 1 Billion Base Pairs)",
        desc: "ئەنزیمەکانی پەڵمەرەی DNA هەڵەکان دەدۆزنەوە و چاکی دەکەنەوە، بۆیە ڕێژەی هەڵە تەنها ١ هەڵەیە لە هەر یەک ملیار جووتە نیوکلیۆتایددا!",
        wizariNote: "ئەو هەڵە کەمانەی چاک ناکرێنەوە دەبنە هۆی بازدان (Mutation) و هەندێکجار شێرپەنجە (لوو Tumor)."
      },
      {
        num: 7,
        x: 736,
        y: 196,
        labelKu: "دووهێندبوونی نیوە پارێزراو (Semi-Conservative)",
        labelEn: "Semi-Conservative Replication (1 Old + 1 New Strand)",
        desc: "لە کۆتاییدا دوو گەردی DNAـی چوونیەک پەیدادەبن؛ هەر گەردێکیان یەک زنجیرەی بنەڕەتی (کۆن) و یەک زنجیرەی نوێی تێدایە.",
        wizariNote: "پرسیاری ٢ ل ١٦٣: دوای ٢ دووهێندبوون (٤ گەردی DNA)، تەنها ٢ زنجیرەی بنەڕەتی لە ناو ٢ گەرددا ماونەتەوە!"
      },
      {
        num: 8,
        x: 364,
        y: 426,
        labelKu: "گرێی جووتە ثایمینی تیشکی UV + چاکسازیی فۆتۆلایز",
        labelEn: "UV Thymine-Thymine Dimer Kink & Repair Mechanisms",
        desc: "تیشکی سەروو وەنەوشەیی (UV) دەبێتە هۆی بەستنی دوو ثایمینی هاوسێ بە بەندی هاوبەش و دروستبوونی گرێ (Kink) کە لە مرۆڤدا بە چاکسازیی ڕیشەکێشان چاک دەکرێتەوە.",
        wizariNote: "خوێندنەوەی زانستی ل ١٥٣: ئەنزیمی فۆتۆلایز (Photolyase) بە ڕۆشنایی چالاک دەبێت و لە چاکسازیی ڕیشەکێشان کاراترە!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 8-4: RNA Transcription (3 Steps) & Protein Translation (5 Steps)
     Textbook Ref: شێوە 8-14 & 8-15 (Pages 156 & 158–159)
     ========================================================================== */
  {
    id: "diag-8-4",
    chapter: 8,
    figRef: "شێوە 8-14 & 8-15",
    title: "لەبەرگرتنەوەی RNA (٣ هەنگاو) و وەرگێڕانی پرۆتین (٥ هەنگاو)",
    subtitle: "Nuclear Transcription (3 Steps) & Cytosolic Ribosomal Translation (5 Steps)",
    priority: "P0",
    testedIn: "٢٠٢١ بەرایی، ٢٠٢٢ خ٢، ٢٠٢٣ خ١ و خ٢، ٢٠٢٤ خ١ و خ٢",
    examTip: "گەورەترین تەڵەی هەموو بەندی ٨: شوێنی دەستپێک و نیشانەی کۆتاییهاتن لەسەر DNAـن (بۆ لەبەرگرتنەوە)، بەڵام کۆدۆنی دەستپێک (AUG) و وەستان (UAA/UAG/UGA) لەسەر mRNAـن (بۆ وەرگێڕان)! هەنگاوی ٤ = بەرەڵابوونی فرەپێپتید؛ هەنگاوی ٥ = جیابوونەوەی دوو یەکەی ڕایبۆسۆم.",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d84-nuc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1a1f44"/>
          <stop offset="100%" stop-color="#111730"/>
        </linearGradient>
        <linearGradient id="d84-cyto" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f1d33"/>
          <stop offset="100%" stop-color="#0a1222"/>
        </linearGradient>
        <radialGradient id="d84-rnap" cx="40%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#5eead4"/>
          <stop offset="52%" stop-color="#0d9488"/>
          <stop offset="100%" stop-color="#115e59"/>
        </radialGradient>
        <linearGradient id="d84-ribo-lg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="55%" stop-color="#0369a1"/>
          <stop offset="100%" stop-color="#0c4a6e"/>
        </linearGradient>
        <linearGradient id="d84-ribo-sm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0ea5e9"/>
          <stop offset="100%" stop-color="#1e3a8a"/>
        </linearGradient>
        <linearGradient id="d84-trna" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e879f9"/>
          <stop offset="100%" stop-color="#7e22ce"/>
        </linearGradient>
        <filter id="d84-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="3.5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <marker id="d84-arr-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#fb923c"/>
        </marker>
        <marker id="d84-arr-y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#facc15"/>
        </marker>
      </defs>

      <!-- TOP ZONE: NUCLEUS (Transcription — Fig 8-14) -->
      <rect x="14" y="14" width="772" height="206" rx="18" fill="url(#d84-nuc)" stroke="#818cf8" stroke-opacity="0.5" stroke-width="1.5"/>
      <!-- BOTTOM ZONE: CYTOSOL (Translation — Fig 8-15) -->
      <rect x="14" y="236" width="772" height="270" rx="18" fill="url(#d84-cyto)" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.5"/>

      <!-- NUCLEAR ENVELOPE & NUCLEAR PORE BARRIER (y=220..236) -->
      <rect x="28" y="218" width="336" height="16" rx="8" fill="#312e81" stroke="#a5b4fc" stroke-width="1.5"/>
      <rect x="436" y="218" width="336" height="16" rx="8" fill="#312e81" stroke="#a5b4fc" stroke-width="1.5"/>
      <!-- Glowing Nuclear Pore Passage at x=400 -->
      <ellipse cx="400" cy="226" rx="34" ry="12" fill="#0f172a" stroke="#facc15" stroke-width="1.8" stroke-dasharray="4,3"/>

      <!-- ==================== TOP ZONE: 3-STEP TRANSCRIPTION IN NUCLEUS ==================== -->
      <!-- Local Transcription Bubble in DNA Double Helix -->
      <!-- Left wound helix (x: 44..242) -->
      <path d="M44,116 C72,94 102,94 130,116 C158,138 188,138 216,116 C230,104 250,92 276,84 C338,70 442,70 504,84 C530,92 550,104 564,116 C592,138 622,138 650,116 C678,94 708,94 754,116" fill="none" stroke="#60a5fa" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M44,116 C72,138 102,138 130,116 C158,94 188,94 216,116 C230,128 250,144 276,150 C338,162 442,162 504,150 C530,144 550,128 564,116 C592,94 622,94 650,116 C678,138 708,138 754,116" fill="none" stroke="#818cf8" stroke-width="5.5" stroke-linecap="round"/>

      <!-- Step 1: PROMOTER Region Highlight on DNA (x=158, y=116) -->
      <rect x="122" y="96" width="76" height="40" rx="10" fill="#22c55e" fill-opacity="0.22" stroke="#4ade80" stroke-width="2"/>

      <!-- Step 3: TERMINATION SIGNAL Highlight on DNA (x=642, y=116) -->
      <rect x="606" y="96" width="76" height="40" rx="10" fill="#ef4444" fill-opacity="0.22" stroke="#f87171" stroke-width="2"/>

      <!-- Step 2: RNA POLYMERASE ENZYME inside Bubble (x=390, y=118) -->
      <g transform="translate(390, 118)" filter="url(#d84-glow)">
        <ellipse cx="0" cy="0" rx="74" ry="44" fill="url(#d84-rnap)" fill-opacity="0.72" stroke="#99f6e4" stroke-width="1.8"/>
      </g>
      <!-- Base pairings inside RNA Polymerase (1 DNA Template Strand → mRNA) -->
      <g stroke-width="3" stroke-linecap="round">
        <line x1="342" y1="142" x2="342" y2="156" stroke="#c084fc"/>
        <line x1="364" y1="142" x2="364" y2="156" stroke="#facc15"/>
        <line x1="386" y1="142" x2="386" y2="156" stroke="#4ade80"/>
        <line x1="408" y1="142" x2="408" y2="156" stroke="#f87171"/>
        <line x1="430" y1="142" x2="430" y2="156" stroke="#60a5fa"/>
      </g>

      <!-- Emerging Single-Stranded mRNA Exiting Through Nuclear Pore into Cytosol! -->
      <path d="M442,138 L342,138 C310,138 300,178 346,192 C384,204 400,206 400,248" fill="none" stroke="#fb923c" stroke-width="6.5" stroke-linecap="round" marker-end="url(#d84-arr-o)"/>

      <!-- ==================== BOTTOM ZONE: 5-STEP TRANSLATION ON RIBOSOME ==================== -->
      <!-- RIBOSOME LARGE SUBUNIT (Sculpted Dome with P-Site & A-Site Cavities) -->
      <g id="d84-ribosome">
        <path d="M238,392 C238,278 308,256 392,256 C476,256 544,278 544,392 Z" fill="url(#d84-ribo-lg)" fill-opacity="0.88" stroke="#7dd3fc" stroke-width="1.8"/>
        <!-- Recessed P-Site & A-Site pockets -->
        <rect x="306" y="290" width="70" height="96" rx="18" fill="#0c2a42" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="1.3"/>
        <rect x="406" y="290" width="70" height="96" rx="18" fill="#0c2a42" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="1.3"/>
        <!-- RIBOSOME SMALL SUBUNIT (Below mRNA) -->
        <path d="M254,412 L528,412 C528,452 466,464 391,464 C316,464 254,452 254,412 Z" fill="url(#d84-ribo-sm)" fill-opacity="0.92" stroke="#7dd3fc" stroke-width="1.8"/>
      </g>

      <!-- mRNA STRAND RUNNING THROUGH RIBOSOME (y=400) -->
      <rect x="38" y="388" width="660" height="24" rx="12" fill="#9a3412" stroke="#fb923c" stroke-width="1.8"/>
      <!-- 5 Distinct Color-Coded Codon Pill Blocks on mRNA -->
      <!-- Codon 1: AUG (Start — Green) -->
      <rect x="86" y="390" width="84" height="20" rx="6" fill="#065f46" stroke="#34d399" stroke-width="1.4"/>
      <!-- Codon 2: CCU (In P-Site) -->
      <rect x="298" y="390" width="84" height="20" rx="6" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.4"/>
      <!-- Codon 3: GAG (In A-Site) -->
      <rect x="400" y="390" width="84" height="20" rx="6" fill="#581c87" stroke="#c084fc" stroke-width="1.4"/>
      <!-- Codon 4: UCG -->
      <rect x="498" y="390" width="72" height="20" rx="6" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2"/>
      <!-- Codon 5: UAA (Stop Codon — Crimson!) -->
      <rect x="582" y="390" width="88" height="20" rx="6" fill="#7f1d1d" stroke="#ef4444" stroke-width="1.8"/>

      <!-- Exiting Empty tRNA on Left (leaving ribosome) -->
      <g transform="translate(194, 326) rotate(-18)" opacity="0.72">
        <path d="M-8,-22 L-8,12 C-20,10 -20,24 -10,28 L10,28 C20,24 20,10 8,12 L8,-22 Z" fill="#475569" stroke="#cbd5e1" stroke-width="1.3"/>
      </g>

      <!-- P-SITE tRNA (Carrying Growing Polypeptide Chain: Met — Pro) -->
      <g transform="translate(340, 344)">
        <!-- tRNA Clover/Adapter Body -->
        <path d="M-9,-38 L-9,-6 C-22,-10 -26,4 -16,12 L-14,34 L14,34 L16,12 C26,4 22,-10 9,-6 L9,-38 Z" fill="url(#d84-trna)" stroke="#f5d0fe" stroke-width="1.4"/>
        <!-- 3 Anticodon Base Prongs (GGA paired with CCU) -->
        <line x1="-10" y1="34" x2="-10" y2="45" stroke="#fde047" stroke-width="3.5"/>
        <line x1="0" y1="34" x2="0" y2="45" stroke="#fde047" stroke-width="3.5"/>
        <line x1="10" y1="34" x2="10" y2="45" stroke="#fde047" stroke-width="3.5"/>
      </g>

      <!-- A-SITE tRNA (Incoming with Amino Acid Glu, Anticodon CUC paired with GAG) -->
      <g transform="translate(442, 344)">
        <path d="M-9,-38 L-9,-6 C-22,-10 -26,4 -16,12 L-14,34 L14,34 L16,12 C26,4 22,-10 9,-6 L9,-38 Z" fill="url(#d84-trna)" stroke="#bae6fd" stroke-width="1.4"/>
        <!-- 3 Anticodon Base Prongs (CUC paired with GAG) -->
        <line x1="-10" y1="34" x2="-10" y2="45" stroke="#67e8f9" stroke-width="3.5"/>
        <line x1="0" y1="34" x2="0" y2="45" stroke="#67e8f9" stroke-width="3.5"/>
        <line x1="10" y1="34" x2="10" y2="45" stroke="#67e8f9" stroke-width="3.5"/>
      </g>

      <!-- GROWING POLYPEPTIDE CHAIN & PEPTIDE BOND FORMATION -->
      <!-- Chain beads: Met (green) -> Val (blue) -> Pro (amber) -> peptide bond flash -> Glu (pink) -->
      <line x1="256" y1="262" x2="296" y2="278" stroke="#facc15" stroke-width="4.5"/>
      <line x1="296" y1="278" x2="340" y2="296" stroke="#facc15" stroke-width="4.5"/>
      <!-- Glowing Peptide Bond Transfer Arrow between P-Site Pro and A-Site Glu -->
      <path d="M356,294 C376,276 406,276 426,294" fill="none" stroke="#facc15" stroke-width="3" stroke-dasharray="4,2" marker-end="url(#d84-arr-y)"/>
      <circle cx="256" cy="262" r="14" fill="#22c55e" stroke="#bbf7d0" stroke-width="1.5"/>
      <circle cx="296" cy="278" r="14" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1.5"/>
      <circle cx="340" cy="296" r="14" fill="#f59e0b" stroke="#fef08a" stroke-width="1.5"/>
      <circle cx="442" cy="296" r="14" fill="#ec4899" stroke="#fbcfe8" stroke-width="1.5"/>

      <!-- STEPS 4 & 5 RIGHT INSET: Termination & Disassembly (Released Polypeptide + Separated Subunits) -->
      <g transform="translate(718, 326)">
        <rect x="-56" y="-66" width="112" height="176" rx="12" fill="#17233a" stroke="#ef4444" stroke-opacity="0.55" stroke-width="1.3"/>
        <!-- Released Finished Polypeptide Ribbon -->
        <path d="M-30,-32 C-18,-48 0,-22 14,-38 C26,-48 34,-30 22,-20" fill="none" stroke="#facc15" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="-30" cy="-32" r="6" fill="#22c55e"/>
        <circle cx="-8" cy="-36" r="6" fill="#3b82f6"/>
        <circle cx="14" cy="-38" r="6" fill="#f59e0b"/>
        <circle cx="28" cy="-26" r="6" fill="#ec4899"/>
        <!-- Separating Ribosomal Subunits (Step 5 Disassembly!) -->
        <path d="M-28,26 C-28,-2 28,-2 28,26 Z" fill="#0369a1" stroke="#7dd3fc" stroke-width="1.2"/>
        <path d="M-24,52 L24,52 C24,68 -24,68 -24,52 Z" fill="#1e3a8a" stroke="#7dd3fc" stroke-width="1.2"/>
        <!-- Separation arrows -->
        <path d="M0,32 L0,46" stroke="#f87171" stroke-width="2" stroke-dasharray="2,2"/>
      </g>

      <!-- ==================== STATIC LABELS ==================== -->
      <g class="svg-static-labels" font-family="Noto Sans Arabic, Segoe UI, sans-serif">
        <!-- Top Header (Nucleus) -->
        <rect x="28" y="22" width="744" height="26" rx="8" fill="#0f172a" stroke="#818cf8" stroke-opacity="0.6"/>
        <text x="400" y="40" text-anchor="middle" fill="#c7d2fe" font-size="12" font-weight="800">شێوە 8-14: لەبەرگرتنەوەی RNA لە ناووکدا (١: دەستپێک → ٢: زیادکردنی نیوکلیۆتاید → ٣: کۆتاییهاتن)</text>

        <text x="160" y="84" text-anchor="middle" fill="#86efac" font-size="11" font-weight="900">١) شوێنی دەستپێک (DNA)</text>
        <text x="390" y="64" text-anchor="middle" fill="#5eead4" font-size="11.5" font-weight="900">٢) ئەنزیمی پەڵمەرەی RNA</text>
        <text x="390" y="114" text-anchor="middle" fill="#042f2e" font-size="10.5" font-weight="900">تەنها ١ زنجیرەی DNA قاڵبە</text>
        <text x="644" y="84" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="900">٣) نیشانەی کۆتاییهاتن (DNA)</text>

        <text x="200" y="230" text-anchor="middle" fill="#e0e7ff" font-size="10.5" font-weight="800">ناووکە بەرگ</text>
        <text x="600" y="230" text-anchor="middle" fill="#e0e7ff" font-size="10.5" font-weight="800">ناووکە بەرگ ← ناووکە کون (دەرچوونی mRNA)</text>

        <!-- Bottom Header (Cytosol) -->
        <rect x="28" y="244" width="200" height="24" rx="7" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.6"/>
        <text x="128" y="260" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="800">شێوە 8-15: وەرگێڕان (سایتۆسۆڵ)</text>

        <!-- Amino acid symbols -->
        <text x="256" y="266" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="900">Met</text>
        <text x="296" y="282" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="900">Val</text>
        <text x="340" y="300" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="900">Pro</text>
        <text x="442" y="300" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="900">Glu</text>
        <text x="391" y="274" text-anchor="middle" fill="#fde047" font-size="10" font-weight="900">پێپتیدە بەند</text>

        <!-- tRNA Anticodons -->
        <text x="340" y="366" text-anchor="middle" fill="#fef08a" font-size="10.5" font-weight="900">GGA</text>
        <text x="442" y="366" text-anchor="middle" fill="#a5f3fc" font-size="10.5" font-weight="900">CUC</text>
        <text x="340" y="346" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="800">tRNA</text>
        <text x="442" y="346" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="800">tRNA</text>

        <!-- mRNA Codons -->
        <text x="128" y="404" text-anchor="middle" fill="#a7f3d0" font-size="11.5" font-weight="900">AUG</text>
        <text x="340" y="404" text-anchor="middle" fill="#dbeafe" font-size="11.5" font-weight="900">CCU</text>
        <text x="442" y="404" text-anchor="middle" fill="#f3e8ff" font-size="11.5" font-weight="900">GAG</text>
        <text x="534" y="404" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="800">UCG</text>
        <text x="626" y="404" text-anchor="middle" fill="#fecaca" font-size="11.5" font-weight="900">UAA</text>

        <!-- Codon Callouts below mRNA -->
        <text x="128" y="432" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-weight="800">کۆدۆنی دەستپێک (مثیۆنین)</text>
        <text x="391" y="446" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="800">یەکەی بچووک و گەورەی ڕایبۆسۆم</text>
        <text x="626" y="432" text-anchor="middle" fill="#fca5a5" font-size="10.5" font-weight="900">وەستانە کۆدۆن (بێ tRNA)</text>
        <text x="391" y="492" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-weight="700">ئاراستەی جووڵەی ڕایبۆسۆم لەسەر mRNA (١ کۆدۆن / ٣ نیوکلیۆتاید بۆ هەر هەنگاوێک) →</text>

        <!-- Steps 4 & 5 Inset Labels -->
        <text x="718" y="274" text-anchor="middle" fill="#fde047" font-size="10" font-weight="900">٤) بەرەڵابوونی فرەپێپتید</text>
        <text x="718" y="424" text-anchor="middle" fill="#fca5a5" font-size="9.5" font-weight="900">٥) جیابوونەوەی ڕایبۆسۆم</text>
      </g>
    `,
    hotspots: [
      {
        num: 1,
        x: 160,
        y: 116,
        labelKu: "شوێنی دەستپێک لەسەر DNA (Promoter)",
        labelEn: "DNA Promoter (Transcription Step 1)",
        desc: "ڕیزبەندێکی دیاریکراوی نیوکلیۆتایدەکانی DNAـیە کە ئەنزیمی پەڵمەرەی RNA پێوەی دەبەسترێت و هەردوو زنجیرەکە تەنها لە ناوچەی بۆهێڵەکەدا دەکاتەوە.",
        wizariNote: "تەڵەی زۆر دووبارەی ٢٠٢١–٢٠٢٤: شوێنی دەستپێک لەسەر DNAـیە (بۆ لەبەرگرتنەوە)، بەڵام کۆدۆنی دەستپێک AUG لەسەر mRNAـیە!"
      },
      {
        num: 2,
        x: 390,
        y: 118,
        labelKu: "ئەنزیمی پەڵمەرەی RNA (RNA Polymerase)",
        labelEn: "RNA Polymerase (Transcribing 1 Template Strand)",
        desc: "بەبێ پێویستی بە هیلیکێز، DNA دەکاتەوە و نیوکلیۆتایدە تەواوکارەکانی RNA دەخاتە پاڵ تەنها یەکێک لە دوو زنجیرەکەی DNA (بەرامبەر A یۆراسیل U دادەنێت).",
        wizariNote: "لە لەبەرگرتنەوەدا کاتێک ئەنزیمەکە ناوچەکە جێدەهێڵێت، هەردوو زنجیرەی DNA دووبارە لەیەکتر دەئاڵێنەوە."
      },
      {
        num: 3,
        x: 644,
        y: 116,
        labelKu: "نیشانەی کۆتاییهاتن لەسەر DNA (Termination Signal)",
        labelEn: "DNA Termination Signal (Transcription Step 3)",
        desc: "ڕیزبەندێکی دیاریکراوی نیوکلیۆتایدەکانی DNAـیە کە کۆتایی بۆهێڵەکە دیاری دەکات؛ لێرەدا ئەنزیمی پەڵمەرەی RNA هەردوو DNA و RNA نوێیەکە بەرەڵا دەکات.",
        wizariNote: "لێکچوونی تەڵە: نیشانەی کۆتاییهاتن لەسەر DNAـیە، بەڵام وەستانە کۆدۆن (UAA, UAG, UGA) لەسەر mRNAـیە!"
      },
      {
        num: 4,
        x: 400,
        y: 226,
        labelKu: "ناووکە کون و ناووکە بەرگ (دەرچوونی mRNA)",
        labelEn: "Nuclear Pore & Eukaryotic Separation",
        desc: "لە خانە ناووک ڕاستەقینەکاندا mRNA لە ناووک دروست دەبێت و لە ڕێی ناووکە کونەوە دەردەچێتە سایتۆسۆڵ؛ وەرگێڕان ناکرێت تا لەبەرگرتنەوە تەواو نەبێت.",
        wizariNote: "تەڵەی ٢٠٢٢ خ٢: لە ناووک سەرەتایییەکاندا ناووکە بەرگ نییە، بۆیە وەرگێڕان پێش کۆتاییهاتنی لەبەرگرتنەوە دەستپێدەکات!"
      },
      {
        num: 5,
        x: 128,
        y: 400,
        labelKu: "کۆدۆنی دەستپێک AUG (دوو فرمان!)",
        labelEn: "Start Codon AUG (Initiation & Methionine)",
        desc: "کۆدۆنی AUG لەسەر mRNA دوو فرمانی هەیە: (١) ئاماژە بۆ دەستپێکی وەرگێڕان، (٢) دیاریکردنی ترشی ئەمینیی مثیۆنین. دژەکۆدۆنەکەی UACـە.",
        wizariNote: "کۆدۆنەکانی پێش AUG هەرگیز وەرناگێڕدرێن! مثیۆنین و تریبتۆفان (UGG) تاکە ٢ ترشن کە تەنها یەک کۆدۆنیان هەیە."
      },
      {
        num: 6,
        x: 340,
        y: 344,
        labelKu: "ڕایبۆسۆم و جووتبوونی دژەکۆدۆنی tRNA لەگەڵ mRNA",
        labelEn: "Ribosome P/A Sites & tRNA Anticodon Pairing",
        desc: "لە هەنگاوی ١–٣، دژەکۆدۆنی سەر tRNA لەگەڵ کۆدۆنی تەواوکاری سەر mRNA جووت دەبێت و ڕایبۆسۆم لە هەر هەنگاوێکدا یەک کۆدۆن (٣ نیوکلیۆتاید) پێشدەکەوێت.",
        wizariNote: "ئەگەر خشتەی پرسیار دژەکۆدۆن بوو (٢٠١٩ خ١ و ٢٠٢٤ خ١)، سەرەتا کۆدۆنی mRNA بگۆڕە بۆ دژەکۆدۆن ئینجا ناوی ترشەکە بێنە!"
      },
      {
        num: 7,
        x: 391,
        y: 288,
        labelKu: "پێپتیدە بەند و زنجیرەی فرەپێپتیدی گەشەکردوو",
        labelEn: "Peptide Bond Formation & Growing Polypeptide",
        desc: "لە هەنگاوی ٢ (درێژبوونەوە)، پێپتیدە بەند لە نێوان ترشە ئەمینییەکاندا دروست دەبێت؛ ڕیزبەندی ترشەکان شێوەی سێ دووری و فرمانی پرۆتینەکە دیاری دەکات.",
        wizariNote: "یاسای زێڕین: بۆ N ترشی ئەمینی ← ژمارەی پێپتیدە بەندەکان = N - 1، و نیوکلیۆتایدی mRNA بە وەستانە کۆدۆنەوە = 3 × (N + 1)!"
      },
      {
        num: 8,
        x: 626,
        y: 400,
        labelKu: "وەستانە کۆدۆن (UAA، UAG، UGA — بێ tRNA)",
        labelEn: "Stop Codons (UAA, UAG, UGA — No Matching tRNA)",
        desc: "سێ کۆدۆنی وەستان لە کۆی ٦٤ کۆدۆن هیچ ترشێکی ئەمینی دیاری ناکەن و هیچ tRNAـیەک دژەکۆدۆنی بۆیان نییە؛ کاتێک ڕایبۆسۆم پێیان دەگات وەرگێڕان دەوەستێت.",
        wizariNote: "ئاگاداربە: ئەگەر UAA لەسەر tRNA بێت (دژەکۆدۆن بێت)، ئاساییە و بەرامبەر کۆدۆنی AUUـە!"
      },
      {
        num: 9,
        x: 718,
        y: 344,
        labelKu: "هەنگاوی ٤ و ٥: کۆتاییهێنان و جیابوونەوە",
        labelEn: "Steps 4 & 5: Polypeptide Release & Ribosome Disassembly",
        desc: "لە هەنگاوی ٤ (کۆتاییهێنان): فرەپێپتید لە دوا tRNA جیادەبێتەوە و بەرەڵا دەبێت؛ لە هەنگاوی ٥ (جیابوونەوە): هەردوو یەکەی گەورە و بچووکی ڕایبۆسۆم لێکجیادەبنەوە و mRNA دووردەکەوێتەوە.",
        wizariNote: "تەڵەی ٢٠٢٣ خ١ و خ٢: جیابوونەوەی هەردوو یەکەی ڕایبۆسۆم لە هەنگاوی ٥ (جیابوونەوە) ڕوودەدات نەک هەنگاوی ٤!"
      }
    ]
  }
);
