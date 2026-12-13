// ============================================================================
// Bio12-Master-Platform — Museum-Grade HD Scientific SVG Diagrams (Ch 3 & Ch 4)
// Kurdistan Region Grade 12 Scientific Biology
// Classic browser script (file:// compatible, zero ES imports/exports)
// ============================================================================

window.BIO12 = window.BIO12 || { chapters: {}, diagrams: [], motionLabs: [], infographics: [] };

window.BIO12.diagrams.push(
  // ==========================================================================
  // 1. diag-3-1 — Koch's Postulates, Ciliated Epithelium & Inflammatory Response
  // ==========================================================================
  {
    id: "diag-3-1",
    chapter: 3,
    figRef: "شێوە 3-1, 3-2, 3-3",
    title: "بەدەستهاتەکانی کوخ، بەرگریی گشتی و وەڵامدانەوەی هەوکردن",
    subtitle: "Koch's 4 Postulates, Respiratory Mucociliary Defense & 3-Stage Inflammation",
    priority: "P0",
    testedIn: "٢٠٢٠ خ١، ٢٠٢٠ خ٢، ٢٠٢١ ب، ٢٠٢١ خ٣، ٢٠٢٢ خ٢، ٢٠٢٤ خ٢",
    examTip: "ئاگاداربە! چاندن لە تاقیگە لە بنەمای ٢ و ٤ـدا ڕوودەدات؛ لینجە ماددە تەنها هۆکارەکان دەگرێت و کوڵکەکان پاڵیان دەنێن؛ هیستامین پیاڕۆیی موولوولە زیاد دەکات و هەڵلوشێنەر کێش دەکات نەک هۆکاری نەخۆشی تێکبشکێنێت!",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d31-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0d1729"/>
          <stop offset="100%" stop-color="#13223b"/>
        </linearGradient>
        <linearGradient id="d31-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#152540"/>
          <stop offset="100%" stop-color="#0f1b30"/>
        </linearGradient>
        <radialGradient id="d31-agar" cx="45%" cy="40%" r="58%">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="55%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </radialGradient>
        <radialGradient id="d31-labglow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#10b981" stop-opacity="0.34"/>
          <stop offset="70%" stop-color="#10b981" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="d31-mouse-sick" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#d6d3d1"/>
          <stop offset="65%" stop-color="#a8a29e"/>
          <stop offset="100%" stop-color="#78716c"/>
        </linearGradient>
        <linearGradient id="d31-mouse-ok" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="70%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>
        <linearGradient id="d31-mucus" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.52"/>
          <stop offset="50%" stop-color="#06b6d4" stop-opacity="0.36"/>
          <stop offset="100%" stop-color="#22d3ee" stop-opacity="0.62"/>
        </linearGradient>
        <linearGradient id="d31-cell-col" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f472b6"/>
          <stop offset="45%" stop-color="#db2777"/>
          <stop offset="100%" stop-color="#9d174d"/>
        </linearGradient>
        <radialGradient id="d31-path-blue" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#bae6fd"/>
          <stop offset="55%" stop-color="#2563eb"/>
          <stop offset="100%" stop-color="#1e3a8a"/>
        </radialGradient>
        <linearGradient id="d31-epidermis" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f5c6a5"/>
          <stop offset="100%" stop-color="#d99166"/>
        </linearGradient>
        <linearGradient id="d31-dermis" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9f4d57"/>
          <stop offset="100%" stop-color="#5e2431"/>
        </linearGradient>
        <linearGradient id="d31-capillary" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ef4444"/>
          <stop offset="50%" stop-color="#b91c1c"/>
          <stop offset="100%" stop-color="#7f1d1d"/>
        </linearGradient>
        <radialGradient id="d31-phagocyte" cx="35%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#e9d5ff"/>
          <stop offset="55%" stop-color="#a855f7"/>
          <stop offset="100%" stop-color="#6b21a8"/>
        </radialGradient>
        <radialGradient id="d31-histglow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.6"/>
          <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
        </radialGradient>
        <marker id="d31-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#34d399"/>
        </marker>
        <marker id="d31-arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#38bdf8"/>
        </marker>
        <marker id="d31-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#fbbf24"/>
        </marker>
      </defs>

      <!-- Outer Plate Frame -->
      <rect x="6" y="6" width="788" height="508" rx="16" fill="url(#d31-plate)" stroke="#294063" stroke-width="1.6"/>

      <!-- ==================== TOP PANEL: KOCH'S 4 POSTULATES ==================== -->
      <g id="d31-koch-panel">
        <rect x="18" y="16" width="764" height="206" rx="12" fill="url(#d31-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="18" y="16" width="764" height="4" rx="2" fill="#10b981"/>

        <!-- Step 1 Card (Right — RTL Flow) -->
        <rect x="606" y="42" width="164" height="168" rx="10" fill="#101d34" stroke="#334b73" stroke-width="1"/>
        <circle cx="752" cy="58" r="11" fill="#ef4444"/>
        <text x="752" y="62" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">1</text>
        <!-- Diseased mouse -->
        <ellipse cx="690" cy="118" rx="34" ry="18" fill="url(#d31-mouse-sick)" stroke="#fca5a5" stroke-width="1.2"/>
        <circle cx="655" cy="114" r="12" fill="url(#d31-mouse-sick)" stroke="#fca5a5" stroke-width="1"/>
        <ellipse cx="662" cy="100" rx="5.5" ry="7" fill="#fca5a5" stroke="#991b1b" stroke-width="0.9"/>
        <path d="M 724 118 Q 748 112 752 128" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M 649 112 L 653 116 M 653 112 L 649 116" stroke="#991b1b" stroke-width="1.6"/>
        <!-- Zoomed blood smear circle with bacilli -->
        <circle cx="688" cy="172" r="24" fill="#3b0d17" stroke="#f87171" stroke-width="1.5"/>
        <ellipse cx="678" cy="166" rx="6" ry="4" fill="#ef4444" opacity="0.85"/>
        <ellipse cx="699" cy="178" rx="6" ry="4" fill="#ef4444" opacity="0.85"/>
        <rect x="684" y="161" width="11" height="3.2" rx="1.6" fill="#c084fc" transform="rotate(25 689 162)"/>
        <rect x="673" y="175" width="11" height="3.2" rx="1.6" fill="#c084fc" transform="rotate(-30 678 176)"/>
        <rect x="686" y="172" width="11" height="3.2" rx="1.6" fill="#e879f9" transform="rotate(10 691 173)"/>
        <line x1="688" y1="136" x2="688" y2="148" stroke="#f87171" stroke-width="1.2" stroke-dasharray="2.5 2"/>

        <!-- Arrow 1 -> 2 -->
        <line x1="604" y1="126" x2="585" y2="126" stroke="#34d399" stroke-width="2.5" marker-end="url(#d31-arr-teal)"/>

        <!-- Step 2 Card (Lab Culture Highlighted!) -->
        <rect x="416" y="42" width="164" height="168" rx="10" fill="#0d2230" stroke="#10b981" stroke-width="1.8"/>
        <circle cx="498" cy="126" r="56" fill="url(#d31-labglow)"/>
        <circle cx="562" cy="58" r="11" fill="#10b981"/>
        <text x="562" y="62" text-anchor="middle" fill="#04131a" font-size="11" font-weight="900">2</text>
        <!-- Petri dish (3D ellipse) -->
        <ellipse cx="498" cy="136" rx="50" ry="26" fill="#0f172a" stroke="#6ee7b7" stroke-width="1.6"/>
        <ellipse cx="498" cy="130" rx="46" ry="22" fill="url(#d31-agar)" stroke="#fef3c7" stroke-width="1.2"/>
        <!-- Pure bacterial rod colonies -->
        <g fill="#6d28d9" stroke="#e9d5ff" stroke-width="0.6">
          <rect x="468" y="122" width="12" height="3.5" rx="1.7" transform="rotate(-15 474 124)"/>
          <rect x="488" y="116" width="12" height="3.5" rx="1.7" transform="rotate(20 494 118)"/>
          <rect x="510" y="124" width="12" height="3.5" rx="1.7" transform="rotate(-25 516 126)"/>
          <rect x="478" y="136" width="12" height="3.5" rx="1.7" transform="rotate(14 484 138)"/>
          <rect x="500" y="135" width="12" height="3.5" rx="1.7" transform="rotate(-10 506 137)"/>
          <rect x="518" y="133" width="10" height="3.5" rx="1.7" transform="rotate(32 523 135)"/>
        </g>
        <!-- Inoculating loop -->
        <path d="M 548 80 L 512 114" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="509" cy="117" r="4" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>

        <!-- Arrow 2 -> 3 -->
        <line x1="414" y1="126" x2="395" y2="126" stroke="#34d399" stroke-width="2.5" marker-end="url(#d31-arr-teal)"/>

        <!-- Step 3 Card (Inoculate Healthy Mouse) -->
        <rect x="226" y="42" width="164" height="168" rx="10" fill="#101d34" stroke="#334b73" stroke-width="1"/>
        <circle cx="372" cy="58" r="11" fill="#f59e0b"/>
        <text x="372" y="62" text-anchor="middle" fill="#1c1002" font-size="11" font-weight="900">3</text>
        <!-- Syringe injecting cultured pathogen -->
        <g transform="translate(274,64) rotate(28)">
          <rect x="0" y="4" width="36" height="11" rx="2" fill="#e0f2fe" fill-opacity="0.88" stroke="#38bdf8" stroke-width="1.2"/>
          <rect x="8" y="6" width="18" height="7" fill="#a855f7" opacity="0.8"/>
          <line x1="-12" y1="9.5" x2="0" y2="9.5" stroke="#cbd5e1" stroke-width="3"/>
          <line x1="-12" y1="4" x2="-12" y2="15" stroke="#cbd5e1" stroke-width="2.2"/>
          <line x1="36" y1="9.5" x2="54" y2="9.5" stroke="#e2e8f0" stroke-width="1.4"/>
        </g>
        <!-- Healthy -> becoming diseased mouse -->
        <ellipse cx="312" cy="150" rx="34" ry="18" fill="url(#d31-mouse-ok)" stroke="#38bdf8" stroke-width="1.2"/>
        <circle cx="277" cy="146" r="12" fill="url(#d31-mouse-ok)" stroke="#38bdf8" stroke-width="1"/>
        <ellipse cx="284" cy="132" rx="5.5" ry="7" fill="#fbcfe8" stroke="#64748b" stroke-width="0.9"/>
        <circle cx="273" cy="144" r="2" fill="#0f172a"/>
        <path d="M 346 150 Q 368 144 372 160" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>

        <!-- Arrow 3 -> 4 -->
        <line x1="224" y1="126" x2="205" y2="126" stroke="#34d399" stroke-width="2.5" marker-end="url(#d31-arr-teal)"/>

        <!-- Step 4 Card (Re-isolation Lab Culture Highlighted!) -->
        <rect x="30" y="42" width="170" height="168" rx="10" fill="#0d2230" stroke="#10b981" stroke-width="1.8"/>
        <circle cx="115" cy="126" r="56" fill="url(#d31-labglow)"/>
        <circle cx="182" cy="58" r="11" fill="#10b981"/>
        <text x="182" y="62" text-anchor="middle" fill="#04131a" font-size="11" font-weight="900">4</text>
        <!-- Re-isolated Petri Dish -->
        <ellipse cx="102" cy="126" rx="44" ry="22" fill="#0f172a" stroke="#6ee7b7" stroke-width="1.6"/>
        <ellipse cx="102" cy="121" rx="40" ry="18" fill="url(#d31-agar)" stroke="#fef3c7" stroke-width="1.1"/>
        <g fill="#6d28d9" stroke="#e9d5ff" stroke-width="0.6">
          <rect x="78" y="114" width="11" height="3.2" rx="1.6" transform="rotate(-18 83 116)"/>
          <rect x="96" y="111" width="11" height="3.2" rx="1.6" transform="rotate(15 101 113)"/>
          <rect x="114" y="118" width="11" height="3.2" rx="1.6" transform="rotate(-20 119 120)"/>
          <rect x="86" y="126" width="11" height="3.2" rx="1.6" transform="rotate(12 91 128)"/>
          <rect x="106" y="127" width="11" height="3.2" rx="1.6" transform="rotate(-8 111 128)"/>
        </g>
        <!-- Identical Verification Magnifier -->
        <circle cx="158" cy="166" r="22" fill="#3b0d17" stroke="#34d399" stroke-width="1.8"/>
        <rect x="148" y="159" width="11" height="3.2" rx="1.6" fill="#c084fc" transform="rotate(18 153 160)"/>
        <rect x="155" y="170" width="11" height="3.2" rx="1.6" fill="#e879f9" transform="rotate(-22 160 171)"/>
        <path d="M 146 172 L 151 177 L 160 166" fill="none" stroke="#34d399" stroke-width="2" stroke-linecap="round"/>
      </g>

      <!-- ==================== BOTTOM-LEFT: CILIATED RESPIRATORY EPITHELIUM ==================== -->
      <g id="d31-cilia-panel">
        <rect x="18" y="234" width="322" height="270" rx="12" fill="url(#d31-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="18" y="234" width="322" height="4" rx="2" fill="#38bdf8"/>

        <!-- Mucus Sweeping Direction Arrow -->
        <path d="M 294 274 Q 180 256 68 274" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#d31-arr-cyan)"/>

        <!-- Translucent Mucus Layer -->
        <path d="M 32 308 Q 85 288 148 302 T 264 294 Q 302 290 326 304 L 326 334 Q 260 324 180 336 T 32 332 Z" fill="url(#d31-mucus)" stroke="#67e8f9" stroke-width="1.1"/>

        <!-- Blue Spherical Pathogens Trapped in Mucus -->
        <g stroke="#93c5fd" stroke-width="0.9">
          <circle cx="72" cy="312" r="8.5" fill="url(#d31-path-blue)"/>
          <circle cx="114" cy="306" r="9.5" fill="url(#d31-path-blue)"/>
          <circle cx="164" cy="316" r="8" fill="url(#d31-path-blue)"/>
          <circle cx="218" cy="304" r="9" fill="url(#d31-path-blue)"/>
          <circle cx="278" cy="312" r="8.5" fill="url(#d31-path-blue)"/>
          <circle cx="142" cy="322" r="6" fill="url(#d31-path-blue)"/>
          <circle cx="250" cy="319" r="6.5" fill="url(#d31-path-blue)"/>
        </g>

        <!-- Purple Waving Cilia Carpet -->
        <g fill="none" stroke="#c084fc" stroke-width="2.3" stroke-linecap="round">
          <path d="M 42 372 Q 36 346 46 326 M 50 372 Q 44 346 54 326 M 58 372 Q 52 346 62 326 M 66 372 Q 60 346 70 326"/>
          <path d="M 80 372 Q 74 346 84 326 M 88 372 Q 82 346 92 326 M 96 372 Q 90 346 100 326 M 104 372 Q 98 346 108 326"/>
          <path d="M 148 372 Q 142 346 152 326 M 156 372 Q 150 346 160 326 M 164 372 Q 158 346 168 326 M 172 372 Q 166 346 176 326"/>
          <path d="M 186 372 Q 180 346 190 326 M 194 372 Q 188 346 198 326 M 202 372 Q 196 346 206 326 M 210 372 Q 204 346 214 326"/>
          <path d="M 224 372 Q 218 346 228 326 M 232 372 Q 226 346 236 326 M 240 372 Q 234 346 244 326 M 248 372 Q 242 346 252 326"/>
          <path d="M 290 372 Q 284 346 294 326 M 298 372 Q 292 346 302 326 M 306 372 Q 300 346 310 326 M 314 372 Q 308 346 318 326"/>
        </g>

        <!-- Columnar Epithelial Cells + Goblet Mucus Cells -->
        <g stroke="#fbcfe8" stroke-width="1.1">
          <rect x="34" y="370" width="38" height="90" rx="8" fill="url(#d31-cell-col)"/>
          <rect x="74" y="370" width="38" height="90" rx="8" fill="url(#d31-cell-col)"/>
          <!-- Goblet cell 1 -->
          <path d="M 114 370 Q 129 362 144 370 L 140 420 Q 134 446 134 460 L 124 460 Q 124 446 118 420 Z" fill="#0891b2" stroke="#67e8f9"/>
          <ellipse cx="129" cy="390" rx="10" ry="16" fill="#67e8f9" opacity="0.55"/>
          <rect x="146" y="370" width="36" height="90" rx="8" fill="url(#d31-cell-col)"/>
          <rect x="184" y="370" width="36" height="90" rx="8" fill="url(#d31-cell-col)"/>
          <rect x="222" y="370" width="36" height="90" rx="8" fill="url(#d31-cell-col)"/>
          <!-- Goblet cell 2 -->
          <path d="M 260 370 Q 274 362 288 370 L 284 420 Q 279 446 279 460 L 269 460 Q 269 446 264 420 Z" fill="#0891b2" stroke="#67e8f9"/>
          <ellipse cx="274" cy="390" rx="9.5" ry="15" fill="#67e8f9" opacity="0.55"/>
          <rect x="290" y="370" width="36" height="90" rx="8" fill="url(#d31-cell-col)"/>
        </g>
        <!-- Oval Nuclei inside Epithelial Cells -->
        <g fill="#4c1d95" stroke="#c4b5fd" stroke-width="0.8">
          <ellipse cx="53" cy="432" rx="8" ry="13"/>
          <ellipse cx="93" cy="432" rx="8" ry="13"/>
          <ellipse cx="164" cy="432" rx="8" ry="13"/>
          <ellipse cx="202" cy="432" rx="8" ry="13"/>
          <ellipse cx="240" cy="432" rx="8" ry="13"/>
          <ellipse cx="308" cy="432" rx="8" ry="13"/>
        </g>
        <!-- Basement Membrane -->
        <rect x="30" y="460" width="300" height="22" rx="6" fill="#475569" stroke="#94a3b8" stroke-width="1"/>
      </g>

      <!-- ==================== BOTTOM-RIGHT: 3-STAGE INFLAMMATION ==================== -->
      <g id="d31-inflam-panel">
        <rect x="354" y="234" width="428" height="270" rx="12" fill="url(#d31-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="354" y="234" width="428" height="4" rx="2" fill="#f59e0b"/>

        <!-- STAGE 1 (Right, x=642..772): Injury + Pathogens + Histamine -->
        <g id="d31-inf-1">
          <rect x="642" y="264" width="130" height="226" rx="9" fill="#101c30" stroke="#334b73" stroke-width="1"/>
          <circle cx="758" cy="278" r="9.5" fill="#f59e0b"/>
          <text x="758" y="282" text-anchor="middle" fill="#1c1002" font-size="10" font-weight="900">1</text>
          <!-- Skin Dermis & Epidermis with V-wound -->
          <rect x="648" y="326" width="118" height="156" rx="4" fill="url(#d31-dermis)"/>
          <path d="M 648 310 L 694 310 L 708 352 L 722 310 L 766 310 L 766 332 L 724 332 L 708 364 L 692 332 L 648 332 Z" fill="url(#d31-epidermis)" stroke="#9a3412" stroke-width="1"/>
          <!-- Splinter piercing skin -->
          <polygon points="701,274 717,274 710,356 706,356" fill="#92400e" stroke="#fde68a" stroke-width="0.8"/>
          <!-- Green Pathogens entering wound -->
          <g fill="#4ade80" stroke="#14532d" stroke-width="0.7">
            <rect x="703" y="334" width="9" height="3.2" rx="1.5" transform="rotate(20 707 335)"/>
            <rect x="696" y="352" width="9" height="3.2" rx="1.5" transform="rotate(-15 700 353)"/>
            <rect x="712" y="362" width="9" height="3.2" rx="1.5" transform="rotate(35 716 363)"/>
          </g>
          <!-- Histamine glowing burst -->
          <circle cx="708" cy="378" r="24" fill="url(#d31-histglow)"/>
          <g fill="#fbbf24">
            <circle cx="696" cy="372" r="2.4"/><circle cx="718" cy="374" r="2.4"/>
            <circle cx="706" cy="388" r="2.6"/><circle cx="722" cy="390" r="2.2"/>
            <circle cx="692" cy="388" r="2.2"/><circle cx="708" cy="398" r="2.4"/>
          </g>
          <!-- Normal narrow capillary -->
          <rect x="648" y="424" width="118" height="24" fill="url(#d31-capillary)" stroke="#fca5a5" stroke-width="1.1"/>
          <ellipse cx="674" cy="436" rx="7" ry="4" fill="#fca5a5" opacity="0.8"/>
          <ellipse cx="742" cy="436" rx="7" ry="4" fill="#fca5a5" opacity="0.8"/>
          <circle cx="708" cy="436" r="8" fill="url(#d31-phagocyte)" stroke="#f3e8ff" stroke-width="0.9"/>
        </g>

        <!-- STAGE 2 (Middle, x=502..632): Capillary Dilation, Swelling & Extravasation -->
        <g id="d31-inf-2">
          <rect x="502" y="264" width="130" height="226" rx="9" fill="#101c30" stroke="#ef4444" stroke-width="1.3"/>
          <circle cx="618" cy="278" r="9.5" fill="#ef4444"/>
          <text x="618" y="282" text-anchor="middle" fill="#fff" font-size="10" font-weight="900">2</text>
          <!-- Dermis + Red Swollen Epidermis Dome -->
          <rect x="508" y="326" width="118" height="156" rx="4" fill="url(#d31-dermis)"/>
          <path d="M 508 310 Q 536 296 558 308 L 568 344 L 578 308 Q 600 296 626 310 L 626 332 L 580 332 L 568 354 L 556 332 L 508 332 Z" fill="#ef6f6c" stroke="#991b1b" stroke-width="1.1"/>
          <!-- Dilated permeable capillary (wider + dashed endothelial gaps) -->
          <rect x="508" y="410" width="118" height="44" fill="url(#d31-capillary)" stroke="#fca5a5" stroke-width="1.4" stroke-dasharray="12 5"/>
          <ellipse cx="528" cy="434" rx="7.5" ry="4.5" fill="#fca5a5" opacity="0.85"/>
          <ellipse cx="606" cy="434" rx="7.5" ry="4.5" fill="#fca5a5" opacity="0.85"/>
          <!-- Leaking Fluid Arrows -->
          <line x1="538" y1="408" x2="538" y2="380" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#d31-arr-cyan)"/>
          <line x1="598" y1="408" x2="598" y2="380" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#d31-arr-cyan)"/>
          <!-- Phagocyte squeezing out of capillary (Extravasation!) -->
          <path d="M 558 424 Q 552 406 564 398 Q 576 392 580 406 Q 584 420 572 426 Z" fill="url(#d31-phagocyte)" stroke="#f3e8ff" stroke-width="1.2"/>
          <circle cx="566" cy="408" r="3.2" fill="#4c1d95"/><circle cx="572" cy="414" r="3" fill="#4c1d95"/>
          <!-- Second Phagocyte engulfing green pathogens near wound -->
          <path d="M 556 364 Q 550 350 564 348 Q 580 350 578 364 Q 572 376 558 372 Z" fill="url(#d31-phagocyte)" stroke="#f3e8ff" stroke-width="1"/>
          <rect x="564" y="356" width="8.5" height="3" rx="1.4" fill="#4ade80" transform="rotate(20 568 357)"/>
          <rect x="576" y="346" width="8.5" height="3" rx="1.4" fill="#4ade80" transform="rotate(-25 580 347)"/>
        </g>

        <!-- STAGE 3 (Left, x=364..492): Pathogen Clearance & Wound Healing -->
        <g id="d31-inf-3">
          <rect x="364" y="264" width="128" height="226" rx="9" fill="#101c30" stroke="#22c55e" stroke-width="1.3"/>
          <circle cx="478" cy="278" r="9.5" fill="#22c55e"/>
          <text x="478" y="282" text-anchor="middle" fill="#04131a" font-size="10" font-weight="900">3</text>
          <!-- Healing skin + protective clot/scab -->
          <rect x="370" y="326" width="116" height="156" rx="4" fill="url(#d31-dermis)"/>
          <rect x="370" y="310" width="116" height="22" fill="url(#d31-epidermis)" stroke="#9a3412" stroke-width="1"/>
          <!-- Platelet fibrin clot sealing surface -->
          <ellipse cx="428" cy="312" rx="22" ry="7" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1"/>
          <!-- Phagocytes finishing cleanup -->
          <circle cx="416" cy="364" r="10.5" fill="url(#d31-phagocyte)" stroke="#f3e8ff" stroke-width="1"/>
          <circle cx="446" cy="376" r="9.5" fill="url(#d31-phagocyte)" stroke="#f3e8ff" stroke-width="1"/>
          <circle cx="416" cy="364" r="2.2" fill="#4ade80"/><circle cx="446" cy="376" r="2.2" fill="#4ade80"/>
          <!-- Capillary returned to normal diameter -->
          <rect x="370" y="424" width="116" height="24" fill="url(#d31-capillary)" stroke="#fca5a5" stroke-width="1.1"/>
          <ellipse cx="404" cy="436" rx="7" ry="4" fill="#fca5a5" opacity="0.8"/>
          <ellipse cx="452" cy="436" rx="7" ry="4" fill="#fca5a5" opacity="0.8"/>
        </g>

        <!-- Stage transition arrows (RTL) -->
        <line x1="640" y1="376" x2="634" y2="376" stroke="#fbbf24" stroke-width="2" marker-end="url(#d31-arr-amber)"/>
        <line x1="500" y1="376" x2="494" y2="376" stroke="#34d399" stroke-width="2" marker-end="url(#d31-arr-teal)"/>
      </g>

      <!-- Static Decorative Labels (Hidden automatically in Quiz Mode) -->
      <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" pointer-events="none">
        <text x="400" y="35" text-anchor="middle" fill="#6ee7b7" font-size="12.5" font-weight="800">بەدەستهاتەکانی کوخ (شێوە ٣-١) — چاندن لە تاقیگە لە بنەمای ٢ و ٤</text>
        <text x="688" y="84" text-anchor="middle" fill="#fca5a5" font-size="10.5" font-weight="700">گیانەوەری تووشبوو</text>
        <text x="498" y="76" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-weight="800">چاندنی پاک لە تاقیگە</text>
        <text x="308" y="200" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="700">کوتانی گیانەوەری ساغ</text>
        <text x="115" y="76" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-weight="800">دووبارە چاندن لە تاقیگە</text>

        <text x="179" y="254" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="800">ڕووکەشە شانەی کوڵکەدار (شێوە ٣-٢)</text>
        <text x="180" y="286" text-anchor="middle" fill="#bae6fd" font-size="10" font-weight="700">پاڵنان بەرەو گەروو ←</text>
        <text x="180" y="497" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">خانە کوڵکەدارەکان + خانە لینجەدەرەکان</text>

        <text x="568" y="254" text-anchor="middle" fill="#fcd34d" font-size="12" font-weight="800">سێ هەنگاوی وەڵامدانەوەی هەوکردن (شێوە ٣-٣)</text>
        <text x="706" y="476" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="700">هیستامین + برین</text>
        <text x="566" y="476" text-anchor="middle" fill="#fca5a5" font-size="9.5" font-weight="700">فراوانبوون + هەڵلوشێنەر</text>
        <text x="428" y="476" text-anchor="middle" fill="#86efac" font-size="9.5" font-weight="700">مەیین و ساڕێژبوون</text>
      </g>
    `,
    hotspots: [
      {
        num: 1, x: 696, y: 120,
        labelKu: "بنەمای ١ی کوخ: بوونی هۆکاری نەخۆشی لە گیانەوەری تووشبوو",
        labelEn: "Koch's Postulate 1 (Diseased vs Healthy Host)",
        desc: "پێویستە هۆکاری نەخۆشی لە لەشی گیانەوەری تووشبوو بە نەخۆشی هەبێت و لە لەشی گیانەوەری ساغدا نەبێت.",
        wizariNote: "ڕۆبەرت کوخ لێکۆڵینەوەی لە بەکتریای چیلکەیی نەخۆشی ئەنسراکس (Anthrax) کرد (وزاری ٢٠٢٠ خ١)."
      },
      {
        num: 2, x: 498, y: 128,
        labelKu: "بنەمای ٢ی کوخ: جیاکردنەوە و چاندن لە تاقیگە",
        labelEn: "Koch's Postulate 2 (Pure Lab Culture)",
        desc: "پێویستە سامپڵێک لە هۆکاری نەخۆشی لە گیانەوەری تووشبوو جیابکرێتەوە و لە تاقیگە پەرەی پێبدرێت (بچێنرێت) بۆ دڵنیابوون کە تەنها یەک جۆرە.",
        wizariNote: "پرسیاری زۆر گرنگ: بۆچی کوخ بەکتریاکەی چاند؟ بۆ دڵنیابوون لەوەی تەنها یەک جۆرن (وزاری ٢٠٢٠ خ٢)."
      },
      {
        num: 3, x: 308, y: 128,
        labelKu: "بنەمای ٣ی کوخ: کوتانی گیانەوەری ساغ",
        labelEn: "Koch's Postulate 3 (Healthy Host Inoculation)",
        desc: "لە کاتی کوتانی گیانەوەری ساغ بەو هۆکاری نەخۆشییەی جیاکراوەتەوە، پێویستە ئەو گیانەوەرە تووشی هەمان نەخۆشی ببێت.",
        wizariNote: "تەڵەی وزاری: ئەم بنەمایە ناتوانرێت لەسەر مرۆڤ جێبەجێ بکرێت چونکە نایاسایی و ناڕەوشتییە!"
      },
      {
        num: 4, x: 112, y: 126,
        labelKu: "بنەمای ٤ی کوخ: دووبارە جیاکردنەوە و چاندن لە تاقیگە",
        labelEn: "Koch's Postulate 4 (Re-isolation & Lab Verification)",
        desc: "هەنگاوی کۆتاییە: پێویستە هۆکاری نەخۆشی لە گیانەوەری دووەم بەدەست بێت و لە تاقیگە پەرەی پێبدرێت و هەمان هۆکاری گیانەوەری یەکەم بێت.",
        wizariNote: "تێبینی: چاندن لە تاقیگە لە هەردوو بنەمای دووەم و چوارەمدا دووبارە دەبێتەوە (وزاری ٢٠٢١ خ٣)."
      },
      {
        num: 5, x: 114, y: 306,
        labelKu: "لینجە ماددە و هۆکارە گیربووەکانی نەخۆشی",
        labelEn: "Mucus Blanket & Trapped Pathogens",
        desc: "لینجە پەردەکان ناوپۆشی جۆگەکانی هەناسە و ئەندامە ناوەکییەکان دەکەن و شلەیەکی لیق (لینجە ماددە) دەردەدەن کە کاری گرتن و گلدانەوەی هۆکارەکانی نەخۆشییە.",
        wizariNote: "تەڵەی کلاسیک: لینجە پەردە لەسەر ڕووی پێست نییە! و کاری لینجە ماددە تەنها گرتنە نەک فڕێدان (وزاری ٢٠٢١ خ١)."
      },
      {
        num: 6, x: 214, y: 354,
        labelKu: "کوڵکە ترپنەکان (بەرگریی هێڵی یەکەم)",
        labelEn: "Ciliated Respiratory Epithelium (Cilia)",
        desc: "ڕیشووە ئەرخەوانییەکانی سەر خانەکانی ناوپۆشی ڕێڕەوەکانی هەناسەن؛ لینجە ماددە و هۆکارە شینە گیربووەکان بەرەو سەرەوە بە ئاراستەی گەروو پاڵ دەنێن.",
        wizariNote: "پەیوەندی نێوان بەندەکان: قەترانی تووتن (بەندی ٤) ئەم کوڵکانە دادەپۆشێت و ئیفلیجیان دەکات!"
      },
      {
        num: 7, x: 708, y: 374,
        labelKu: "دەردانی هیستامین لە خانە تێکشکاوەکان (هەنگاوی ١)",
        labelEn: "Histamine Release by Damaged Cells",
        desc: "کاتێک پێست دەبڕێت یان هۆکاری نەخۆشی پەلامار دەدات، خانە تێکشکاوەکان ماددەی کیمیایی هیستامین دەردەدەن کە ورژمی خوێن و پیاڕۆیی موولوولەکان زیاد دەکات.",
        wizariNote: "تەڵەی وزاری ٢٠٢٢ خ٢ و ٢٠٢٤ خ٢: هیستامین هۆکاری نەخۆشی تێکناشکێنێت و مەیین دروست ناکات (مەیین کاری پەڕەکانی خوێنە)!"
      },
      {
        num: 8, x: 568, y: 414,
        labelKu: "فراوانبوونی موولوولە و دەرچوونی خانە هەڵلوشێنەرەکان (هەنگاوی ٢–٣)",
        labelEn: "Capillary Dilation & Phagocyte Extravasation",
        desc: "موولوولەکان هەڵدەئاوسێن و شلە دەپاڵێورێت (سووربوونەوە، هەڵئاوسان، گەرمی و ئازار)؛ خڕۆکە سپییە هاوتاکان و هەڵلوشێنەرەکان بە دیواردا تێدەپەڕن و هۆکارەکان قووت دەدەن تا برین ساڕێژ دەبێت.",
        wizariNote: "خڕۆکە سپییە هاوتاکان (Neutrophils) زۆرترین جۆری خانە هەڵلوشێنەرەکانن لە لەشدا."
      }
    ]
  },

  // ==========================================================================
  // 2. diag-3-2 — Lymphoid Organs & Antigen-Receptor 3D Complementarity
  // ==========================================================================
  {
    id: "diag-3-2",
    chapter: 3,
    figRef: "شێوە 3-5 & 3-6",
    title: "ئەندامەکانی بەرگری و تەواوکاری دژەپەیداکەر-وەرگر",
    subtitle: "Lymphoid Organs of the Human Body & 3D Antigen–Receptor Complementarity",
    priority: "P0",
    testedIn: "٢٠١٥ خ١، ٢٠١٨ ب، ٢٠١٩ ب، ٢٠٢٠ خ٢، ٢٠٢٤ خ٢",
    examTip: "تەڵە دووبارەکانی وزاری: خانەکانی B و T هەردووکیان لە مۆخی ئێسک پەیدادەبن (B لە مۆخ و T لە ثایمۆس گەشە تەواو دەکەن)؛ سپڵ لە خوێن و لیمفە گرێ لە لیمف هۆکار کۆدەکەنەوە؛ هەر لیمفەخانەیەک تەنها یەک جۆر وەرگری هەیە!",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d32-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0d1729"/>
          <stop offset="100%" stop-color="#13223b"/>
        </linearGradient>
        <linearGradient id="d32-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#152540"/>
          <stop offset="100%" stop-color="#0f1b30"/>
        </linearGradient>
        <linearGradient id="d32-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#283d63" stop-opacity="0.88"/>
          <stop offset="50%" stop-color="#1c2d4a" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#16243d" stop-opacity="0.9"/>
        </linearGradient>
        <radialGradient id="d32-thymus" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="55%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </radialGradient>
        <radialGradient id="d32-spleen" cx="35%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#fda4af"/>
          <stop offset="50%" stop-color="#e11d48"/>
          <stop offset="100%" stop-color="#881337"/>
        </radialGradient>
        <linearGradient id="d32-marrow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fb7185"/>
          <stop offset="50%" stop-color="#dc2626"/>
          <stop offset="100%" stop-color="#7f1d1d"/>
        </linearGradient>
        <radialGradient id="d32-lymph1" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#7dd3fc"/>
          <stop offset="55%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#0c4a6e"/>
        </radialGradient>
        <radialGradient id="d32-lymph2" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#d8b4fe"/>
          <stop offset="55%" stop-color="#9333ea"/>
          <stop offset="100%" stop-color="#4c1d95"/>
        </radialGradient>
        <radialGradient id="d32-lymph3" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#5eead4"/>
          <stop offset="55%" stop-color="#0d9488"/>
          <stop offset="100%" stop-color="#134e4a"/>
        </radialGradient>
        <radialGradient id="d32-pathA" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#fcd34d"/>
          <stop offset="60%" stop-color="#d97706"/>
          <stop offset="100%" stop-color="#78350f"/>
        </radialGradient>
        <radialGradient id="d32-pathB" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#fda4af"/>
          <stop offset="60%" stop-color="#e11d48"/>
          <stop offset="100%" stop-color="#881337"/>
        </radialGradient>
      </defs>

      <!-- Outer Frame -->
      <rect x="6" y="6" width="788" height="508" rx="16" fill="url(#d32-plate)" stroke="#294063" stroke-width="1.6"/>

      <!-- ==================== LEFT PANEL: HUMAN LYMPHOID ORGANS (FIG 3-5) ==================== -->
      <g id="d32-body-panel">
        <rect x="18" y="16" width="344" height="488" rx="12" fill="url(#d32-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="18" y="16" width="344" height="4" rx="2" fill="#8b5cf6"/>

        <!-- Human Anterior Silhouette -->
        <path d="M 190 46
                 C 214 46, 224 64, 222 88
                 C 220 106, 212 118, 208 124
                 L 210 140
                 C 238 144, 268 156, 282 180
                 L 304 282 C 308 298, 290 306, 282 292 L 260 218
                 L 256 322 C 264 352, 260 398, 250 486
                 L 210 486 L 200 374 C 194 366, 186 366, 180 374
                 L 170 486 L 130 486 C 120 398, 116 352, 124 322
                 L 120 218 L 98 292 C 90 306, 72 298, 76 282
                 L 98 180 C 112 156, 142 144, 170 140
                 L 172 124 C 168 118, 160 106, 158 88
                 C 156 64, 166 46, 190 46 Z"
              fill="url(#d32-body)" stroke="#60a5fa" stroke-opacity="0.45" stroke-width="1.6"/>

        <!-- Subtle Ribcage Reference -->
        <g fill="none" stroke="#94a3b8" stroke-opacity="0.18" stroke-width="2">
          <path d="M 150 176 Q 190 166 230 176"/>
          <path d="M 144 196 Q 190 186 236 196"/>
          <path d="M 142 216 Q 190 206 238 216"/>
          <path d="M 146 236 Q 190 226 234 236"/>
        </g>

        <!-- Flat Pelvic Bone & Long Femur Bone with Cutaway Red Bone Marrow -->
        <g id="d32-bones">
          <!-- Pelvis (flat bone — ئێسکی پان) -->
          <path d="M 134 316 Q 124 334 138 358 Q 160 368 178 354 L 202 354 Q 220 368 242 358 Q 256 334 246 316 Q 226 322 204 334 L 176 334 Q 154 322 134 316 Z"
                fill="#e2e8f0" fill-opacity="0.24" stroke="#cbd5e1" stroke-width="1.2"/>
          <!-- Marrow cutaway in flat iliac bone -->
          <path d="M 138 326 Q 148 332 154 352 Q 140 356 136 340 Z" fill="url(#d32-marrow)" stroke="#fecdd3" stroke-width="1"/>
          <!-- Right Femur (long bone — ئێسکی درێژ) -->
          <path d="M 144 366 Q 154 362 162 372 L 158 474 Q 150 480 142 474 L 140 374 Z"
                fill="#e2e8f0" fill-opacity="0.32" stroke="#cbd5e1" stroke-width="1.3"/>
          <!-- Marrow cavity inside femur -->
          <rect x="145" y="380" width="9" height="80" rx="4.5" fill="url(#d32-marrow)" stroke="#fda4af" stroke-width="0.9"/>
        </g>

        <!-- Lymphatic Vessel Network (لیمفە لوولەکان) -->
        <g fill="none" stroke="#a78bfa" stroke-width="1.8" stroke-linecap="round" opacity="0.9">
          <!-- Thoracic duct & central trunk -->
          <path d="M 190 132 L 190 318"/>
          <path d="M 190 156 Q 156 164 128 196 Q 108 228 94 274"/>
          <path d="M 190 156 Q 224 164 252 196 Q 272 228 286 274"/>
          <path d="M 190 136 Q 174 126 168 106"/>
          <path d="M 190 136 Q 206 126 212 106"/>
          <!-- Abdominal & Pelvic lymphatics -->
          <path d="M 190 250 Q 214 252 232 258"/>
          <path d="M 190 296 Q 168 326 162 360 Q 156 410 152 476"/>
          <path d="M 190 296 Q 216 322 232 350 Q 242 406 234 476"/>
          <path d="M 128 206 Q 144 254 164 294"/>
          <path d="M 252 206 Q 246 266 250 332"/>
        </g>

        <!-- Adenoid (ئەدینۆید — posterior nasopharynx) -->
        <ellipse cx="192" cy="76" rx="10" ry="6.5" fill="#e879f9" stroke="#fdf4ff" stroke-width="1.3"/>

        <!-- Tonsils (دوو ئاڵووەکە — pharynx) -->
        <ellipse cx="176" cy="108" rx="6.5" ry="8" fill="#f472b6" stroke="#fce7f3" stroke-width="1.1"/>
        <ellipse cx="204" cy="108" rx="6.5" ry="8" fill="#f472b6" stroke="#fce7f3" stroke-width="1.1"/>

        <!-- Thymus Gland (ثایمۆسە ڕژێن — bilobed above heart) -->
        <path d="M 190 164 C 176 162, 168 182, 174 202 C 180 212, 188 204, 190 194 C 192 204, 200 212, 206 202 C 212 182, 204 162, 190 164 Z"
              fill="url(#d32-thymus)" stroke="#fef3c7" stroke-width="1.3"/>

        <!-- Spleen (سپڵ — anatomical LEFT = viewer's RIGHT side of upper abdomen!) -->
        <path d="M 224 244 C 242 234, 256 252, 252 272 C 248 286, 232 288, 224 274 C 218 264, 218 250, 224 244 Z"
              fill="url(#d32-spleen)" stroke="#fecdd3" stroke-width="1.4"/>

        <!-- Lymph Nodes Clusters (لیمفە گرێیەکان: Cervical, Axillary, Abdominal, Inguinal) -->
        <g fill="#c084fc" stroke="#f5f3ff" stroke-width="0.9">
          <!-- Cervical -->
          <ellipse cx="170" cy="128" rx="4.2" ry="3"/>
          <ellipse cx="210" cy="128" rx="4.2" ry="3"/>
          <ellipse cx="176" cy="140" rx="3.8" ry="2.8"/>
          <ellipse cx="204" cy="140" rx="3.8" ry="2.8"/>
          <!-- Axillary (armpits) -->
          <ellipse cx="126" cy="196" rx="5.5" ry="3.8" transform="rotate(-25 126 196)"/>
          <ellipse cx="132" cy="208" rx="4.8" ry="3.4"/>
          <ellipse cx="120" cy="214" rx="4.5" ry="3.2"/>
          <ellipse cx="254" cy="196" rx="5.5" ry="3.8" transform="rotate(25 254 196)"/>
          <ellipse cx="248" cy="208" rx="4.8" ry="3.4"/>
          <!-- Abdominal -->
          <ellipse cx="190" cy="272" rx="4.5" ry="3.2"/>
          <ellipse cx="182" cy="288" rx="4.2" ry="3"/>
          <!-- Inguinal (groin) -->
          <ellipse cx="164" cy="348" rx="5" ry="3.5" transform="rotate(25 164 348)"/>
          <ellipse cx="218" cy="348" rx="5" ry="3.5" transform="rotate(-25 218 348)"/>
          <ellipse cx="228" cy="360" rx="4.5" ry="3.2"/>
        </g>
      </g>

      <!-- ==================== RIGHT PANEL: 3 LYMPHOCYTES & 3D COMPLEMENTARITY (FIG 3-6) ==================== -->
      <g id="d32-specificity-panel">
        <rect x="376" y="16" width="406" height="488" rx="12" fill="url(#d32-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="376" y="16" width="406" height="4" rx="2" fill="#06b6d4"/>

        <!-- ROW 1: Lymphocyte #1 (V-Notch Receptors) + Triangular Antigens => MATCH -->
        <rect x="390" y="54" width="378" height="134" rx="10" fill="#0f1d33" stroke="#1e3a5f" stroke-width="1.1"/>
        <!-- Pathogen A (spiky triangular antigens) -->
        <circle cx="444" cy="122" r="24" fill="url(#d32-pathA)" stroke="#fef3c7" stroke-width="1.2"/>
        <g fill="#fbbf24" stroke="#78350f" stroke-width="0.9">
          <polygon points="444,82 436,98 452,98"/>
          <polygon points="484,122 468,114 468,130"/>
          <polygon points="444,162 436,146 452,146"/>
          <polygon points="404,122 420,114 420,130"/>
          <polygon points="471,95 456,102 465,111"/>
          <polygon points="471,149 465,133 456,142"/>
        </g>
        <!-- Lymphocyte #1 (all identical V-notch receptors!) -->
        <circle cx="592" cy="122" r="34" fill="url(#d32-lymph1)" stroke="#bae6fd" stroke-width="1.4"/>
        <circle cx="592" cy="122" r="18" fill="#1e3a8a" stroke="#7dd3fc" stroke-width="1"/>
        <!-- V-notch 3D receptors around Lymphocyte #1 -->
        <g fill="#38bdf8" stroke="#e0f2fe" stroke-width="0.9">
          <!-- Left receptor -->
          <path d="M 558 117 L 542 117 L 534 109 L 534 114 L 543 122 L 534 130 L 534 135 L 542 127 L 558 127 Z"/>
          <!-- Right receptor -->
          <path d="M 626 117 L 642 117 L 650 109 L 650 114 L 641 122 L 650 130 L 650 135 L 642 127 L 626 127 Z"/>
          <!-- Top receptor -->
          <path d="M 587 88 L 587 74 L 579 66 L 584 66 L 592 75 L 600 66 L 605 66 L 597 74 L 597 88 Z"/>
          <!-- Bottom receptor -->
          <path d="M 587 156 L 587 170 L 579 178 L 584 178 L 592 169 L 600 178 L 605 178 L 597 170 L 597 156 Z"/>
        </g>
        <!-- Zoomed Match #1 Badge -->
        <rect x="676" y="76" width="80" height="92" rx="10" fill="#072821" stroke="#22c55e" stroke-width="1.6"/>
        <polygon points="716,120 704,98 728,98" fill="#fbbf24" stroke="#fef3c7" stroke-width="1"/>
        <path d="M 702 110 L 716 124 L 730 110 L 730 124 L 721 132 L 721 146 L 711 146 L 711 132 L 702 124 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1"/>
        <circle cx="746" cy="88" r="9" fill="#22c55e"/>
        <path d="M 741 88 L 745 92 L 751 84" fill="none" stroke="#04131a" stroke-width="2" stroke-linecap="round"/>

        <!-- ROW 2: Lymphocyte #2 (C-Cup Receptors) + Round Antigens => MATCH -->
        <rect x="390" y="200" width="378" height="134" rx="10" fill="#0f1d33" stroke="#1e3a5f" stroke-width="1.1"/>
        <!-- Pathogen B (spherical knob antigens) -->
        <circle cx="444" cy="268" r="24" fill="url(#d32-pathB)" stroke="#fecdd3" stroke-width="1.2"/>
        <g fill="#fb7185" stroke="#881337" stroke-width="0.9">
          <line x1="444" y1="244" x2="444" y2="233" stroke="#fda4af" stroke-width="3"/><circle cx="444" cy="229" r="7"/>
          <line x1="468" y1="268" x2="479" y2="268" stroke="#fda4af" stroke-width="3"/><circle cx="483" cy="268" r="7"/>
          <line x1="444" y1="292" x2="444" y2="303" stroke="#fda4af" stroke-width="3"/><circle cx="444" cy="307" r="7"/>
          <line x1="420" y1="268" x2="409" y2="268" stroke="#fda4af" stroke-width="3"/><circle cx="405" cy="268" r="7"/>
        </g>
        <!-- Lymphocyte #2 (all identical C-cup receptors!) -->
        <circle cx="592" cy="268" r="34" fill="url(#d32-lymph2)" stroke="#f3e8ff" stroke-width="1.4"/>
        <circle cx="592" cy="268" r="18" fill="#3b0764" stroke="#d8b4fe" stroke-width="1"/>
        <!-- C-Cup 3D receptors -->
        <g fill="#c084fc" stroke="#faf5ff" stroke-width="0.9">
          <!-- Left cup -->
          <path d="M 558 263 L 544 263 C 534 256, 534 280, 544 273 L 558 273 Z"/>
          <path d="M 544 258 A 10 10 0 1 0 544 278 L 544 273 A 5.5 5.5 0 1 1 544 263 Z"/>
          <!-- Right cup -->
          <path d="M 626 263 L 640 263 L 640 273 L 626 273 Z"/>
          <path d="M 640 258 A 10 10 0 1 1 640 278 L 640 273 A 5.5 5.5 0 1 0 640 263 Z"/>
          <!-- Top cup -->
          <path d="M 587 234 L 587 220 L 597 220 L 597 234 Z"/>
          <path d="M 582 220 A 10 10 0 1 0 602 220 L 597 220 A 5.5 5.5 0 1 1 587 220 Z"/>
          <!-- Bottom cup -->
          <path d="M 587 302 L 587 316 L 597 316 L 597 302 Z"/>
          <path d="M 582 316 A 10 10 0 1 1 602 316 L 597 316 A 5.5 5.5 0 1 0 587 316 Z"/>
        </g>
        <!-- Zoomed Match #2 Badge -->
        <rect x="676" y="222" width="80" height="92" rx="10" fill="#072821" stroke="#22c55e" stroke-width="1.6"/>
        <circle cx="716" cy="252" r="10" fill="#fb7185" stroke="#fecdd3" stroke-width="1"/>
        <path d="M 702 252 A 14 14 0 0 0 730 252 L 730 262 L 721 270 L 721 290 L 711 290 L 711 270 L 702 262 Z" fill="#c084fc" stroke="#faf5ff" stroke-width="1"/>
        <circle cx="746" cy="234" r="9" fill="#22c55e"/>
        <path d="M 741 234 L 745 238 L 751 230" fill="none" stroke="#04131a" stroke-width="2" stroke-linecap="round"/>

        <!-- ROW 3: Lymphocyte #3 (Square Slot Receptors) vs Round/Triangle Antigen => FAILS TO BIND! -->
        <rect x="390" y="346" width="378" height="144" rx="10" fill="#1a1222" stroke="#ef4444" stroke-width="1.3"/>
        <!-- Pathogen A (triangular) trying to bind Lymphocyte #3 -->
        <circle cx="444" cy="416" r="24" fill="url(#d32-pathA)" stroke="#fef3c7" stroke-width="1.2"/>
        <g fill="#fbbf24" stroke="#78350f" stroke-width="0.9">
          <polygon points="444,378 436,393 452,393"/>
          <polygon points="482,416 467,408 467,424"/>
          <polygon points="444,454 436,439 452,439"/>
          <polygon points="406,416 421,408 421,424"/>
        </g>
        <!-- Lymphocyte #3 (Rectangular T-peg/square receptors — WRONG SHAPE!) -->
        <circle cx="592" cy="416" r="34" fill="url(#d32-lymph3)" stroke="#99f6e4" stroke-width="1.4"/>
        <circle cx="592" cy="416" r="18" fill="#115e59" stroke="#5eead4" stroke-width="1"/>
        <g fill="#2dd4bf" stroke="#ccfbf1" stroke-width="0.9">
          <!-- Rectangular bar/peg receptors -->
          <path d="M 558 411 L 544 411 L 544 401 L 537 401 L 537 431 L 544 431 L 544 421 L 558 421 Z"/>
          <path d="M 626 411 L 640 411 L 640 401 L 647 401 L 647 431 L 640 431 L 640 421 L 626 421 Z"/>
          <path d="M 587 382 L 587 368 L 577 368 L 577 361 L 607 361 L 607 368 L 597 368 L 597 382 Z"/>
          <path d="M 587 450 L 587 464 L 577 464 L 577 471 L 607 471 L 607 464 L 597 464 L 597 450 Z"/>
        </g>
        <!-- Zoomed Mismatch / Repulsion Badge -->
        <rect x="676" y="368" width="80" height="96" rx="10" fill="#2c0f18" stroke="#ef4444" stroke-width="1.6"/>
        <polygon points="716,406 704,386 728,386" fill="#fbbf24" stroke="#fef3c7" stroke-width="1"/>
        <!-- Red repulsion zig-zag / gap -->
        <path d="M 700 414 L 708 410 L 716 415 L 724 410 L 732 414" fill="none" stroke="#f87171" stroke-width="1.8" stroke-dasharray="3 2"/>
        <!-- Flat peg receptor unable to receive triangle -->
        <path d="M 702 422 L 730 422 L 730 431 L 721 431 L 721 452 L 711 452 L 711 431 L 702 431 Z" fill="#2dd4bf" stroke="#ccfbf1" stroke-width="1"/>
        <circle cx="746" cy="380" r="9" fill="#ef4444"/>
        <path d="M 742 376 L 750 384 M 750 376 L 742 384" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
      </g>

      <!-- Static Decorative Labels (Hidden in Quiz Mode) -->
      <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" pointer-events="none">
        <text x="190" y="37" text-anchor="middle" fill="#c4b5fd" font-size="12.5" font-weight="800">ئەندامەکانی بەرگرییە کۆئەندام (شێوە ٣-٥)</text>
        <text x="242" y="78" fill="#f0abfc" font-size="9.5" font-weight="700">ئەدینۆید</text>
        <text x="234" y="110" fill="#f9a8d4" font-size="9.5" font-weight="700">ئاڵووەکان</text>
        <text x="228" y="176" fill="#fcd34d" font-size="9.5" font-weight="700">ثایمۆس</text>
        <text x="266" y="264" fill="#fda4af" font-size="10" font-weight="800">سپڵ (چەپ)</text>
        <text x="86" y="424" text-anchor="middle" fill="#fca5a5" font-size="9.5" font-weight="700">مۆخی ئێسک</text>
        <text x="86" y="438" text-anchor="middle" fill="#94a3b8" font-size="8.5">(پان و درێژ)</text>

        <text x="579" y="37" text-anchor="middle" fill="#67e8f9" font-size="12.5" font-weight="800">تەواوکاری سێ دووری دژەپەیداکەر و وەرگر (شێوە ٣-٦)</text>
        <text x="444" y="70" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="700">دژەپەیداکەر</text>
        <text x="592" y="70" text-anchor="middle" fill="#bae6fd" font-size="9.5" font-weight="700">لیمفە خانە (١)</text>
        <text x="716" y="160" text-anchor="middle" fill="#86efac" font-size="9" font-weight="800">تەواوکەرە ✓</text>
        <text x="592" y="214" text-anchor="middle" fill="#e9d5ff" font-size="9.5" font-weight="700">لیمفە خانە (٢)</text>
        <text x="716" y="306" text-anchor="middle" fill="#86efac" font-size="9" font-weight="800">تەواوکەرە ✓</text>
        <text x="592" y="359" text-anchor="middle" fill="#99f6e4" font-size="9.5" font-weight="700">لیمفە خانە (٣)</text>
        <text x="716" y="482" text-anchor="middle" fill="#fca5a5" font-size="9.5" font-weight="800">بەستنەوەی نییە ✕</text>
      </g>
    `,
    hotspots: [
      {
        num: 1, x: 192, y: 74,
        labelKu: "ئەدینۆید",
        labelEn: "Adenoid",
        desc: "شانەیەکی لیمفییە لە بەشی سەرەوەی پشتی لووت و قوڕگدا؛ بەشدارە لە ناسینەوە و بەرەنگاربوونەوەی هۆکارەکانی نەخۆشی کە لە ڕێی لووتەوە دەچنە ژوورەوە.",
        wizariNote: "بەپێی شێوەی ٣-٥ بەشێکە لە ئەندامەکانی بەرگرییە کۆئەندام و لیمفەخانەی تێدایە."
      },
      {
        num: 2, x: 174, y: 112,
        labelKu: "دوو ئاڵووەکە",
        labelEn: "Tonsils",
        desc: "دوو شانەی لیمفین لە قوڕگدا؛ لیمفە خانەکانیان تێدایە و هۆکارەکانی نەخۆشی دەناسنەوە کە بە هەوا یان خۆراکدا دەچنە دەم و قوڕگ.",
        wizariNote: "هەموو پێکهێنەرەکانی بەرگرییە کۆئەندام (لەوانە ئەدینۆید و ئاڵووەکان) خڕۆکەی سپی و لیمفەخانەیان تێدایە."
      },
      {
        num: 3, x: 190, y: 184,
        labelKu: "ثایمۆسە ڕژێن (سایمۆسە ڕژێن)",
        labelEn: "Thymus Gland",
        desc: "دەکەوێتە پشت ئێسکی کۆڵە لە قەفەزەی سنگ و لە سەرووی دڵ؛ یارمەتی بەرهەمهێنان و تەواوکردنی گەشەی خانەکانی T دەدات دوای گواستنەوەیان لە مۆخی ئێسکەوە.",
        wizariNote: "زۆر دووبارە لە وزاری (٢٠١٨ ب پیتی A): جیاوازی T لە B تەواوکردنی گەشەیەتی لە ثایمۆسە ڕژێندا نەک دروستبوونی!"
      },
      {
        num: 4, x: 124, y: 204,
        labelKu: "لیمفە گرێیەکان",
        labelEn: "Lymph Nodes",
        desc: "بە درێژایی لیمفە لوولەکان لە لەشدا بڵاون (بەچڕی لە مل، بنباڵ و حەوز)؛ هۆکارەکانی نەخۆشی لە شلەی لیمف کۆدەکەنەوە و بۆ لیمفە خانەکان دەریان دەخەن.",
        wizariNote: "تەڵەی وزاری ٢٠٢١ خ٢: لیمفە گرێ لە لیمف هۆکار کۆدەکاتەوە نەک لە خوێن؛ هەڵئاوسانیان نیشانەی قۆناغی ٢ی HIVـە!"
      },
      {
        num: 5, x: 238, y: 260,
        labelKu: "سپڵ",
        labelEn: "Spleen",
        desc: "گەورەترین لیمفە ئەندامە لە لای چەپی سکی کەلێن؛ خڕۆکە سوورە ساغەکان کۆدەکاتەوە، کۆنەکان لێکهەڵدەوەشێنێت، بەشدارە لە پەرەسەندنی لیمفەخانە و هۆکاری نەخۆشی لە خوێن کۆدەکاتەوە.",
        wizariNote: "زۆر گرنگ (٢٠١٨ ب پیتی B و ٢٠٢٢ خ٢): سپڵ هۆکاری نەخۆشی لە خوێن کۆدەکاتەوە نەک لە لیمف!"
      },
      {
        num: 6, x: 252, y: 334,
        labelKu: "لیمفە لوولەکان",
        labelEn: "Lymphatic Vessels",
        desc: "تۆڕێکن لە لوولەکان لە هەموو لەشدا کە لیمف (شلەی پاڵێوراوی خوێن) و لیمفە خانەکان بەناو لیمفە گرێیەکاندا دەگوازنەوە.",
        wizariNote: "لێکچوونی هەموو ئەندامە لیمفییەکان: هەموویان لیمفە خانەیان تێدایە."
      },
      {
        num: 7, x: 146, y: 392,
        labelKu: "مۆخی ئێسک (لە ئێسکی پان و ئێسکی درێژ)",
        labelEn: "Bone Marrow (Flat & Long Bones)",
        desc: "لە ناو ئێسکە درێژەکان و ئێسکی پاندا هەیە؛ ڕۆژانە بلیۆنان لیمفە خانەی نوێ (هەردوو B و T) بەرهەم دەهێنێت و خانەکانی B هەر لێرە گەشەیان تەواو دەکەن.",
        wizariNote: "تەڵەی وزاری ٢٠٢١ خ٣: هەردوو B و T لە مۆخی ئێسک دروست دەبن، تەنها B هەر لە مۆخی ئێسک گەشەی تەواو دەکات!"
      },
      {
        num: 8, x: 592, y: 122,
        labelKu: "وەرگرە پرۆتینی سێ دووری و تەواوکاری (لیمفەخانەی ١ و ٢)",
        labelEn: "3D Complementary Receptor–Antigen Binding",
        desc: "هەر لیمفە خانەیەک لەسەر ڕووی پەردەکەی تەنها یەک جۆر و شێوەی بێهاوتا لە وەرگری پرۆتینی سێ دووری هەیە و تەنها بەو دژەپەیداکەرەوە دەبەسترێت کە شێوەی تەواوکەری هەیە.",
        wizariNote: "پرسیاری بەناوبانگی وزاری ٢٠٢٠ خ٢ (W, X, Y, Z): هەموو وەرگرەکانی سەر یەک لیمفەخانە هەمان شێوەن!"
      },
      {
        num: 9, x: 716, y: 416,
        labelKu: "نەگونجانی شێوە و نەبوونی بەستنەوە (لیمفەخانەی ٣)",
        labelEn: "Steric Mismatch — No Binding (Lymphocyte #3)",
        desc: "لیمفەخانەی ژمارە ٣ وەرگرە پرۆتینەکانی شێوەیان تەواوکەری دژەپەیداکەرەکە نییە، بۆیە ناتوانێت پێوەی ببەسترێت؛ ئەمە هۆکاری تایبەتی (جۆریەتی) بەرگرییە کۆئەندامە.",
        wizariNote: "وزاری ٢٠١٥ خ١ و پێداچوونەوەی کەرتی ٣-٢: بۆیە چاکبوونەوە لە هەڵامەت هیچ بەرگرییەک دژی ئەنفلۆنزا دروست ناکات!"
      }
    ]
  },

  // ==========================================================================
  // 3. diag-3-3 — The 9 Steps of Specific Immune Response (Cell-Mediated & Humoral)
  // ==========================================================================
  {
    id: "diag-3-3",
    chapter: 3,
    figRef: "شێوە 3-7",
    title: "نۆ هەنگاوەکەی وەڵامدانەوەی بەرگریی تایبەت (خانەیی و دەردانی)",
    subtitle: "Complete 9-Step Specific Immune Flowchart: Initiation, Cell-Mediated & Humoral Branches",
    priority: "P0",
    testedIn: "٢٠١٩ خ١، ٢٠٢١ ب، ٢٠٢١ خ٢، ٢٠٢١ خ٣، ٢٠٢٢ ب، ٢٠٢٢ خ١، ٢٠٢٤ خ١، ٢٠٢٤ خ٢",
    examTip: "پڕ-پرسیارترین شێوەی بەندی ٣! ئینتەرلۆکین ١ ← هەڵلوشێنەری گەورە دەریدەدات؛ ئینتەرلۆکین ٢ ← T یارمەتیدەر دەریدەدات؛ پلازمە خانە وەرگری سەر ڕووی نییە و لە چرکەیەکدا 30,000 دژەتەن دەردەدات؛ هەردوو لقەکە لە هەمان کاتدا ڕوودەدەن!",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d33-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0c1526"/>
          <stop offset="100%" stop-color="#13213a"/>
        </linearGradient>
        <linearGradient id="d33-zone-init" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#162844"/>
          <stop offset="100%" stop-color="#101d34"/>
        </linearGradient>
        <linearGradient id="d33-zone-cell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#28162a"/>
          <stop offset="100%" stop-color="#171225"/>
        </linearGradient>
        <linearGradient id="d33-zone-hum" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f2538"/>
          <stop offset="100%" stop-color="#0c1a2e"/>
        </linearGradient>
        <radialGradient id="d33-macro" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#60a5fa"/>
          <stop offset="55%" stop-color="#2563eb"/>
          <stop offset="100%" stop-color="#1e3a8a"/>
        </radialGradient>
        <radialGradient id="d33-thelp" cx="35%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#d8b4fe"/>
          <stop offset="55%" stop-color="#9333ea"/>
          <stop offset="100%" stop-color="#4c1d95"/>
        </radialGradient>
        <radialGradient id="d33-tcyt" cx="35%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#fda4af"/>
          <stop offset="55%" stop-color="#e11d48"/>
          <stop offset="100%" stop-color="#881337"/>
        </radialGradient>
        <radialGradient id="d33-host" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#86efac"/>
          <stop offset="55%" stop-color="#16a34a"/>
          <stop offset="100%" stop-color="#14532d"/>
        </radialGradient>
        <radialGradient id="d33-bcell" cx="35%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#67e8f9"/>
          <stop offset="55%" stop-color="#0891b2"/>
          <stop offset="100%" stop-color="#164e63"/>
        </radialGradient>
        <radialGradient id="d33-mem" cx="35%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#c7d2fe"/>
          <stop offset="55%" stop-color="#6366f1"/>
          <stop offset="100%" stop-color="#312e81"/>
        </radialGradient>
        <radialGradient id="d33-plasma" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="55%" stop-color="#d97706"/>
          <stop offset="100%" stop-color="#78350f"/>
        </radialGradient>
        <radialGradient id="d33-virus" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="55%" stop-color="#f97316"/>
          <stop offset="100%" stop-color="#9a3412"/>
        </radialGradient>
        <marker id="d33-arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#fbbf24"/>
        </marker>
        <marker id="d33-arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#fb7185"/>
        </marker>
        <marker id="d33-arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#38bdf8"/>
        </marker>
      </defs>

      <!-- Outer Frame -->
      <rect x="6" y="6" width="788" height="508" rx="16" fill="url(#d33-plate)" stroke="#294063" stroke-width="1.6"/>

      <!-- ==================== ZONE 1 (TOP-RIGHT): SHARED INITIATION (STEPS 1-3) ==================== -->
      <rect x="410" y="16" width="372" height="222" rx="12" fill="url(#d33-zone-init)" stroke="#3b82f6" stroke-opacity="0.45" stroke-width="1.3"/>
      <rect x="410" y="16" width="372" height="4" rx="2" fill="#60a5fa"/>

      <!-- Step 1: Virus + Macrophage Engulfment + Antigen Presentation -->
      <!-- Incoming Spiky Virus -->
      <g id="d33-virus-1">
        <circle cx="754" cy="74" r="11" fill="url(#d33-virus)" stroke="#fef08a" stroke-width="1"/>
        <polygon points="754,56 750,64 758,64" fill="#fbbf24"/>
        <polygon points="754,92 750,84 758,84" fill="#fbbf24"/>
        <polygon points="736,74 744,70 744,78" fill="#fbbf24"/>
        <polygon points="772,74 764,70 764,78" fill="#fbbf24"/>
      </g>
      <!-- Amoeba-like Macrophage -->
      <path d="M 730 88 C 722 60, 686 52, 668 68 C 652 80, 650 112, 666 130 C 682 146, 718 144, 734 126 C 744 114, 742 98, 726 98 C 718 98, 716 90, 730 88 Z"
            fill="url(#d33-macro)" stroke="#93c5fd" stroke-width="1.5"/>
      <!-- Macrophage Kidney Nucleus + Engulfed Virus Inside -->
      <path d="M 684 82 C 674 88, 676 114, 690 116 C 700 118, 704 108, 696 100 C 692 94, 700 84, 684 82 Z" fill="#1e1b4b" stroke="#93c5fd" stroke-width="0.9"/>
      <circle cx="716" cy="108" r="7" fill="url(#d33-virus)" opacity="0.9"/>
      <!-- Presented Viral Antigen on Macrophage Left Surface -->
      <polygon points="642,108 656,101 656,115" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.1"/>
      <polygon points="658,76 668,85 656,90" fill="#fbbf24" stroke="#fef3c7" stroke-width="0.9"/>

      <!-- Step 2: Helper T Binding + IL-1 Secretion -->
      <!-- Helper T Cell #1 docking onto antigen -->
      <circle cx="586" cy="108" r="26" fill="url(#d33-thelp)" stroke="#f3e8ff" stroke-width="1.4"/>
      <circle cx="586" cy="108" r="13" fill="#3b0764" stroke="#d8b4fe" stroke-width="0.9"/>
      <!-- Complementary V-Receptor on Helper T docking with viral antigen -->
      <path d="M 612 103 L 628 103 L 642 96 L 642 102 L 633 108 L 642 114 L 642 120 L 628 113 L 612 113 Z" fill="#e879f9" stroke="#fdf4ff" stroke-width="0.9"/>
      <!-- IL-1 Cytokine Cloud from Macrophage to Helper T -->
      <g fill="#22d3ee" stroke="#ecfeff" stroke-width="0.6">
        <circle cx="654" cy="138" r="3.4"/><circle cx="642" cy="148" r="3.6"/>
        <circle cx="628" cy="152" r="3.8"/><circle cx="614" cy="148" r="3.4"/>
        <circle cx="634" cy="140" r="2.8"/><circle cx="604" cy="138" r="3.2"/>
      </g>
      <path d="M 664 134 Q 630 162 598 136" fill="none" stroke="#22d3ee" stroke-width="1.8" stroke-dasharray="3.5 2.5" marker-end="url(#d33-arr-cyan)"/>

      <!-- Step 3: Helper T Activation, Division & IL-2 Secretion -->
      <path d="M 556 122 Q 520 132 496 154" fill="none" stroke="#c084fc" stroke-width="2.2" marker-end="url(#d33-arr-gold)"/>
      <!-- Activated Dividing Helper T -->
      <circle cx="468" cy="182" r="27" fill="url(#d33-thelp)" stroke="#fde68a" stroke-width="1.8"/>
      <circle cx="468" cy="182" r="13" fill="#3b0764" stroke="#fde68a" stroke-width="1"/>
      <!-- Radiating IL-2 Gold Dots -->
      <g fill="#fbbf24" stroke="#fef3c7" stroke-width="0.6">
        <circle cx="432" cy="170" r="3.5"/><circle cx="422" cy="184" r="3.8"/>
        <circle cx="436" cy="212" r="3.6"/><circle cx="458" cy="222" r="3.8"/>
        <circle cx="484" cy="224" r="3.4"/><circle cx="476" cy="242" r="3.6"/>
      </g>

      <!-- ==================== ZONE 2 (BOTTOM-RIGHT): CELL-MEDIATED RESPONSE (STEPS 4-5) ==================== -->
      <rect x="410" y="252" width="372" height="252" rx="12" fill="url(#d33-zone-cell)" stroke="#f43f5e" stroke-opacity="0.5" stroke-width="1.3"/>
      <rect x="410" y="252" width="372" height="4" rx="2" fill="#fb7185"/>

      <!-- IL-2 Downward Branch Arrow into Cell-Mediated -->
      <path d="M 468 216 L 468 290 Q 468 320 492 332" fill="none" stroke="#fbbf24" stroke-width="2.8" marker-end="url(#d33-arr-gold)"/>

      <!-- Step 4: Cytotoxic T Cell Activation -->
      <circle cx="534" cy="350" r="28" fill="url(#d33-tcyt)" stroke="#fecdd3" stroke-width="1.6"/>
      <circle cx="534" cy="350" r="13.5" fill="#4c0519" stroke="#fda4af" stroke-width="0.9"/>
      <!-- Dividing daughter cytotoxic T hint -->
      <circle cx="490" cy="408" r="17" fill="url(#d33-tcyt)" opacity="0.72" stroke="#fda4af" stroke-width="1"/>
      <path d="M 518 376 L 502 392" stroke="#fb7185" stroke-width="1.6" stroke-dasharray="3 2"/>
      <!-- Complementary receptor on Cytotoxic T -->
      <path d="M 562 345 L 578 345 L 588 338 L 588 344 L 580 350 L 588 356 L 588 362 L 578 355 L 562 355 Z" fill="#fb7185" stroke="#fff1f2" stroke-width="0.9"/>

      <!-- Arrow 4 -> 5 -->
      <line x1="590" y1="358" x2="620" y2="372" stroke="#fb7185" stroke-width="2.4" marker-end="url(#d33-arr-rose)"/>

      <!-- Step 5: Cytotoxic T Perforating & Killing Virus-Infected Body Cell -->
      <!-- Attacking Cytotoxic T locked on infected cell -->
      <circle cx="640" cy="382" r="20" fill="url(#d33-tcyt)" stroke="#fecdd3" stroke-width="1.4"/>
      <circle cx="640" cy="382" r="9" fill="#4c0519"/>
      <!-- Infected Body Cell being perforated / lysing! -->
      <path d="M 678 340 C 708 328, 744 342, 750 374 C 756 404, 734 434, 704 434 C 674 434, 658 408, 662 380 C 664 362, 668 346, 678 340 Z"
            fill="url(#d33-host)" stroke="#bbf7d0" stroke-width="1.6" stroke-dasharray="14 4"/>
      <circle cx="708" cy="384" r="16" fill="#052e16" stroke="#86efac" stroke-width="1"/>
      <!-- Viral Antigen on infected host cell -->
      <polygon points="658,382 670,375 670,389" fill="#fbbf24" stroke="#fef3c7" stroke-width="0.9"/>
      <!-- Membrane Perforation / Bursting Lysis Lines -->
      <g stroke="#fde047" stroke-width="2" stroke-linecap="round">
        <line x1="744" y1="352" x2="762" y2="342"/>
        <line x1="752" y1="382" x2="770" y2="384"/>
        <line x1="738" y1="418" x2="756" y2="432"/>
        <line x1="696" y1="434" x2="694" y2="450"/>
      </g>
      <!-- Suppressor T Note Pill -->
      <rect x="424" y="458" width="212" height="32" rx="8" fill="#1e122b" stroke="#a855f7" stroke-opacity="0.55" stroke-width="1"/>
      <circle cx="622" cy="474" r="7" fill="#a855f7" stroke="#f3e8ff" stroke-width="0.9"/>

      <!-- ==================== ZONE 3 (LEFT HALF): HUMORAL RESPONSE (STEPS 6-9) ==================== -->
      <rect x="18" y="16" width="378" height="488" rx="12" fill="url(#d33-zone-hum)" stroke="#06b6d4" stroke-opacity="0.5" stroke-width="1.3"/>
      <rect x="18" y="16" width="378" height="4" rx="2" fill="#22d3ee"/>

      <!-- IL-2 Leftward Branch Arrow into Humoral B Cell -->
      <path d="M 438 176 L 358 164" fill="none" stroke="#fbbf24" stroke-width="2.8" marker-end="url(#d33-arr-gold)"/>

      <!-- Step 6: Activated B Cell with Surface Complementary Receptors -->
      <circle cx="316" cy="160" r="30" fill="url(#d33-bcell)" stroke="#cffafe" stroke-width="1.6"/>
      <circle cx="316" cy="160" r="14" fill="#083344" stroke="#67e8f9" stroke-width="0.9"/>
      <!-- Y-shaped B-cell surface receptors -->
      <g stroke="#67e8f9" stroke-width="2.2" fill="none" stroke-linecap="round">
        <path d="M 316 130 L 316 118 M 316 118 L 309 110 M 316 118 L 323 110"/>
        <path d="M 346 160 L 358 160 M 358 160 L 365 153 M 358 160 L 365 167"/>
        <path d="M 286 160 L 274 160 M 274 160 L 267 153 M 274 160 L 267 167"/>
      </g>

      <!-- Branch Arrow 6 -> 7 (Memory B Cell) -->
      <path d="M 284 142 Q 230 118 182 118" fill="none" stroke="#818cf8" stroke-width="2.4" marker-end="url(#d33-arr-cyan)"/>

      <!-- Step 7: Memory B Cell (Long-lived protection) -->
      <circle cx="136" cy="118" r="36" fill="none" stroke="#818cf8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <circle cx="136" cy="118" r="28" fill="url(#d33-mem)" stroke="#e0e7ff" stroke-width="1.6"/>
      <circle cx="136" cy="118" r="13" fill="#1e1b4b" stroke="#a5b4fc" stroke-width="1"/>
      <g stroke="#c7d2fe" stroke-width="1.8" fill="none" stroke-linecap="round">
        <path d="M 136 90 L 136 80 M 136 80 L 131 74 M 136 80 L 141 74"/>
        <path d="M 108 118 L 98 118 M 98 118 L 92 113 M 98 118 L 92 123"/>
      </g>

      <!-- Branch Arrow 6 -> 8 (Plasma Cells) -->
      <path d="M 308 194 Q 294 238 274 274" fill="none" stroke="#fbbf24" stroke-width="2.6" marker-end="url(#d33-arr-gold)"/>

      <!-- Step 8: Two Plasma Cells (Smooth — NO surface receptors, rich ER swirls!) -->
      <g id="d33-plasma-cells">
        <!-- Plasma Cell 1 -->
        <ellipse cx="268" cy="316" rx="34" ry="26" fill="url(#d33-plasma)" stroke="#fef3c7" stroke-width="1.6"/>
        <circle cx="282" cy="316" r="11" fill="#451a03" stroke="#fde68a" stroke-width="0.9"/>
        <!-- Concentric ER stacks (protein factory!) -->
        <path d="M 244 306 Q 254 300 264 306 M 242 316 Q 252 310 264 316 M 244 326 Q 254 320 264 326" fill="none" stroke="#fef3c7" stroke-width="1.3" opacity="0.8"/>
        <!-- Plasma Cell 2 -->
        <ellipse cx="292" cy="388" rx="30" ry="23" fill="url(#d33-plasma)" stroke="#fef3c7" stroke-width="1.5"/>
        <circle cx="304" cy="388" r="9.5" fill="#451a03" stroke="#fde68a" stroke-width="0.9"/>
        <path d="M 270 380 Q 279 375 288 380 M 269 388 Q 278 383 288 388 M 271 396 Q 279 392 288 396" fill="none" stroke="#fef3c7" stroke-width="1.2" opacity="0.8"/>
      </g>

      <!-- Step 9: Y-Shaped Antibodies Secretion & Binding to Viruses -->
      <path d="M 230 332 Q 186 352 150 374" fill="none" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#d33-arr-cyan)"/>
      <!-- Cloud of Crisp Y-Shaped Antibodies (identical arms) -->
      <g stroke="#38bdf8" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <!-- Antibody 1 -->
        <path d="M 196 322 L 180 330 M 180 330 L 170 322 M 180 330 L 172 342"/>
        <!-- Antibody 2 -->
        <path d="M 218 378 L 200 382 M 200 382 L 191 372 M 200 382 L 192 394"/>
        <!-- Antibody 3 (docked to virus A) -->
        <path d="M 134 388 L 116 394 M 116 394 L 106 385 M 116 394 L 108 406" stroke="#fde047"/>
        <!-- Antibody 4 (cross-linking virus A & B — clumping!) -->
        <path d="M 106 436 L 106 418 M 106 418 L 94 409 M 106 418 L 118 409" stroke="#fde047"/>
        <!-- Antibody 5 (docked to virus B) -->
        <path d="M 156 442 L 140 434 M 140 434 L 131 443 M 140 434 L 136 422" stroke="#38bdf8"/>
      </g>
      <!-- Clumped/Neutralized Viruses -->
      <g>
        <circle cx="84" cy="396" r="14" fill="url(#d33-virus)" stroke="#fef08a" stroke-width="1.2"/>
        <polygon points="98,396 107,392 107,400" fill="#fbbf24"/>
        <polygon points="84,382 80,374 88,374" fill="#fbbf24"/>
        <circle cx="122" cy="454" r="13" fill="url(#d33-virus)" stroke="#fef08a" stroke-width="1.2"/>
        <polygon points="122,441 118,433 126,433" fill="#fbbf24"/>
        <circle cx="62" cy="444" r="12" fill="url(#d33-virus)" stroke="#fef08a" stroke-width="1.2"/>
      </g>

      <!-- Static Decorative Labels (Hidden in Quiz Mode) -->
      <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" pointer-events="none">
        <text x="596" y="37" text-anchor="middle" fill="#93c5fd" font-size="12" font-weight="800">دەستپێکی هاوبەش (هەنگاوەکانی ١ تا ٣)</text>
        <text x="698" y="156" text-anchor="middle" fill="#bfdbfe" font-size="10" font-weight="700">هەڵلوشێنەری گەورە</text>
        <text x="584" y="72" text-anchor="middle" fill="#e9d5ff" font-size="10" font-weight="700">خانەی T یارمەتیدەر</text>
        <text x="634" y="170" text-anchor="middle" fill="#67e8f9" font-size="9.5" font-weight="800">ئینتەرلۆکین ١</text>
        <text x="504" y="232" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="800">ئینتەرلۆکین ٢</text>

        <text x="596" y="274" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="800">وەڵامدانەوەی بەرگریی خانەیی (هەنگاوەکانی ٤ و ٥)</text>
        <text x="534" y="314" text-anchor="middle" fill="#fecdd3" font-size="10" font-weight="700">خانەی T ژەهراوی</text>
        <text x="708" y="322" text-anchor="middle" fill="#bbf7d0" font-size="10" font-weight="700">لەشەخانەی تووشبوو</text>
        <text x="518" y="478" text-anchor="middle" fill="#d8b4fe" font-size="9.5" font-weight="700">خانەی T سەرکوتکەر: وەستاندن پاش چاکبوونەوە</text>

        <text x="207" y="37" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="800">وەڵامدانەوەی بەرگریی دەردانی (هەنگاوەکانی ٦ تا ٩)</text>
        <text x="316" y="206" text-anchor="middle" fill="#a5f3fc" font-size="10" font-weight="700">خانەی B</text>
        <text x="136" y="172" text-anchor="middle" fill="#c7d2fe" font-size="10.5" font-weight="700">خانەی بیرخەرەوە</text>
        <text x="284" y="432" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">پلازمە خانەکان (بێ وەرگری سەر ڕوو)</text>
        <text x="104" y="486" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="800">دژەتەنە شێوە Yەکان (30,000/چرکە)</text>
      </g>
    `,
    hotspots: [
      {
        num: 1, x: 702, y: 92,
        labelKu: "هەنگاوی ١: هەڵلوشێنەری گەورە و دژەپەیداکەری ڤایرۆس",
        labelEn: "Step 1: Macrophage Engulfment & Antigen Presentation",
        desc: "هەڵلوشێنەری گەورە (یەکەم خانەیە لە بەرگرییە کۆئەندامدا وەڵام دەداتەوە!) ڤایرۆسەکە قووت دەدات و پارچە دژەپەیداکەرەکانی لەسەر ڕووی پەردەی خۆی دەردەخات.",
        wizariNote: "وزاری ٢٠٢٤ خ٢: هەڵلوشێنەری گەورە هاوبەشە لە نێوان بەرگری گشتی و دەستپێکی هەردوو بەرگری تایبەتی (خانەیی و دەردانی)."
      },
      {
        num: 2, x: 618, y: 146,
        labelKu: "هەنگاوی ٢: بەستنەوەی T یارمەتیدەر و دەردانی ئینتەرلۆکین ١",
        labelEn: "Step 2: Helper T Binding & Interleukin-1 Secretion",
        desc: "خانەی T یارمەتیدەر بە وەرگرە تەواوکەرەکەی دەبەسترێت بە دژەپەیداکەری سەر هەڵلوشێنەری گەورە؛ بەمەش هەڵلوشێنەری گەورە یەکەم سایتۆکین (ئینتەرلۆکین ١) دەردەدات.",
        wizariNote: "زۆر دووبارە (٢٠١٦ خ٢، ٢٠٢١ خ١، ٢٠٢٢ خ١): ئینتەرلۆکین ١ تەنها لەلایەن هەڵلوشێنەری گەورەوە دەردەدرێت و سەر بە بەرگری تایبەتییە!"
      },
      {
        num: 3, x: 468, y: 186,
        labelKu: "هەنگاوی ٣: چالاکبوونی T یارمەتیدەر و دەردانی ئینتەرلۆکین ٢",
        labelEn: "Step 3: Activated Helper T & Interleukin-2 Secretion",
        desc: "ئینتەرلۆکین ١ خانەکانی T یارمەتیدەر چالاک دەکات، ئەوانیش دووەم سایتۆکین (ئینتەرلۆکین ٢) دەردەدەن کە هانی دابەشبوونی زیاتری T یارمەتیدەر و هەردوو لقەکە دەدات.",
        wizariNote: "تەڵەی وزاری: ئینتەرلۆکین ٢ تەنها لە T یارمەتیدەرەوە دەردەدرێت (نەک T ژەهراوی) و پێویستە بۆ هەردوو وەڵامدانەوەی خانەیی و دەردانی!"
      },
      {
        num: 4, x: 534, y: 350,
        labelKu: "هەنگاوی ٤: چالاککردنی خانەی T ژەهراوی (بەرگریی خانەیی)",
        labelEn: "Step 4: Cytotoxic T-Cell Activation (Cell-Mediated)",
        desc: "ئینتەرلۆکین ٢ خانەکانی T ژەهراوی چالاک دەکات. لە بەرگریی خانەییدا زیاتر لە یەک جۆر خانەی T بەشدارن (T یارمەتیدەر، T ژەهراوی و T سەرکوتکەر).",
        wizariNote: "وزاری ٢٠٢٤ خ١: جیاوازی سەرەکی بەرگری خانەیی لە دەردانی ئەوەیە زیاتر لە یەک جۆر خانەی T بەشداری تێدا دەکەن!"
      },
      {
        num: 5, x: 696, y: 382,
        labelKu: "هەنگاوی ٥: کونکردن و کوشتنی لەشەخانەی تووشبوو",
        labelEn: "Step 5: Cytotoxic T Destroys Infected Host Cell",
        desc: "خانەی T ژەهراوی لەشەخانە تووشبووەکە (بەهۆی دژەپەیداکەرە ڕووکەشەکەی) دەناسێتەوە، پێوەی دەنووسێت، پەردەکەی کون دەکات و دەیکوژێت؛ هەروەها خانە شێرپەنجەییەکان و مشەخۆرەکانیش دەکوژێت.",
        wizariNote: "هاوبەشیی T ژەهراوی و کوژەرە خانەی سروشتی: هەردووکیان خانەی تووشبوو و خانەی شێرپەنجەیی کون دەکەن و دەکوژن (٢٠١٩ خ٢)."
      },
      {
        num: 6, x: 316, y: 160,
        labelKu: "هەنگاوی ٦: چالاکبوون و زۆربوونی خانەی B (بەرگریی دەردانی)",
        labelEn: "Step 6: B-Cell Activation & Cloning (Humoral)",
        desc: "ئینتەرلۆکین ٢ زۆربوونی ئەو خانانەی B چالاک دەکات کە وەرگری پرۆتینی تەواوکەری هەمان دژەپەیداکەریان لەسەر ڕوو هەیە.",
        wizariNote: "ئاگاداربە: خانەی B هەرگیز هۆکاری نەخۆشی یان خانەی تووشبوو قووت نادات!"
      },
      {
        num: 7, x: 136, y: 118,
        labelKu: "هەنگاوی ٧: گۆڕانی هەندێک خانەی B بۆ خانەی بیرخەرەوە",
        labelEn: "Step 7: Memory B Cell Formation",
        desc: "کەمێک لە خانەکانی B دەگۆڕێن بۆ بیرخەرەوە خانە کە لە لەشدا دەمێننەوە؛ لە یەکەم تووشبووندا وەڵام نادەنەوە، بەڵام لە تووشبوونەکانی داهاتوودا وەڵامدانەوەی دووەمی خێرا دابین دەکەن.",
        wizariNote: "تەڵەی وزاری ٢٠٢٢ خ٢: بیرخەرەوە خانە لە وەڵامدانەوەی سەرەتاییدا دروست دەبێت بەڵام لە جاری یەکەمدا پەلاماری هۆکارەکە نادات!"
      },
      {
        num: 8, x: 268, y: 316,
        labelKu: "هەنگاوی ٨: گۆڕانی زۆربەی خانەکانی B بۆ پلازمە خانەکان",
        labelEn: "Step 8: Differentiation into Plasma Cells",
        desc: "زۆربەی خانەکانی B دەگۆڕێن بۆ پلازمە خانە کە خانەی تایبەتمەندن بە دروستکردنی بەرگرییە پرۆتینەکان (دژەتەنەکان).",
        wizariNote: "تایبەتمەندیی وزاری: پلازمە خانە بە نەبوونی وەرگری پرۆتینی سەر ڕوو لە لیمفە خانەکانی دیکە جیا دەکرێتەوە!"
      },
      {
        num: 9, x: 112, y: 396,
        labelKu: "هەنگاوی ٩: دەردانی دژەتەنە شێوە Yەکان و لکان بە ڤایرۆس",
        labelEn: "Step 9: Y-Shaped Antibodies Neutralizing Viruses",
        desc: "پلازمە خانە نزیکەی 30,000 گەردی دژەتەن لە چرکەیەکدا دەردەدات. بە سێ ڕێگەی ناڕاستەوخۆ کاردەکەن: قەدەغەی چوونەژوورەوەی ڤایرۆس، تۆپەڵکردن بۆ هەڵلوشێنەری گەورە، و چالاککردنی سیستەمی تەواوکار.",
        wizariNote: "وزاری ٢٠٢٢ خ١ و ٢٠٢٤ خ١: دژەتەن لە کۆتایی هەردوو باڵی سەرەوەی پیتی Y (نەک بنکەکەی) دەبەسترێت بە دژەپەیداکەرەوە و ڕاستەوخۆ نایانکوژێت!"
      }
    ]
  },

  // ==========================================================================
  // 4. diag-3-4 — Primary/Secondary Response, Asthma Bronchiole & HIV Graph
  // ==========================================================================
  {
    id: "diag-3-4",
    chapter: 3,
    figRef: "شێوە 3-8, 3-9, 3-11",
    title: "بەرگری سەرەتایی و دووەمی، ئەسثما و گرافی قۆناغەکانی HIV",
    subtitle: "Primary vs Secondary Antibody Curve, Asthma Bronchiole & Dual-Axis HIV Progression",
    priority: "P0",
    testedIn: "٢٠١٦ خ١، ٢٠١٦ خ٢، ٢٠١٧ خ٢، ٢٠١٨ خ١، ٢٠٢٠ خ١، ٢٠٢٠ خ٣، ٢٠٢١ خ١، ٢٠٢١ خ٣، ٢٠٢٣ خ١",
    examTip: "سێ گرافی هەرە گرنگی بەندی ٣ لە یەک تابلۆدا! کوتاو وەڵامدانەوەی سەرەتایی پەیدادەکات؛ لە قۆناغی ٢ی HIV خانەکانی B بڕێکی زۆر دژەتەن دروست دەکەن؛ دەستنیشانکردنی ئایدز کاتێکە T یارمەتیدەر بگاتە ≤200 خانە/ملم٣!",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d34-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0c1526"/>
          <stop offset="100%" stop-color="#13213a"/>
        </linearGradient>
        <linearGradient id="d34-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#152540"/>
          <stop offset="100%" stop-color="#0f1b30"/>
        </linearGradient>
        <linearGradient id="d34-prim-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.02"/>
        </linearGradient>
        <linearGradient id="d34-sec-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#34d399" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#34d399" stop-opacity="0.03"/>
        </linearGradient>
        <radialGradient id="d34-muscle-ok" cx="50%" cy="50%" r="50%">
          <stop offset="68%" stop-color="#fda4af"/>
          <stop offset="100%" stop-color="#be123c"/>
        </radialGradient>
        <radialGradient id="d34-muscle-asthma" cx="50%" cy="50%" r="50%">
          <stop offset="52%" stop-color="#fb7185"/>
          <stop offset="100%" stop-color="#881337"/>
        </radialGradient>
        <radialGradient id="d34-mucus-plug" cx="45%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#bef264"/>
          <stop offset="70%" stop-color="#84cc16"/>
          <stop offset="100%" stop-color="#4d7c0f"/>
        </radialGradient>
        <linearGradient id="d34-hiv-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
        </linearGradient>
        <marker id="d34-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#fbbf24"/>
        </marker>
        <marker id="d34-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#f87171"/>
        </marker>
      </defs>

      <!-- Outer Frame -->
      <rect x="6" y="6" width="788" height="508" rx="16" fill="url(#d34-plate)" stroke="#294063" stroke-width="1.6"/>

      <!-- ==================== TOP-LEFT: PRIMARY VS SECONDARY ANTIBODY CURVE (FIG 3-8) ==================== -->
      <g id="d34-primary-secondary">
        <rect x="18" y="16" width="342" height="236" rx="12" fill="url(#d34-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="18" y="16" width="342" height="4" rx="2" fill="#34d399"/>

        <!-- Grid lines -->
        <g stroke="#334b73" stroke-opacity="0.4" stroke-width="0.8" stroke-dasharray="3 3">
          <line x1="62" y1="82" x2="344" y2="82"/>
          <line x1="62" y1="126" x2="344" y2="126"/>
          <line x1="62" y1="170" x2="344" y2="170"/>
        </g>

        <!-- Axes -->
        <line x1="62" y1="54" x2="62" y2="216" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="62" y1="216" x2="344" y2="216" stroke="#94a3b8" stroke-width="1.8"/>
        <!-- Time axis break // -->
        <line x1="196" y1="210" x2="202" y2="222" stroke="#0f1b30" stroke-width="5"/>
        <line x1="193" y1="211" x2="199" y2="221" stroke="#94a3b8" stroke-width="1.6"/>
        <line x1="199" y1="211" x2="205" y2="221" stroke="#94a3b8" stroke-width="1.6"/>

        <!-- Primary Response Curve (Slow, Low) -->
        <path d="M 62 215 L 106 214 C 122 213, 134 154, 148 154 C 164 154, 174 196, 194 202 L 194 216 L 62 216 Z" fill="url(#d34-prim-fill)"/>
        <path d="M 62 215 L 106 214 C 122 213, 134 154, 148 154 C 164 154, 174 196, 194 202" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>

        <!-- Secondary Response Curve (Rapid, Massive) -->
        <path d="M 206 204 L 222 204 C 234 202, 248 66, 264 66 C 282 66, 294 128, 338 144 L 338 216 L 206 216 Z" fill="url(#d34-sec-fill)"/>
        <path d="M 206 204 L 222 204 C 234 202, 248 66, 264 66 C 282 66, 294 128, 338 144" fill="none" stroke="#34d399" stroke-width="3" stroke-linecap="round"/>

        <!-- Exposure Arrows -->
        <line x1="86" y1="238" x2="86" y2="220" stroke="#fbbf24" stroke-width="2" marker-end="url(#d34-arr-amber)"/>
        <line x1="220" y1="238" x2="220" y2="220" stroke="#fbbf24" stroke-width="2" marker-end="url(#d34-arr-amber)"/>
      </g>

      <!-- ==================== BOTTOM-LEFT: HEALTHY VS ASTHMA BRONCHIOLE (FIG 3-9) ==================== -->
      <g id="d34-asthma">
        <rect x="18" y="264" width="342" height="240" rx="12" fill="url(#d34-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="18" y="264" width="342" height="4" rx="2" fill="#f43f5e"/>

        <!-- HEALTHY BRONCHIOLE (Right side, cx=272, cy=386) -->
        <circle cx="272" cy="386" r="64" fill="url(#d34-muscle-ok)" stroke="#fecdd3" stroke-width="1.5"/>
        <!-- Relaxed smooth muscle wrap fibers -->
        <circle cx="272" cy="386" r="56" fill="none" stroke="#9f1239" stroke-width="2.2" stroke-dasharray="14 6"/>
        <!-- Thin normal mucosa -->
        <circle cx="272" cy="386" r="46" fill="#fda4af" stroke="#e11d48" stroke-width="1.2"/>
        <!-- Thin mucus rim -->
        <circle cx="272" cy="386" r="39" fill="#0c1526" stroke="#bef264" stroke-width="2.2"/>
        <!-- Airway clarity icon -->
        <circle cx="272" cy="386" r="24" fill="none" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.4" stroke-dasharray="4 3"/>

        <!-- ASTHMA ATTACK BRONCHIOLE (Left side, cx=106, cy=386) -->
        <circle cx="106" cy="386" r="62" fill="url(#d34-muscle-asthma)" stroke="#fca5a5" stroke-width="2"/>
        <!-- Tightly constricted smooth muscle rings -->
        <circle cx="106" cy="386" r="53" fill="none" stroke="#4c0519" stroke-width="4.5" stroke-dasharray="10 4"/>
        <!-- Constriction inward arrows -->
        <line x1="106" y1="308" x2="106" y2="322" stroke="#f87171" stroke-width="2" marker-end="url(#d34-arr-red)"/>
        <line x1="106" y1="464" x2="106" y2="450" stroke="#f87171" stroke-width="2" marker-end="url(#d34-arr-red)"/>
        <line x1="30" y1="386" x2="43" y2="386" stroke="#f87171" stroke-width="2" marker-end="url(#d34-arr-red)"/>
        <line x1="182" y1="386" x2="169" y2="386" stroke="#f87171" stroke-width="2" marker-end="url(#d34-arr-red)"/>
        <!-- Swollen inflamed folded mucosa -->
        <path d="M 106 342 C 122 344, 126 356, 138 354 C 148 364, 144 376, 148 386 C 144 398, 146 410, 134 418 C 122 418, 118 428, 106 430 C 94 428, 90 418, 78 416 C 68 408, 70 396, 64 386 C 70 374, 68 362, 78 354 C 90 356, 94 344, 106 342 Z"
              fill="#f43f5e" stroke="#fecdd3" stroke-width="1.3"/>
        <!-- Thick excess lime mucus plugging narrow airway -->
        <path d="M 106 356 C 120 358, 130 370, 128 386 C 128 404, 118 414, 106 416 C 92 414, 82 402, 84 386 C 82 370, 92 358, 106 356 Z"
              fill="url(#d34-mucus-plug)" stroke="#ecfccb" stroke-width="1.1"/>
        <!-- Tiny choked lumen slit -->
        <path d="M 100 378 Q 112 384 104 396 Q 96 390 100 378 Z" fill="#0c1526"/>
      </g>

      <!-- ==================== RIGHT PANEL: DUAL-AXIS HIV PROGRESSION GRAPH (FIG 3-11) ==================== -->
      <g id="d34-hiv-graph">
        <rect x="372" y="16" width="410" height="488" rx="12" fill="url(#d34-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="372" y="16" width="410" height="4" rx="2" fill="#8b5cf6"/>

        <!-- Plot Area Background Bands (Stages 1, 2, 3 + Window Period) -->
        <!-- Stage 1 (x=426..570) -->
        <rect x="426" y="84" width="144" height="338" fill="#0d9488" fill-opacity="0.11"/>
        <!-- Window Period highlight (Weeks 0..6-12 / up to 6 mo) -->
        <rect x="426" y="84" width="52" height="338" fill="#f59e0b" fill-opacity="0.16" stroke="#fbbf24" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="4 3"/>
        <!-- Stage 2 (x=570..666) -->
        <rect x="570" y="84" width="96" height="338" fill="#f59e0b" fill-opacity="0.1"/>
        <!-- Stage 3 — AIDS (x=666..730) -->
        <rect x="666" y="84" width="64" height="338" fill="#ef4444" fill-opacity="0.17"/>

        <!-- Stage vertical separators -->
        <line x1="570" y1="84" x2="570" y2="422" stroke="#fbbf24" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="5 3"/>
        <line x1="666" y1="84" x2="666" y2="422" stroke="#f87171" stroke-opacity="0.7" stroke-width="1.4" stroke-dasharray="5 3"/>

        <!-- Horizontal Gridlines (mapped to T-cell 0..1200 across y=422..84 => 56.3px per 200 cells) -->
        <g stroke="#334b73" stroke-opacity="0.45" stroke-width="0.8">
          <line x1="426" y1="140" x2="730" y2="140"/>
          <line x1="426" y1="196" x2="730" y2="196"/>
          <line x1="426" y1="253" x2="730" y2="253"/>
          <line x1="426" y1="309" x2="730" y2="309"/>
        </g>

        <!-- CRITICAL AIDS THRESHOLD LINE: 200 Helper T cells / mL (y=366) -->
        <line x1="426" y1="366" x2="730" y2="366" stroke="#ef4444" stroke-width="2" stroke-dasharray="6 4"/>

        <!-- Dual Y-Axes & X-Axis -->
        <line x1="426" y1="84" x2="426" y2="422" stroke="#34d399" stroke-width="2.2"/>
        <line x1="730" y1="84" x2="730" y2="422" stroke="#38bdf8" stroke-width="2.2"/>
        <line x1="426" y1="422" x2="730" y2="422" stroke="#94a3b8" stroke-width="2"/>
        <!-- X-axis weeks/years break -->
        <line x1="504" y1="416" x2="510" y2="428" stroke="#0f1b30" stroke-width="5"/>
        <line x1="502" y1="417" x2="508" y2="427" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="508" y1="417" x2="514" y2="427" stroke="#94a3b8" stroke-width="1.5"/>

        <!-- Left Y-Axis Numeric Ticks (Helper T cells/mL) -->
        <g fill="#6ee7b7" font-size="9.5" font-weight="700" text-anchor="end">
          <text x="421" y="88">1200</text>
          <text x="421" y="144">1000</text>
          <text x="421" y="200">800</text>
          <text x="421" y="256">600</text>
          <text x="421" y="313">400</text>
          <text x="421" y="369" fill="#fca5a5" font-weight="900">200</text>
          <text x="421" y="425">0</text>
        </g>

        <!-- Right Y-Axis Numeric Ticks (HIV RNA copies/mL) -->
        <g fill="#7dd3fc" font-size="9.5" font-weight="700" text-anchor="start">
          <text x="735" y="88">10⁸</text>
          <text x="735" y="144">10⁷</text>
          <text x="735" y="200">10⁶</text>
          <text x="735" y="256">10⁵</text>
          <text x="735" y="313">10⁴</text>
          <text x="735" y="369">10³</text>
          <text x="735" y="425">10²</text>
        </g>

        <!-- X-Axis Numeric Ticks (Weeks & Years) -->
        <g fill="#cbd5e1" font-size="9" font-weight="700" text-anchor="middle">
          <text x="426" y="436">0</text>
          <text x="450" y="436">3</text>
          <text x="466" y="436">6</text>
          <text x="482" y="436">9</text>
          <text x="498" y="436">12</text>
          <text x="530" y="436">2</text>
          <text x="564" y="436">4</text>
          <text x="598" y="436">6</text>
          <text x="632" y="436">8</text>
          <text x="670" y="436">10</text>
          <text x="716" y="436">12</text>
        </g>

        <!-- CURVE 2: HIV RNA Copies (Electric Blue) -->
        <path d="M 426 410 C 444 374, 456 138, 466 138 C 476 138, 486 306, 500 314 C 524 316, 566 304, 608 282 C 646 262, 666 236, 686 190 C 702 154, 714 134, 728 118 L 728 422 L 426 422 Z" fill="url(#d34-hiv-fill)"/>
        <path d="M 426 410 C 444 374, 456 138, 466 138 C 476 138, 486 306, 500 314 C 524 316, 566 304, 608 282 C 646 262, 666 236, 686 190 C 702 154, 714 134, 728 118"
              fill="none" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>

        <!-- CURVE 1: Helper T-Cells (Radiant Emerald Green) -->
        <path d="M 426 140 C 442 156, 456 280, 466 280 C 478 280, 488 196, 502 196 C 534 202, 578 242, 622 292 C 648 322, 662 346, 676 366 C 692 388, 708 402, 728 412"
              fill="none" stroke="#34d399" stroke-width="3.4" stroke-linecap="round"/>

        <!-- Key Intersection Dot where Helper T crosses 200 -->
        <circle cx="676" cy="366" r="5.5" fill="#ef4444" stroke="#fff" stroke-width="1.6"/>
        <!-- Legend Pills -->
        <rect x="434" y="468" width="142" height="22" rx="6" fill="#0d2624" stroke="#34d399" stroke-width="1"/>
        <line x1="554" y1="479" x2="570" y2="479" stroke="#34d399" stroke-width="3"/>
        <rect x="586" y="468" width="142" height="22" rx="6" fill="#0c2038" stroke="#38bdf8" stroke-width="1"/>
        <line x1="706" y1="479" x2="722" y2="479" stroke="#38bdf8" stroke-width="3"/>
      </g>

      <!-- Static Decorative Labels (Hidden in Quiz Mode) -->
      <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" pointer-events="none">
        <text x="189" y="37" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="800">وەڵامدانەوەی سەرەتایی و دووەمی (شێوە ٣-٨)</text>
        <text x="48" y="138" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-weight="700" transform="rotate(-90 48 138)">خەستی دژەتەن لە خوێن</text>
        <text x="148" y="142" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-weight="800">سەرەتایی</text>
        <text x="294" y="80" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="800">دووەمی (خێرا و بەهێز)</text>
        <text x="112" y="244" text-anchor="middle" fill="#fcd34d" font-size="8.5" font-weight="700">یەکەم تووشبوون</text>
        <text x="252" y="244" text-anchor="middle" fill="#fcd34d" font-size="8.5" font-weight="700">تووشبوونی دووەم</text>

        <text x="189" y="286" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="800">بۆڕیچکەی هەوا لە باری ساغ و ئەسثما (شێوە ٣-٩)</text>
        <text x="272" y="476" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="800">بۆڕیچکەی ساغ</text>
        <text x="272" y="492" text-anchor="middle" fill="#94a3b8" font-size="9">ماسولکە خاو • ڕێڕەو فراوان</text>
        <text x="106" y="476" text-anchor="middle" fill="#fca5a5" font-size="10.5" font-weight="800">نۆرە هەناسەتەنگی (ئەسثما)</text>
        <text x="106" y="492" text-anchor="middle" fill="#bef264" font-size="9">گرژبوون + هەڵئاوسان + لینجەی زۆر</text>

        <text x="577" y="38" text-anchor="middle" fill="#c4b5fd" font-size="12.5" font-weight="800">پەرەسەندنی تووشبوون بە ڤایرۆسی HIV (شێوە ٣-١١)</text>
        <text x="452" y="74" text-anchor="middle" fill="#fcd34d" font-size="8.5" font-weight="800">ماوەی پەنجەرە</text>
        <text x="526" y="74" text-anchor="middle" fill="#5eead4" font-size="9.5" font-weight="800">قۆناغی ١</text>
        <text x="618" y="74" text-anchor="middle" fill="#fcd34d" font-size="9.5" font-weight="800">قۆناغی ٢</text>
        <text x="698" y="74" text-anchor="middle" fill="#fca5a5" font-size="9.5" font-weight="800">قۆناغی ٣ (ئایدز)</text>
        <text x="462" y="454" text-anchor="middle" fill="#94a3b8" font-size="9" font-weight="700">هەفتە</text>
        <text x="622" y="454" text-anchor="middle" fill="#94a3b8" font-size="9" font-weight="700">ساڵ دوای تووشبوون</text>
        <text x="494" y="482" text-anchor="middle" fill="#6ee7b7" font-size="9.5" font-weight="800">خانەی T یارمەتیدەر</text>
        <text x="646" y="482" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-weight="800">RNAی ڤایرۆسی HIV</text>
        <rect x="430" y="348" width="96" height="16" rx="4" fill="#7f1d1d" fill-opacity="0.9"/>
        <text x="478" y="359" text-anchor="middle" fill="#fecaca" font-size="9" font-weight="800">سنووری ئایدز ≤ 200</text>
      </g>
    `,
    hotspots: [
      {
        num: 1, x: 148, y: 154,
        labelKu: "وەڵامدانەوەی بەرگریی سەرەتایی",
        labelEn: "Primary Immune Response",
        desc: "کاتێک لەش بۆ یەکەم جار ڕووبەڕووی دژەپەیداکەرێک دەبێتەوە (یان لە کاتی تێکردنی کوتاو)؛ هێواشتر و بێهێزترە و خەستی دژەتەن کەمترە، بەڵام بیرخەرەوە خانەکان لێرەدا دروست دەبن.",
        wizariNote: "وزاری ٢٠١٧ خ٢ و ٢٠٢٣ خ١: کوتاو وەڵامدانەوەی سەرەتایی پەیدادەکات نەک دووەمی!"
      },
      {
        num: 2, x: 264, y: 74,
        labelKu: "وەڵامدانەوەی بەرگریی دووەمی",
        labelEn: "Secondary Immune Response",
        desc: "لە تووشبوونی دووەم و داهاتوودا بە هەمان دژەپەیداکەر، بیرخەرەوە خانەکان خێرا دابەش دەبن و بڕێکی زۆرتر لە دژەتەنەکان بە خێرایی پەیدادەکەن پێش دەرکەوتنی نیشانەکان.",
        wizariNote: "تەڵەی وزاری: ئەمە بەسەر هەڵامەت و ئەنفلۆنزادا ناچەسپێت چونکە ڤایرۆسەکانیان زۆر تووشی بازدان دەبن!"
      },
      {
        num: 3, x: 272, y: 386,
        labelKu: "بۆڕیچکەی هەوای ساغ",
        labelEn: "Healthy Bronchiole Cross-Section",
        desc: "لووسە ماسولکەکانی دەوری بۆڕیچکەی هەوا خاون، ڕووکەشە شانەی ناوپۆشەکەی هەڵنەئاوساوە، بڕی لینجە ماددە ئاساییە و کەناڵی تێپەڕبوونی هەوا فراوانە.",
        wizariNote: "جیاوازی شانەیی: لووسە ماسولکەکان بۆڕیچکەکانیان داپۆشیوە و ڕووکەشە شانە ناوپۆشیان دەکات."
      },
      {
        num: 4, x: 106, y: 386,
        labelKu: "بۆڕیچکەی هەوا لە نۆرە ئەسثمادا (هەناسەتەنگی)",
        labelEn: "Asthma Attack Bronchiole",
        desc: "لووسە ماسولکەکان توند گرژدەبن، ناوپۆشی بۆڕیچکە هەودەکات و هەڵدەئاوسێت، و بڕێکی زۆری لینجە ماددە دەردەدرێت ← ڕێڕەوی هەوا تەسک دەبێتەوە و خیزە و کۆکە و هەناسەتەنگی پەیدادەبێت.",
        wizariNote: "ئەسثما تێکچوونێکی بەرگری/هەستیارییە (خۆییە بەرگری نییە!)؛ لەگەڵ هەڵئاوسانی سییەکانی بەندی ٤ تێکەڵی مەکە!"
      },
      {
        num: 5, x: 466, y: 142,
        labelKu: "قۆناغی ١ی HIV و ماوەی پەنجەرە (لووتکەی سەرەتایی ڤایرۆس)",
        labelEn: "HIV Stage 1 & Window Period (Acute Viral Peak)",
        desc: "لە سەرەتای تووشبووندا ڤایرۆسەکە خێرا دووهێند دەبێت (تا 10⁷)، پاشان بەرگرییە کۆئەندام دژەتەن دروست دەکات و دایدەبەزێنێت؛ بێ نیشانەیە و دەکرێت ١٠ ساڵ یان زیاتر بخایەنێت.",
        wizariNote: "ماوەی پەنجەرە (پ٢٩ پێداچوونەوە): پشکنینی دژەتەنی HIV پێویستی بە چەند هەفتەیەک تا ٦ مانگ هەیە تا پۆزەتیڤ بێت!"
      },
      {
        num: 6, x: 548, y: 222,
        labelKu: "چەماوەی خانەکانی T یارمەتیدەر (بەرگریی کۆنترۆڵکراو)",
        labelEn: "Helper T-Cell Trajectory (CD4+ Decline)",
        desc: "بڕی ئاسایی خانەی T یارمەتیدەر 600 تا 700 خانە/ملم٣ـە؛ دوای دابەزین و هەڵسانەوەی سەرەتایی، بەهۆی کوشتنیان لەلایەن HIVـەوە بەردەوام بە هێواشی کەم دەبنەوە.",
        wizariNote: "وزاری ٢٠٢٤ خ٢: HIV هەڵلوشێنەری گەورە (CD4+CCR5) ناکوژێت، بەڵام دوای بازدان دەچێتە ناو T یارمەتیدەر و دەیانکوژێت!"
      },
      {
        num: 7, x: 618, y: 288,
        labelKu: "قۆناغی ٢ی HIV (دەرکەوتنی نیشانە خراپەکان)",
        labelEn: "HIV Stage 2 (Symptomatic Phase)",
        desc: "هەڵئاوسانی لیمفە ڕژێنەکان، ماندووبوون، کەمبوونەوەی کێش، تا، سکچوونی توند و لەبیرچوونەوە دەردەکەون؛ ڤایرۆس هەر دووهێند دەبێت و خانەی T بەردەوام کەم دەکات.",
        wizariNote: "تەڵەی گەورەی وزاری (٢٠٢١ خ١): لە قۆناغی ٢دا خانەکانی B هێشتا بەردەوام بڕێکی زۆری دژەتەن بۆ HIV بەرهەم دەهێنن!"
      },
      {
        num: 8, x: 676, y: 366,
        labelKu: "قۆناغی ٣: سنووری ≤200 خانەی T (دەستنیشانکردنی ئایدز)",
        labelEn: "HIV Stage 3 — AIDS Diagnosis (T ≤ 200/mL)",
        desc: "کاتێک ژمارەی خانەی T یارمەتیدەر دادەبەزێت بۆ 200 خانە/ملم٣ یان کەمتر، لەناکاو ژمارەی HIV زۆر دەبێت، دژەتەن کەم دەبێتەوە و تووشبوونە هەلپەرستەکان (سییە هەوکردنی چیکڵدانەیی، سیل، شێرپەنجەی دەگمەن) دەردەکەون.",
        wizariNote: "وزاری ٢٠١٨ خ١ و ٢٠٢٣ خ١: مردن بەهۆی تووشبوونە هەلپەرستەکانەوەیە نەک تەنها ڤایرۆسەکە؛ زۆر کەم کەس ٢ ساڵ زیاتر دوای ئایدز دەژین."
      }
    ]
  },

  // ==========================================================================
  // 5. diag-4-1 — Multipolar Neuron, Action Potential (-70 to +40 mV) & Synapse
  // ==========================================================================
  {
    id: "diag-4-1",
    chapter: 4,
    figRef: "شێوە 4-2, 4-3, 4-4",
    title: "پێکهاتەی دەمارەخانە، ئەرکی کار (-70 تا +40 mV) و گەیێنکە دەمار",
    subtitle: "Multipolar Neuron, Action Potential Voltage Curve & Chemical Synapse",
    priority: "P0",
    testedIn: "٢٠١٥ خ١، ٢٠١٦ خ٢، ٢٠١٩ خ١، ٢٠٢٠ خ٣، ٢٠٢٢ خ١، ٢٠٢٣ خ١، ٢٠٢٣ خ٢، ٢٠٢٤ خ١، ٢٠٢٤ خ٢",
    examTip: "خانەکانی شوان تەنها لە دەرەوەی دەماخ و درکەپەتک (PNS) مایلین دروست دەکەن! لە حەسانەوەدا Na⁺ داخراوە و هەندێک K⁺ کراوەیە؛ لە ئەرکی کاردا (+40 mV) جۆگەی Na⁺ دەکرێتەوە؛ لە گەیێنکەدا ڕاگەیاندن تەنها بە یەک ئاراستەیە!",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d41-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0c1526"/>
          <stop offset="100%" stop-color="#13213a"/>
        </linearGradient>
        <linearGradient id="d41-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#152540"/>
          <stop offset="100%" stop-color="#0f1b30"/>
        </linearGradient>
        <radialGradient id="d41-soma" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="55%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#92400e"/>
        </radialGradient>
        <radialGradient id="d41-nucleus" cx="35%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#c4b5fd"/>
          <stop offset="55%" stop-color="#7c3aed"/>
          <stop offset="100%" stop-color="#3b0764"/>
        </radialGradient>
        <linearGradient id="d41-myelin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e0f2fe"/>
          <stop offset="45%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#0369a1"/>
        </linearGradient>
        <linearGradient id="d41-axon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fcd34d"/>
          <stop offset="50%" stop-color="#d97706"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>
        <linearGradient id="d41-ap-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fb7185" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#fb7185" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="d41-presyn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#9a3412" stop-opacity="0.92"/>
        </linearGradient>
        <linearGradient id="d41-postsyn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#0c4a6e" stop-opacity="0.95"/>
        </linearGradient>
        <marker id="d41-arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#fbbf24"/>
        </marker>
        <marker id="d41-arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#fb7185"/>
        </marker>
        <marker id="d41-arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#38bdf8"/>
        </marker>
      </defs>

      <!-- Outer Frame -->
      <rect x="6" y="6" width="788" height="508" rx="16" fill="url(#d41-plate)" stroke="#294063" stroke-width="1.6"/>

      <!-- ==================== TOP PANEL: MULTIPOLAR NEURON (FIG 4-2) ==================== -->
      <g id="d41-neuron-panel">
        <rect x="18" y="16" width="764" height="196" rx="12" fill="url(#d41-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="18" y="16" width="764" height="4" rx="2" fill="#f59e0b"/>

        <!-- Branching Dendrites (Left of Soma) -->
        <g fill="none" stroke="#fbbf24" stroke-linecap="round" stroke-linejoin="round">
          <path d="M 122 96 Q 94 74 62 56 M 88 72 L 76 48 M 82 68 L 50 74" stroke-width="3.2"/>
          <path d="M 116 112 Q 80 108 42 104 M 76 108 L 54 90 M 72 110 L 48 124" stroke-width="3.2"/>
          <path d="M 122 132 Q 94 152 62 174 M 88 154 L 78 184 M 84 156 L 52 154" stroke-width="3.2"/>
          <path d="M 148 78 Q 144 54 128 42 M 144 56 L 164 44" stroke-width="2.8"/>
          <path d="M 148 150 Q 144 172 128 186 M 144 170 L 164 184" stroke-width="2.8"/>
        </g>

        <!-- Axon Core extending rightward -->
        <path d="M 184 102 Q 204 108 220 109 L 656 109 L 656 121 L 220 121 Q 204 122 184 128 Z" fill="url(#d41-axon)" stroke="#fef3c7" stroke-width="0.9"/>

        <!-- Star-Shaped Cell Body (Soma) & Nucleus -->
        <path d="M 154 76 C 174 78, 190 94, 196 106 L 196 124 C 190 136, 174 152, 154 154 C 130 154, 114 136, 114 115 C 114 94, 130 76, 154 76 Z"
              fill="url(#d41-soma)" stroke="#fef3c7" stroke-width="1.5"/>
        <circle cx="154" cy="115" r="20" fill="url(#d41-nucleus)" stroke="#ddd6fe" stroke-width="1.4"/>
        <circle cx="150" cy="111" r="6" fill="#1e1b4b"/>

        <!-- 4 Schwann-Cell Myelin Sheath Segments (leaving Nodes of Ranvier exposed!) -->
        <g>
          <!-- Segment 1 -->
          <rect x="224" y="96" width="84" height="38" rx="16" fill="url(#d41-myelin)" stroke="#e0f2fe" stroke-width="1.4"/>
          <ellipse cx="266" cy="101" rx="9" ry="3.5" fill="#0c4a6e" stroke="#bae6fd" stroke-width="0.8"/>
          <!-- Segment 2 -->
          <rect x="326" y="96" width="84" height="38" rx="16" fill="url(#d41-myelin)" stroke="#e0f2fe" stroke-width="1.4"/>
          <ellipse cx="368" cy="101" rx="9" ry="3.5" fill="#0c4a6e" stroke="#bae6fd" stroke-width="0.8"/>
          <!-- Segment 3 -->
          <rect x="428" y="96" width="84" height="38" rx="16" fill="url(#d41-myelin)" stroke="#e0f2fe" stroke-width="1.4"/>
          <ellipse cx="470" cy="101" rx="9" ry="3.5" fill="#0c4a6e" stroke="#bae6fd" stroke-width="0.8"/>
          <!-- Segment 4 -->
          <rect x="530" y="96" width="84" height="38" rx="16" fill="url(#d41-myelin)" stroke="#e0f2fe" stroke-width="1.4"/>
          <ellipse cx="572" cy="101" rx="9" ry="3.5" fill="#0c4a6e" stroke="#bae6fd" stroke-width="0.8"/>
        </g>

        <!-- Saltatory Conduction Leaping Arcs between Nodes of Ranvier -->
        <g fill="none" stroke="#fde047" stroke-width="1.8" stroke-dasharray="4 2.5" marker-end="url(#d41-arr-gold)">
          <path d="M 317 92 Q 368 62 417 92"/>
          <path d="M 421 92 Q 470 62 519 92"/>
        </g>

        <!-- Axon Terminals / Nerve Endings (Right) -->
        <g fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round">
          <path d="M 616 115 L 658 115"/>
          <path d="M 656 115 Q 684 86 728 68"/>
          <path d="M 656 115 Q 692 102 742 96"/>
          <path d="M 656 115 Q 692 128 742 134"/>
          <path d="M 656 115 Q 684 144 728 164"/>
          <path d="M 684 92 L 716 82"/>
          <path d="M 684 138 L 716 148"/>
        </g>
        <!-- Terminal Synaptic Boutons -->
        <g fill="#f97316" stroke="#fef3c7" stroke-width="1.2">
          <circle cx="732" cy="67" r="6.5"/>
          <circle cx="746" cy="96" r="6.5"/>
          <circle cx="746" cy="134" r="6.5"/>
          <circle cx="732" cy="165" r="6.5"/>
          <circle cx="719" cy="81" r="5.5"/>
          <circle cx="719" cy="149" r="5.5"/>
        </g>
        <!-- Direction of impulse arrow -->
        <line x1="256" y1="158" x2="578" y2="158" stroke="#fbbf24" stroke-width="2" marker-end="url(#d41-arr-gold)"/>
      </g>

      <!-- ==================== BOTTOM-LEFT: ACTION POTENTIAL GRAPH + AXON ION STRIP (FIG 4-3 & p.88) ==================== -->
      <g id="d41-ap-panel">
        <rect x="18" y="224" width="414" height="280" rx="12" fill="url(#d41-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="18" y="224" width="414" height="4" rx="2" fill="#fb7185"/>

        <!-- Voltage Graph Axes (x=76..412, y=254..388) -->
        <g stroke="#334b73" stroke-opacity="0.45" stroke-width="0.8" stroke-dasharray="3 3">
          <line x1="76" y1="268" x2="410" y2="268"/>
          <line x1="76" y1="306" x2="410" y2="306"/>
          <line x1="76" y1="364" x2="410" y2="364"/>
        </g>
        <!-- Threshold (-55 mV) subtle line -->
        <line x1="76" y1="348" x2="410" y2="348" stroke="#fbbf24" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 3"/>

        <!-- Axes -->
        <line x1="76" y1="254" x2="76" y2="388" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="76" y1="388" x2="412" y2="388" stroke="#94a3b8" stroke-width="1.8"/>

        <!-- Numeric Y-Axis Ticks -->
        <g fill="#cbd5e1" font-size="9.5" font-weight="800" text-anchor="end">
          <text x="71" y="271" fill="#fda4af">+40</text>
          <text x="71" y="309">0</text>
          <text x="71" y="367" fill="#7dd3fc">-70</text>
          <text x="71" y="384" fill="#94a3b8">-80</text>
        </g>
        <!-- Numeric X-Axis Ticks (ms) -->
        <g fill="#94a3b8" font-size="9" font-weight="700" text-anchor="middle">
          <text x="86" y="400">0</text>
          <text x="166" y="400">0.5</text>
          <text x="246" y="400">1.0</text>
          <text x="326" y="400">1.5</text>
          <text x="402" y="400">2.0 ms</text>
        </g>

        <!-- Action Potential Curve (-70 -> +40 -> -80 -> -70 mV) -->
        <path d="M 86 364 L 154 364 C 170 364, 178 344, 188 308 C 194 282, 200 268, 206 268 C 214 268, 224 294, 240 332 C 254 362, 268 378, 286 378 C 304 378, 318 364, 344 364 L 404 364 L 404 388 L 86 388 Z"
              fill="url(#d41-ap-glow)"/>
        <!-- Rising Depolarization segment (coral-red) -->
        <path d="M 86 364 L 154 364 C 170 364, 178 344, 188 308 C 194 282, 200 268, 206 268"
              fill="none" stroke="#fb7185" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Falling Repolarization & Refractory segment (cyan-emerald) -->
        <path d="M 206 268 C 214 268, 224 294, 240 332 C 254 362, 268 378, 286 378 C 304 378, 318 364, 344 364 L 404 364"
              fill="none" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="206" cy="268" r="5" fill="#fb7185" stroke="#fff" stroke-width="1.5"/>

        <!-- Lower Strip: Axon Polarity +++ --- +++ with Na+ / K+ Arrows (Fig 4-3) -->
        <rect x="34" y="432" width="382" height="44" rx="10" fill="#172844" stroke="#64748b" stroke-width="1.5"/>
        <!-- Highlighted Active Depolarized Middle Zone -->
        <rect x="164" y="432" width="122" height="44" fill="#fb7185" fill-opacity="0.24" stroke="#fb7185" stroke-width="1.6"/>
        <!-- Charges OUTSIDE (above & below membrane) -->
        <g font-family="monospace" font-size="12" font-weight="900" text-anchor="middle">
          <!-- Left Repolarized Zone: + outside, - inside -->
          <text x="64" y="427" fill="#38bdf8">+</text><text x="98" y="427" fill="#38bdf8">+</text><text x="132" y="427" fill="#38bdf8">+</text>
          <text x="64" y="458" fill="#94a3b8">–</text><text x="98" y="458" fill="#94a3b8">–</text><text x="132" y="458" fill="#94a3b8">–</text>
          <!-- Center Active Zone: - outside, + inside -->
          <text x="190" y="427" fill="#fb7185">–</text><text x="225" y="427" fill="#fb7185">–</text><text x="260" y="427" fill="#fb7185">–</text>
          <text x="190" y="458" fill="#fde047">+</text><text x="225" y="458" fill="#fde047">+</text><text x="260" y="458" fill="#fde047">+</text>
          <!-- Right Resting Zone: + outside, - inside -->
          <text x="316" y="427" fill="#38bdf8">+</text><text x="350" y="427" fill="#38bdf8">+</text><text x="384" y="427" fill="#38bdf8">+</text>
          <text x="316" y="458" fill="#94a3b8">–</text><text x="350" y="458" fill="#94a3b8">–</text><text x="384" y="458" fill="#94a3b8">–</text>
        </g>
        <!-- Ion Flow Arrows across Axon Membrane -->
        <!-- K+ out in repolarization zone -->
        <line x1="115" y1="452" x2="115" y2="414" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#d41-arr-cyan)"/>
        <!-- Na+ in in active action potential zone -->
        <line x1="225" y1="414" x2="225" y2="452" stroke="#fb7185" stroke-width="2.4" marker-end="url(#d41-arr-rose)"/>
        <!-- Impulse Travel Arrow -->
        <line x1="296" y1="490" x2="394" y2="490" stroke="#fbbf24" stroke-width="2" marker-end="url(#d41-arr-gold)"/>
      </g>

      <!-- ==================== BOTTOM-RIGHT: ZOOMED CHEMICAL SYNAPSE (FIG 4-4) ==================== -->
      <g id="d41-synapse-panel">
        <rect x="444" y="224" width="338" height="280" rx="12" fill="url(#d41-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="444" y="224" width="338" height="4" rx="2" fill="#c084fc"/>

        <!-- Presynaptic Axon Bulb (Top) -->
        <path d="M 556 244 L 556 266 C 514 278, 496 314, 504 344 C 510 364, 540 374, 614 374 C 688 374, 718 364, 724 344 C 732 314, 714 278, 672 266 L 672 244 Z"
              fill="url(#d41-presyn)" stroke="#fde68a" stroke-width="1.6"/>
        <!-- Impulse downward arrow inside presynaptic bulb -->
        <line x1="614" y1="252" x2="614" y2="286" stroke="#fef08a" stroke-width="2.8" marker-end="url(#d41-arr-gold)"/>

        <!-- Synaptic Vesicles (گەیێنکە چیکڵدانەکان) packed with Neurotransmitters -->
        <g>
          <circle cx="556" cy="316" r="15" fill="#451a03" stroke="#fde68a" stroke-width="1.4"/>
          <circle cx="552" cy="312" r="2.6" fill="#f472b6"/><circle cx="560" cy="314" r="2.6" fill="#f472b6"/><circle cx="555" cy="322" r="2.6" fill="#f472b6"/>
          <circle cx="614" cy="316" r="16" fill="#451a03" stroke="#fde68a" stroke-width="1.4"/>
          <circle cx="609" cy="312" r="2.8" fill="#f472b6"/><circle cx="619" cy="313" r="2.8" fill="#f472b6"/><circle cx="614" cy="321" r="2.8" fill="#f472b6"/>
          <circle cx="672" cy="316" r="15" fill="#451a03" stroke="#fde68a" stroke-width="1.4"/>
          <circle cx="668" cy="313" r="2.6" fill="#f472b6"/><circle cx="676" cy="319" r="2.6" fill="#f472b6"/>
          <!-- Fusing/rupturing vesicle releasing neurotransmitters into cleft! -->
          <path d="M 578 374 A 13 13 0 1 1 604 374" fill="#451a03" stroke="#fde68a" stroke-width="1.4"/>
          <path d="M 636 374 A 13 13 0 1 1 662 374" fill="#451a03" stroke="#fde68a" stroke-width="1.4"/>
        </g>

        <!-- Released Neurotransmitter Molecules Crossing Synaptic Cleft -->
        <g fill="#f472b6" stroke="#fdf2f8" stroke-width="0.7">
          <circle cx="584" cy="382" r="3.4"/><circle cx="596" cy="390" r="3.4"/>
          <circle cx="554" cy="402" r="3.4"/><circle cx="614" cy="396" r="3.4"/>
          <circle cx="644" cy="384" r="3.4"/><circle cx="656" cy="398" r="3.4"/>
          <circle cx="674" cy="402" r="3.4"/>
        </g>

        <!-- Postsynaptic Cell Membrane (Bottom — DOES NOT TOUCH PRESYNAPTIC!) -->
        <path d="M 468 424 Q 614 404 760 424 L 760 492 L 468 492 Z" fill="url(#d41-postsyn)" stroke="#7dd3fc" stroke-width="1.6"/>

        <!-- 3 Postsynaptic Receptor-Gated Ion Channels -->
        <g>
          <!-- Channel 1 (Left — Open with bound neurotransmitter) -->
          <rect x="536" y="406" width="11" height="32" rx="4" fill="#a855f7" stroke="#f3e8ff" stroke-width="1"/>
          <rect x="557" y="406" width="11" height="32" rx="4" fill="#a855f7" stroke="#f3e8ff" stroke-width="1"/>
          <circle cx="542" cy="404" r="3.5" fill="#f472b6"/>
          <line x1="552" y1="402" x2="552" y2="452" stroke="#fde047" stroke-width="2" marker-end="url(#d41-arr-gold)"/>
          <!-- Channel 2 (Center — Open) -->
          <rect x="598" y="401" width="11" height="32" rx="4" fill="#a855f7" stroke="#f3e8ff" stroke-width="1"/>
          <rect x="619" y="401" width="11" height="32" rx="4" fill="#a855f7" stroke="#f3e8ff" stroke-width="1"/>
          <circle cx="624" cy="399" r="3.5" fill="#f472b6"/>
          <line x1="614" y1="398" x2="614" y2="448" stroke="#fde047" stroke-width="2" marker-end="url(#d41-arr-gold)"/>
          <!-- Channel 3 (Right — Open) -->
          <rect x="660" y="406" width="11" height="32" rx="4" fill="#a855f7" stroke="#f3e8ff" stroke-width="1"/>
          <rect x="681" y="406" width="11" height="32" rx="4" fill="#a855f7" stroke="#f3e8ff" stroke-width="1"/>
          <circle cx="686" cy="404" r="3.5" fill="#f472b6"/>
          <line x1="676" y1="402" x2="676" y2="452" stroke="#fde047" stroke-width="2" marker-end="url(#d41-arr-gold)"/>
        </g>
      </g>

      <!-- Static Decorative Labels (Hidden in Quiz Mode) -->
      <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" pointer-events="none">
        <text x="400" y="37" text-anchor="middle" fill="#fcd34d" font-size="12.5" font-weight="800">پێکهاتەی دەمارەخانەی فرە لق و پۆپ (شێوە ٤-٢)</text>
        <text x="64" y="196" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="700">لق و پۆپەکان</text>
        <text x="160" y="196" text-anchor="middle" fill="#ddd6fe" font-size="9.5" font-weight="700">لەشە خانە و ناووک</text>
        <text x="418" y="182" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="700">ئاراستەی گواستنەوەی ئەرکی کار (تەنها یەک ئاراستە ←)</text>
        <text x="720" y="192" text-anchor="middle" fill="#fdba74" font-size="9.5" font-weight="700">دەمارە کۆتاییەکان</text>

        <text x="225" y="246" text-anchor="middle" fill="#fda4af" font-size="11.5" font-weight="800">ئەرکی کار (-70 تا +40 mV) و تەوەرە (شێوە ٤-٣)</text>
        <text x="122" y="356" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="700">ئەرکی حەسانەوە</text>
        <text x="252" y="274" text-anchor="middle" fill="#fda4af" font-size="9.5" font-weight="800">ئەرکی کار (+40mV)</text>
        <text x="348" y="344" text-anchor="middle" fill="#67e8f9" font-size="9" font-weight="700">ماوەی نەویستن (ATP)</text>
        <text x="115" y="492" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-weight="800">K⁺ دەرچوون</text>
        <text x="225" y="492" text-anchor="middle" fill="#fda4af" font-size="9.5" font-weight="800">Na⁺ چوونەژوورەوە</text>

        <text x="613" y="246" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="800">گەیێنکە دەمار و گەیێنکە قڵیش (شێوە ٤-٤)</text>
        <text x="730" y="272" text-anchor="middle" fill="#fde68a" font-size="9" font-weight="700">پێش گەیێنکە</text>
        <text x="506" y="392" text-anchor="middle" fill="#f9a8d4" font-size="9" font-weight="800">گەیێنکە قڵیش</text>
        <text x="614" y="478" text-anchor="middle" fill="#bae6fd" font-size="10" font-weight="800">خانەی پاش گەیێنکە (وەرگر + جۆگەی ئایۆنی)</text>
      </g>
    `,
    hotspots: [
      {
        num: 1, x: 78, y: 76,
        labelKu: "لق و پۆپەکان",
        labelEn: "Dendrites",
        desc: "دەرپەڕیوی خانەیی بە پەردە داپۆشراون کە لە لەشە خانەوە بە ئاراستەی جیاواز درێژدەبنەوە؛ کارتێکەرەکان لە دەمارەخانەکانی دیکەوە وەردەگرن و بەرەو لەشە خانە دەیانگوازنەوە.",
        wizariNote: "سوودی فرە لق و پۆپی (پ٧ کەرتی ٤-١): دەتوانێت کارتێکەر لە ژمارەیەک تەوەرەی دەمارەخانەی جیاوازەوە وەربگرێت."
      },
      {
        num: 2, x: 154, y: 115,
        labelKu: "لەشە خانە و ناووک",
        labelEn: "Cell Body (Soma) & Nucleus",
        desc: "ناوەندی دەمارەخانەیە کە ناووک و هەموو ئەندامۆچکەکانی خانەی تێدایە؛ ئەرکی کار لە خاڵی بەیەکگەیشتنی لەشە خانە و سەرەتای تەوەرەوە دەستپێدەکات.",
        wizariNote: "لە مێشک و درکەپەتکدا لەشە خانەکان بەشێکن لە ماددەی خۆڵەمێشی (Gray matter)."
      },
      {
        num: 3, x: 368, y: 96,
        labelKu: "بەرگی مایلینی و خانەکانی شوان",
        labelEn: "Myelin Sheath (Schwann Cells)",
        desc: "چینێکی چەوریی دابڕە زۆربەی تەوەرەکان دادەپۆشێت و گواستنەوەی ئەرکی کار بە درێژایی تەوەرە خێرادەکات (چونکە ئایۆنەکان ناتوانن بە مایلیندا تێپەڕبن).",
        wizariNote: "تەڵەی گەورەی وزاری ٢٠٢٤ خ٢: خانەکانی شوان تەنها لە دەرەوەی دەماخ و درکەپەتک (PNS) مایلین دروست دەکەن نەک لە CNS!"
      },
      {
        num: 4, x: 420, y: 120,
        labelKu: "گرێی ڕانڤێر",
        labelEn: "Node of Ranvier",
        desc: "ناوچەکانی پچڕانی بەرگی مایلینین بە درێژایی تەوەرەی دەمارەخانە؛ ڕاگەیاندنی کارەبایی بە خێرایی لە گرێیەکەوە بۆ گرێیەکی تر بازدەدات.",
        wizariNote: "وزاری ٢٠٢٠ خ١ و ٢٠٢١ خ١: تەنها تەوەرە مایلینییەکان گرێی ڕانڤێریان هەیە (تەوەرەی بێ مایلین گرێی ڕانڤێری نییە!)."
      },
      {
        num: 5, x: 716, y: 115,
        labelKu: "دەمارە کۆتاییەکان (کۆتایی جەمسەری تەوەرە)",
        labelEn: "Axon Terminals (Nerve Endings)",
        desc: "لقەکانی کۆتایی تەوەرەن کە بە دەمارەخانەی تر یان ماسولکەخانە یان ڕژێنەخانە دەگەن؛ گەیێنکە چیکڵدانەکانیان تێدایە کە دەمارە گوێزەرەوە کۆگادەکەن.",
        wizariNote: "وزاری ٢٠١٥ خ١ و ٢٠٢٣ خ٢: لە وێنە ژمارەدارەکانی دەمارەخانەدا هەمیشە تەوەرە ڕاگەیاندن دوور لە لەشەخانە بەرەو دەمارە کۆتاییەکان دەگوازێتەوە."
      },
      {
        num: 6, x: 206, y: 268,
        labelKu: "ئەرکی کار (+40 mV — کردنەوەی جۆگەی Na⁺)",
        labelEn: "Action Potential Peak (+40 mV, Na⁺ Influx)",
        desc: "پێچەوانەبوونەوەی جەمسەرگری: جۆگەکانی سۆدیۆم (Na⁺) دەکرێنەوە و Na⁺ وروژم دەکاتە ناو تەوەرە ← ناوەوە پۆزەتیڤ (+) و دەرەوە نێگەتیڤ (–) دەبێت و ئەرک دەگاتە +40 mV.",
        wizariNote: "وزاری ٢٠٢٤ خ٢: ماوەی ١ی گرافەکە (بەرزبوونەوە بۆ +40 mV) بریتییە لە کردنەوەی جۆگەی Na⁺ و چوونەژوورەوەی Na⁺!"
      },
      {
        num: 7, x: 282, y: 368,
        labelKu: "گەڕانەوەی جەمسەرگری (-70 mV) و ماوەی نەویستن",
        labelEn: "Repolarization (K⁺ Efflux) & Refractory Period",
        desc: "جۆگەکانی Na⁺ دادەخرێن و جۆگەکانی K⁺ دەکرێنەوە ← K⁺ وروژم دەکاتە دەرەوە (ماوەی تەواوی ئەرکی کار = 1.5 ms). لە ماوەی نەویستندا پاڵنەری Na⁺-K⁺ بە گواستنەوەی چالاک (ATP) حەسانەوە (-70 mV) دەگێڕێتەوە.",
        wizariNote: "وزاری ٢٠٢٠ خ٢ و ٢٠٢٢ ب: پاڵنەری Na⁺-K⁺ بە ATP (نەک خەستەلێژی!) کاردەکات؛ لە حەسانەوەدا هەندێک جۆگەی K⁺ کراوەن و Na⁺ داخراون."
      },
      {
        num: 8, x: 614, y: 316,
        labelKu: "گەیێنکە چیکڵدانە و دەمارە گوێزەرەوەکان",
        labelEn: "Synaptic Vesicles & Neurotransmitters",
        desc: "لەگەڵ گەیشتنی ئەرکی کار بۆ دەمارە کۆتایی پێش گەیێنکە، گەیێنکە چیکڵدانەکان بە پەردەی پێش گەیێنکەوە دەلکێن و دەتەقن و دەمارە گوێزەرەوەکان بۆ ناو گەیێنکە قڵیش بەرەڵادەکەن.",
        wizariNote: "وزاری ٢٠٢٤ خ١: چیکڵدانەکان بە پەردەی پێش گەیێنکەوە دەلکێن و دەردەدرێنە ناو گەیێنکە قڵیش (نەک ناو خانەی پاش گەیێنکە!)."
      },
      {
        num: 9, x: 614, y: 408,
        labelKu: "گەیێنکە قڵیش و وەرگرە پرۆتینەکانی پاش گەیێنکە",
        labelEn: "Synaptic Cleft & Postsynaptic Receptors",
        desc: "بۆشایی نێوان دوو خانەکەیە (بەریەک ناکەون!). گوێزەرەوە بە وەرگرە پرۆتینی پاش گەیێنکەوە دەبەسترێت: کرانەوەی Na⁺ = ئەرکی کاریگەر، کرانەوەی ئایۆنی نێگەتیڤ = وەستێنەر. دواتر بە دووبارە مژینەوە یان ئەنزیم لادەبرێن.",
        wizariNote: "وزاری ٢٠٢٤ خ٢: گواستنەوەی ڕاگەیاندن لە گەیێنکە دەماردا تەنها بە یەک ئاراستەیە (پێش ← پاش)؛ بەڵام لە درکە دەماردا بە دوو ئاراستەیە!"
      }
    ]
  },

  // ==========================================================================
  // 6. diag-4-2 — Lateral Cerebral Lobes & Midsagittal Human Brain Section
  // ==========================================================================
  {
    id: "diag-4-2",
    chapter: 4,
    figRef: "شێوە 4-6 & 4-7",
    title: "تەنیشتە دیمەن و بڕگەی ناوەندی دەماخی مرۆڤ",
    subtitle: "Lateral Cerebral Lobes & Midsagittal Section of the Human Brain",
    priority: "P0",
    testedIn: "٢٠١٨ خ٢، ٢٠٢٠ خ٢، ٢٠٢١ خ١، ٢٠٢٢ خ١، ٢٠٢٤ خ١",
    examTip: "تەڵە زێڕینەکانی دەماخ: بۆنکردن لە ناوچەوانە پلە (و بە لانکدا تێناپەڕێت!)؛ چەشتن لە دیوارە پلە؛ تەنی کالۆسەم گورزەیەک تەوەرەیە هەردوو نیوەگۆی مێشک دەبەستێت؛ پرد مێشک بە مێشکۆڵە دەبەستێت؛ قەدی دەماخ = ناوەڕاستە دەماخ + پرد + لاکێشە مۆخ!",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d42-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0c1526"/>
          <stop offset="100%" stop-color="#13213a"/>
        </linearGradient>
        <linearGradient id="d42-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#152540"/>
          <stop offset="100%" stop-color="#0f1b30"/>
        </linearGradient>
        <linearGradient id="d42-frontal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fb923c"/>
          <stop offset="60%" stop-color="#ea580c"/>
          <stop offset="100%" stop-color="#9a3412"/>
        </linearGradient>
        <linearGradient id="d42-parietal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f472b6"/>
          <stop offset="60%" stop-color="#db2777"/>
          <stop offset="100%" stop-color="#831843"/>
        </linearGradient>
        <linearGradient id="d42-occipital" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#34d399"/>
          <stop offset="60%" stop-color="#059669"/>
          <stop offset="100%" stop-color="#065f46"/>
        </linearGradient>
        <linearGradient id="d42-temporal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="60%" stop-color="#d97706"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>
        <linearGradient id="d42-cerebellum" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#60a5fa"/>
          <stop offset="60%" stop-color="#2563eb"/>
          <stop offset="100%" stop-color="#1e3a8a"/>
        </linearGradient>
        <linearGradient id="d42-cortex-sag" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fda4af"/>
          <stop offset="55%" stop-color="#e11d48"/>
          <stop offset="100%" stop-color="#881337"/>
        </linearGradient>
        <linearGradient id="d42-callosum" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fef3c7"/>
          <stop offset="50%" stop-color="#f8fafc"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </linearGradient>
        <radialGradient id="d42-thalamus" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#e9d5ff"/>
          <stop offset="55%" stop-color="#9333ea"/>
          <stop offset="100%" stop-color="#4c1d95"/>
        </radialGradient>
        <linearGradient id="d42-hypothal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5eead4"/>
          <stop offset="100%" stop-color="#0f766e"/>
        </linearGradient>
        <linearGradient id="d42-stem" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="45%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
      </defs>

      <!-- Outer Frame -->
      <rect x="6" y="6" width="788" height="508" rx="16" fill="url(#d42-plate)" stroke="#294063" stroke-width="1.6"/>

      <!-- ==================== LEFT PANEL: LATERAL CEREBRUM LOBES (FIG 4-6 B) ==================== -->
      <g id="d42-lateral-panel">
        <rect x="18" y="16" width="372" height="488" rx="12" fill="url(#d42-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="18" y="16" width="372" height="4" rx="2" fill="#f59e0b"/>

        <!-- Brainstem stalk under lateral brain -->
        <path d="M 206 336 L 246 346 L 236 456 Q 222 464 206 454 L 200 374 Z" fill="url(#d42-stem)" opacity="0.72" stroke="#fde68a" stroke-width="1.2"/>

        <!-- Cerebellum (Lateral Foliated View) -->
        <path d="M 244 316 C 274 304, 326 308, 344 334 C 356 356, 340 392, 304 402 C 268 410, 240 388, 238 358 C 236 338, 238 322, 244 316 Z"
              fill="url(#d42-cerebellum)" stroke="#bfdbfe" stroke-width="1.6"/>
        <!-- Cerebellar Horizontal Folia Striations -->
        <g fill="none" stroke="#dbeafe" stroke-opacity="0.55" stroke-width="1.2">
          <path d="M 248 332 Q 294 324 338 336"/>
          <path d="M 242 346 Q 296 340 346 350"/>
          <path d="M 242 360 Q 294 358 342 366"/>
          <path d="M 248 376 Q 292 374 330 380"/>
          <path d="M 260 390 Q 292 390 316 392"/>
        </g>

        <!-- 1. FRONTAL LOBE (ناوچەوانە پل) -->
        <path d="M 196 104 C 142 104, 86 128, 60 176 C 42 212, 48 262, 74 282 C 98 298, 134 294, 152 280 C 166 266, 178 242, 202 232 C 206 188, 208 144, 196 104 Z"
              fill="url(#d42-frontal)" stroke="#ffedd5" stroke-width="1.6"/>

        <!-- 2. PARIETAL LOBE (دیوارە پل) -->
        <path d="M 196 104 C 244 98, 300 116, 336 164 C 318 192, 298 222, 290 242 C 254 242, 224 238, 202 232 C 208 188, 208 144, 196 104 Z"
              fill="url(#d42-parietal)" stroke="#fce7f3" stroke-width="1.6"/>

        <!-- 3. OCCIPITAL LOBE (پشتە پل) -->
        <path d="M 336 164 C 364 196, 372 248, 358 286 C 346 312, 316 322, 286 314 C 282 288, 284 260, 290 242 C 298 222, 318 192, 336 164 Z"
              fill="url(#d42-occipital)" stroke="#d1fae5" stroke-width="1.6"/>

        <!-- 4. TEMPORAL LOBE (لاجانگە پل) -->
        <path d="M 152 280 C 168 258, 184 240, 202 232 C 232 238, 264 242, 290 242 C 286 266, 286 292, 286 314 C 266 328, 240 344, 202 346 C 168 346, 140 326, 140 302 C 140 292, 144 286, 152 280 Z"
              fill="url(#d42-temporal)" stroke="#fef9c3" stroke-width="1.6"/>

        <!-- Sculptural Gyri & Sulci Cortical Folds -->
        <g fill="none" stroke="#0f172a" stroke-opacity="0.38" stroke-width="2" stroke-linecap="round">
          <!-- Frontal gyri -->
          <path d="M 80 184 Q 112 162 152 178 T 194 166"/>
          <path d="M 68 226 Q 106 206 144 222 T 186 208"/>
          <path d="M 88 262 Q 124 248 156 260"/>
          <path d="M 118 134 Q 146 146 184 134"/>
          <!-- Parietal gyri -->
          <path d="M 222 126 Q 254 142 292 136"/>
          <path d="M 218 168 Q 256 182 308 172"/>
          <path d="M 216 206 Q 254 218 286 206"/>
          <!-- Occipital gyri -->
          <path d="M 308 222 Q 334 228 354 218"/>
          <path d="M 298 266 Q 328 274 352 262"/>
          <path d="M 300 294 Q 326 300 342 290"/>
          <!-- Temporal gyri -->
          <path d="M 164 282 Q 214 270 274 276"/>
          <path d="M 162 312 Q 216 304 268 308"/>
        </g>

        <!-- Summary Function Legend Strip at Bottom-Left -->
        <rect x="30" y="424" width="348" height="68" rx="9" fill="#0d192d" stroke="#2a4066" stroke-width="1"/>
        <circle cx="364" cy="442" r="5" fill="#ea580c"/><circle cx="194" cy="442" r="5" fill="#db2777"/>
        <circle cx="364" cy="470" r="5" fill="#d97706"/><circle cx="194" cy="470" r="5" fill="#059669"/>
      </g>

      <!-- ==================== RIGHT PANEL: MIDSAGITTAL BRAIN SECTION (FIG 4-7) ==================== -->
      <g id="d42-sagittal-panel">
        <rect x="404" y="16" width="378" height="488" rx="12" fill="url(#d42-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="404" y="16" width="378" height="4" rx="2" fill="#ec4899"/>

        <!-- Outer Folded Cerebrum (مێشک — Medial View) -->
        <path d="M 594 74
                 C 510 72, 444 122, 434 194
                 C 428 240, 456 276, 502 280
                 C 522 282, 540 272, 558 264
                 L 668 268
                 C 708 274, 756 266, 764 218
                 C 772 152, 718 82, 626 74 Z"
              fill="url(#d42-cortex-sag)" stroke="#fecdd3" stroke-width="1.8"/>
        <!-- Inner medial cerebral folds / cingulate gyri -->
        <g fill="none" stroke="#4c0519" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round">
          <path d="M 464 176 Q 512 118 594 114 Q 682 114 736 176"/>
          <path d="M 484 222 Q 528 144 600 140 Q 674 140 718 214"/>
          <path d="M 526 90 L 538 120 M 594 76 L 594 114 M 664 92 L 652 124 M 722 134 L 696 154"/>
          <path d="M 444 218 L 480 212 M 462 146 L 494 158 M 748 214 L 712 208"/>
        </g>

        <!-- Corpus Callosum (تەنی کالۆسەم — iconic white/ivory arched band) -->
        <path d="M 516 218
                 C 512 184, 548 162, 602 162
                 C 648 162, 678 184, 678 214
                 C 678 228, 660 232, 650 220
                 C 640 202, 622 194, 598 194
                 C 566 194, 544 206, 538 226
                 C 532 234, 518 232, 516 218 Z"
              fill="url(#d42-callosum)" stroke="#cbd5e1" stroke-width="1.6"/>
        <!-- Septum / Ventricle dark recess under arch -->
        <path d="M 542 226 C 556 198, 636 198, 646 226 Z" fill="#1e293b" stroke="#64748b" stroke-width="1"/>

        <!-- Thalamus (لانک — oval violet-plum center) -->
        <ellipse cx="604" cy="248" rx="34" ry="21" fill="url(#d42-thalamus)" stroke="#f3e8ff" stroke-width="1.5"/>
        <circle cx="604" cy="248" r="6" fill="#d8b4fe" opacity="0.5"/>

        <!-- Hypothalamus (ژێر لانک — anterior-inferior wedge + pituitary stalk) -->
        <path d="M 572 254 L 542 268 Q 530 288 548 308 L 554 326 A 8 7 0 1 0 564 324 L 568 302 L 584 274 Z"
              fill="url(#d42-hypothal)" stroke="#ccfbf1" stroke-width="1.4"/>

        <!-- BRAINSTEM (قەدی دەماخ): 3 Distinct Stacked Segments! -->
        <!-- 1. Midbrain (ناوەڕاستە دەماخ) -->
        <path d="M 580 272 L 622 272 L 624 316 L 574 316 Z" fill="#fcd34d" stroke="#78350f" stroke-width="1.3"/>
        <!-- 2. Pons (پرد — characteristic anterior rounded bulge!) -->
        <path d="M 574 316 C 552 330, 552 372, 576 386 L 618 386 L 624 316 Z" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.4"/>
        <!-- 3. Medulla Oblongata (لاکێشە مۆخ — tapering lower stem) -->
        <path d="M 576 386 L 618 386 L 614 440 L 582 440 Z" fill="#d97706" stroke="#fde68a" stroke-width="1.4"/>

        <!-- Spinal Cord (درکەپەتک — continuing smoothly downward from Medulla) -->
        <path d="M 584 440 L 612 440 L 610 492 L 586 492 Z" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.4"/>
        <line x1="598" y1="442" x2="598" y2="490" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4 3"/>

        <!-- Cerebellum (مێشکۆڵە — posterior with iconic white Arbor Vitae tree!) -->
        <path d="M 632 292 C 668 272, 738 286, 750 332 C 760 374, 728 412, 682 410 C 644 408, 622 380, 624 342 C 624 316, 626 298, 632 292 Z"
              fill="url(#d42-cerebellum)" stroke="#bfdbfe" stroke-width="1.8"/>
        <!-- White Arbor Vitae ("Tree of Life") inside Cerebellum -->
        <g fill="none" stroke="#f8fafc" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.92">
          <path d="M 628 346 L 672 346"/>
          <path d="M 656 346 Q 674 316 704 304 M 674 322 L 690 326"/>
          <path d="M 672 346 Q 702 334 732 336 M 700 338 L 722 350"/>
          <path d="M 664 346 Q 686 376 718 384 M 682 368 L 698 362"/>
          <path d="M 648 346 Q 656 378 672 396"/>
        </g>

        <!-- Bracket Guides for Diencephalon & Brain Stem -->
        <path d="M 520 242 L 512 242 L 512 308 L 520 308" fill="none" stroke="#5eead4" stroke-width="1.5"/>
        <path d="M 552 316 L 544 316 L 544 438 L 552 438" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
      </g>

      <!-- Static Decorative Labels (Hidden in Quiz Mode) -->
      <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" pointer-events="none">
        <text x="204" y="38" text-anchor="middle" fill="#fcd34d" font-size="12.5" font-weight="800">تەنیشتە دیمەنی نیوەگۆی چەپی مێشک (شێوە ٤-٦)</text>
        <text x="124" y="176" text-anchor="middle" fill="#fff7ed" font-size="10.5" font-weight="800">ناوچەوانە پل</text>
        <text x="258" y="136" text-anchor="middle" fill="#fdf2f8" font-size="10.5" font-weight="800">دیوارە پل</text>
        <text x="330" y="216" text-anchor="middle" fill="#ecfdf5" font-size="10" font-weight="800">پشتە پل</text>
        <text x="218" y="324" text-anchor="middle" fill="#fefce8" font-size="10" font-weight="800">لاجانگە پل</text>
        <text x="294" y="366" text-anchor="middle" fill="#eff6ff" font-size="10" font-weight="800">مێشکۆڵە</text>

        <text x="352" y="446" text-anchor="end" fill="#fed7aa" font-size="9.5" font-weight="700">ناوچەوانە: جووڵە، هزر، دووان، بۆنکردن</text>
        <text x="182" y="446" text-anchor="end" fill="#fbcfe8" font-size="9.5" font-weight="700">دیوارە: هەست، بەرکەوتن، چەشتن</text>
        <text x="352" y="474" text-anchor="end" fill="#fde68a" font-size="9.5" font-weight="700">لاجانگە: ناوەندی بیستن</text>
        <text x="182" y="474" text-anchor="end" fill="#a7f3d0" font-size="9.5" font-weight="700">پشتە: ناوەندی بینین</text>

        <text x="593" y="38" text-anchor="middle" fill="#f9a8d4" font-size="12.5" font-weight="800">بڕگەی ناوەندی دەماخی مرۆڤ (شێوە ٤-٧)</text>
        <text x="596" y="102" text-anchor="middle" fill="#ffe4e6" font-size="10.5" font-weight="800">مێشک (توێکڵی خۆڵەمێشی)</text>
        <text x="596" y="154" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="800">تەنی کالۆسەم</text>
        <text x="506" y="276" text-anchor="end" fill="#5eead4" font-size="9.5" font-weight="800">نێوانە دەماخ</text>
        <text x="538" y="380" text-anchor="end" fill="#fcd34d" font-size="9.5" font-weight="800">قەدی دەماخ</text>
        <text x="690" y="432" text-anchor="middle" fill="#bfdbfe" font-size="10" font-weight="800">مێشکۆڵە</text>
        <text x="652" y="478" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-weight="800">← درکەپەتک</text>
      </g>
    `,
    hotspots: [
      {
        num: 1, x: 120, y: 204,
        labelKu: "ناوچەوانە پل",
        labelEn: "Frontal Lobe",
        desc: "بەرپرسە لە جووڵە فرمان، هزرە فرمان، دووان (قسەکردن لە نیوەگۆی چەپدا لای کەسی ڕاستە) و هەستی بۆنکردن!",
        wizariNote: "تەڵەی گەورەی وزاری (٢٠١٦ خ١ و ٢٠٢٢ خ٢): هەستی بۆنکردن لە ناوچەوانە پلە نەک دیوارە پل یان لاجانگە پل!"
      },
      {
        num: 2, x: 258, y: 164,
        labelKu: "دیوارە پل",
        labelEn: "Parietal Lobe",
        desc: "بەرپرسە لە هەستە فرمان، تێگەیشتنی بەرکەوتن (و گەرمی و ئازار و پەستانی پێست) و هەستی چەشتن (چەژتن).",
        wizariNote: "وزاری ٢٠٢٢ خ٢: ڕاگەیاندنی کیمیکە وەرگرەکان لە هەردوو ناوچەوانە پل (بۆنکردن) و دیوارە پل (چەشتن) لێکدەدرێنەوە!"
      },
      {
        num: 3, x: 334, y: 246,
        labelKu: "پشتە پل",
        labelEn: "Occipital Lobe",
        desc: "دەکەوێتە بەشی دواوەی مێشک و ناوەندی تایبەتمەندە بە بینین (لێکدانەوەی شێوە و ڕەنگی وێنە هاتووەکان لە تۆڕەی چاوەوە لە ڕێی لانکەوە).",
        wizariNote: "ئەگەر مشتەکۆڵە بەر چاو بکەوێت ئەستێرە دەبینرێت چونکە ڕاگەیاندنەکە دەچێتە پشتە پل!"
      },
      {
        num: 4, x: 220, y: 292,
        labelKu: "لاجانگە پل",
        labelEn: "Temporal Lobe",
        desc: "دەکەوێتە لای خوارەوەی تەنیشتی مێشک و ناوەندی سەرەکیی لێکدانەوەی هەستی بیستنە.",
        wizariNote: "ڕێبازی بیستن: بیستنە دەمار ← ناوەڕاستە دەماخ (قەدی دەماخ) ← لانک ← لاجانگە پل."
      },
      {
        num: 5, x: 596, y: 178,
        labelKu: "تەنی کالۆسەم",
        labelEn: "Corpus Callosum",
        desc: "گورزەیەکە لە تەوەرەی دەمارەخانەکان (ماددەی سپی) کە هەردوو نیوەگۆی چەپ و ڕاستی مێشک بەیەکەوە دەبەستێتەوە بۆ گۆڕینەوەی زانیاری.",
        wizariNote: "زۆر دووبارە (٢٠١٨ خ٢ پیتی X و ٢٠٢٣ خ٢): تەنی کالۆسەم لە تەوەرە پێکدێت نەک لق و پۆپ؛ هەردوو نیوەگۆی مێشک دەبەستێت!"
      },
      {
        num: 6, x: 604, y: 248,
        labelKu: "لانک (بەشێک لە نێوانە دەماخ)",
        labelEn: "Thalamus (Diencephalon)",
        desc: "ناوەندی گەیاندنە؛ زۆربەی هەستە دەمارە ڕاگەیاندنەکان (بینین، بیستن، چەشتن، پێست) ئاراستەی ناوچەی تایبەتمەندیان لە توێکڵی مێشکدا دەکات.",
        wizariNote: "وزاری ٢٠٢١ خ١ و ٢٠٢٤ ب: تاکە هەست کە بە لانکدا تێناپەڕێت هەستی بۆنکردنە!"
      },
      {
        num: 7, x: 544, y: 286,
        labelKu: "ژێر لانک (بەشێک لە نێوانە دەماخ)",
        labelEn: "Hypothalamus (Diencephalon)",
        desc: "یارمەتی پاراستنی هاوسەنگی ناوەکی دەدات و دەست دەگرێت بەسەر دەردانی زۆربەی هۆرمۆنەکانی لەش بە ڕێگەی ڕاستەوخۆ یان ناڕاستەوخۆ.",
        wizariNote: "نێوانە دەماخ (= لانک + ژێر لانک) بەشێک نییە لە قەدی دەماخ! ژێر لانک پردی نێوان دەمارە کۆئەندام و کوێرە ڕژێنەکانە."
      },
      {
        num: 8, x: 586, y: 348,
        labelKu: "ناوەڕاستە دەماخ و پرد (بەشێک لە قەدی دەماخ)",
        labelEn: "Midbrain & Pons (Brain Stem)",
        desc: "ناوەڕاستە دەماخ (نێوان نێوانە دەماخ و پرد) بینین و بیستنە ڕاگەیاندن دەگەیەنێت؛ پرد (Pons) بەیەکگەیشتنی نێوان هەردوو نیوەگۆی مێشک و مێشکۆڵە دابین دەکات.",
        wizariNote: "تەڵەی وزاری ٢٠٢٣ خ٢: پرد هەردوو نیوەگۆی مێشک بە مێشکۆڵە دەگەیەنێت (نەک نیوەگۆکان بەیەکەوە — ئەوە تەنی کالۆسەمە)!"
      },
      {
        num: 9, x: 598, y: 426,
        labelKu: "لاکێشە مۆخ و درکەپەتک",
        labelEn: "Medulla Oblongata & Spinal Cord",
        desc: "لاکێشە مۆخ (خوارەوەی قەدی دەماخ) ناوەندی کۆنترۆڵی تێکڕای لێدانی دڵ، هەناسەدان (تەنانەت لە خەو و بێهۆشیدا) و هاوسەنگی ناوەکییە و بەرەو خوارەوە دەبێتە درکەپەتک.",
        wizariNote: "قەدی دەماخ لە سەرەوە بۆ خوارەوە: ناوەڕاستە دەماخ ← پرد ← لاکێشە مۆخ (مێشک بە درکەپەتک دەبەستێت)."
      },
      {
        num: 10, x: 694, y: 344,
        labelKu: "مێشکۆڵە",
        labelEn: "Cerebellum",
        desc: "بە ڕووە لۆچدارەکەی جیادەکرێتەوە؛ کاری پەیکەرە ماسولکە، باری لەش، هاوسەنگی و جووڵە خێرا و بەردەوامەکان بە ڕێککەوتن لەگەڵ قەدی دەماخ و توێکڵی مێشک ڕێکدەخات.",
        wizariNote: "وزاری ٢٠٢٢ خ١ و ٢٠٢٤ خ٢: خاڵی هاوبەشی مێشک و مێشکۆڵە ڕووە لۆچدارەکەیانە؛ لەگەڵ قەدی دەماخ و توێکڵ کاردەکات (نەک نێوانە دەماخ)!"
      }
    ]
  },

  // ==========================================================================
  // 7. diag-4-3 — Spinal Cord Cross-Section & Knee-Jerk Reflex Arc
  // ==========================================================================
  {
    id: "diag-4-3",
    chapter: 4,
    figRef: "شێوە 4-8 & 4-9",
    title: "پانەبڕگەی درکەپەتک و کەوانەی پەرچەکرداری ئەژنۆ",
    subtitle: "Spinal Cord Cross-Section & Reciprocal Knee-Jerk Spinal Reflex Arc",
    priority: "P0",
    testedIn: "٢٠١٧ خ١، ٢٠٢٠ خ١، ٢٠٢٠ خ٢، ٢٠٢١ خ٣، ٢٠٢٢ ب، ٢٠٢٣ ب، ٢٠٢٣ خ٢",
    examTip: "پێچەوانەی مێشک: درکەپەتک دەرەوەی ماددەی سپییە و ناوەوەی ماددەی خۆڵەمێشییە (لەشەخانە + لق و پۆپ + تەوەرەی بێ مایلین)! لە پەرچەکرداری ئەژنۆدا چوارسەری ڕان گرژدەبێت و نێوانە دەمارەخانەی وەستێنەر ماسولکەی ناوەوەی ڕان خاودەکاتەوە — بەبێ دەماخ!",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d43-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0c1526"/>
          <stop offset="100%" stop-color="#13213a"/>
        </linearGradient>
        <linearGradient id="d43-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#152540"/>
          <stop offset="100%" stop-color="#0f1b30"/>
        </linearGradient>
        <radialGradient id="d43-white" cx="45%" cy="40%" r="62%">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="65%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </radialGradient>
        <linearGradient id="d43-gray" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#a87c7c"/>
          <stop offset="55%" stop-color="#7c4d52"/>
          <stop offset="100%" stop-color="#4e2a31"/>
        </linearGradient>
        <linearGradient id="d43-quad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fb7185"/>
          <stop offset="50%" stop-color="#e11d48"/>
          <stop offset="100%" stop-color="#9f1239"/>
        </linearGradient>
        <linearGradient id="d43-ham" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#c084fc"/>
          <stop offset="50%" stop-color="#7e22ce"/>
          <stop offset="100%" stop-color="#4c1d95"/>
        </linearGradient>
        <linearGradient id="d43-leg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2c3e5e" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#17243d" stop-opacity="0.88"/>
        </linearGradient>
        <marker id="d43-arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#38bdf8"/>
        </marker>
        <marker id="d43-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#fb7185"/>
        </marker>
        <marker id="d43-arr-purp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#c084fc"/>
        </marker>
        <marker id="d43-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#34d399"/>
        </marker>
      </defs>

      <!-- Outer Frame -->
      <rect x="6" y="6" width="788" height="508" rx="16" fill="url(#d43-plate)" stroke="#294063" stroke-width="1.6"/>

      <!-- ==================== LEFT PANEL: SPINAL CORD CROSS-SECTION (FIG 4-8) ==================== -->
      <g id="d43-cord-panel">
        <rect x="18" y="16" width="322" height="488" rx="12" fill="url(#d43-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="18" y="16" width="322" height="4" rx="2" fill="#38bdf8"/>

        <!-- Merged Left & Right Spinal Nerves + Dorsal/Ventral Roots -->
        <!-- Right Dorsal Root (Sensory IN) with Ganglion -->
        <path d="M 226 196 Q 248 164 268 172 Q 296 184 304 236 L 328 242 L 328 264 L 298 264" fill="none" stroke="#94a3b8" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" opacity="0.28"/>
        <path d="M 326 244 L 302 238 Q 290 184 264 166 Q 242 158 214 198" fill="none" stroke="#38bdf8" stroke-width="3.2" marker-end="url(#d43-arr-cyan)"/>
        <!-- Dorsal Root Ganglion Swelling -->
        <ellipse cx="262" cy="166" rx="16" ry="10.5" fill="#1e3a8a" stroke="#7dd3fc" stroke-width="1.8" transform="rotate(24 262 166)"/>
        <circle cx="262" cy="166" r="4.5" fill="#38bdf8"/>

        <!-- Right Ventral Root (Motor OUT) -->
        <path d="M 222 308 Q 246 336 274 326 Q 296 314 304 264" fill="none" stroke="#94a3b8" stroke-width="15" stroke-linecap="round" opacity="0.28"/>
        <path d="M 208 296 Q 238 338 268 332 Q 294 322 302 262 L 326 258" fill="none" stroke="#fb7185" stroke-width="3.2" marker-end="url(#d43-arr-red)"/>

        <!-- Left Symmetry Roots (Muted structural balance) -->
        <path d="M 134 198 Q 108 158 84 170 Q 62 184 54 240 L 30 246" fill="none" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="2.5"/>
        <ellipse cx="94" cy="166" rx="14" ry="9" fill="#1e3a8a" stroke="#7dd3fc" stroke-opacity="0.65" stroke-width="1.3" transform="rotate(-24 94 166)"/>
        <path d="M 146 296 Q 116 338 86 330 Q 62 318 54 260 L 30 256" fill="none" stroke="#fb7185" stroke-opacity="0.55" stroke-width="2.5"/>

        <!-- Outer White Matter Oval (ماددەی سپی — Dorsal Sulcus & Ventral Fissure) -->
        <path d="M 177 176
                 C 226 176, 268 206, 268 250
                 C 268 296, 228 326, 184 326
                 L 177 306 L 170 326
                 C 126 326, 86 296, 86 250
                 C 86 206, 128 176, 177 176 Z"
              fill="url(#d43-white)" stroke="#e2e8f0" stroke-width="2"/>
        <!-- Dorsal median sulcus line -->
        <line x1="177" y1="176" x2="177" y2="230" stroke="#64748b" stroke-width="1.5"/>

        <!-- Iconic Inner Butterfly / H-Shaped Gray Matter (ماددەی خۆڵەمێشی) -->
        <path d="M 177 240
                 C 192 238, 200 222, 212 204
                 C 220 194, 228 204, 222 224
                 C 216 240, 220 256, 232 272
                 C 240 284, 228 304, 208 298
                 C 194 294, 192 270, 177 268
                 C 162 270, 160 294, 146 298
                 C 126 304, 114 284, 122 272
                 C 134 256, 138 240, 132 224
                 C 126 204, 134 194, 142 204
                 C 154 222, 162 238, 177 240 Z"
              fill="url(#d43-gray)" stroke="#fecdd3" stroke-opacity="0.7" stroke-width="1.5"/>
        <!-- Central Canal -->
        <circle cx="177" cy="254" r="4" fill="#0f172a" stroke="#e2e8f0" stroke-width="1"/>
        <!-- Synapse inside right gray horn -->
        <circle cx="212" cy="282" r="5" fill="#fb7185" stroke="#fff" stroke-width="1"/>
        <path d="M 212 204 L 212 276" fill="none" stroke="#34d399" stroke-width="2" stroke-dasharray="3 2"/>

        <!-- Wizari Cut-Test Cheat Box -->
        <rect x="30" y="394" width="298" height="96" rx="10" fill="#0e1b30" stroke="#334b73" stroke-width="1.2"/>
        <circle cx="310" cy="422" r="4.5" fill="#38bdf8"/>
        <circle cx="310" cy="448" r="4.5" fill="#fb7185"/>
        <circle cx="310" cy="474" r="4.5" fill="#fbbf24"/>
      </g>

      <!-- ==================== RIGHT PANEL: KNEE-JERK REFLEX ARC (FIG 4-9) ==================== -->
      <g id="d43-reflex-panel">
        <rect x="352" y="16" width="430" height="488" rx="12" fill="url(#d43-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="352" y="16" width="430" height="4" rx="2" fill="#34d399"/>

        <!-- Mini Spinal Cord Cross-Section at Top-Right (cx=656, cy=114) -->
        <g id="d43-mini-cord">
          <ellipse cx="656" cy="114" rx="68" ry="48" fill="url(#d43-white)" stroke="#e2e8f0" stroke-width="1.8"/>
          <path d="M 656 105 C 668 104, 674 92, 682 82 C 688 76, 694 84, 688 96 C 684 108, 688 118, 694 128 C 700 138, 690 148, 678 144 C 668 140, 666 124, 656 122 C 646 124, 644 140, 634 144 C 622 148, 612 138, 618 128 C 624 118, 628 108, 624 96 C 618 84, 624 76, 630 82 C 638 92, 644 104, 656 105 Z"
                fill="url(#d43-gray)" stroke="#fecdd3" stroke-opacity="0.7" stroke-width="1.2"/>
          <circle cx="656" cy="114" r="2.5" fill="#0f172a"/>
        </g>

        <!-- Sculptural Bent Human Leg (Thigh + Knee + Lower Leg) -->
        <path d="M 672 224
                 L 462 226
                 C 418 228, 396 254, 404 294
                 L 442 466
                 Q 456 488 486 482
                 L 496 462 L 474 348
                 L 648 378
                 C 672 380, 684 352, 684 300 Z"
              fill="url(#d43-leg)" stroke="#60a5fa" stroke-opacity="0.45" stroke-width="1.6"/>
        <!-- Ghost Forward Kick Motion Outline -->
        <path d="M 412 318 L 380 462 Q 394 480 422 472 L 444 356" fill="#34d399" fill-opacity="0.1" stroke="#34d399" stroke-width="1.6" stroke-dasharray="5 3"/>
        <path d="M 454 446 Q 422 456 392 436" fill="none" stroke="#34d399" stroke-width="2.6" marker-end="url(#d43-arr-green)"/>

        <!-- Femur & Tibia Bones -->
        <path d="M 652 292 L 456 292 Q 442 294 444 308 L 466 308 L 652 308 Z" fill="#e2e8f0" fill-opacity="0.28" stroke="#cbd5e1" stroke-width="1.1"/>
        <path d="M 446 330 L 474 466 L 456 470 L 432 334 Z" fill="#e2e8f0" fill-opacity="0.28" stroke="#cbd5e1" stroke-width="1.1"/>

        <!-- Patella (Kneecap — کڵاوە) & Patellar Tendon (ژێی کڵاوە) -->
        <ellipse cx="426" cy="292" rx="12" ry="15" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.4"/>
        <path d="M 424 306 Q 426 332 438 358" fill="none" stroke="#fef3c7" stroke-width="7" stroke-linecap="round"/>

        <!-- Reflex Hammer Tapping Patellar Tendon -->
        <g id="d43-hammer">
          <line x1="364" y1="382" x2="404" y2="338" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
          <polygon points="396,324 416,342 406,350 388,334" fill="#ef4444" stroke="#fecaca" stroke-width="1.2"/>
          <!-- Impact spark lines -->
          <path d="M 416 322 L 424 316 M 418 334 L 428 334 M 414 346 L 424 352" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
        </g>

        <!-- QUADRICEPS MUSCLE (ماسولکەی چوار سەری ڕان — CONTRACTS!) -->
        <path d="M 434 274 C 464 238, 566 232, 622 256 C 618 274, 570 286, 466 286 Z"
              fill="url(#d43-quad)" stroke="#fecdd3" stroke-width="1.6"/>
        <!-- Stretch receptor spindle inside Quadriceps -->
        <ellipse cx="526" cy="258" rx="22" ry="7" fill="#0ea5e9" fill-opacity="0.32" stroke="#7dd3fc" stroke-width="1.4"/>
        <path d="M 510 258 Q 518 252 526 258 T 542 258" fill="none" stroke="#e0f2fe" stroke-width="1.6"/>

        <!-- HAMSTRING / INNER THIGH MUSCLE (ماسولکەی ناوەوەی ڕان — RELAXES!) -->
        <path d="M 474 328 C 516 318, 594 320, 634 342 C 618 364, 540 368, 480 352 Z"
              fill="url(#d43-ham)" stroke="#e9d5ff" stroke-width="1.5"/>

        <!-- ========== 3 COLOR-CODED NEURAL PATHWAYS ========== -->
        <!-- 1. Sensory Neuron (Electric Cyan) from Quadriceps -> Dorsal Root -> Gray Matter -->
        <path d="M 526 250 C 522 178, 558 84, 622 86 L 636 94"
              fill="none" stroke="#38bdf8" stroke-width="3.2" marker-end="url(#d43-arr-cyan)"/>
        <!-- Dorsal Root Ganglion cell body on sensory pathway -->
        <circle cx="576" cy="94" r="7.5" fill="#0284c7" stroke="#e0f2fe" stroke-width="1.5"/>
        <!-- Sensory internal branches inside Gray Matter -->
        <path d="M 636 94 L 636 130" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
        <path d="M 636 94 L 656 112" fill="none" stroke="#38bdf8" stroke-width="2.4"/>

        <!-- 2. Inhibitory Interneuron (Neon Emerald) wholly inside Gray Matter! -->
        <circle cx="658" cy="114" r="6.5" fill="#10b981" stroke="#ecfdf5" stroke-width="1.5"/>
        <path d="M 664 118 L 678 134" fill="none" stroke="#34d399" stroke-width="2.8" marker-end="url(#d43-arr-green)"/>

        <!-- 3. Excitatory Motor Neuron (+) (Vivid Red-Orange) to Quadriceps -->
        <circle cx="634" cy="134" r="5.5" fill="#fb7185" stroke="#fff1f2" stroke-width="1.2"/>
        <path d="M 632 140 C 622 184, 590 210, 566 244"
              fill="none" stroke="#fb7185" stroke-width="3.2" marker-end="url(#d43-arr-red)"/>

        <!-- 4. Inhibited Motor Neuron (–) (Violet) to Hamstring -->
        <circle cx="680" cy="138" r="5.5" fill="#c084fc" stroke="#faf5ff" stroke-width="1.2"/>
        <path d="M 684 144 C 710 214, 700 326, 626 346"
              fill="none" stroke="#c084fc" stroke-width="3" stroke-dasharray="6 3" marker-end="url(#d43-arr-purp)"/>
        <!-- (+) and (–) Action Badges -->
        <circle cx="562" cy="224" r="10" fill="#ef4444" stroke="#fff" stroke-width="1.2"/>
        <text x="562" y="228" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">+</text>
        <circle cx="662" cy="336" r="10" fill="#7e22ce" stroke="#fff" stroke-width="1.2"/>
        <text x="662" y="340" text-anchor="middle" fill="#fff" font-size="14" font-weight="900">–</text>
      </g>

      <!-- Static Decorative Labels (Hidden in Quiz Mode) -->
      <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" pointer-events="none">
        <text x="179" y="38" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="800">پانەبڕگەی درکەپەتک (شێوە ٤-٨)</text>
        <text x="177" y="138" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">▲ بەشی دواوەی لەش (پشت)</text>
        <text x="177" y="366" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">▼ بەشی پێشەوەی لەش (سک)</text>
        <text x="298" y="224" text-anchor="middle" fill="#fde68a" font-size="9" font-weight="800">درکەدەمار</text>

        <text x="298" y="426" text-anchor="end" fill="#bae6fd" font-size="9.5" font-weight="700">بڕینی پشتەڕەگ ← تەنها هەست دەوەستێت</text>
        <text x="298" y="452" text-anchor="end" fill="#fecdd3" font-size="9.5" font-weight="700">بڕینی سکەڕەگ ← تەنها جووڵە دەوەستێت</text>
        <text x="298" y="478" text-anchor="end" fill="#fde68a" font-size="9.5" font-weight="700">بڕینی درکەدەمار ← هەردوو هەست و جووڵە دەوەستن!</text>

        <text x="567" y="38" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="800">کەوانەی پەرچەکرداری ئەژنۆ — بێ دەماخ (شێوە ٤-٩)</text>
        <text x="526" y="76" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-weight="800">هەستە دەمارەخانە</text>
        <text x="726" y="178" text-anchor="middle" fill="#d8b4fe" font-size="9" font-weight="700">جووڵەی وەستاو (–)</text>
        <text x="526" y="294" text-anchor="middle" fill="#fecdd3" font-size="9.5" font-weight="800">چوارسەری ڕان: گرژدەبێت</text>
        <text x="556" y="384" text-anchor="middle" fill="#e9d5ff" font-size="9.5" font-weight="800">ناوەوەی ڕان: خاودەبێتەوە</text>
        <text x="562" y="472" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="800">← پاڵپێوەنانی لاق بەرەو پێشەوە</text>
      </g>
    `,
    hotspots: [
      {
        num: 1, x: 122, y: 212,
        labelKu: "ماددەی سپی (دەرەچینی درکەپەتک)",
        labelEn: "White Matter (Outer Layer)",
        desc: "دەرەچینی درکەپەتکە (پێچەوانەی مێشک!) و پێکدێت لە تەوەرە مایلینییەکانی دەمارەخانەکان کە ڕاگەیاندن بەرەو دەماخ و لە دەماخەوە دەگوازنەوە.",
        wizariNote: "وزاری ٢٠٢٠ خ٣ و ٢٠٢١ ب: تەوەرە مایلینییەکانی ماددەی سپیی درکەپەتک گرێی ڕانڤێریان هەیە، بەڵام خانەی شوان دروستیان ناکات!"
      },
      {
        num: 2, x: 177, y: 254,
        labelKu: "ماددەی خۆڵەمێشی (ناوەچینی شێوە پەپوولەیی)",
        labelEn: "Gray Matter (Butterfly Core)",
        desc: "ناوەچینی درکەپەتکە بە شێوەی پەپوولە (پیتی H)؛ پێکدێت لە لەشی دەمارەخانەکان، تەوەرە بێ مایلینەکان، لق و پۆپەکان و نێوانە دەمارەخانەکان.",
        wizariNote: "وزاری ٢٠٢١ خ٣: «لق و پۆپ : ماددەی خۆڵەمێشیی درکەپەتک» جووتێکی ڕاستی وزارییە!"
      },
      {
        num: 3, x: 258, y: 166,
        labelKu: "پشتە ڕەگ (هەستە ڕاگەیاندن)",
        labelEn: "Dorsal Root (Sensory / Afferent)",
        desc: "هەموو درکە دەمارێک (٣١ جووت) پشتە ڕەگێکی هەیە کە هەستە ڕاگەیاندنەکان لە هەستە وەرگرەکانەوە دەگوازێتەوە بۆ ناو درکەپەتک.",
        wizariNote: "وزاری ٢٠٢٠ خ١ و ٢٠٢٤ ب: تەنها درکە دەمار دوو ڕەگی هەیە نەک کاسە دەمار! بڕینی پشتەڕەگ تەنها هەستکردن دەوەستێنێت."
      },
      {
        num: 4, x: 258, y: 330,
        labelKu: "سکە ڕەگ (جووڵە ڕاگەیاندن)",
        labelEn: "Ventral Root (Motor / Efferent)",
        desc: "تەوەرەی جووڵە دەمارەخانەکانی (دەرچووەکان) تێدایە کە فەرمانی جووڵە لە ناوەندە کۆئەندامی دەمارەوە بۆ ماسولکە و ڕژێنەکان دەگوازنەوە.",
        wizariNote: "ئەگەر بڕین لە درکەدەمارە یەکگرتووەکەدا بێت (دوای یەکگرتنی پشتەڕەگ و سکەڕەگ)، هەردوو هەست و جووڵە دەوەستن (وزاری ٢٠٢٠ خ١)!"
      },
      {
        num: 5, x: 416, y: 334,
        labelKu: "کڵاوە و ژێی کڵاوە (لێدانی چەکوش)",
        labelEn: "Patella & Patellar Tendon Tap",
        desc: "لێدانی سووک لە ژێی کڵاوە دەبێتە هۆی کشانی ماسولکەی چوارسەری ڕان و وریاکردنەوەی هەستە وەرگرەکان؛ پەرچەکردار خۆنەویستە و بە فێربوون نابێت.",
        wizariNote: "لەشە دەمارە کۆئەندام دەتوانێت لە بێ ئاگایشدا لە ڕێی پەرچەکردارەکانەوە کاربکات!"
      },
      {
        num: 6, x: 526, y: 258,
        labelKu: "ماسولکەی چوار سەری ڕان و دەمارەخانەی هەستەوەرگر",
        labelEn: "Quadriceps Stretch Receptor & Excitatory Path",
        desc: "هەستە دەمارەخانە ڕاگەیاندن بە پشتەڕەگدا دەنێرێت بۆ درکەپەتک ← لقێک ڕاستەوخۆ دەچێتە جووڵە دەمارەخانە (بە سکەڕەگدا) بۆ ماسولکەی چوارسەری ڕان تا گرژببێت.",
        wizariNote: "وزاری ٢٠٢٣ خ٢: لە پەرچەکرداری ئەژنۆدا ماسولکەی چوارسەری ڕان گرژدەبێت و ماسولکەی ناوەوەی ڕان خاودەبێتەوە!"
      },
      {
        num: 7, x: 658, y: 114,
        labelKu: "نێوانە دەمارەخانەی وەستێنەر",
        labelEn: "Inhibitory Interneuron",
        desc: "لە ناو ماددە خۆڵەمێشییەکەی درکەپەتکدا دەکەوێتە نێوان دەمارەخانەی هەستەوەرگر و جووڵە دەمارەخانەی ماسولکەی ناوەوەی ڕان؛ ئەرکی وەستێنەر دەنێرێت.",
        wizariNote: "زۆر گرنگ (وزاری ٢٠٢٢ ب): شوێنی وردی نێوانە دەمارەخانەی وەستێنەر لە نێوان هەستە دەمارەخانە و جووڵە دەمارەخانەی ماسولکەی ناوەوەی ڕانە!"
      },
      {
        num: 8, x: 552, y: 344,
        labelKu: "ماسولکەی ناوەوەی ڕان (خاوبوونەوە)",
        labelEn: "Hamstring Muscle (Inhibited / Relaxes)",
        desc: "بەهۆی وەستاندنی جووڵە دەمارەخانەکەی لەلایەن نێوانە دەمارەخانەی وەستێنەرەوە، ئەم ماسولکەیە خاودەبێتەوە و ڕێگە دەدات لاق بەرەو پێشەوە پاڵبنرێت.",
        wizariNote: "پ٦ کەرتی ٤-٢: ئەگەر دەمارەخانەکانی ماسولکەی ناوەوەی ڕان تێکبچن، پەرچەکرداری ئەژنۆ ڕوونادات چونکە هەردوو ماسولکە بەیەکەوە گرژدەبن!"
      }
    ]
  },

  // ==========================================================================
  // 8. diag-4-4 — Ear Anatomy, Eye Cutaway & Cocaine Dopamine Synapse
  // ==========================================================================
  {
    id: "diag-4-4",
    chapter: 4,
    figRef: "شێوە 4-10, 4-11, 4-12, 4-14",
    title: "پێکهاتەی گوێ، چاو و کاریگەری کۆکایین لەسەر گەیێنکە دەمار",
    subtitle: "Ear Anatomy, Eye Cutaway & Normal vs Cocaine-Blocked Dopamine Synapse",
    priority: "P0",
    testedIn: "٢٠١٩ ب، ٢٠٢٠ خ١، ٢٠٢١ خ٢، ٢٠٢٢ خ١، ٢٠٢٢ خ٢، ٢٠٢٣ خ١، ٢٠٢٣ خ٢، ٢٠٢٤ خ٢",
    examTip: "سێ شێوەی زێڕینی کەرتەکانی ٤-٣ و ٤-٤! جۆگەی ئۆستاکی لە گوێی ناوەڕاستە و لە ڕێبازی بیستندا نییە؛ ڕۆشنایی بە ڕەنگینەدا ناڕوات و ڕۆشنەوەرگر لە قووڵترین چینی تۆڕەیە؛ کۆکایین وەرگری دووبارەی پێش گەیێنکە دادەخات و وەرگرەکانی پاش گەیێنکە کەمدەکاتەوە!",
    viewBox: "0 0 800 520",
    svgContent: `
      <defs>
        <linearGradient id="d44-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0c1526"/>
          <stop offset="100%" stop-color="#13213a"/>
        </linearGradient>
        <linearGradient id="d44-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#152540"/>
          <stop offset="100%" stop-color="#0f1b30"/>
        </linearGradient>
        <linearGradient id="d44-pinna" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fdba74"/>
          <stop offset="60%" stop-color="#ea580c"/>
          <stop offset="100%" stop-color="#9a3412"/>
        </linearGradient>
        <linearGradient id="d44-canal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#7c2d12"/>
          <stop offset="100%" stop-color="#431407"/>
        </linearGradient>
        <linearGradient id="d44-cochlea" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#c084fc"/>
          <stop offset="55%" stop-color="#7e22ce"/>
          <stop offset="100%" stop-color="#3b0764"/>
        </linearGradient>
        <radialGradient id="d44-vitreous" cx="45%" cy="45%" r="58%">
          <stop offset="0%" stop-color="#1e3a5f"/>
          <stop offset="70%" stop-color="#0f233e"/>
          <stop offset="100%" stop-color="#091529"/>
        </radialGradient>
        <radialGradient id="d44-lens" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#f0f9ff"/>
          <stop offset="65%" stop-color="#7dd3fc"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </radialGradient>
        <linearGradient id="d44-presyn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#9a3412" stop-opacity="0.92"/>
        </linearGradient>
        <linearGradient id="d44-postsyn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0284c7" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#0c4a6e" stop-opacity="0.96"/>
        </linearGradient>
        <marker id="d44-arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#38bdf8"/>
        </marker>
        <marker id="d44-arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#fde047"/>
        </marker>
      </defs>

      <!-- Outer Frame -->
      <rect x="6" y="6" width="788" height="508" rx="16" fill="url(#d44-plate)" stroke="#294063" stroke-width="1.6"/>

      <!-- ==================== TOP-LEFT PANEL: HUMAN EAR ANATOMY (FIG 4-10) ==================== -->
      <g id="d44-ear-panel">
        <rect x="18" y="16" width="450" height="238" rx="12" fill="url(#d44-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="18" y="16" width="450" height="4" rx="2" fill="#a855f7"/>

        <!-- 3 Zone Subtle Dividers (Outer / Middle / Inner Ear) -->
        <line x1="168" y1="48" x2="168" y2="236" stroke="#64748b" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 3"/>
        <line x1="280" y1="48" x2="280" y2="236" stroke="#64748b" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4 3"/>

        <!-- Outer Ear: Pinna (پەڕەی گوێ) -->
        <path d="M 86 98 C 76 66, 36 66, 32 108 C 28 144, 42 192, 66 206 C 84 214, 96 196, 86 178 C 74 166, 78 150, 92 152 L 92 126 C 82 124, 72 114, 86 98 Z"
              fill="url(#d44-pinna)" stroke="#ffedd5" stroke-width="1.5"/>
        <path d="M 68 92 C 50 92, 46 124, 56 154 C 62 172, 74 184, 78 174" fill="none" stroke="#7c2d12" stroke-width="2.2" stroke-linecap="round"/>

        <!-- Auditory Canal (بیستنە جۆگە) -->
        <path d="M 86 126 Q 128 122 166 122 L 166 164 Q 128 164 86 156 Z" fill="url(#d44-canal)" stroke="#fdba74" stroke-width="1.4"/>
        <!-- Sound wave arcs entering canal -->
        <path d="M 102 134 Q 108 143 102 152 M 118 132 Q 125 143 118 154 M 134 130 Q 142 143 134 156" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>

        <!-- Eardrum / Tympanic Membrane (تەپڵە پەردە) -->
        <ellipse cx="168" cy="143" rx="6.5" ry="22" fill="#fef3c7" stroke="#f59e0b" stroke-width="2" transform="rotate(-12 168 143)"/>

        <!-- Middle Ear Cavity + Eustachian Tube (جۆگەی ئۆستاکی) -->
        <path d="M 174 114 Q 226 90 278 110 L 278 166 L 236 168 L 288 232 L 266 238 L 212 168 L 174 168 Z"
              fill="#1e1b4b" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.3"/>

        <!-- 3 Middle Ear Ossicles (چەکوش -> دەزگا -> ئاوزەنگ) -->
        <!-- Hammer / Malleus (چەکوش) -->
        <path d="M 170 142 L 194 116 C 198 106, 210 108, 208 118 L 198 126 L 174 148 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2"/>
        <!-- Anvil / Incus (دەزگا) -->
        <path d="M 206 112 C 218 104, 234 110, 236 126 L 228 138 L 222 136 L 224 124 L 208 122 Z" fill="#fde047" stroke="#a16207" stroke-width="1.2"/>
        <!-- Stirrup / Stapes (ئاوزەنگ) pressing Oval Window -->
        <path d="M 232 132 L 254 124 L 274 124 L 274 142 L 254 142 Z M 248 133 L 266 130 L 266 136 Z" fill="#facc15" fill-rule="evenodd" stroke="#854d0e" stroke-width="1.2"/>
        <!-- Oval Window (کونی هێلکەیی) -->
        <ellipse cx="280" cy="133" rx="4.5" ry="11" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.4"/>

        <!-- Inner Ear: 3 Semicircular Canals (سێ کەوانە جۆگەکان — Balance) -->
        <g fill="none" stroke-linecap="round">
          <!-- Superior canal -->
          <path d="M 306 122 C 296 70, 344 58, 342 112" stroke="#2dd4bf" stroke-width="8.5"/>
          <path d="M 306 122 C 296 70, 344 58, 342 112" stroke="#ccfbf1" stroke-width="2.2"/>
          <!-- Posterior canal -->
          <path d="M 326 118 C 344 74, 378 96, 348 130" stroke="#06b6d4" stroke-width="7.5"/>
          <path d="M 326 118 C 344 74, 378 96, 348 130" stroke="#cffafe" stroke-width="1.8"/>
          <!-- Lateral canal -->
          <path d="M 298 118 C 282 104, 294 86, 326 106" stroke="#38bdf8" stroke-width="6.5"/>
          <path d="M 298 118 C 282 104, 294 86, 326 106" stroke="#e0f2fe" stroke-width="1.6"/>
        </g>

        <!-- Vestibule & Cochlea Snail Spiral (لوولپێچ و ئەندامی کۆرتی — Hearing) -->
        <path d="M 284 124 C 304 114, 336 118, 346 136 C 364 132, 404 136, 410 166 C 414 192, 388 214, 360 208 C 334 202, 326 172, 344 156 C 358 144, 386 150, 386 170 C 386 184, 368 190, 360 178 C 356 170, 366 164, 372 170"
              fill="url(#d44-cochlea)" stroke="#f3e8ff" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Organ of Corti golden sensory ribbon inside Cochlea -->
        <path d="M 342 158 C 358 144, 388 150, 388 170 C 388 186, 364 192, 358 178" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="3 2"/>

        <!-- Auditory Nerve (بیستنە دەمار) exiting right -->
        <path d="M 382 134 Q 422 128 456 118 L 456 144 Q 422 146 392 152 Z" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.2"/>
      </g>

      <!-- ==================== BOTTOM-LEFT PANEL: EYE CUTAWAY (FIG 4-11) ==================== -->
      <g id="d44-eye-panel">
        <rect x="18" y="264" width="450" height="240" rx="12" fill="url(#d44-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="18" y="264" width="450" height="4" rx="2" fill="#38bdf8"/>

        <!-- Optic Nerve exiting Posterior-Left -->
        <path d="M 96 382 L 154 382 L 154 416 L 96 420 Z" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.4"/>
        <line x1="100" y1="398" x2="152" y2="398" stroke="#92400e" stroke-width="1.6"/>

        <!-- Eyeball 3 Concentric Wall Layers (centered cx=244, cy=386) -->
        <!-- 1. Outer Sclera (ڕەقە — tough white coat) -->
        <circle cx="244" cy="386" r="96" fill="#e2e8f0" stroke="#ffffff" stroke-width="2"/>
        <!-- 2. Middle Choroid (کۆرۆید — dark vascular burgundy coat) -->
        <circle cx="244" cy="386" r="88" fill="#881337" stroke="#fb7185" stroke-width="1.2"/>
        <!-- 3. Inner Retina (تۆڕە — radiant golden sensory coat) -->
        <circle cx="244" cy="386" r="80" fill="#f59e0b" stroke="#fef08a" stroke-width="1.4"/>
        <!-- Vitreous Chamber Cavity -->
        <circle cx="244" cy="386" r="74" fill="url(#d44-vitreous)"/>

        <!-- Bulging Clear Cornea on Right (کۆرنییە) -->
        <path d="M 326 334 C 362 346, 366 426, 326 438 C 338 418, 340 354, 326 334 Z"
              fill="#38bdf8" fill-opacity="0.34" stroke="#7dd3fc" stroke-width="2.4"/>
        <!-- Anterior Chamber clear tint -->
        <path d="M 314 334 C 350 348, 352 424, 314 438 L 306 420 L 306 352 Z" fill="#0ea5e9" fill-opacity="0.18"/>

        <!-- Iris (ڕەنگینە — pigmented muscle curtains top & bottom) + Pupil opening (بیلبیلە) -->
        <path d="M 318 338 L 328 340 L 324 372 L 314 370 Z" fill="#10b981" stroke="#a7f3d0" stroke-width="1.2"/>
        <path d="M 314 402 L 324 400 L 328 432 L 318 434 Z" fill="#10b981" stroke="#a7f3d0" stroke-width="1.2"/>
        <!-- Pupil Gap Highlight -->
        <line x1="319" y1="371" x2="319" y2="401" stroke="#0c1526" stroke-width="6"/>

        <!-- Biconvex Crystalline Lens (هاوێنە) & Ciliary Fibers -->
        <line x1="306" y1="336" x2="296" y2="354" stroke="#cbd5e1" stroke-width="1.5"/>
        <line x1="306" y1="436" x2="296" y2="418" stroke="#cbd5e1" stroke-width="1.5"/>
        <ellipse cx="296" cy="386" rx="15" ry="34" fill="url(#d44-lens)" stroke="#e0f2fe" stroke-width="1.6"/>

        <!-- Refracting Golden Light Rays Focusing on Retina -->
        <g fill="none" stroke="#fde047" stroke-width="1.8" stroke-dasharray="4 2.5">
          <path d="M 442 366 L 348 366 L 296 368 L 172 386" marker-end="url(#d44-arr-gold)"/>
          <path d="M 442 406 L 348 406 L 296 404 L 172 386"/>
        </g>
        <circle cx="171" cy="386" r="4" fill="#fde047"/>

        <!-- Mini Zoom Inset Box (Top-Left of Eye Panel): Deepest Retina Rods & Cones! -->
        <rect x="28" y="294" width="106" height="72" rx="8" fill="#101d34" stroke="#fbbf24" stroke-width="1.2"/>
        <!-- Rod cells (cylindrical, dim light, Rhodopsin) -->
        <rect x="40" y="318" width="8" height="28" rx="3" fill="#94a3b8" stroke="#f8fafc" stroke-width="0.9"/>
        <rect x="54" y="318" width="8" height="28" rx="3" fill="#94a3b8" stroke="#f8fafc" stroke-width="0.9"/>
        <!-- Cone cells (3 color pigments: R, G, B) -->
        <polygon points="78,318 72,346 84,346" fill="#ef4444" stroke="#fecaca" stroke-width="0.8"/>
        <polygon points="94,318 88,346 100,346" fill="#22c55e" stroke="#bbf7d0" stroke-width="0.8"/>
        <polygon points="110,318 104,346 116,346" fill="#3b82f6" stroke="#bfdbfe" stroke-width="0.8"/>
        <line x1="134" y1="342" x2="174" y2="354" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="3 2"/>
      </g>

      <!-- ==================== RIGHT PANEL: NORMAL VS COCAINE DOPAMINE SYNAPSE (FIG 4-14) ==================== -->
      <g id="d44-cocaine-panel">
        <rect x="480" y="16" width="302" height="488" rx="12" fill="url(#d44-panel)" stroke="#2c446b" stroke-width="1.2"/>
        <rect x="480" y="16" width="302" height="4" rx="2" fill="#f43f5e"/>

        <!-- ===== SUB-PANEL A (TOP): NORMAL DOPAMINE SYNAPSE ===== -->
        <rect x="492" y="48" width="278" height="206" rx="10" fill="#0d1b30" stroke="#22c55e" stroke-opacity="0.55" stroke-width="1.2"/>
        <!-- Presynaptic Terminal (Normal) -->
        <path d="M 578 68 L 578 82 C 538 88, 520 112, 526 136 C 532 150, 566 154, 631 154 C 696 154, 730 150, 736 136 C 742 112, 724 88, 684 82 L 684 68 Z"
              fill="url(#d44-presyn)" stroke="#fde68a" stroke-width="1.4"/>
        <!-- Open Presynaptic Reuptake Transporters (وەرگری دووبارە) -->
        <rect x="550" y="138" width="18" height="18" rx="4" fill="#06b6d4" stroke="#cffafe" stroke-width="1.2"/>
        <rect x="694" y="138" width="18" height="18" rx="4" fill="#06b6d4" stroke="#cffafe" stroke-width="1.2"/>
        <!-- Smooth Reuptake Recycling Curved Arrow -->
        <path d="M 559 172 L 559 132" fill="none" stroke="#38bdf8" stroke-width="2" marker-end="url(#d44-arr-cyan)"/>
        <path d="M 703 172 L 703 132" fill="none" stroke="#38bdf8" stroke-width="2" marker-end="url(#d44-arr-cyan)"/>
        <!-- Normal Balanced Dopamine Dots in Cleft -->
        <g fill="#fb7185" stroke="#fff1f2" stroke-width="0.6">
          <circle cx="586" cy="170" r="3.4"/><circle cx="614" cy="174" r="3.4"/>
          <circle cx="642" cy="168" r="3.4"/><circle cx="668" cy="174" r="3.4"/>
          <circle cx="559" cy="160" r="3"/>
        </g>
        <!-- Postsynaptic Membrane (Normal — 5 INTACT RECEPTORS!) -->
        <path d="M 504 196 Q 631 182 758 196 L 758 244 L 504 244 Z" fill="url(#d44-postsyn)" stroke="#7dd3fc" stroke-width="1.4"/>
        <g fill="#a855f7" stroke="#f3e8ff" stroke-width="1">
          <rect x="536" y="183" width="14" height="22" rx="4"/>
          <rect x="580" y="179" width="14" height="22" rx="4"/>
          <rect x="624" y="177" width="14" height="22" rx="4"/>
          <rect x="668" y="179" width="14" height="22" rx="4"/>
          <rect x="712" y="183" width="14" height="22" rx="4"/>
        </g>

        <!-- ===== SUB-PANEL B (BOTTOM): COCAINE-BLOCKED SYNAPSE ===== -->
        <rect x="492" y="268" width="278" height="224" rx="10" fill="#1c1122" stroke="#ef4444" stroke-opacity="0.7" stroke-width="1.4"/>
        <!-- Presynaptic Terminal (Cocaine Blocked) -->
        <path d="M 578 292 L 578 306 C 538 312, 520 336, 526 360 C 532 374, 566 378, 631 378 C 696 378, 730 374, 736 360 C 742 336, 724 312, 684 306 L 684 292 Z"
              fill="url(#d44-presyn)" stroke="#fde68a" stroke-width="1.4"/>
        <!-- Reuptake Transporters PLUGGED BY COCAINE MOLECULES! -->
        <rect x="550" y="362" width="18" height="18" rx="4" fill="#06b6d4" stroke="#cffafe" stroke-width="1.2"/>
        <rect x="694" y="362" width="18" height="18" rx="4" fill="#06b6d4" stroke="#cffafe" stroke-width="1.2"/>
        <!-- Glowing Magenta Diamond Cocaine Plugs blocking reuptake -->
        <polygon points="559,368 571,378 559,388 547,378" fill="#e879f9" stroke="#ffffff" stroke-width="1.4"/>
        <polygon points="703,368 715,378 703,388 691,378" fill="#e879f9" stroke="#ffffff" stroke-width="1.4"/>
        <!-- Blocked X indicators -->
        <path d="M 554 348 L 564 358 M 564 348 L 554 358" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M 698 348 L 708 358 M 708 348 L 698 358" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>

        <!-- MASSIVE DOPAMINE FLOOD trapped in Cleft! -->
        <g fill="#fb7185" stroke="#fff1f2" stroke-width="0.6">
          <circle cx="546" cy="400" r="3.6"/><circle cx="566" cy="404" r="3.6"/>
          <circle cx="584" cy="396" r="3.6"/><circle cx="598" cy="406" r="3.6"/>
          <circle cx="614" cy="392" r="3.6"/><circle cx="628" cy="404" r="3.6"/>
          <circle cx="642" cy="394" r="3.6"/><circle cx="658" cy="406" r="3.6"/>
          <circle cx="674" cy="396" r="3.6"/><circle cx="690" cy="406" r="3.6"/>
          <circle cx="712" cy="400" r="3.6"/><circle cx="604" cy="386" r="3.2"/>
          <circle cx="652" cy="386" r="3.2"/><circle cx="626" cy="384" r="3.2"/>
        </g>

        <!-- Postsynaptic Membrane (DOWNREGULATED: 5 -> ONLY 2 RECEPTORS!) -->
        <path d="M 504 432 Q 631 418 758 432 L 758 482 L 504 482 Z" fill="url(#d44-postsyn)" stroke="#7dd3fc" stroke-width="1.4"/>
        <!-- 3 Lost/Downregulated Dashed Ghost Slots -->
        <g fill="none" stroke="#f87171" stroke-width="1.3" stroke-dasharray="3 2.5" opacity="0.8">
          <rect x="536" y="419" width="14" height="22" rx="4"/>
          <rect x="624" y="413" width="14" height="22" rx="4"/>
          <rect x="712" y="419" width="14" height="22" rx="4"/>
        </g>
        <!-- Only 2 Remaining Intact Receptors -->
        <g fill="#a855f7" stroke="#f3e8ff" stroke-width="1.2">
          <rect x="580" y="415" width="14" height="22" rx="4"/>
          <rect x="668" y="415" width="14" height="22" rx="4"/>
        </g>
      </g>

      <!-- Static Decorative Labels (Hidden in Quiz Mode) -->
      <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" pointer-events="none">
        <text x="243" y="37" text-anchor="middle" fill="#d8b4fe" font-size="12" font-weight="800">پێکهاتەی گوێی مرۆڤ — بیستن و هاوسەنگی (شێوە ٤-١٠)</text>
        <text x="96" y="58" text-anchor="middle" fill="#fed7aa" font-size="9.5" font-weight="700">گوێی دەرەوە</text>
        <text x="224" y="58" text-anchor="middle" fill="#fef08a" font-size="9.5" font-weight="700">گوێی ناوەڕاست</text>
        <text x="374" y="58" text-anchor="middle" fill="#99f6e4" font-size="9.5" font-weight="700">گوێی ناوەوە</text>
        <text x="424" y="108" text-anchor="middle" fill="#fde68a" font-size="9" font-weight="700">بیستنە دەمار</text>

        <text x="243" y="285" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="800">بڕگەی چاوی مرۆڤ و خانە ڕۆشنەوەرگرەکان (شێوە ٤-١١)</text>
        <text x="81" y="310" text-anchor="middle" fill="#fde68a" font-size="8.5" font-weight="800">چیلکەیی و قوچەکی</text>
        <text x="404" y="356" text-anchor="middle" fill="#fde047" font-size="9" font-weight="700">← تیشکی ڕۆشنایی</text>
        <text x="64" y="404" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="700">بینینە دەمار</text>
        <text x="244" y="496" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-weight="700">چینەکانی چاو: ڕەقە (دەرەوە) • کۆرۆید (ناوەڕاست) • تۆڕە (ناوەوە)</text>

        <text x="631" y="37" text-anchor="middle" fill="#fda4af" font-size="11.5" font-weight="800">کاریگەری کۆکایین لەسەر گەیێنکە (شێوە ٤-١٤)</text>
        <text x="631" y="64" text-anchor="middle" fill="#86efac" font-size="10" font-weight="800">١. گەیێنکەی ئاسایی (٥ وەرگر + دووبارە مژینەوە)</text>
        <text x="631" y="232" text-anchor="middle" fill="#bae6fd" font-size="9" font-weight="700">پەردەی پاش گەیێنکە (٥ وەرگری تەواو)</text>
        <text x="631" y="285" text-anchor="middle" fill="#fca5a5" font-size="10" font-weight="800">٢. بە بوونی کۆکایین (کۆبوونەوەی دۆپامین)</text>
        <text x="631" y="472" text-anchor="middle" fill="#fca5a5" font-size="9.5" font-weight="800">کەمبوونەوەی وەرگرەکان (٥ ← ٢) = بەرگەگرتن</text>
      </g>
    `,
    hotspots: [
      {
        num: 1, x: 166, y: 143,
        labelKu: "پەڕەی گوێ، بیستنە جۆگە و تەپڵە پەردە",
        labelEn: "Outer Ear & Eardrum (Tympanic Membrane)",
        desc: "پەڕەی گوێ لەرینەوە دەنگییەکان بەرەو بیستنە جۆگە ئاراستە دەکات تا بەر تەپڵە پەردە دەکەون و دەیلەرێننەوە (یەکەم ڕووداو بۆ ناسینەوەی دەنگ).",
        wizariNote: "ڕێبەری هەڵسەنگاندن: یەکەم ڕووداو لە کرداری ناسینەوەی دەنگدا لەرینەوەی تەپڵە پەردەی گوێیە."
      },
      {
        num: 2, x: 218, y: 118,
        labelKu: "سێ ئێسکە بچووکەکە و کونی هێلکەیی (گوێی ناوەڕاست)",
        labelEn: "Hammer, Anvil, Stirrup & Oval Window",
        desc: "لە دەرەوە بۆ ناوەوە: چەکوش ← دەزگا ← ئاوزەنگ؛ لەرینەوەکان گەورەدەکەن و دەیگوازنەوە بۆ کونی هێلکەیی کە گوێی ناوەڕاست و گوێی ناوەوە لێک جیادەکاتەوە.",
        wizariNote: "تەڵەی وزاری ٢٠١٩ ب: ئاگاداری ئاراستەکە بە! لە ناوەوە بۆ دەرەوە دەبێتە: ئاوزەنگ ← دەزگا ← چەکوش!"
      },
      {
        num: 3, x: 262, y: 204,
        labelKu: "جۆگەی ئۆستاکی",
        labelEn: "Eustachian Tube",
        desc: "بەشێکە لە گوێی ناوەڕاست و بە گەرووی دەگەیەنێت؛ لە ڕێی چوونەناوەوەی هەواوە پەستانی هەوا لە هەردوو دیوی تەپڵە پەردە هاوسەنگ دەکات (وەک کاتی فڕین).",
        wizariNote: "تەڵەی زۆر دووبارە (٢٠١٩ خ٢ و ٢٠٢٣ خ١): جۆگەی ئۆستاکی بەشێک نییە لە گوێی ناوەوە و لە ڕێبازی شەپۆلە دەنگییەکاندا نییە!"
      },
      {
        num: 4, x: 332, y: 84,
        labelKu: "سێ کەوانە جۆگەکان (پاراستنی هاوسەنگی)",
        labelEn: "Semicircular Canals (Balance)",
        desc: "لە گوێی ناوەوەدان؛ پڕن لە شلە و ناوپۆشکراون بە مووە خانە (میکانیکە وەرگر) کە دەنکۆڵەی کاربۆناتی کالسیۆمیان لەسەرە بۆ ناسینەوەی جووڵەی سەر و پاراستنی هاوسەنگی.",
        wizariNote: "وزاری ٢٠٢١ خ١ و ٢٠٢٢ خ٢: هاوبەشیی لوولپێچ و کەوانە جۆگەکان ئەوەیە هەردووکیان لە گوێی ناوەوەن و شلە و مووە خانەیان تێدایە."
      },
      {
        num: 5, x: 374, y: 170,
        labelKu: "لوولپێچ، ئەندامی کۆرتی و بیستنە دەمار",
        labelEn: "Cochlea, Organ of Corti & Auditory Nerve",
        desc: "لوولپێچ ٣ جۆگەی پڕ لە شلەی هەیە؛ لەسەر پەردەی خوارەوەی جۆگەی ناوەڕاست ئەندامی کۆرتی (مووە خانەکان) هەیە کە چەمانەوەیان بیستنە دەمار چالاک دەکات بەرەو لاجانگە پل.",
        wizariNote: "وزاری ٢٠٢٤ خ٢: ئەندامی کۆرتی لەسەر پەردەی خوارەوەی جۆگەی ناوەڕاستە نەک سەرەوە!"
      },
      {
        num: 6, x: 344, y: 356,
        labelKu: "کۆرنییە، ڕەنگینە و بیلبیلە",
        labelEn: "Cornea, Iris & Pupil",
        desc: "ڕۆشنایی سەرەتا بە کۆرنییەی ڕووندا تێدەپەڕێت پاشان بە دەرچەی بیلبیلەدا؛ ماسولکەکانی ڕەنگینە (بەشە ڕەنگدارەکە) بە شێوەی خۆنەویست بیلبیلە فراوان یان تەسک دەکەنەوە.",
        wizariNote: "تەڵەی وزاری ٢٠٢١ خ٢ و ٢٠٢٣ خ١: تیشکی ڕۆشنایی بە ڕەنگینەدا تێپەڕ نابێت (تەنها بە کۆرنییە ← بیلبیلە ← هاوێنە ← تۆڕە)!"
      },
      {
        num: 7, x: 296, y: 392,
        labelKu: "هاوێنەی دوو ڕوو قۆقز",
        labelEn: "Crystalline Biconvex Lens",
        desc: "پێکهاتەیەکی کریستاڵییە؛ ئەو ماسولکانەی بە هاوێنەوە بەستراون شێوەکەی دەگۆڕن تا تیشکە ڕۆشناییەکان بشکێنێتەوە و وێنەکە بە وردی بخاتە سەر تۆڕە.",
        wizariNote: "جیاوازی بکە: ماسولکەکانی ڕەنگینە قەبارەی بیلبیلە دەگۆڕن، بەڵام ماسولکە بەستراوەکان بە هاوێنەوە شێوەی هاوێنە دەگۆڕن!"
      },
      {
        num: 8, x: 168, y: 386,
        labelKu: "تۆڕە (چیلکەیی و قوچەکی)، کۆرۆید، ڕەقە و بینینە دەمار",
        labelEn: "Retina (Rods & Cones), Choroid, Sclera & Optic Nerve",
        desc: "لە قووڵترین چینی تۆڕەدا خانە چیلکەییەکان (ڕۆدۆپسین، ڕۆشنایی کز) و سێ جۆر خانەی قوچەکی (بێ ڕۆدۆپسین، ڕەنگ و وێنەی ورد) هەن؛ بینینە دەمار ڕاگەیاندن دەباتە لانک ← پشتە پل.",
        wizariNote: "وزاری ٢٠٢٢ خ٢ و ٢٠٢٣ خ٢: ڕۆشنەوەرگرەکان لە قووڵترین چینی تۆڕەن نەک ڕووی تۆڕە؛ تێکچوونی قوچەکی ڕەنگ کوێری دروست دەکات!"
      },
      {
        num: 9, x: 560, y: 374,
        labelKu: "کۆکایین لەسەر وەرگرەکانی دووبارە (پەردەی پێش گەیێنکە)",
        labelEn: "Cocaine Blocking Presynaptic Dopamine Reuptake",
        desc: "کۆکایین (وریاکەرەوە لە ڕووەکی کۆکا) دەنووسێت بە وەرگرەکانی دووبارە لە پەردەی خانەی پێش گەیێنکە ← دووبارە مژینەوەی دۆپامین دەوەستێنێت ← دۆپامین لە گەیێنکە قڵیشدا کۆدەبێتەوە.",
        wizariNote: "وزاری ٢٠٢١ خ٢ و ٢٠٢٢ خ١: دۆپامین دەمارە گوێزەرەوەیە نەک دەرمان؛ کۆکایین وەرگری دووبارەی پێش گەیێنکە دادەخات نەک پاش گەیێنکە!"
      },
      {
        num: 10, x: 668, y: 426,
        labelKu: "کەمبوونەوەی وەرگرە پرۆتینەکانی پاش گەیێنکە (بەرگەگرتن)",
        labelEn: "Postsynaptic Receptor Downregulation & Tolerance",
        desc: "بەهۆی زێدە وریابوونەوە لە ئەنجامی کۆبوونەوەی دۆپامین، ژمارەی وەرگرە پرۆتینەکان لە پەردەی خانەی پاش گەیێنکەدا کەمدەبنەوە (٥ ← ٢) ← دوای لابردنی کۆکایین وریابوونەوە کەمدەبێت و بەرگەگرتن پەیدادەبێت.",
        wizariNote: "وزاری ٢٠٢٠ خ١ و ٢٠٢٣ خ٢: دوای لابردنی کۆکایین، دەرپەڕاندنی دۆپامین ئاسایی دەبێتەوە بەڵام ژمارەی وەرگرەکانی پاش گەیێنکە هەر کەمە (پێویستی بە ژەمی زیاتر = بەرگەگرتن)!"
      }
    ]
  }
);
