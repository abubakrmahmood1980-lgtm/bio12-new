// =========================================================================
// Bio12 Master Platform — Museum-Grade HD Vector Scientific Diagrams
// Chapters 5 (Endocrine System) & 6 (Reproductive System)
// Kurdistan Region Grade 12 Scientific Biology (viewBox: 0 0 800 520)
// =========================================================================

window.BIO12 = window.BIO12 || { chapters: {}, diagrams: [], motionLabs: [], infographics: [] };

window.BIO12.diagrams.push(

  // =======================================================================
  // 1. diag-5-1 — Peptide Hormone (Glucagon) vs Steroid Hormone (Cortisol)
  // =======================================================================
  {
    id: "diag-5-1",
    chapter: 5,
    figRef: "شێوە 5-1 & 5-2",
    title: "میکانیزمی کارکردنی پیپتیدە هۆرمۆن (گلوکاگۆن) vs ستیرۆیدە هۆرمۆن (کۆرتیزۆڵ)",
    subtitle: "Peptide Hormone (Glucagon / cAMP Second Messenger) vs Steroid Hormone (Cortisol / DNA Transcription)",
    priority: "P0",
    testedIn: "٢٠١٥–٢٠٢٤ (خ١، خ٢، بەرایی) • پێشبینیکراوی ٢٠٢٦–٢٠٢٧",
    examTip: "تەڵەی گەورەی وزاری: پیپتیدە هۆرمۆنەکان (جگە لە ثایرۆید) جەمسەرگرن و ناتوانن بە پەردەدا تێپەڕن — تەنها نامەکەیان تێدەپەڕێت و AMPـی ئەڵقەیی (نێردراوی دووەم) ئەنزیمە هەبووەکان چالاک دەکات (دروستیان ناکات!). بەڵام ستیرۆیدەکان (کۆرتیزۆڵ) و ثایرۆیدییەکان (ثایرۆکسین و T3 — لە پێکهاتەدا پیپتیدین بەڵام چەوری-تواوەن!) بە پەردەدا بڵاودەبنەوە، بە DNA دەبەسترێن و mRNA و پڕۆتینی نوێ دروستدەکەن.",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="d51-plateL" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#131c33"/>
        <stop offset="100%" stop-color="#0d1527"/>
      </linearGradient>
      <linearGradient id="d51-plateR" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#102033"/>
        <stop offset="100%" stop-color="#0b1524"/>
      </linearGradient>
      <linearGradient id="d51-vessel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#991b1b"/>
        <stop offset="50%" stop-color="#dc2626"/>
        <stop offset="100%" stop-color="#7f1d1d"/>
      </linearGradient>
      <linearGradient id="d51-cytoL" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1e2948"/>
        <stop offset="100%" stop-color="#151e36"/>
      </linearGradient>
      <linearGradient id="d51-cytoR" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#163042"/>
        <stop offset="100%" stop-color="#0f2130"/>
      </linearGradient>
      <radialGradient id="d51-nucGrad" cx="42%" cy="38%" r="62%">
        <stop offset="0%" stop-color="#6d28d9" stop-opacity="0.85"/>
        <stop offset="65%" stop-color="#4c1d95" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="#2e1065" stop-opacity="0.96"/>
      </radialGradient>
      <linearGradient id="d51-recMem" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#22d3ee"/>
        <stop offset="100%" stop-color="#0284c7"/>
      </linearGradient>
      <linearGradient id="d51-enzGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f472b6"/>
        <stop offset="100%" stop-color="#be185d"/>
      </linearGradient>
      <linearGradient id="d51-steroid" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="100%" stop-color="#d97706"/>
      </linearGradient>
      <linearGradient id="d51-peptide" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#34d399"/>
        <stop offset="100%" stop-color="#059669"/>
      </linearGradient>
      <linearGradient id="d51-campGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#6366f1"/>
      </linearGradient>
      <linearGradient id="d51-bilayerHead" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fcd34d"/>
        <stop offset="100%" stop-color="#b45309"/>
      </linearGradient>
      <linearGradient id="d51-ribo" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fb923c"/>
        <stop offset="100%" stop-color="#c2410c"/>
      </linearGradient>
      <marker id="d51-arrGold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fbbf24"/>
      </marker>
      <marker id="d51-arrCyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#38bdf8"/>
      </marker>
      <marker id="d51-arrGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#34d399"/>
      </marker>
      <marker id="d51-arrPink" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#f472b6"/>
      </marker>
    </defs>

    <!-- ============ LEFT PLATE: STEROID HORMONE (CORTISOL, Fig 5-2) ============ -->
    <rect x="14" y="14" width="378" height="492" rx="16" fill="url(#d51-plateL)" stroke="#334155" stroke-width="1.5"/>
    <rect x="14" y="14" width="378" height="34" rx="16" fill="#2e1065" opacity="0.72"/>
    <rect x="14" y="32" width="378" height="16" fill="#2e1065" opacity="0.72"/>

    <!-- Target Cell Cytoplasm (Left) -->
    <path d="M24,132 L382,132 L382,488 Q382,496 374,496 L32,496 Q24,496 24,488 Z" fill="url(#d51-cytoL)"/>

    <!-- Blood Vessel at Top (Left) -->
    <path d="M96,60 L382,60 L382,88 L96,88 Z" fill="url(#d51-vessel)" opacity="0.92"/>
    <line x1="96" y1="60" x2="382" y2="60" stroke="#fca5a5" stroke-width="1.4" opacity="0.6"/>
    <line x1="96" y1="88" x2="382" y2="88" stroke="#fca5a5" stroke-width="1.4" opacity="0.6"/>
    <!-- RBCs in capillary -->
    <ellipse cx="255" cy="74" rx="10" ry="5" fill="#991b1b" stroke="#f87171" stroke-width="1"/>
    <ellipse cx="330" cy="72" rx="9" ry="4.5" fill="#991b1b" stroke="#f87171" stroke-width="1"/>

    <!-- Mini Kidney + Adrenal Source Icon -->
    <g transform="translate(26,54)">
      <path d="M18,22 C6,22 4,38 14,44 C24,50 38,44 38,32 C38,24 30,22 25,27 C22,30 22,22 18,22 Z" fill="#9f1239" stroke="#fda4af" stroke-width="1.2"/>
      <path d="M12,20 L25,5 L40,19 Q26,24 12,20 Z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.2"/>
      <path d="M40,15 L68,18" stroke="#fde047" stroke-width="1.6" stroke-dasharray="3,2" marker-end="url(#d51-arrGold)"/>
    </g>

    <!-- Phospholipid Bilayer (Left Cell Membrane, y:120..146) -->
    <g id="d51-bilayerL">
      <rect x="24" y="124" width="358" height="18" fill="#451a03" opacity="0.55"/>
      <!-- Tails & Heads repeated cleanly across 24..382 -->
      <path d="M32,126 v14 M42,126 v14 M52,126 v14 M62,126 v14 M72,126 v14 M82,126 v14 M92,126 v14 M102,126 v14 M112,126 v14 M156,126 v14 M166,126 v14 M176,126 v14 M186,126 v14 M196,126 v14 M206,126 v14 M216,126 v14 M226,126 v14 M236,126 v14 M246,126 v14 M256,126 v14 M266,126 v14 M276,126 v14 M286,126 v14 M296,126 v14 M306,126 v14 M316,126 v14 M326,126 v14 M336,126 v14 M346,126 v14 M356,126 v14 M366,126 v14 M376,126 v14" stroke="#fcd34d" stroke-width="1.5" opacity="0.55"/>
      <g fill="url(#d51-bilayerHead)">
        <circle cx="32" cy="122" r="4"/><circle cx="42" cy="122" r="4"/><circle cx="52" cy="122" r="4"/><circle cx="62" cy="122" r="4"/><circle cx="72" cy="122" r="4"/><circle cx="82" cy="122" r="4"/><circle cx="92" cy="122" r="4"/><circle cx="102" cy="122" r="4"/><circle cx="112" cy="122" r="4"/>
        <circle cx="156" cy="122" r="4"/><circle cx="166" cy="122" r="4"/><circle cx="176" cy="122" r="4"/><circle cx="186" cy="122" r="4"/><circle cx="196" cy="122" r="4"/><circle cx="206" cy="122" r="4"/><circle cx="216" cy="122" r="4"/><circle cx="226" cy="122" r="4"/><circle cx="236" cy="122" r="4"/><circle cx="246" cy="122" r="4"/><circle cx="256" cy="122" r="4"/><circle cx="266" cy="122" r="4"/><circle cx="276" cy="122" r="4"/><circle cx="286" cy="122" r="4"/><circle cx="296" cy="122" r="4"/><circle cx="306" cy="122" r="4"/><circle cx="316" cy="122" r="4"/><circle cx="326" cy="122" r="4"/><circle cx="336" cy="122" r="4"/><circle cx="346" cy="122" r="4"/><circle cx="356" cy="122" r="4"/><circle cx="366" cy="122" r="4"/><circle cx="376" cy="122" r="4"/>
        <circle cx="32" cy="144" r="4"/><circle cx="42" cy="144" r="4"/><circle cx="52" cy="144" r="4"/><circle cx="62" cy="144" r="4"/><circle cx="72" cy="144" r="4"/><circle cx="82" cy="144" r="4"/><circle cx="92" cy="144" r="4"/><circle cx="102" cy="144" r="4"/><circle cx="112" cy="144" r="4"/>
        <circle cx="156" cy="144" r="4"/><circle cx="166" cy="144" r="4"/><circle cx="176" cy="144" r="4"/><circle cx="186" cy="144" r="4"/><circle cx="196" cy="144" r="4"/><circle cx="206" cy="144" r="4"/><circle cx="216" cy="144" r="4"/><circle cx="226" cy="144" r="4"/><circle cx="236" cy="144" r="4"/><circle cx="246" cy="144" r="4"/><circle cx="256" cy="144" r="4"/><circle cx="266" cy="144" r="4"/><circle cx="276" cy="144" r="4"/><circle cx="286" cy="144" r="4"/><circle cx="296" cy="144" r="4"/><circle cx="306" cy="144" r="4"/><circle cx="316" cy="144" r="4"/><circle cx="326" cy="144" r="4"/><circle cx="336" cy="144" r="4"/><circle cx="346" cy="144" r="4"/><circle cx="356" cy="144" r="4"/><circle cx="366" cy="144" r="4"/><circle cx="376" cy="144" r="4"/>
      </g>
    </g>

    <!-- Cortisol Steroid Molecules Diffusing Directly Through Membrane -->
    <polygon points="134,68 144,74 144,85 134,91 124,85 124,74" fill="url(#d51-steroid)" stroke="#fef08a" stroke-width="1.3"/>
    <polygon points="198,66 207,71 207,81 198,86 189,81 189,71" fill="url(#d51-steroid)" stroke="#fef08a" stroke-width="1.2" opacity="0.85"/>
    <!-- Cortisol passing right through lipid bilayer -->
    <polygon points="134,121 144,127 144,138 134,144 124,138 124,127" fill="url(#d51-steroid)" stroke="#ffffff" stroke-width="1.6"/>
    <path d="M134,94 L134,117" stroke="#fde047" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#d51-arrGold)"/>
    <path d="M134,148 L134,182 Q134,200 156,210" fill="none" stroke="#fde047" stroke-width="2.2" marker-end="url(#d51-arrGold)"/>

    <!-- Free Cytoplasmic Receptor -->
    <path d="M236,184 C252,184 260,196 260,210 C260,224 248,232 234,230 C222,228 218,218 226,210 L236,204 L226,196 C220,190 226,184 236,184 Z" fill="#a855f7" stroke="#e9d5ff" stroke-width="1.5" opacity="0.88"/>
    <path d="M222,208 L196,216" stroke="#c084fc" stroke-width="1.6" stroke-dasharray="3,2"/>

    <!-- Hormone-Receptor Complex Entering Nucleus -->
    <g transform="translate(152,206)">
      <path d="M24,6 C40,6 48,18 48,32 C48,46 36,54 22,52 C10,50 6,40 14,32 L24,26 L14,18 C8,12 14,6 24,6 Z" fill="#9333ea" stroke="#f3e8ff" stroke-width="1.6"/>
      <polygon points="10,17 20,23 20,34 10,40 0,34 0,23" fill="url(#d51-steroid)" stroke="#fef08a" stroke-width="1.4"/>
    </g>
    <path d="M178,262 L178,308" stroke="#fde047" stroke-width="2.4" marker-end="url(#d51-arrGold)"/>

    <!-- Large Glowing Nucleus with Nuclear Pores -->
    <ellipse cx="166" cy="382" rx="116" ry="92" fill="url(#d51-nucGrad)" stroke="#a855f7" stroke-width="3.5" stroke-dasharray="36,12"/>
    <ellipse cx="166" cy="382" rx="108" ry="84" fill="none" stroke="#c084fc" stroke-width="1.2" opacity="0.5"/>

    <!-- DNA Double Helix Inside Nucleus -->
    <g transform="translate(74,352)">
      <path d="M0,18 Q24,-10 48,18 T96,18 T144,18 T184,18" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M0,34 Q24,62 48,34 T96,34 T144,34 T184,34" fill="none" stroke="#f472b6" stroke-width="3.5" stroke-linecap="round"/>
      <g stroke="#e2e8f0" stroke-width="1.6" opacity="0.72">
        <line x1="12" y1="12" x2="12" y2="40"/><line x1="24" y1="7" x2="24" y2="45"/><line x1="36" y1="12" x2="36" y2="40"/>
        <line x1="60" y1="22" x2="60" y2="30"/><line x1="72" y1="26" x2="72" y2="45"/><line x1="84" y1="22" x2="84" y2="36"/>
        <line x1="108" y1="12" x2="108" y2="40"/><line x1="120" y1="7" x2="120" y2="45"/><line x1="132" y1="12" x2="132" y2="40"/>
        <line x1="156" y1="20" x2="156" y2="38"/><line x1="168" y1="14" x2="168" y2="42"/>
      </g>
    </g>

    <!-- Hormone-Receptor Complex Docked on DNA -->
    <g transform="translate(154,318) scale(0.82)">
      <path d="M24,6 C40,6 48,18 48,32 C48,46 36,54 22,52 C10,50 6,40 14,32 L24,26 L14,18 C8,12 14,6 24,6 Z" fill="#9333ea" stroke="#fef08a" stroke-width="2"/>
      <polygon points="10,17 20,23 20,34 10,40 0,34 0,23" fill="url(#d51-steroid)" stroke="#ffffff" stroke-width="1.4"/>
    </g>

    <!-- mRNA Transcription Ribbon Exiting Nuclear Pore to Ribosome -->
    <path d="M188,396 Q234,424 274,398 T336,412" fill="none" stroke="#22d3ee" stroke-width="3.2" stroke-linecap="round" marker-end="url(#d51-arrCyan)"/>
    <g stroke="#67e8f9" stroke-width="1.5">
      <line x1="210" y1="406" x2="210" y2="413"/><line x1="224" y1="408" x2="224" y2="415"/><line x1="238" y1="407" x2="238" y2="414"/>
      <line x1="254" y1="404" x2="254" y2="411"/><line x1="296" y1="398" x2="296" y2="405"/><line x1="312" y1="403" x2="312" y2="410"/>
    </g>

    <!-- Ribosome & Newly Synthesized Protein -->
    <g transform="translate(310,398)">
      <ellipse cx="28" cy="24" rx="22" ry="14" fill="url(#d51-ribo)" stroke="#fed7aa" stroke-width="1.4"/>
      <ellipse cx="28" cy="10" rx="15" ry="9" fill="#fb923c" stroke="#fed7aa" stroke-width="1.3"/>
      <!-- Emerging polypeptide chain -->
      <path d="M36,36 C50,48 16,56 32,68 C46,78 20,86 42,84" fill="none" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="36" cy="40" r="4" fill="#86efac"/><circle cx="28" cy="54" r="4" fill="#4ade80"/><circle cx="36" cy="68" r="4" fill="#22c55e"/><circle cx="38" cy="83" r="5" fill="#10b981" stroke="#dcfce7" stroke-width="1.2"/>
    </g>


    <!-- ============ RIGHT PLATE: PEPTIDE HORMONE (GLUCAGON, Fig 5-1) ============ -->
    <rect x="408" y="14" width="378" height="492" rx="16" fill="url(#d51-plateR)" stroke="#334155" stroke-width="1.5"/>
    <rect x="408" y="14" width="378" height="34" rx="16" fill="#064e3b" opacity="0.72"/>
    <rect x="408" y="32" width="378" height="16" fill="#064e3b" opacity="0.72"/>

    <!-- Target Cell Cytoplasm (Right — Liver Cell) -->
    <path d="M418,132 L776,132 L776,488 Q776,496 768,496 L426,496 Q418,496 418,488 Z" fill="url(#d51-cytoR)"/>

    <!-- Blood Vessel at Top (Right) -->
    <path d="M418,60 L702,60 L702,88 L418,88 Z" fill="url(#d51-vessel)" opacity="0.92"/>
    <line x1="418" y1="60" x2="702" y2="60" stroke="#fca5a5" stroke-width="1.4" opacity="0.6"/>
    <line x1="418" y1="88" x2="702" y2="88" stroke="#fca5a5" stroke-width="1.4" opacity="0.6"/>
    <ellipse cx="470" cy="74" rx="10" ry="5" fill="#991b1b" stroke="#f87171" stroke-width="1"/>
    <ellipse cx="634" cy="73" rx="9" ry="4.5" fill="#991b1b" stroke="#f87171" stroke-width="1"/>

    <!-- Mini Pancreas Source Icon -->
    <g transform="translate(708,54)">
      <path d="M6,26 C12,12 34,12 52,18 C62,21 66,28 58,34 C44,40 16,38 6,26 Z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.3"/>
      <circle cx="24" cy="24" r="3" fill="#ec4899"/><circle cx="38" cy="26" r="3" fill="#ec4899"/><circle cx="48" cy="25" r="2.5" fill="#ec4899"/>
      <path d="M6,24 L-18,22" stroke="#34d399" stroke-width="1.6" stroke-dasharray="3,2" marker-end="url(#d51-arrGreen)"/>
    </g>

    <!-- Phospholipid Bilayer (Right Cell Membrane, y:120..146) -->
    <g id="d51-bilayerR">
      <rect x="418" y="124" width="358" height="18" fill="#451a03" opacity="0.55"/>
      <path d="M426,126 v14 M436,126 v14 M446,126 v14 M456,126 v14 M466,126 v14 M476,126 v14 M486,126 v14 M496,126 v14 M506,126 v14 M516,126 v14 M526,126 v14 M584,126 v14 M594,126 v14 M604,126 v14 M614,126 v14 M674,126 v14 M684,126 v14 M694,126 v14 M704,126 v14 M714,126 v14 M724,126 v14 M734,126 v14 M744,126 v14 M754,126 v14 M764,126 v14 M772,126 v14" stroke="#fcd34d" stroke-width="1.5" opacity="0.55"/>
      <g fill="url(#d51-bilayerHead)">
        <circle cx="426" cy="122" r="4"/><circle cx="436" cy="122" r="4"/><circle cx="446" cy="122" r="4"/><circle cx="456" cy="122" r="4"/><circle cx="466" cy="122" r="4"/><circle cx="476" cy="122" r="4"/><circle cx="486" cy="122" r="4"/><circle cx="496" cy="122" r="4"/><circle cx="506" cy="122" r="4"/><circle cx="516" cy="122" r="4"/><circle cx="526" cy="122" r="4"/>
        <circle cx="584" cy="122" r="4"/><circle cx="594" cy="122" r="4"/><circle cx="604" cy="122" r="4"/><circle cx="614" cy="122" r="4"/>
        <circle cx="674" cy="122" r="4"/><circle cx="684" cy="122" r="4"/><circle cx="694" cy="122" r="4"/><circle cx="704" cy="122" r="4"/><circle cx="714" cy="122" r="4"/><circle cx="724" cy="122" r="4"/><circle cx="734" cy="122" r="4"/><circle cx="744" cy="122" r="4"/><circle cx="754" cy="122" r="4"/><circle cx="764" cy="122" r="4"/><circle cx="772" cy="122" r="4"/>
        <circle cx="426" cy="144" r="4"/><circle cx="436" cy="144" r="4"/><circle cx="446" cy="144" r="4"/><circle cx="456" cy="144" r="4"/><circle cx="466" cy="144" r="4"/><circle cx="476" cy="144" r="4"/><circle cx="486" cy="144" r="4"/><circle cx="496" cy="144" r="4"/><circle cx="506" cy="144" r="4"/><circle cx="516" cy="144" r="4"/><circle cx="526" cy="144" r="4"/>
        <circle cx="584" cy="144" r="4"/><circle cx="594" cy="144" r="4"/><circle cx="604" cy="144" r="4"/><circle cx="614" cy="144" r="4"/>
        <circle cx="674" cy="144" r="4"/><circle cx="684" cy="144" r="4"/><circle cx="694" cy="144" r="4"/><circle cx="704" cy="144" r="4"/><circle cx="714" cy="144" r="4"/><circle cx="724" cy="144" r="4"/><circle cx="734" cy="144" r="4"/><circle cx="744" cy="144" r="4"/><circle cx="754" cy="144" r="4"/><circle cx="764" cy="144" r="4"/><circle cx="772" cy="144" r="4"/>
      </g>
    </g>

    <!-- Transmembrane Glucagon Receptor Protein -->
    <path d="M532,102 C532,96 544,96 546,108 L555,118 L564,108 C566,96 578,96 578,102 L578,158 C578,166 566,170 555,166 C544,170 532,166 532,158 Z" fill="url(#d51-recMem)" stroke="#bae6fd" stroke-width="1.8"/>

    <!-- Glucagon Peptide Hormones (Cannot Cross Membrane!) -->
    <polygon points="555,66 566,76 555,86 544,76" fill="url(#d51-peptide)" stroke="#a7f3d0" stroke-width="1.3"/>
    <polygon points="512,70 521,78 512,86 503,78" fill="url(#d51-peptide)" stroke="#a7f3d0" stroke-width="1.1" opacity="0.85"/>
    <!-- Docked Glucagon in Receptor Pocket -->
    <polygon points="555,94 567,104 555,116 543,104" fill="url(#d51-peptide)" stroke="#ffffff" stroke-width="1.7"/>

    <!-- Membrane-Bound Enzyme (Activated by Hormone-Receptor Complex) -->
    <path d="M578,152 Q600,164 622,152" fill="none" stroke="#f472b6" stroke-width="2.5" marker-end="url(#d51-arrPink)"/>
    <path d="M622,126 C622,114 666,114 666,126 L666,164 C666,180 652,188 644,188 C636,188 622,180 622,164 Z" fill="url(#d51-enzGrad)" stroke="#fbcfe8" stroke-width="1.8"/>
    <circle cx="644" cy="168" r="7" fill="#fdf2f8" opacity="0.28"/>

    <!-- ATP -> cAMP Second Messenger Conversion -->
    <rect x="688" y="192" width="58" height="28" rx="14" fill="#7c2d12" stroke="#fb923c" stroke-width="1.6"/>
    <path d="M686,206 Q652,198 634,234" fill="none" stroke="#38bdf8" stroke-width="2.6" marker-end="url(#d51-arrCyan)"/>
    <!-- Glowing Cyclic AMP Ring -->
    <g transform="translate(610,256)">
      <circle cx="0" cy="0" r="26" fill="url(#d51-campGrad)" opacity="0.22"/>
      <polygon points="0,-20 18,-10 18,10 0,20 -18,10 -18,-10" fill="url(#d51-campGrad)" stroke="#bae6fd" stroke-width="2"/>
      <circle cx="0" cy="0" r="9" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.5"/>
    </g>

    <!-- Enzymatic Cascade Chain -->
    <path d="M610,282 L610,316" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#d51-arrCyan)"/>
    <g transform="translate(556,320)">
      <rect x="0" y="0" width="110" height="34" rx="17" fill="#1e3a5f" stroke="#38bdf8" stroke-width="1.6"/>
      <circle cx="24" cy="17" r="9" fill="#f472b6" opacity="0.85"/>
      <circle cx="55" cy="17" r="9" fill="#fb923c" opacity="0.85"/>
      <circle cx="86" cy="17" r="9" fill="#34d399" opacity="0.85"/>
    </g>
    <path d="M610,356 L610,388" stroke="#34d399" stroke-width="2.4" marker-end="url(#d51-arrGreen)"/>

    <!-- Intact Unused Nucleus in Lower-Left of Liver Cell -->
    <ellipse cx="468" cy="396" rx="40" ry="34" fill="#312e81" stroke="#6366f1" stroke-width="1.8" opacity="0.65"/>

    <!-- Glycogen Branched Chain Cleaving into Glucose Hexagons -->
    <g transform="translate(514,412)">
      <!-- Branched Glycogen -->
      <g fill="#f59e0b" stroke="#fef08a" stroke-width="1.2">
        <polygon points="10,0 18,5 18,15 10,20 2,15 2,5"/>
        <polygon points="28,0 36,5 36,15 28,20 20,15 20,5"/>
        <polygon points="46,0 54,5 54,15 46,20 38,15 38,5"/>
        <polygon points="28,22 36,27 36,37 28,42 20,37 20,27"/>
        <polygon points="46,22 54,27 54,37 46,42 38,37 38,27"/>
        <polygon points="10,22 18,27 18,37 10,42 2,37 2,27"/>
      </g>
      <path d="M66,20 L118,20" stroke="#34d399" stroke-width="2.8" marker-end="url(#d51-arrGreen)"/>
      <!-- Free Released Glucose Monomers -->
      <g fill="#34d399" stroke="#d1fae5" stroke-width="1.4">
        <polygon points="142,2 151,7 151,17 142,22 133,17 133,7"/>
        <polygon points="172,12 181,17 181,27 172,32 163,27 163,17"/>
        <polygon points="148,30 157,35 157,45 148,50 139,45 139,35"/>
        <polygon points="196,26 205,31 205,41 196,46 187,41 187,31"/>
      </g>
    </g>

    <!-- Static Labels Layer (hidden in quiz mode) -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="203" y="36" text-anchor="middle" fill="#f3e8ff" font-size="13">ستیرۆیدە هۆرمۆن: کۆرتیزۆڵ (شێوە 5-2)</text>
      <text x="597" y="36" text-anchor="middle" fill="#a7f3d0" font-size="13">پیپتیدە هۆرمۆن: گلوکاگۆن (شێوە 5-1)</text>
      <text x="290" y="78" text-anchor="middle" fill="#fecaca" font-size="10">لوولەی خوێن</text>
      <text x="560" y="78" text-anchor="middle" fill="#fecaca" font-size="10">لوولەی خوێن</text>
      <text x="330" y="114" text-anchor="middle" fill="#fde68a" font-size="9.5">پەردەی خانە</text>
      <text x="725" y="114" text-anchor="middle" fill="#fde68a" font-size="9.5">پەردەی خانە</text>
      <text x="166" y="454" text-anchor="middle" fill="#e9d5ff" font-size="11">ناووک (DNA)</text>
      <text x="266" y="394" text-anchor="middle" fill="#67e8f9" font-size="10.5" direction="ltr">mRNA</text>
      <text x="338" y="391" text-anchor="middle" fill="#fed7aa" font-size="10">ڕایبۆسۆم</text>
      <text x="336" y="492" text-anchor="middle" fill="#86efac" font-size="10">پڕۆتینی نوێ</text>
      <text x="717" y="210" text-anchor="middle" fill="#fed7aa" font-size="11" direction="ltr">ATP</text>
      <text x="652" y="261" text-anchor="start" fill="#7dd3fc" font-size="11" direction="ltr">cAMP</text>
      <text x="468" y="400" text-anchor="middle" fill="#a5b4fc" font-size="10">ناووک</text>
      <text x="542" y="476" text-anchor="middle" fill="#fde68a" font-size="10.5">گلایکۆجین</text>
      <text x="684" y="476" text-anchor="middle" fill="#6ee7b7" font-size="10.5">گلوکۆز</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 555, y: 92,
        labelKu: "پیپتیدە هۆرمۆن (گلوکاگۆن — نێردراوی یەکەم)",
        labelEn: "Peptide Hormone (Glucagon — First Messenger)",
        desc: "پیپتیدە هۆرمۆنێکی جەمسەرگرە (لە ئاودا دەتوێتەوە)؛ ناتوانێت بە جووتەچینی چەوری پەردەی خانەدا تێپەڕێت، بۆیە لە دەرەوەی خانەکە بە وەرگرەکەیەوە دەبەسترێت.",
        wizariNote: "لە پیپتیدە هۆرمۆنەکاندا خودی هۆرمۆنەکە تێناپەڕێت بەڵکو «نامەکەی» بە پەردەدا تێدەپەڕێت! تاکە ئاوارتەی پیپتیدییەکان: ثایرۆکسین و T3 لە چەوریدا دەتوێنەوە."
      },
      {
        num: 2, x: 555, y: 142,
        labelKu: "وەرگری پڕۆتینی سەر پەردەی خانە",
        labelEn: "Cell-Surface Protein Receptor",
        desc: "پڕۆتینێکی تایبەتە لەسەر پەردەی خانەی ئامانج؛ بەسترانی گلوکاگۆن شێوەی وەرگرەکە دەگۆڕێت و ئاوێتەی (هۆرمۆن-وەرگر) پێکدێنێت.",
        wizariNote: "جووتبوونی گونجاوی هۆرمۆن و وەرگر پارێزگاری لە خانە نائامانجەکان دەکات لە وریابوونەوەی هەڵە."
      },
      {
        num: 3, x: 644, y: 152,
        labelKu: "ئەنزیمی گۆڕینی ATP بۆ AMPـی ئەڵقەیی",
        labelEn: "Membrane Enzyme (ATP → cAMP)",
        desc: "ئاوێتەی (هۆرمۆن-وەرگر) ڕاستەوخۆ ئەم ئەنزیمە چالاک دەکات بۆ گۆڕینی گەردی ATP بۆ AMPـی ئەڵقەیی.",
        wizariNote: "تەڵەی وزاری: ئاوێتەی هۆرمۆن-وەرگر ئەنزیمەکە چالاک دەکات، پاشان AMPـی ئەڵقەیی زنجیرە کارلێکی ئەنزیمی ناو خانە دەستپێدەکات."
      },
      {
        num: 4, x: 610, y: 256,
        labelKu: "AMPـی ئەڵقەیی (نێردراوی دووەم)",
        labelEn: "Cyclic AMP (Second Messenger)",
        desc: "نێردراوێکی دووەمە کە گۆڕانەکانی ناو خانە دەستپێدەکات و ئەنزیم و پڕۆتینە هەبووەکانی ناو خانە چالاک دەکات (پڕۆتینی نوێ دروست ناکات).",
        wizariNote: "ئاگاداربە: AMPـی ئەڵقەیی تەنها یەکێکە لە نێردراوە دووەمییەکان (تاقانە نییە!) و کارناکاتە سەر کاری هۆرمۆنە ستیرۆیدییەکان."
      },
      {
        num: 5, x: 554, y: 428,
        labelKu: "لێکهەڵوەشانی گلایکۆجین بۆ گلوکۆز",
        labelEn: "Glycogenolysis (Glycogen → Glucose)",
        desc: "لە خانەی جگەردا، زنجیرە کارلێکە ئەنزیمییەکانی AMPـی ئەڵقەیی گلایکۆجینی کۆکراوە لێکهەڵدەوەشێنن بۆ گەردی گلوکۆز و پاڵی دەنێن بۆ خوێن.",
        wizariNote: "بۆچی دوو ئەندامی جیاواز وەڵامی جیاواز بە AMPـی ئەڵقەیی دەدەنەوە؟ چونکە ئەنزیم و پڕۆتینی جیاواز لە ناو خانەکانیاندایە."
      },
      {
        num: 6, x: 134, y: 132,
        labelKu: "بڵاوبوونەوەی ستیرۆیدە هۆرمۆن (کۆرتیزۆڵ) بە پەردەدا",
        labelEn: "Cortisol Diffusion Across Lipid Bilayer",
        desc: "ستیرۆیدە هۆرمۆنەکان (لە کۆلیسترۆڵ دروستدەبن) و ثایرۆیدە هۆرمۆنەکان لە چەوریدا دەتوێنەوە، بۆیە ڕاستەوخۆ بە جووتەچینی چەوری پەردەی خانەدا بڵاودەبنەوە.",
        wizariNote: "لە کتێبدا تەنها ٥ ستیرۆیدە هۆرمۆن هەن: کۆرتیزۆڵ، ئەڵدۆستیرۆن، ئیسترۆجین، پرۆجیسترۆن، تێستیستێرۆن (نێرە ٣ دانە و مێیە ٤ دانە!)."
      },
      {
        num: 7, x: 178, y: 236,
        labelKu: "ئاوێتەی هۆرمۆن–وەرگر لە سایتۆپلازم",
        labelEn: "Cytoplasmic Hormone–Receptor Complex",
        desc: "کۆرتیزۆڵ لە ناو سایتۆپلازم (یان ناووک) بە وەرگرە پڕۆتینییە تایبەتەکەیەوە دەبەسترێت و ئاوێتەی (هۆرمۆن-وەرگر) پێکدێنێت بەبێ پێویستی بە نێردراوی دووەم.",
        wizariNote: "شوێنی وەرگری ستیرۆید و ثایرۆید لە ناو سایتۆپلازم یان ناووکدایە، نەک لەسەر پەردەی خانە."
      },
      {
        num: 8, x: 174, y: 368,
        labelKu: "بەستران بە DNA ← دروستکردنی mRNA و پڕۆتینی نوێ",
        labelEn: "DNA Binding → mRNA → Ribosome Protein Synthesis",
        desc: "ئاوێتەی هۆرمۆن-وەرگر دەچێتە ناو ناووک و بە DNAـەوە دەبەسترێت، بۆهێڵەکان چالاک دەکات بۆ دروستکردنی mRNA کە لەسەر ڕایبۆسۆم دەبێتە ئەنزیم یان پڕۆتینی نوێ.",
        wizariNote: "هەمان میکانیزم بۆ ثایرۆکسین و ثایرۆنینی سیانەیۆد ڕاستە — هەرچەندە لە پێکهاتەدا لە ترشی ئەمینین (پیپتیدین)!"
      }
    ]
  },

  // =======================================================================
  // 2. diag-5-2 — Human Endocrine System Map & Hypothalamus-Pituitary Axis
  // =======================================================================
  {
    id: "diag-5-2",
    chapter: 5,
    figRef: "شێوە 5-3 & 5-4",
    title: "نەخشەی کوێرە ڕژێنەکانی لەش و پەیوەندی ژێرلانک–ژێرمێشکە ڕژێن",
    subtitle: "Human Endocrine System Map & Hypothalamus–Pituitary Neuroendocrine Control",
    priority: "P0",
    testedIn: "٢٠١١–٢٠٢٤ (شێوە 5-3، 5-4، 5-8) • پێشبینیکراوی ٢٠٢٦–٢٠٢٧",
    examTip: "پرسیاری زێڕینی وزاری: دەمارەخانە دەردانییەکانی ژێرلانک ئۆکسیتۆسین و ADH دروستدەکەن و بە تەوەرەکانیان دەیانگوازنەوە بۆ پلی دواوەی ژێرمێشکە ڕژێن (تەنها کۆکردنەوە و دەردان!). بەڵام پلی پێشەوە لە ڕێی تۆڕێک لوولەی خوێنەوە هۆرمۆنەکانی دەرپەڕاندن و وەستێنەری دەرپەڕاندن لە ژێرلانکەوە وەردەگرێت.",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="d52-panelL" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#111c33"/>
        <stop offset="100%" stop-color="#0b1222"/>
      </linearGradient>
      <linearGradient id="d52-panelR" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#181833"/>
        <stop offset="100%" stop-color="#0d1324"/>
      </linearGradient>
      <linearGradient id="d52-bodyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.22"/>
        <stop offset="50%" stop-color="#1e3a5f" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#0f2744" stop-opacity="0.25"/>
      </linearGradient>
      <linearGradient id="d52-hypoGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.88"/>
        <stop offset="100%" stop-color="#5b21b6" stop-opacity="0.92"/>
      </linearGradient>
      <linearGradient id="d52-antPit" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f43f5e"/>
        <stop offset="100%" stop-color="#9f1239"/>
      </linearGradient>
      <linearGradient id="d52-postPit" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#b45309"/>
      </linearGradient>
      <radialGradient id="d52-zoomGlow" cx="0%" cy="50%" r="100%">
        <stop offset="0%" stop-color="#ec4899" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.05"/>
      </radialGradient>
      <marker id="d52-arrRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fda4af"/>
      </marker>
      <marker id="d52-arrGold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fde047"/>
      </marker>
    </defs>

    <!-- ============ LEFT PANEL: HUMAN BODY ENDOCRINE MAP (Fig 5-3 & 5-8) ============ -->
    <rect x="14" y="14" width="332" height="492" rx="16" fill="url(#d52-panelL)" stroke="#334155" stroke-width="1.5"/>
    <rect x="14" y="14" width="332" height="34" rx="16" fill="#0f2942" opacity="0.85"/>
    <rect x="14" y="32" width="332" height="16" fill="#0f2942" opacity="0.85"/>

    <!-- Human Silhouette (Centered at x=180) -->
    <path d="M180,54 C150,54 134,76 138,104 C140,120 152,132 162,138 L162,154 C132,160 102,172 90,196 L72,292 C70,302 84,306 90,294 L112,226 L116,320 C112,356 106,396 108,434 L120,492 L162,492 L174,418 L186,418 L198,492 L240,492 L252,434 C254,396 248,356 244,320 L248,226 L270,294 C276,306 290,302 288,292 L270,196 C258,172 228,160 198,154 L198,138 C208,132 220,120 222,104 C226,76 210,54 180,54 Z" fill="url(#d52-bodyGrad)" stroke="#38bdf8" stroke-width="1.6" stroke-opacity="0.65"/>

    <!-- Brain Outline Inside Skull -->
    <path d="M150,96 C144,74 166,60 186,62 C208,64 218,80 212,98 C208,108 196,112 186,108 C176,116 156,112 150,96 Z" fill="#4c1d95" fill-opacity="0.45" stroke="#a78bfa" stroke-width="1.2"/>

    <!-- 1. Pineal Gland (Posterior base of brain — Fig 5-8) -->
    <circle cx="204" cy="84" r="5.5" fill="#facc15" stroke="#ffffff" stroke-width="1.3"/>
    <!-- Hypothalamus & Pituitary highlight circle (source of zoom) -->
    <circle cx="174" cy="94" r="7" fill="#ec4899" stroke="#fbcfe8" stroke-width="1.4"/>
    <circle cx="174" cy="94" r="14" fill="none" stroke="#f472b6" stroke-width="1.2" stroke-dasharray="3,2"/>

    <!-- Subtle Trachea & Lungs Reference -->
    <rect x="175" y="142" width="10" height="44" rx="4" fill="#64748b" opacity="0.35"/>
    <ellipse cx="146" cy="214" rx="22" ry="34" fill="#1e293b" opacity="0.35" stroke="#475569" stroke-width="0.9"/>
    <ellipse cx="214" cy="214" rx="22" ry="34" fill="#1e293b" opacity="0.35" stroke="#475569" stroke-width="0.9"/>

    <!-- 2. Thyroid & 4 Parathyroid Dots (Neck below larynx) -->
    <path d="M180,152 C174,142 162,144 162,156 C162,168 174,168 180,160 C186,168 198,168 198,156 C198,144 186,142 180,152 Z" fill="#fb7185" stroke="#ffe4e6" stroke-width="1.3"/>
    <circle cx="168" cy="151" r="2" fill="#fde047"/><circle cx="168" cy="160" r="2" fill="#fde047"/>
    <circle cx="192" cy="151" r="2" fill="#fde047"/><circle cx="192" cy="160" r="2" fill="#fde047"/>

    <!-- 3. Thymus Gland (Behind sternum between lungs) -->
    <path d="M180,192 C170,188 164,200 168,214 C172,222 178,220 180,212 C182,220 188,222 192,214 C196,200 190,188 180,192 Z" fill="#2dd4bf" stroke="#ccfbf1" stroke-width="1.3"/>

    <!-- 4. Kidneys + Adrenal Glands -->
    <ellipse cx="144" cy="296" rx="13" ry="18" fill="#9f1239" stroke="#fda4af" stroke-width="1"/>
    <ellipse cx="216" cy="296" rx="13" ry="18" fill="#9f1239" stroke="#fda4af" stroke-width="1"/>
    <path d="M132,282 L144,264 L156,280 Q144,284 132,282 Z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.3"/>
    <path d="M204,280 L216,264 L228,282 Q216,284 204,280 Z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.3"/>

    <!-- 5. Pancreas (Leaf shape across mid-abdomen) -->
    <path d="M164,316 C168,304 196,304 222,312 C230,315 228,324 218,326 C196,330 166,328 164,316 Z" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.4"/>
    <line x1="172" y1="317" x2="220" y2="318" stroke="#ffffff" stroke-width="1.2" opacity="0.7"/>

    <!-- 6. Gonads: Ovaries (female interior pelvis) + Testes (male below pelvis) -->
    <!-- Subtle Uterus + Ovaries -->
    <path d="M170,384 L190,384 L184,404 L176,404 Z" fill="#ec4899" opacity="0.35"/>
    <path d="M170,386 Q156,378 148,390 M190,386 Q204,378 212,390" fill="none" stroke="#f472b6" stroke-width="1.8"/>
    <ellipse cx="148" cy="396" rx="9" ry="6" fill="#f472b6" stroke="#fce7f3" stroke-width="1.3"/>
    <ellipse cx="212" cy="396" rx="9" ry="6" fill="#f472b6" stroke="#fce7f3" stroke-width="1.3"/>
    <!-- Testes -->
    <ellipse cx="171" cy="446" rx="8.5" ry="11" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.3"/>
    <ellipse cx="189" cy="446" rx="8.5" ry="11" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.3"/>

    <!-- Zoom Magnification Cone from Brain Pituitary to Right Panel -->
    <polygon points="186,86 364,48 364,492 186,102" fill="url(#d52-zoomGlow)"/>
    <line x1="186" y1="86" x2="364" y2="48" stroke="#f472b6" stroke-width="1.2" stroke-dasharray="5,4" opacity="0.7"/>
    <line x1="186" y1="102" x2="364" y2="492" stroke="#f472b6" stroke-width="1.2" stroke-dasharray="5,4" opacity="0.7"/>

    <!-- ============ RIGHT PANEL: HYPOTHALAMUS-PITUITARY AXIS (Fig 5-4b) ============ -->
    <rect x="364" y="14" width="422" height="492" rx="16" fill="url(#d52-panelR)" stroke="#4c1d95" stroke-width="1.6"/>
    <rect x="364" y="14" width="422" height="34" rx="16" fill="#4c1d95" opacity="0.8"/>
    <rect x="364" y="32" width="422" height="16" fill="#4c1d95" opacity="0.8"/>

    <!-- Hypothalamus Dome + Stalk -->
    <path d="M402,68 C402,54 748,54 748,68 L748,144 C748,166 640,168 624,186 L618,244 L548,244 L542,186 C526,168 402,166 402,144 Z" fill="url(#d52-hypoGrad)" stroke="#c4b5fd" stroke-width="1.8"/>

    <!-- Anterior Pituitary Lobe (LEFT Lobe, x:404..574, y:240..470) -->
    <path d="M554,238 C504,232 414,264 408,354 C402,438 468,474 532,468 C562,465 578,442 578,392 L578,266 C578,248 568,240 554,238 Z" fill="url(#d52-antPit)" fill-opacity="0.88" stroke="#fda4af" stroke-width="2"/>

    <!-- Posterior Pituitary Lobe (RIGHT Lobe, x:586..748, y:240..464) -->
    <path d="M614,238 C658,236 738,268 742,354 C746,432 694,468 634,464 C598,462 586,434 586,390 L586,266 C586,248 596,240 614,238 Z" fill="url(#d52-postPit)" fill-opacity="0.85" stroke="#fde68a" stroke-width="2"/>

    <!-- Neurosecretory Cells (Left Hypothalamus -> Releasing Hormones to Portal Capillaries) -->
    <g id="d52-shortNeurons">
      <circle cx="468" cy="102" r="10" fill="#e879f9" stroke="#fdf4ff" stroke-width="1.5"/>
      <circle cx="516" cy="96" r="10" fill="#e879f9" stroke="#fdf4ff" stroke-width="1.5"/>
      <path d="M456,92 L462,98 M460,112 L464,107 M506,86 L512,92 M526,86 L521,92" stroke="#f5d0fe" stroke-width="1.4"/>
      <path d="M472,112 C480,148 524,158 544,186" fill="none" stroke="#f0abfc" stroke-width="2.6"/>
      <path d="M518,106 C524,142 544,156 558,186" fill="none" stroke="#f0abfc" stroke-width="2.6"/>
      <!-- Releasing hormone droplets -->
      <circle cx="544" cy="192" r="3" fill="#fde047"/><circle cx="554" cy="195" r="3" fill="#fde047"/><circle cx="562" cy="190" r="3" fill="#fde047"/>
    </g>

    <!-- Hypothalamic-Pituitary Portal Blood Vessel Network -->
    <g id="d52-portalVessels">
      <!-- Incoming Artery -->
      <path d="M402,202 L532,202" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
      <!-- Primary Capillary Bed at Stalk -->
      <path d="M532,202 C542,190 564,190 570,202 C562,214 542,214 532,202 M540,196 L562,208 M540,208 L562,196" fill="none" stroke="#fca5a5" stroke-width="2.4"/>
      <!-- Portal Veins Descending into Anterior Pituitary -->
      <path d="M542,210 C536,246 530,276 520,304" fill="none" stroke="#ef4444" stroke-width="4.5" marker-end="url(#d52-arrRed)"/>
      <path d="M560,210 C556,246 552,276 544,306" fill="none" stroke="#dc2626" stroke-width="4.2"/>
      <!-- Secondary Capillary Plexus inside Anterior Pituitary -->
      <path d="M520,304 C480,312 454,344 460,382 C466,416 508,424 538,410 C552,388 556,338 544,306" fill="none" stroke="#fca5a5" stroke-width="3"/>
      <path d="M472,334 L544,348 M464,376 L546,374 M482,408 L536,396" stroke="#f87171" stroke-width="2.2" opacity="0.85"/>
      <!-- Outflow Systemic Vein (Anterior) -->
      <path d="M478,414 L436,488" fill="none" stroke="#3b82f6" stroke-width="6.5" stroke-linecap="round"/>
    </g>

    <!-- Anterior Pituitary Endocrine Cells (Clamped around Capillaries) -->
    <g fill="#ffe4e6" stroke="#be123c" stroke-width="1.3">
      <rect x="436" y="312" width="24" height="22" rx="6"/><circle cx="448" cy="323" r="4" fill="#881337"/>
      <rect x="494" y="338" width="26" height="22" rx="6"/><circle cx="507" cy="349" r="4" fill="#881337"/>
      <rect x="444" y="366" width="24" height="22" rx="6"/><circle cx="456" cy="377" r="4" fill="#881337"/>
      <rect x="494" y="378" width="26" height="22" rx="6"/><circle cx="507" cy="389" r="4" fill="#881337"/>
      <rect x="526" y="316" width="22" height="22" rx="6"/><circle cx="537" cy="327" r="4" fill="#881337"/>
      <rect x="524" y="408" width="24" height="22" rx="6"/><circle cx="536" cy="419" r="4" fill="#881337"/>
    </g>

    <!-- Long Neurosecretory Cells (Right Hypothalamus -> Axons -> Posterior Pituitary Storage) -->
    <g id="d52-longNeurons">
      <!-- Cell bodies -->
      <circle cx="634" cy="100" r="11" fill="#fde047" stroke="#ffffff" stroke-width="1.6"/>
      <circle cx="678" cy="108" r="11" fill="#fde047" stroke="#ffffff" stroke-width="1.6"/>
      <circle cx="714" cy="96" r="9.5" fill="#fde047" stroke="#ffffff" stroke-width="1.4"/>
      <path d="M624,90 L629,95 M638,84 L636,90 M674,90 L676,97 M690,100 L685,104" stroke="#fef9c3" stroke-width="1.5"/>
      <!-- Long Axons Descending Through Stalk into Posterior Lobe -->
      <path d="M632,111 C618,164 600,206 604,264 C606,306 626,336 638,368" fill="none" stroke="#fef08a" stroke-width="3.2"/>
      <path d="M674,119 C646,166 610,204 616,268 C622,316 658,342 678,374" fill="none" stroke="#fef08a" stroke-width="3.2"/>
      <path d="M710,105 C678,162 622,202 630,264 C638,308 692,326 708,358" fill="none" stroke="#fde047" stroke-width="2.8"/>
      <!-- Swollen Hormone Storage Terminals (Oxytocin & ADH) -->
      <circle cx="638" cy="374" r="11" fill="#fef08a" stroke="#b45309" stroke-width="1.8"/>
      <circle cx="678" cy="380" r="12" fill="#fef08a" stroke="#b45309" stroke-width="1.8"/>
      <circle cx="708" cy="364" r="10" fill="#fef08a" stroke="#b45309" stroke-width="1.6"/>
      <!-- Stored Vesicle Granules -->
      <g fill="#ea580c">
        <circle cx="635" cy="372" r="2"/><circle cx="641" cy="376" r="2"/><circle cx="638" cy="378" r="1.8"/>
        <circle cx="674" cy="377" r="2.2"/><circle cx="681" cy="382" r="2.2"/><circle cx="678" cy="374" r="1.8"/>
        <circle cx="706" cy="362" r="2"/><circle cx="711" cy="366" r="2"/>
      </g>
      <!-- Release into Posterior Outflow Vein -->
      <path d="M656,396 L672,424" stroke="#fde047" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#d52-arrGold)"/>
      <path d="M622,442 L724,442 L746,488" fill="none" stroke="#3b82f6" stroke-width="6.5" stroke-linecap="round"/>
    </g>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="180" y="36" text-anchor="middle" fill="#bae6fd" font-size="13">نەخشەی کوێرە ڕژێنەکان (شێوە 5-3)</text>
      <text x="575" y="36" text-anchor="middle" fill="#e9d5ff" font-size="13">پەیوەندی ژێرلانک و ژێرمێشکە ڕژێن (شێوە 5-4ب)</text>
      <text x="575" y="76" text-anchor="middle" fill="#f3e8ff" font-size="12">ژێرلانک (Hypothalamus)</text>
      <text x="488" y="452" text-anchor="middle" fill="#ffe4e6" font-size="11">پلی پێشەوە (٦ هۆرمۆن)</text>
      <text x="668" y="428" text-anchor="middle" fill="#fef3c7" font-size="11">پلی دواوە (ADH / ئۆکسیتۆسین)</text>
      <text x="484" y="492" text-anchor="middle" fill="#93c5fd" font-size="9.5" direction="ltr">GH, PRL, TSH, ACTH, FSH, LH</text>
      <text x="698" y="492" text-anchor="middle" fill="#fde68a" font-size="9.5" direction="ltr">Oxytocin &amp; ADH → Blood</text>
      <text x="72" y="396" text-anchor="middle" fill="#f9a8d4" font-size="10">هێلکەدان</text>
      <text x="278" y="450" text-anchor="middle" fill="#7dd3fc" font-size="10">گون</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 204, y: 84,
        labelKu: "ڕژێنی کاژیی (میلاتۆنین)",
        labelEn: "Pineal Gland (Melatonin)",
        desc: "دەکەوێتە نزیک بنکەی دەماخ (پشتی ژێرلانک)؛ هۆرمۆنی میلاتۆنین دەردەدات بۆ ڕێکخستنی شێوازەکانی نوستن (لە شەودا زۆر زیاد دەکات و لە ڕۆژدا کەمدەکات).",
        wizariNote: "لە شێوە 5-8دا بە ژمارە (١، ٢، ٣) لە وزاری دەهێنرێتەوە و دەپرسن کامەیان میلاتۆنین دەردەدات — ژێرمێشکە ڕژێن کۆنترۆڵی ناکات!"
      },
      {
        num: 2, x: 180, y: 156,
        labelKu: "ثایرۆید و پاراثایرۆیدەکان",
        labelEn: "Thyroid & Parathyroid Glands",
        desc: "ثایرۆید لە خوارەوەی قورگ و سەر بۆڕی هەوایە (ثایرۆکسین، T3، کالسیتۆنین)؛ چوار ڕژێنەکەی پاراثایرۆید بە پشتەوەی چەقیون (هۆرمۆنی پاراثایرۆید).",
        wizariNote: "تەڵە: ثایرۆید لە «خوارەوەی» قورگە نەک سەرەوەی! و تەنها T3/T4 لە ژێر کۆنترۆڵی TSH دان، نەک کالسیتۆنین و پاراثایرۆید."
      },
      {
        num: 3, x: 180, y: 206,
        labelKu: "ثایمۆسە ڕژێن (ثایمۆسین)",
        labelEn: "Thymus Gland (Thymosin)",
        desc: "دەکەوێتە پشتی ئێسکی کۆڵە لە نێوان هەردوو سییەکان؛ هۆرمۆنی ثایمۆسین دەردەدات بۆ هاندانی پێگەیشتنی خانەکانی T لە بەرگرییە کۆئەندامدا.",
        wizariNote: "تەڵەی شوێن لە وزاری: «پشتی» ئێسکی کۆڵەیە نەک پێشەوەی!"
      },
      {
        num: 4, x: 144, y: 274,
        labelKu: "ئەدریناڵە ڕژێنەکان",
        labelEn: "Adrenal Glands",
        desc: "دوو ڕژێنن، هەر یەکێکیان دەکەوێتە سەر گورچیلەیەک؛ لە دوو ڕژێنی سەربەخۆ پێکدێن: توێکڵ (کۆرتیزۆڵ و ئەڵدۆستیرۆن) و کرۆک (ئیپینیفرین و نۆرئیپینیفرین).",
        wizariNote: "هەردوو کرۆک و توێکڵ وەڵامی دڵەڕاوکێ دەدەنەوە، بەڵام تەنها توێکڵ بە ACTH کۆنترۆڵ دەکرێت!"
      },
      {
        num: 5, x: 202, y: 318,
        labelKu: "پەنکریاس (ڕژێنی دوولایەنە)",
        labelEn: "Pancreas (Endocrine & Exocrine)",
        desc: "هەم ڕژێنێکی جۆگەدارە (ئاوگی هەرس) و هەم کوێرە ڕژێنە لە ڕێگەی دوورگەکانی لانگەرهانزەوە (ئەنسۆلین و گلوکاگۆن).",
        wizariNote: "ئەگەر پرسی «کام ڕژێنە تەنها جۆگەدارە؟» پەنکریاس هەڵمەبژێرە — دوورگەکانی لانگەرهانزیش تەنها کوێرە ڕژێنن!"
      },
      {
        num: 6, x: 148, y: 396,
        labelKu: "ڕژێنەکانی زاوزێ (هێلکەدان و گون)",
        labelEn: "Gonads (Ovaries & Testes)",
        desc: "هێلکەدان (مێیە): ئیسترۆجین و پرۆجیسترۆن دەردەدات؛ گون (نێرە): ئەندرۆجینەکان (تێستیستێرۆن) دەردەدات. هەردووکیان لە ژێر کۆنترۆڵی FSH و LH دان.",
        wizariNote: "تەنها ئیسترۆجین (نەک پرۆجیسترۆن!) توخمە سیفەتە دووەمییەکانی مێیە ڕێکدەخات."
      },
      {
        num: 7, x: 676, y: 108,
        labelKu: "دەمارەخانە دەردانییەکانی ژێرلانک",
        labelEn: "Hypothalamic Neurosecretory Cells",
        desc: "ژێرلانک ناوچەیەکی دەماخە دەمارەکۆئەندام و کوێرە ڕژێن پێکەوە دەبەستێت؛ هۆرمۆنەکانی دەرپەڕاندن/وەستێنەر و هەروەها ئۆکسیتۆسین و ADH بەرهەمدێنێت.",
        wizariNote: "بەڵگەی ناوەندییەتی ژێرلانک: هۆرمۆنەکانی ژێرلانک دەردانی هۆرمۆنەکانی ژێرمێشکە ڕژێن وریا دەکەنەوە یان ڕادەگرن."
      },
      {
        num: 8, x: 548, y: 204,
        labelKu: "تۆڕی لوولەکانی خوێنی پلی پێشەوە",
        labelEn: "Hypothalamic–Pituitary Portal Capillaries",
        desc: "لە ڕێی ئەم تۆڕە موولوولەی خوێنەوە، هۆرمۆنەکانی دەرپەڕاندن و وەستێنەری دەرپەڕاندن لە ژێرلانکەوە دەگوازرێنەوە بۆ پلی پێشەوەی ژێرمێشکە ڕژێن.",
        wizariNote: "تەڵەی وزاری: ئەگەر ئەم تۆڕە لوولەی خوێنە زیانی بەرکەوێت، دەردانی ئۆکسیتۆسین و ADH ڕاستەوخۆ تێکناچێت چونکە ئەوان بە تەوەرە دەگوازرێنەوە!"
      },
      {
        num: 9, x: 486, y: 362,
        labelKu: "پلی پێشەوەی ژێرمێشکە ڕژێن (کوێرەخانەکان)",
        labelEn: "Anterior Pituitary Endocrine Cells",
        desc: "خۆی ٦ هۆرمۆنی پیپتیدی دروستدەکات و دەردەدات: GH و پرۆلاکتین (بە دەرپەڕاندن + وەستێنەر ڕێکدەخرێن) و TSH، ACTH، FSH، LH.",
        wizariNote: "تەنها GH و پرۆلاکتین بە هەردوو هۆرمۆنی دەرپەڕاندن و وەستێنەری دەرپەڕاندن ڕێکدەخرێن! پرۆلاکتین = بەرهەمهێنانی شیر."
      },
      {
        num: 10, x: 676, y: 376,
        labelKu: "پلی دواوەی ژێرمێشکە ڕژێن (تەوەرە و کۆکردنەوە)",
        labelEn: "Posterior Pituitary (Axon Storage Terminals)",
        desc: "تەوەرەی دەمارەخانە دەردانییەکانی ژێرلانک ئۆکسیتۆسین و ADH دەگوازنەوە بۆ ناوچەکانی کۆکردنەوە لە پلی دواوە و لە کاتی پێویستدا دەیانخەنە ناو خوێن.",
        wizariNote: "گرنگ: پلی دواوە هیچ هۆرمۆنێک دروست ناکات! ئۆکسیتۆسین = ورووژمکردنی شیر + گرژبوونی منداڵدان؛ ADH = دووبارە مژینەوەی ئاو لە گورچیلە."
      }
    ]
  },

  // =======================================================================
  // 3. diag-5-3 — 4-Quadrant Atlas: Thyroid, Parathyroids, Adrenal, Pancreas
  // =======================================================================
  {
    id: "diag-5-3",
    chapter: 5,
    figRef: "شێوە 5-5, 5-6, 5-7, 5-9",
    title: "ثایرۆید، پاراثایرۆید، ئەدریناڵە ڕژێن و پەنکریاس",
    subtitle: "4-Quadrant Anatomical Atlas: Anterior/Posterior Thyroid, Adrenal Cortex/Medulla & Pancreatic Islets",
    priority: "P0",
    testedIn: "٢٠١٤–٢٠٢٤ (شێوە 5-5، 5-6، 5-7، 5-9) • پێشبینیکراوی ٢٠٢٦–٢٠٢٧",
    examTip: "چوار تەڵەی گرنگی ئەم وێنانە: (١) ژمارەی ڕژێنەکانی پاراثایرۆید ٤ دانەیە (دوو لە هەر پلێکی پشتەوەی ثایرۆید). (٢) کالسیتۆنین لە ثایرۆیدەوەیە (Ca²⁺ لە خوێنەوە بۆ ئێسک)، پاراثایرۆید پێچەوانەیەتی (هاودژە هۆرمۆنن). (٣) کرۆکی ئەدریناڵ = دەمارەکۆئەندام (پیپتیدی)، توێکڵ = ACTH (ستیرۆیدی!). (٤) پەنکریاس دوولایەنەیە، بەڵام دوورگەکانی لانگەرهانز تەنها کوێرە ڕژێنن.",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="d53-qBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#131e36"/>
        <stop offset="100%" stop-color="#0b1324"/>
      </linearGradient>
      <linearGradient id="d53-thyroid" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fb7185"/>
        <stop offset="55%" stop-color="#e11d48"/>
        <stop offset="100%" stop-color="#9f1239"/>
      </linearGradient>
      <linearGradient id="d53-cartilage" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#cbd5e1"/>
        <stop offset="50%" stop-color="#f1f5f9"/>
        <stop offset="100%" stop-color="#94a3b8"/>
      </linearGradient>
      <radialGradient id="d53-paraGrad" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="60%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#b45309"/>
      </radialGradient>
      <linearGradient id="d53-kidney" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#be123c"/>
        <stop offset="100%" stop-color="#7f1d1d"/>
      </linearGradient>
      <linearGradient id="d53-cortex" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fcd34d"/>
        <stop offset="100%" stop-color="#d97706"/>
      </linearGradient>
      <radialGradient id="d53-medulla" cx="50%" cy="50%" r="60%">
        <stop offset="0%" stop-color="#e11d48"/>
        <stop offset="100%" stop-color="#6b1030"/>
      </radialGradient>
      <linearGradient id="d53-pancreas" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fbbf24"/>
        <stop offset="100%" stop-color="#b45309"/>
      </linearGradient>
      <radialGradient id="d53-islet" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stop-color="#fda4af"/>
        <stop offset="100%" stop-color="#ec4899"/>
      </radialGradient>
      <clipPath id="d53-lensClip">
        <circle cx="690" cy="396" r="82"/>
      </clipPath>
    </defs>

    <!-- ============ Q1 (TOP-LEFT): ANTERIOR THYROID (Fig 5-5) ============ -->
    <rect x="14" y="14" width="378" height="240" rx="14" fill="url(#d53-qBg)" stroke="#334155" stroke-width="1.5"/>
    <rect x="14" y="14" width="378" height="28" rx="14" fill="#881337" opacity="0.72"/>
    <rect x="14" y="28" width="378" height="14" fill="#881337" opacity="0.72"/>

    <!-- Epiglottis -->
    <path d="M188,68 C184,48 224,48 220,68 C216,78 192,78 188,68 Z" fill="#fdba74" stroke="#ffedd5" stroke-width="1.3"/>
    <!-- Hyoid Bone -->
    <path d="M158,76 C172,88 236,88 250,76 C252,82 246,90 236,92 C214,97 194,97 172,92 C162,90 156,82 158,76 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.3"/>
    <!-- Thyrohyoid Membrane -->
    <rect x="178" y="92" width="52" height="14" fill="#e2e8f0" opacity="0.35"/>
    <!-- Larynx (Thyroid Cartilage) -->
    <path d="M168,104 L204,112 L240,104 L234,138 C216,144 192,144 174,138 Z" fill="url(#d53-cartilage)" stroke="#64748b" stroke-width="1.5"/>
    <line x1="204" y1="112" x2="204" y2="141" stroke="#64748b" stroke-width="1.4"/>

    <!-- Trachea with Cartilage Rings -->
    <rect x="182" y="142" width="44" height="104" rx="6" fill="#475569" stroke="#94a3b8" stroke-width="1.3"/>
    <g fill="url(#d53-cartilage)" stroke="#64748b" stroke-width="0.8">
      <rect x="183" y="150" width="42" height="8" rx="3"/>
      <rect x="183" y="164" width="42" height="8" rx="3"/>
      <rect x="183" y="178" width="42" height="8" rx="3"/>
      <rect x="183" y="192" width="42" height="8" rx="3"/>
      <rect x="183" y="206" width="42" height="8" rx="3"/>
      <rect x="183" y="220" width="42" height="8" rx="3"/>
      <rect x="183" y="234" width="42" height="8" rx="3"/>
    </g>

    <!-- Butterfly Bilobed Thyroid Gland -->
    <path d="M188,162 C180,140 162,126 154,142 C144,162 146,194 166,204 C178,210 186,196 190,184 L218,184 C222,196 230,210 242,204 C262,194 264,162 254,142 C246,126 228,140 220,162 Z" fill="url(#d53-thyroid)" stroke="#fecdd3" stroke-width="1.8"/>
    <!-- Subtle vascular lines on thyroid -->
    <path d="M162,150 Q170,172 166,192 M246,150 Q238,172 242,192" fill="none" stroke="#ffe4e6" stroke-width="1.2" opacity="0.5"/>


    <!-- ============ Q2 (TOP-RIGHT): POSTERIOR THYROID + 4 PARATHYROIDS (Fig 5-9) ============ -->
    <rect x="408" y="14" width="378" height="240" rx="14" fill="url(#d53-qBg)" stroke="#334155" stroke-width="1.5"/>
    <rect x="408" y="14" width="378" height="28" rx="14" fill="#78350f" opacity="0.72"/>
    <rect x="408" y="28" width="378" height="14" fill="#78350f" opacity="0.72"/>

    <!-- Posterior Pharynx / Trachea Muscular Wall -->
    <path d="M558,56 L628,56 L622,114 L622,244 L564,244 L564,114 Z" fill="#64748b" opacity="0.65" stroke="#94a3b8" stroke-width="1.4"/>
    <path d="M572,126 L614,126 M572,144 L614,144 M572,162 L614,162 M572,180 L614,180 M572,198 L614,198 M572,216 L614,216 M572,234 L614,234" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="6,3" opacity="0.5"/>

    <!-- Posterior View of Right & Left Thyroid Lobes -->
    <path d="M566,118 C544,104 522,124 524,158 C526,192 546,208 566,196 Z" fill="url(#d53-thyroid)" stroke="#fda4af" stroke-width="1.8"/>
    <path d="M620,118 C642,104 664,124 662,158 C660,192 640,208 620,196 Z" fill="url(#d53-thyroid)" stroke="#fda4af" stroke-width="1.8"/>

    <!-- FOUR Glowing Oval Parathyroid Glands (2 on each lobe!) -->
    <ellipse cx="548" cy="136" rx="10" ry="7.5" fill="url(#d53-paraGrad)" stroke="#ffffff" stroke-width="1.6"/>
    <ellipse cx="550" cy="180" rx="10" ry="7.5" fill="url(#d53-paraGrad)" stroke="#ffffff" stroke-width="1.6"/>
    <ellipse cx="638" cy="136" rx="10" ry="7.5" fill="url(#d53-paraGrad)" stroke="#ffffff" stroke-width="1.6"/>
    <ellipse cx="636" cy="180" rx="10" ry="7.5" fill="url(#d53-paraGrad)" stroke="#ffffff" stroke-width="1.6"/>

    <!-- Mini Antagonistic Ca2+ Balance Badge on Right of Q2 -->
    <rect x="684" y="88" width="90" height="114" rx="10" fill="#1e293b" stroke="#475569" stroke-width="1.2"/>
    <circle cx="729" cy="112" r="11" fill="#dc2626" stroke="#fca5a5" stroke-width="1.2"/>
    <rect x="708" y="170" width="42" height="14" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
    <path d="M718,126 L718,164" stroke="#38bdf8" stroke-width="2.2"/>
    <path d="M714,159 L718,166 L722,159" fill="none" stroke="#38bdf8" stroke-width="2"/>
    <path d="M740,166 L740,128" stroke="#facc15" stroke-width="2.2"/>
    <path d="M736,133 L740,126 L744,133" fill="none" stroke="#facc15" stroke-width="2"/>


    <!-- ============ Q3 (BOTTOM-LEFT): ADRENAL GLAND ON KIDNEY + CUTAWAY (Fig 5-6) ============ -->
    <rect x="14" y="266" width="378" height="240" rx="14" fill="url(#d53-qBg)" stroke="#334155" stroke-width="1.5"/>
    <rect x="14" y="266" width="378" height="28" rx="14" fill="#92400e" opacity="0.72"/>
    <rect x="14" y="280" width="378" height="14" fill="#92400e" opacity="0.72"/>

    <!-- Kidney with Adrenal Cap (Left of Q3) -->
    <path d="M124,368 C94,352 54,376 54,420 C54,466 94,492 126,474 C144,464 146,442 132,430 C124,424 124,414 132,408 C144,398 144,378 124,368 Z" fill="url(#d53-kidney)" stroke="#fda4af" stroke-width="1.8"/>
    <!-- Renal Vessels & Ureter -->
    <path d="M132,414 L168,410" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
    <path d="M132,424 L168,424" stroke="#3b82f6" stroke-width="5" stroke-linecap="round"/>
    <path d="M132,434 Q152,448 150,494" fill="none" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>
    <!-- Adrenal Gland Sitting atop Kidney -->
    <path d="M74,366 C82,334 114,322 134,344 C140,354 134,366 120,368 C104,372 86,374 74,366 Z" fill="url(#d53-cortex)" stroke="#fef08a" stroke-width="1.6"/>

    <!-- Zoom Connectors to Large Adrenal Cutaway -->
    <line x1="126" y1="336" x2="216" y2="314" stroke="#fde047" stroke-width="1.2" stroke-dasharray="4,3"/>
    <line x1="132" y1="366" x2="216" y2="482" stroke="#fde047" stroke-width="1.2" stroke-dasharray="4,3"/>

    <!-- Magnified Adrenal Gland Cutaway (Right of Q3) -->
    <!-- Outer Fibrous Capsule + Thick Golden Cortex -->
    <path d="M214,458 C206,396 244,320 296,314 C346,308 378,368 372,434 C368,476 332,492 288,488 C246,484 218,478 214,458 Z" fill="url(#d53-cortex)" stroke="#fef9c3" stroke-width="2.4"/>
    <!-- Radial Cortex Striations -->
    <g stroke="#92400e" stroke-width="1.3" opacity="0.45">
      <line x1="296" y1="318" x2="294" y2="364"/><line x1="256" y1="336" x2="268" y2="378"/>
      <line x1="336" y1="336" x2="320" y2="378"/><line x1="224" y1="398" x2="254" y2="408"/>
      <line x1="366" y1="398" x2="334" y2="408"/><line x1="238" y1="464" x2="264" y2="444"/>
      <line x1="346" y1="464" x2="322" y2="444"/>
    </g>
    <!-- Inner Crimson-Purple Medulla Core -->
    <path d="M250,440 C248,398 272,364 298,364 C326,364 342,400 338,434 C334,462 312,468 290,464 C266,460 252,456 250,440 Z" fill="url(#d53-medulla)" stroke="#fda4af" stroke-width="2"/>
    <!-- Central Medullary Vein + Sympathetic Nerve Fiber -->
    <ellipse cx="294" cy="422" rx="12" ry="8" fill="#1e3a8a" stroke="#93c5fd" stroke-width="1.6"/>
    <path d="M366,460 Q332,442 308,426" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="4,2"/>


    <!-- ============ Q4 (BOTTOM-RIGHT): PANCREAS + ISLETS OF LANGERHANS (Fig 5-7) ============ -->
    <rect x="408" y="266" width="378" height="240" rx="14" fill="url(#d53-qBg)" stroke="#334155" stroke-width="1.5"/>
    <rect x="408" y="266" width="378" height="28" rx="14" fill="#1e3a5f" opacity="0.8"/>
    <rect x="408" y="280" width="378" height="14" fill="#1e3a5f" opacity="0.8"/>

    <!-- Duodenum C-Loop -->
    <path d="M466,336 C428,336 420,446 472,456" fill="none" stroke="#fb7185" stroke-width="22" stroke-linecap="round" opacity="0.65"/>
    <path d="M466,336 C428,336 420,446 472,456" fill="none" stroke="#fecdd3" stroke-width="1.4" stroke-dasharray="4,3"/>

    <!-- Lobulated Pancreas Body -->
    <path d="M454,424 C446,406 456,374 474,370 C496,364 532,356 568,350 C584,347 596,358 586,372 C568,396 522,406 492,424 C478,434 460,436 454,424 Z" fill="url(#d53-pancreas)" stroke="#fef08a" stroke-width="1.8"/>
    <!-- Main Pancreatic Exocrine Duct -->
    <path d="M454,404 Q514,386 576,362" fill="none" stroke="#f8fafc" stroke-width="3" stroke-linecap="round"/>
    <path d="M496,392 L492,374 M528,382 L526,364 M554,370 L554,356" stroke="#f8fafc" stroke-width="1.6"/>
    <!-- Zoom Cone to 315x Microscope Circle -->
    <circle cx="540" cy="376" r="10" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
    <line x1="548" y1="370" x2="640" y2="332" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="4,3"/>
    <line x1="546" y1="384" x2="640" y2="462" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="4,3"/>

    <!-- 315x Microscopic Cutaway Lens (Fig 5-7) -->
    <circle cx="690" cy="396" r="84" fill="#1e1b4b" stroke="#38bdf8" stroke-width="3"/>
    <g clip-path="url(#d53-lensClip)">
      <!-- Surrounding Exocrine Acinar Cell Rosettes (Dark Violet-Purple) -->
      <g fill="#4338ca" stroke="#818cf8" stroke-width="1.3">
        <circle cx="634" cy="346" r="22"/><circle cx="634" cy="346" r="6" fill="#e0e7ff"/>
        <circle cx="690" cy="326" r="22"/><circle cx="690" cy="326" r="6" fill="#e0e7ff"/>
        <circle cx="748" cy="352" r="22"/><circle cx="748" cy="352" r="6" fill="#e0e7ff"/>
        <circle cx="624" cy="404" r="22"/><circle cx="624" cy="404" r="6" fill="#e0e7ff"/>
        <circle cx="756" cy="408" r="22"/><circle cx="756" cy="408" r="6" fill="#e0e7ff"/>
        <circle cx="646" cy="458" r="22"/><circle cx="646" cy="458" r="6" fill="#e0e7ff"/>
        <circle cx="702" cy="468" r="22"/><circle cx="702" cy="468" r="6" fill="#e0e7ff"/>
        <circle cx="746" cy="454" r="20"/><circle cx="746" cy="454" r="5" fill="#e0e7ff"/>
      </g>
      <!-- Central Bright Pink Islet of Langerhans (Endocrine Cluster + Capillaries) -->
      <path d="M664,376 C672,356 710,356 722,378 C732,398 722,428 694,432 C664,436 650,404 664,376 Z" fill="url(#d53-islet)" stroke="#ffe4e6" stroke-width="2.2"/>
      <!-- Endocrine Cells inside Islet -->
      <g fill="#fce7f3" opacity="0.85">
        <circle cx="678" cy="384" r="6"/><circle cx="696" cy="378" r="6"/><circle cx="710" cy="392" r="6"/>
        <circle cx="676" cy="404" r="6"/><circle cx="694" cy="414" r="6"/><circle cx="708" cy="410" r="5.5"/>
        <circle cx="690" cy="396" r="6.5"/>
      </g>
      <!-- Rich Blood Capillaries Traversing Islet -->
      <path d="M660,398 Q690,388 724,398 M684,366 Q696,396 686,430" fill="none" stroke="#dc2626" stroke-width="2.4" opacity="0.85"/>
    </g>
    <circle cx="690" cy="396" r="84" fill="none" stroke="#bae6fd" stroke-width="2"/>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="203" y="33" text-anchor="middle" fill="#ffe4e6" font-size="12">دیوی پێشەوەی ثایرۆیدە ڕژێن (شێوە 5-5)</text>
      <text x="597" y="33" text-anchor="middle" fill="#fef3c7" font-size="12">دیوی پشتەوەی ثایرۆید و ٤ پاراثایرۆید (شێوە 5-9)</text>
      <text x="203" y="285" text-anchor="middle" fill="#fef3c7" font-size="12">ئەدریناڵە ڕژێن و پانەبڕگەکەی (شێوە 5-6)</text>
      <text x="597" y="285" text-anchor="middle" fill="#bae6fd" font-size="12">پەنکریاس و دوورگەکانی لانگەرهانز ×315 (شێوە 5-7)</text>
      <text x="729" y="116" text-anchor="middle" fill="#ffffff" font-size="8.5">خوێن</text>
      <text x="729" y="180" text-anchor="middle" fill="#0f172a" font-size="8.5">ئێسک</text>
      <text x="701" y="148" text-anchor="middle" fill="#7dd3fc" font-size="8">کالسیـ</text>
      <text x="758" y="148" text-anchor="middle" fill="#fde047" font-size="8" direction="ltr">PTH</text>
      <text x="308" y="346" text-anchor="middle" fill="#fef9c3" font-size="10">توێکڵ</text>
      <text x="294" y="452" text-anchor="middle" fill="#fecdd3" font-size="10">کرۆک</text>
      <text x="518" y="468" text-anchor="middle" fill="#fde68a" font-size="10.5">پەنکریاس</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 204, y: 108,
        labelKu: "قورگ، ئێسکی لامی و زمانەی زۆرنایی",
        labelEn: "Larynx, Hyoid Bone & Epiglottis",
        desc: "پێکهاتە سەرەکییەکانی سەرەوەی مل کە ثایرۆیدە ڕژێن ڕاستەوخۆ لە ژێریانەوە (خوارەوەی قورگ) جێگیرە.",
        wizariNote: "لە شێوە 5-5دا ئەم سێ نیشانەیە لە سەرەوە بۆ خوارەوە بریتین لە: زمانەی زۆرنایی ← ئێسکی لامی ← قورگ."
      },
      {
        num: 2, x: 162, y: 168,
        labelKu: "ثایرۆیدە ڕژێن (ثایرۆکسین، T3، کالسیتۆنین)",
        labelEn: "Thyroid Gland (Anterior Lobes)",
        desc: "ڕژێنێکی دووپلە لە خوارەوەی قورگ و سەر بۆڕی هەوا؛ ثایرۆکسین و ثایرۆنینی سیانەیۆد (زیندەگۆڕان و گەشە) و کالسیتۆنین (کەمکردنەوەی کالیسیۆمی خوێن) دەردەدات.",
        wizariNote: "ثایرۆید هانی بەکارهێنانی کاربۆهیدرات لە جیاتی چەوری دەدات؛ کەمی یۆد ← گەورەبوون (Goiter)؛ کەمی لە کۆرپەلەدا ← باری گێلی (Cretinism)."
      },
      {
        num: 3, x: 204, y: 222,
        labelKu: "بۆڕی هەوا (Trachea)",
        labelEn: "Trachea",
        desc: "بۆڕییەکی کڕکڕاگەدارە کە ثایرۆیدە ڕژێن لە پێشەوە و تەنیشتەوە دەوری داوە.",
        wizariNote: "بەردەوام لەگەڵ شێوە 5-5 و 5-9دا بۆ دیاریکردنی شوێنی ثایرۆید و پاراثایرۆید دەهێنرێتەوە."
      },
      {
        num: 4, x: 638, y: 136,
        labelKu: "چوار ڕژێنەکەی پاراثایرۆید (دیوی پشتەوە)",
        labelEn: "Four Parathyroid Glands (Posterior)",
        desc: "چوار ڕژێنن دەچەقنە لای پشتەوەی ثایرۆیدە ڕژێن (دوو لە هەر پلێکدا)؛ هۆرمۆنی پاراثایرۆید دەردەدەن کە کالیسیۆم لە ئێسکەوە دەگوازێتەوە بۆ خوێن.",
        wizariNote: "تەڵەی کلاسیکی: ژمارەیان ٤ دانەیە نەک ٢! و لەگەڵ کالسیتۆنین هاودژە هۆرمۆنن و ژێرمێشکە ڕژێن کۆنترۆڵیان ناکات."
      },
      {
        num: 5, x: 96, y: 424,
        labelKu: "گورچیلە و شوێنی ئەدریناڵە ڕژێن",
        labelEn: "Kidney & Adrenal Gland Position",
        desc: "هەر ئەدریناڵە ڕژێنێک دەکەوێتە سەر گورچیلەیەک؛ هۆرمۆنی ئەڵدۆستیرۆنی توێکڵی ئەدریناڵ کاردەکاتە سەر گورچیلەکان بۆ پارێزگاری لە ئاو و خوێیەکان.",
        wizariNote: "گورچیلە ئامانجی هەردوو هۆرمۆنی ADH (پلی دواوە) و ئەڵدۆستیرۆن (توێکڵی ئەدریناڵ)ـە."
      },
      {
        num: 6, x: 242, y: 368,
        labelKu: "توێکڵی ئەدریناڵ (کۆرتیزۆڵ و ئەڵدۆستیرۆن)",
        labelEn: "Adrenal Cortex (Outer Layer)",
        desc: "چینی دەرەوەی ئەدریناڵە ڕژێنە؛ دوو ستیرۆیدە هۆرمۆن دەردەدات: کۆرتیزۆڵ (بەرهەمهێنانی گلوکۆز لە پڕۆتینەکان) و ئەڵدۆستیرۆن (بەرزکردنەوەی پەستان و قەبارەی خوێن).",
        wizariNote: "توێکڵی ئەدریناڵ بە ACTHـی پلی پێشەوەی ژێرمێشکە ڕژێن کۆنترۆڵ دەکرێت (لە کاتی دڵەڕاوکێ)!"
      },
      {
        num: 7, x: 294, y: 422,
        labelKu: "کرۆکی ئەدریناڵ (ئیپینیفرین و نۆرئیپینیفرین)",
        labelEn: "Adrenal Medulla (Inner Core)",
        desc: "کاکڵی ناوەکیی ئەدریناڵە ڕژێنە؛ دوو پیپتیدە هۆرمۆن (ئیپینیفرین و نۆرئیپینیفرین) دەردەدات بۆ کاردانەوەی «هێرشبردن یان هەڵاتن».",
        wizariNote: "تەڵەی وزاری: کرۆک لە ژێر کۆنترۆڵی کۆئەندامی دەماردایە (ژێرمێشکە ڕژێن کۆنترۆڵی ناکات!) و ئیپینیفرین و نۆرئیپینیفرین هاودژە هۆرمۆن نین!"
      },
      {
        num: 8, x: 690, y: 396,
        labelKu: "دوورگەکانی لانگەرهانز (کوێرەخانەکان)",
        labelEn: "Islets of Langerhans (Endocrine)",
        desc: "کۆبوونەوەی کوێرەخانە ڕەنگ-کاڵەکانە لە ناوەڕاستی پەنکریاسدا؛ دوو هاودژە هۆرمۆنی پیپتیدی دەردەدەن: ئەنسۆلین (شەکر کەمدەکات) و گلوکاگۆن (شەکر بەرزدەکات).",
        wizariNote: "لە شەکرەی جۆری Iدا بەرگرییە کۆئەندام هێرش دەکاتە سەر خانەکانی دوورگەکانی لانگەرهانز و دەیانکوژێت."
      },
      {
        num: 9, x: 634, y: 346,
        labelKu: "خانە جۆگەدارەکانی پەنکریاس (ئاوگی هەرس)",
        labelEn: "Exocrine Pancreatic Acini",
        desc: "ئەو خانە ڕەنگ-تۆخانەن دەوری دوورگەکانی لانگەرهانزیان داوە و هەرسە ئاوگ بەرهەمدێنن لە ڕێی جۆگەوە بۆ ڕیخۆڵە باریکە.",
        wizariNote: "ئەمانە خانەی ئامانجی هۆرمۆنی «سیکریتین»ـن کە لە دیواری ڕیخۆڵە باریکەوە دەردەدرێت (نەک دوورگەکانی لانگەرهانز!)."
      }
    ]
  },

  // =======================================================================
  // 4. diag-5-4 — Negative Feedback Axis & Negative vs Positive Curves
  // =======================================================================
  {
    id: "diag-5-4",
    chapter: 5,
    figRef: "شێوە 5-10 & 5-11",
    title: "پەرچەپێدانەوەی نەرێنی (ثایرۆید و تێستیستێرۆن) و گرافی نەرێنی vs ئەرێنی",
    subtitle: "Hypothalamic–Pituitary–Thyroid Negative Feedback Axis & Comparative Feedback Curves",
    priority: "P0",
    testedIn: "٢٠١٥–٢٠٢٤ (شێوە 5-10، 5-11 و هێڵکاری تێستیستێرۆن ل ١٠٥) • پێشبینیکراوی ٢٠٢٦–٢٠٢٧",
    examTip: "خاڵی هاوبەش و جیاواز: لە هەردوو پەرچەپێدانەوەدا «دوا هەنگاو کۆنترۆڵی هەنگاوی یەکەم دەکات». لە نەرێنیدا دوو ئەڵقەی (-) دەردانی هەردوو TRH و TSH دەوەستێنن و لە گرافدا A بەرزدەبێتەوە و B دادەبەزێت. لە ئەرێنیدا هەردوو A و B پێکەوە بەرزدەبنەوە (تاکە نموونەی کتێب: ئیسترۆجین ← دەردانی لەناکاوی LH پێش هێلکەدانان!).",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="d54-panelL" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#131c34"/>
        <stop offset="100%" stop-color="#0b1222"/>
      </linearGradient>
      <linearGradient id="d54-panelR" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#111b31"/>
        <stop offset="100%" stop-color="#0a1120"/>
      </linearGradient>
      <linearGradient id="d54-boxHypo" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#7c3aed"/>
        <stop offset="100%" stop-color="#4c1d95"/>
      </linearGradient>
      <linearGradient id="d54-boxPit" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#db2777"/>
        <stop offset="100%" stop-color="#831843"/>
      </linearGradient>
      <linearGradient id="d54-boxThy" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#e11d48"/>
        <stop offset="100%" stop-color="#881337"/>
      </linearGradient>
      <linearGradient id="d54-boxOut" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#b45309"/>
      </linearGradient>
      <marker id="d54-arrGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#22c55e"/>
      </marker>
      <marker id="d54-arrRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#ef4444"/>
      </marker>
      <marker id="d54-arrAxis" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#94a3b8"/>
      </marker>
    </defs>

    <!-- ============ LEFT PANEL: NEGATIVE FEEDBACK CASCADE (Fig 5-10 + p.105) ============ -->
    <rect x="14" y="14" width="406" height="492" rx="16" fill="url(#d54-panelL)" stroke="#334155" stroke-width="1.5"/>
    <rect x="14" y="14" width="406" height="34" rx="16" fill="#3b0764" opacity="0.78"/>
    <rect x="14" y="32" width="406" height="16" fill="#3b0764" opacity="0.78"/>

    <!-- Node 1: Hypothalamus -->
    <rect x="150" y="66" width="212" height="58" rx="14" fill="url(#d54-boxHypo)" stroke="#d8b4fe" stroke-width="1.8"/>
    <!-- Mini brain icon -->
    <path d="M332,90 C328,80 346,78 350,88 C354,96 346,104 338,102 C332,100 330,95 332,90 Z" fill="#e9d5ff" opacity="0.35"/>

    <!-- Green Stimulatory Arrow 1: TRH -->
    <line x1="256" y1="126" x2="256" y2="170" stroke="#22c55e" stroke-width="4" marker-end="url(#d54-arrGreen)"/>
    <rect x="268" y="136" width="118" height="24" rx="12" fill="#064e3b" stroke="#34d399" stroke-width="1.3"/>

    <!-- Node 2: Anterior Pituitary -->
    <rect x="150" y="180" width="212" height="58" rx="14" fill="url(#d54-boxPit)" stroke="#fbcfe8" stroke-width="1.8"/>
    <!-- Mini bilobed pituitary icon -->
    <circle cx="338" cy="209" r="7" fill="#fbcfe8" opacity="0.35"/><circle cx="348" cy="209" r="6" fill="#fde68a" opacity="0.35"/>

    <!-- Green Stimulatory Arrow 2: TSH -->
    <line x1="256" y1="240" x2="256" y2="284" stroke="#22c55e" stroke-width="4" marker-end="url(#d54-arrGreen)"/>
    <rect x="268" y="250" width="118" height="24" rx="12" fill="#064e3b" stroke="#34d399" stroke-width="1.3"/>

    <!-- Node 3: Thyroid Gland -->
    <rect x="150" y="294" width="212" height="60" rx="14" fill="url(#d54-boxThy)" stroke="#fda4af" stroke-width="1.8"/>
    <!-- Mini butterfly thyroid icon -->
    <path d="M342,320 C338,312 330,314 330,324 C330,334 338,334 342,328 C346,334 354,334 354,324 C354,314 346,312 342,320 Z" fill="#ffe4e6" opacity="0.35"/>

    <!-- Green Output Arrow -->
    <line x1="256" y1="356" x2="256" y2="398" stroke="#22c55e" stroke-width="4" marker-end="url(#d54-arrGreen)"/>

    <!-- Node 4: Elevated Thyroid Hormones (+) -->
    <rect x="128" y="408" width="256" height="56" rx="28" fill="url(#d54-boxOut)" stroke="#fef08a" stroke-width="2"/>
    <!-- Parallel Testosterone Box Note -->
    <rect x="136" y="472" width="242" height="24" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1" stroke-dasharray="4,2"/>

    <!-- DUAL RED NEGATIVE FEEDBACK INHIBITION LOOPS (-) -->
    <!-- Loop 1 (Inner): Inhibits Anterior Pituitary (TSH) -->
    <path d="M126,430 L96,430 Q84,430 84,414 L84,224 Q84,209 98,209 L140,209" fill="none" stroke="#ef4444" stroke-width="3.6" marker-end="url(#d54-arrRed)"/>
    <circle cx="84" cy="316" r="14" fill="#7f1d1d" stroke="#f87171" stroke-width="2"/>

    <!-- Loop 2 (Outer): Inhibits Hypothalamus (TRH) -->
    <path d="M126,444 L54,444 Q42,444 42,428 L42,110 Q42,95 56,95 L140,95" fill="none" stroke="#ef4444" stroke-width="3.6" marker-end="url(#d54-arrRed)"/>
    <circle cx="42" cy="186" r="14" fill="#7f1d1d" stroke="#f87171" stroke-width="2"/>


    <!-- ============ RIGHT PANEL: NEGATIVE vs POSITIVE FEEDBACK GRAPHS (Fig 5-11) ============ -->
    <rect x="434" y="14" width="352" height="492" rx="16" fill="url(#d54-panelR)" stroke="#334155" stroke-width="1.5"/>
    <rect x="434" y="14" width="352" height="34" rx="16" fill="#0f2942" opacity="0.82"/>
    <rect x="434" y="32" width="352" height="16" fill="#0f2942" opacity="0.82"/>

    <!-- TOP SUB-CARD: NEGATIVE FEEDBACK GRAPH -->
    <rect x="450" y="58" width="320" height="210" rx="12" fill="#0f172a" stroke="#1e3a5f" stroke-width="1.4"/>
    <!-- Homeostasis Target Band -->
    <rect x="492" y="146" width="256" height="32" fill="#10b981" opacity="0.1"/>
    <line x1="492" y1="162" x2="748" y2="162" stroke="#10b981" stroke-width="1.2" stroke-dasharray="5,4" opacity="0.7"/>
    <!-- Axes -->
    <line x1="492" y1="238" x2="754" y2="238" stroke="#94a3b8" stroke-width="2" marker-end="url(#d54-arrAxis)"/>
    <line x1="492" y1="238" x2="492" y2="86" stroke="#94a3b8" stroke-width="2" marker-end="url(#d54-arrAxis)"/>
    <!-- Curve B (Stimulating Hormone — Drops as A Rises) -->
    <path d="M500,112 C548,116 588,144 622,166 C658,190 698,214 742,216" fill="none" stroke="#38bdf8" stroke-width="3.8" stroke-linecap="round"/>
    <!-- Curve A (Final Hormone — Rises then Stabilizes) -->
    <path d="M500,218 C546,214 588,186 622,166 C658,142 698,114 742,110" fill="none" stroke="#f472b6" stroke-width="3.8" stroke-linecap="round"/>
    <!-- Intersection Glow -->
    <circle cx="622" cy="166" r="6" fill="#ffffff" stroke="#10b981" stroke-width="2.5"/>

    <!-- BOTTOM SUB-CARD: POSITIVE FEEDBACK GRAPH -->
    <rect x="450" y="282" width="320" height="210" rx="12" fill="#0f172a" stroke="#451a03" stroke-width="1.4"/>
    <!-- Danger / Runaway Surge Zone -->
    <rect x="658" y="310" width="90" height="150" fill="#ef4444" opacity="0.1"/>
    <!-- Axes -->
    <line x1="492" y1="462" x2="754" y2="462" stroke="#94a3b8" stroke-width="2" marker-end="url(#d54-arrAxis)"/>
    <line x1="492" y1="462" x2="492" y2="310" stroke="#94a3b8" stroke-width="2" marker-end="url(#d54-arrAxis)"/>
    <!-- Curve A (Estrogen — Rises Sharply) -->
    <path d="M500,444 C562,440 624,424 672,380 C704,350 722,326 734,312" fill="none" stroke="#fbbf24" stroke-width="3.8" stroke-linecap="round"/>
    <!-- Curve B (LH — Surges Right Behind A!) -->
    <path d="M500,452 C572,448 638,434 686,396 C714,372 732,344 744,324" fill="none" stroke="#ef4444" stroke-width="3.8" stroke-linecap="round"/>
    <!-- Amplification (+) Arrow Between Curves -->
    <path d="M684,368 L698,378" stroke="#fde047" stroke-width="2" marker-end="url(#d54-arrGreen)"/>
    <circle cx="734" cy="316" r="6" fill="#fde047" stroke="#ef4444" stroke-width="2"/>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="217" y="36" text-anchor="middle" fill="#e9d5ff" font-size="12.5">پەرچەپێدانەوەی نەرێنی ثایرۆید (شێوە 5-10)</text>
      <text x="610" y="36" text-anchor="middle" fill="#bae6fd" font-size="12.5">بەراوردی گرافەکان (شێوە 5-11)</text>

      <text x="242" y="92" text-anchor="middle" fill="#ffffff" font-size="12.5">ژێرلانک</text>
      <text x="242" y="110" text-anchor="middle" fill="#e9d5ff" font-size="10" direction="ltr">Hypothalamus</text>
      <text x="327" y="152" text-anchor="middle" fill="#6ee7b7" font-size="10.5" direction="ltr">TRH (+)</text>

      <text x="242" y="206" text-anchor="middle" fill="#ffffff" font-size="12">پلی پێشەوەی ژێرمێشکە ڕژێن</text>
      <text x="242" y="224" text-anchor="middle" fill="#fce7f3" font-size="10" direction="ltr">Anterior Pituitary</text>
      <text x="327" y="266" text-anchor="middle" fill="#6ee7b7" font-size="10.5" direction="ltr">TSH (+)</text>

      <text x="242" y="320" text-anchor="middle" fill="#ffffff" font-size="12.5">ثایرۆیدە ڕژێن</text>
      <text x="242" y="338" text-anchor="middle" fill="#ffe4e6" font-size="10" direction="ltr">Thyroid Gland</text>

      <text x="256" y="432" text-anchor="middle" fill="#ffffff" font-size="12">هۆرمۆنەکانی ثایرۆید (T3 / T4)</text>
      <text x="256" y="450" text-anchor="middle" fill="#fef3c7" font-size="10.5">بەرزبوونەوەی خەستی (+)</text>
      <text x="257" y="488" text-anchor="middle" fill="#7dd3fc" font-size="9.5">هەمان میکانیزم بۆ نێرە: ژێرلانک ← LH ← گون ← تێستیستێرۆن</text>

      <text x="84" y="322" text-anchor="middle" fill="#ffffff" font-size="18" direction="ltr">−</text>
      <text x="42" y="192" text-anchor="middle" fill="#ffffff" font-size="18" direction="ltr">−</text>

      <!-- Graph Labels -->
      <text x="616" y="76" text-anchor="middle" fill="#6ee7b7" font-size="11.5">پەرچەپێدانەوەی نەرێنی (جێگیری و هاوسەنگی)</text>
      <text x="472" y="164" text-anchor="middle" fill="#cbd5e1" font-size="10" transform="rotate(-90 472 164)">خەستی</text>
      <text x="622" y="256" text-anchor="middle" fill="#cbd5e1" font-size="10">کات</text>
      <text x="518" y="106" text-anchor="start" fill="#38bdf8" font-size="10.5" direction="ltr">B (TSH)</text>
      <text x="726" y="104" text-anchor="end" fill="#f472b6" font-size="10.5" direction="ltr">A (T3/T4)</text>

      <text x="616" y="300" text-anchor="middle" fill="#fca5a5" font-size="11.5">پەرچەپێدانەوەی ئەرێنی (زیادبوونی بەردەوام)</text>
      <text x="472" y="388" text-anchor="middle" fill="#cbd5e1" font-size="10" transform="rotate(-90 472 388)">خەستی</text>
      <text x="622" y="480" text-anchor="middle" fill="#cbd5e1" font-size="10">کات</text>
      <text x="618" y="394" text-anchor="end" fill="#fbbf24" font-size="10">A (ئیسترۆجین)</text>
      <text x="712" y="424" text-anchor="middle" fill="#f87171" font-size="10" direction="ltr">B (LH)</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 256, y: 95,
        labelKu: "ژێرلانک و هۆرمۆنی TRH",
        labelEn: "Hypothalamus & TRH",
        desc: "کاتێک خەستی هۆرمۆنەکانی ثایرۆید لە خوێندا نزمە، ژێرلانک هۆرمۆنی دەرپەڕاندنی هاندەری ثایرۆید (TRH) دەردەدات بۆ پلی پێشەوە.",
        wizariNote: "تەڵەی بەناوبانگ: خانەی ئامانجی TRH بریتییە لە «پلی پێشەوەی ژێرمێشکە ڕژێن»، نەک ثایرۆیدە ڕژێن!"
      },
      {
        num: 2, x: 256, y: 209,
        labelKu: "پلی پێشەوەی ژێرمێشکە ڕژێن و TSH",
        labelEn: "Anterior Pituitary & TSH",
        desc: "لە ژێر کاریگەری TRHدا، پلی پێشەوە هۆرمۆنی هاندەری ثایرۆیدە ڕژێن (TSH) دەردەداتە ناو خوێن.",
        wizariNote: "لە خشتەی لاپەڕە ١٠٤دا: کاتێک TSH لە بەرزترین ئاستدایە، مانای وایە هۆرمۆنەکانی ثایرۆید لە کەمترین ئاستدان (پەیوەندی پێچەوانە!)."
      },
      {
        num: 3, x: 256, y: 324,
        labelKu: "ثایرۆیدە ڕژێن (یان گون لە هێڵکاری تێستیستێرۆن)",
        labelEn: "Thyroid Gland (or Testes)",
        desc: "TSH ثایرۆیدە ڕژێن وریادەکاتەوە بۆ دەردانی ثایرۆکسین و ثایرۆنینی سیانەیۆد. بە هەمان شێوە لە نێرەدا LH هانی گون دەدات بۆ دەردانی تێستیستێرۆن.",
        wizariNote: "لە وزاری ٢٠٢٣ خ١دا هێڵکاری تێستیستێرۆن (ل ١٠٥) بە پیتەکانی V, W, X, Y, Z هاتەوە — ڕێک هەمان پێکهاتەی شێوە 5-10یە!"
      },
      {
        num: 4, x: 256, y: 436,
        labelKu: "بەرزبوونەوەی خەستی هۆرمۆنەکانی ثایرۆید (+)",
        labelEn: "Elevated Thyroid Hormones (+)",
        desc: "هەنگاوی کۆتایی زنجیرەکەیە؛ کاتێک خەستی T3 و T4 لە خوێندا بەرزدەبێتەوە، زیندەچالاکی ڕێکدەخەن و خۆیان دەبنە هێمای وەستاندن.",
        wizariNote: "لە کاتی کەمی یۆددا، ثایرۆید ناتوانێت هۆرمۆن دروستبکات ← پەرچەپێدانەوەی نەرێنی ڕوونادات ← TSH بەردەوام دەردەدرێت ← گەورەبوون (Goiter)!"
      },
      {
        num: 5, x: 84, y: 316,
        labelKu: "دوو ئەڵقەی پەرچەپێدانەوەی نەرێنی (−)",
        labelEn: "Dual Negative Feedback Loops (−)",
        desc: "بەرزی خەستی هۆرمۆنەکانی ثایرۆید دوو ئەڵقەی وەستێنەر دەنێرێت: ئەڵقەی یەکەم بۆ پلی پێشەوە (وەستاندنی TSH) و ئەڵقەی دووەم بۆ ژێرلانک (وەستاندنی TRH).",
        wizariNote: "تەڵەی وزاری: بەرزی بەرهەمی کۆتایی دەبێتە هۆی کەمبوونەوەی هەردوو هۆرمۆنە هاندەرەکە (هەم TRH و هەم TSH)!"
      },
      {
        num: 6, x: 622, y: 166,
        labelKu: "گرافی پەرچەپێدانەوەی نەرێنی (یەکتربڕین)",
        labelEn: "Negative Feedback Curve (Reciprocal)",
        desc: "کاتێک خەستی ماددەی دووەمی (A) بەرزدەبێتەوە، خەستی هاندەرە ماددەی یەکەمی (B) دادەبەزێت و یەکتر دەبڕن؛ کاراترین و باوترین ڕێگەیە بۆ هاوسەنگی ناوەکی.",
        wizariNote: "ئەگەر پرسی «کام گرافە پارێزگاری لە جێگیری و هاوسەنگی ناوەکی دەکات؟» چەماوە یەکتربڕەکان هەڵبژێرە."
      },
      {
        num: 7, x: 696, y: 368,
        labelKu: "گرافی پەرچەپێدانەوەی ئەرێنی (بەرزبوونەوەی هاوکات)",
        labelEn: "Positive Feedback Curve (Runaway Surge)",
        desc: "هەردوو چەماوەی (A) و (B) پێکەوە بە خێرایی بەرزدەبنەوە چونکە بەرهەمی کۆتایی هەنگاوی یەکەم زیاتر وریادەکاتەوە — ڕێگایەکی کارا نییە بۆ کۆنترۆڵی خەستی هۆرمۆنەکان.",
        wizariNote: "تاکە نموونەی پەرچەپێدانەوەی ئەرێنی لە کتێبەکەدا: بەرزبوونەوەی ئیسترۆجین هانی دەردانی لەناکاوی LH دەدات پێش هێلکەدانان!"
      }
    ]
  },

  // =======================================================================
  // 5. diag-6-1 — Male Reproductive System, Testis Cutaway & Sperm Structure
  // =======================================================================
  {
    id: "diag-6-1",
    chapter: 6,
    figRef: "شێوە 6-1, 6-2, 6-3",
    title: "نێرە کۆئەندامی زاوزێ، بڕگەی گون و پێکهاتەی تۆوەخانە",
    subtitle: "Male Pelvic Sagittal Anatomy, Testis Seminiferous Cutaway & Mature Sperm",
    priority: "P0",
    testedIn: "٢٠١٣–٢٠٢٤ بە بەردەوامی (شێوە 6-1، 6-2، 6-3) • پێشبینیکراوی ٢٠٢٦–٢٠٢٧",
    examTip: "یاسای زێڕینی وزاری: تۆوەخانەکان هەرگیز بە ناو (تۆواوە چیکڵدانە، پڕۆستات، کۆپەر)دا تێناپەڕن! ڕێبازی تۆو: تۆوە بۆڕیچکە ← ئاڵۆزە ← لوولەی گوێزەرەوە ← میزەڕۆ (یەک دانە!). جیاوازی دوو شلە تفتەکە: پڕۆستات بۆ ترشەکانی مێیە؛ کۆپەر بۆ پاشماوەی ترشێتی میز لە میزەڕۆ!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="d61-panel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#111d34"/>
        <stop offset="100%" stop-color="#0b1222"/>
      </linearGradient>
      <linearGradient id="d61-pelvisSkin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#334155" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#1e293b" stop-opacity="0.55"/>
      </linearGradient>
      <linearGradient id="d61-bladder" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fbbf24"/>
        <stop offset="100%" stop-color="#b45309"/>
      </linearGradient>
      <linearGradient id="d61-prostate" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#c084fc"/>
        <stop offset="100%" stop-color="#6b21a8"/>
      </linearGradient>
      <linearGradient id="d61-testis" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fda4af"/>
        <stop offset="100%" stop-color="#be123c"/>
      </linearGradient>
      <linearGradient id="d61-epidid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="100%" stop-color="#ea580c"/>
      </linearGradient>
      <linearGradient id="d61-penis" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fb7185" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#9f1239" stop-opacity="0.72"/>
      </linearGradient>
      <linearGradient id="d61-spermMem" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="50%" stop-color="#0284c7"/>
        <stop offset="100%" stop-color="#22d3ee"/>
      </linearGradient>
      <marker id="d61-arrCyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#67e8f9"/>
      </marker>
    </defs>

    <!-- ============ LEFT PANEL: SAGITTAL MALE PELVIS (Fig 6-3) ============ -->
    <rect x="14" y="14" width="436" height="492" rx="16" fill="url(#d61-panel)" stroke="#334155" stroke-width="1.5"/>
    <rect x="14" y="14" width="436" height="32" rx="16" fill="#0e4a5c" opacity="0.82"/>
    <rect x="14" y="30" width="436" height="16" fill="#0e4a5c" opacity="0.82"/>

    <!-- Pelvic Body Silhouette -->
    <path d="M126,70 L422,70 L422,368 C394,378 368,386 336,386 L310,450 C294,486 218,494 202,452 L192,386 L154,398 C108,408 60,392 52,366 C46,346 86,320 134,292 L126,232 Z" fill="url(#d61-pelvisSkin)" stroke="#475569" stroke-width="1.3"/>

    <!-- Non-Reproductive Posterior Rectum -->
    <path d="M366,104 C382,164 388,248 378,342 L416,348 C424,254 418,166 404,104 Z" fill="#78350f" fill-opacity="0.55" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4,2"/>

    <!-- Pubic Bone Cross-Section (Anterior) -->
    <ellipse cx="164" cy="242" rx="18" ry="26" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2" transform="rotate(-18 164 242)"/>

    <!-- Urinary Bladder (Non-Reproductive — Amber) -->
    <path d="M188,168 C192,130 288,128 294,168 C298,200 268,224 242,226 C214,224 184,202 188,168 Z" fill="url(#d61-bladder)" fill-opacity="0.88" stroke="#fef08a" stroke-width="1.8"/>
    <path d="M262,132 L268,94" stroke="#fde047" stroke-width="4" opacity="0.65"/>

    <!-- Scrotum Pouch -->
    <path d="M210,368 C198,408 202,468 248,476 C294,480 304,424 294,376" fill="#475569" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.8"/>

    <!-- Testis inside Scrotum -->
    <ellipse cx="246" cy="426" rx="26" ry="34" fill="url(#d61-testis)" stroke="#fecdd3" stroke-width="1.8"/>
    <!-- Epididymis Hugging Back of Testis -->
    <path d="M250,390 C276,386 286,414 278,448 C276,456 268,454 268,444 C274,418 266,400 248,400 Z" fill="url(#d61-epidid)" stroke="#fef9c3" stroke-width="1.5"/>

    <!-- Penis Shaft + Glans -->
    <path d="M216,282 C164,296 102,324 68,350 C52,362 62,390 88,386 C132,376 184,354 236,336 Z" fill="url(#d61-penis)" stroke="#fda4af" stroke-width="1.8"/>

    <!-- Accessory Gland 1: Seminal Vesicle (Between Bladder & Rectum — OFF sperm path!) -->
    <path d="M312,216 C322,190 352,184 356,204 C360,224 334,242 310,236 Z" fill="#f97316" stroke="#fed7aa" stroke-width="1.8"/>

    <!-- Accessory Gland 2: Prostate Gland (Directly Below Bladder) -->
    <path d="M238,242 C244,226 296,226 302,248 C306,272 288,288 266,286 C244,284 232,264 238,242 Z" fill="url(#d61-prostate)" stroke="#f3e8ff" stroke-width="1.8"/>

    <!-- Accessory Gland 3: Cowper's Gland (Below Prostate) -->
    <circle cx="304" cy="306" r="10" fill="#10b981" stroke="#a7f3d0" stroke-width="1.8"/>
    <path d="M294,308 L266,308" stroke="#34d399" stroke-width="3"/>

    <!-- SPERM PATHWAY (Glowing Cyan Tube): Epididymis -> Vas Deferens -> Ejaculatory -> Urethra! -->
    <!-- Vas Deferens ascending anterior to pubic bone, looping OVER bladder, down behind bladder -->
    <path d="M272,390 C272,340 226,282 198,218 C172,158 196,112 246,114 C298,116 320,162 308,218 L280,256" fill="none" stroke="#22d3ee" stroke-width="5.5" stroke-linecap="round"/>
    <!-- Direction Flow Arrows along Vas Deferens -->
    <path d="M204,142 Q220,118 244,114" fill="none" stroke="#ffffff" stroke-width="1.8" marker-end="url(#d61-arrCyan)"/>
    <path d="M308,162 Q314,186 308,208" fill="none" stroke="#ffffff" stroke-width="1.8" marker-end="url(#d61-arrCyan)"/>

    <!-- Single Urethra from Bladder through Prostate & Penis -->
    <path d="M254,224 L264,264 C268,292 254,312 222,320 C174,332 114,352 72,368" fill="none" stroke="#38bdf8" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M196,328 L138,346" fill="none" stroke="#ffffff" stroke-width="1.8" marker-end="url(#d61-arrCyan)"/>
    <!-- Seminal Vesicle Duct joining ejaculatory duct -->
    <path d="M312,226 L282,254" stroke="#fdba74" stroke-width="3.2"/>


    <!-- ============ TOP-RIGHT PANEL: TESTIS CUTAWAY (Fig 6-1) ============ -->
    <rect x="466" y="14" width="320" height="278" rx="16" fill="url(#d61-panel)" stroke="#334155" stroke-width="1.5"/>
    <rect x="466" y="14" width="320" height="32" rx="16" fill="#7f1d1d" opacity="0.75"/>
    <rect x="466" y="30" width="320" height="16" fill="#7f1d1d" opacity="0.75"/>

    <!-- Testis Longitudinal Cutaway -->
    <ellipse cx="590" cy="176" rx="74" ry="96" fill="#881337" stroke="#fda4af" stroke-width="3.5"/>
    <ellipse cx="590" cy="176" rx="66" ry="88" fill="#4c0519" stroke="#fecdd3" stroke-width="1"/>
    <!-- Fibrous Lobule Septa -->
    <g stroke="#fda4af" stroke-width="1.4" opacity="0.65">
      <line x1="640" y1="176" x2="544" y2="112"/>
      <line x1="640" y1="176" x2="526" y2="152"/>
      <line x1="640" y1="176" x2="526" y2="196"/>
      <line x1="640" y1="176" x2="544" y2="238"/>
      <line x1="640" y1="176" x2="588" y2="262"/>
    </g>
    <!-- Densely Coiled Seminiferous Tubules Inside Each Lobule -->
    <g fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round">
      <path d="M562,108 C572,96 588,108 576,120 C590,126 604,110 618,124 C606,136 592,132 586,144"/>
      <path d="M538,142 C552,130 562,148 548,158 C564,162 578,146 596,158 C584,168 570,164 562,174"/>
      <path d="M534,180 C550,170 558,188 544,198 C562,204 580,186 596,198 C584,208 572,204 566,214"/>
      <path d="M554,224 C568,212 582,226 570,238 C586,244 602,224 614,236 C604,248 592,246 584,254"/>
    </g>
    <!-- Coiled Epididymis Crescent Wrapping Right & Top of Testis -->
    <path d="M624,84 C664,72 708,104 712,164 C716,220 688,266 654,264 C638,262 634,244 646,238 C668,236 680,204 676,164 C672,126 648,106 626,112 Z" fill="url(#d61-epidid)" stroke="#fef9c3" stroke-width="2"/>
    <!-- Internal Coils inside Epididymis -->
    <path d="M652,96 Q674,108 666,122 Q688,134 678,150 Q700,164 686,182 Q700,198 682,216 Q690,234 666,248" fill="none" stroke="#7c2d12" stroke-width="2.2" opacity="0.65"/>
    <!-- Ascending Vas Deferens from Tail of Epididymis -->
    <path d="M686,256 C726,252 740,210 740,152 L740,64" fill="none" stroke="#22d3ee" stroke-width="7" stroke-linecap="round"/>
    <path d="M740,118 L740,76" stroke="#ffffff" stroke-width="2" marker-end="url(#d61-arrCyan)"/>


    <!-- ============ BOTTOM-RIGHT PANEL: MATURE SPERM STRUCTURE (Fig 6-2) ============ -->
    <rect x="466" y="308" width="320" height="198" rx="16" fill="url(#d61-panel)" stroke="#334155" stroke-width="1.5"/>
    <rect x="466" y="308" width="320" height="32" rx="16" fill="#1e3a5f" opacity="0.82"/>
    <rect x="466" y="324" width="320" height="16" fill="#1e3a5f" opacity="0.82"/>

    <!-- Sperm Outer Plasma Membrane (Head + Midpiece + Whipping Flagellum Tail) -->
    <!-- Head Outer Membrane -->
    <path d="M488,412 C488,386 534,380 564,394 C570,398 574,402 578,403 L642,403 L642,421 L578,421 C574,422 570,426 564,430 C534,444 488,438 488,412 Z" fill="url(#d61-spermMem)" fill-opacity="0.32" stroke="#7dd3fc" stroke-width="2.2"/>
    <!-- Acrosome Enzyme Cap at Anterior Tip of Head -->
    <path d="M490,412 C490,396 508,388 524,389 C516,398 514,426 524,435 C508,436 490,428 490,412 Z" fill="#a3e635" stroke="#ecfccb" stroke-width="1.5"/>
    <!-- Haploid Nucleus (1n = 23 Chromosomes) inside Head -->
    <ellipse cx="542" cy="412" rx="22" ry="15" fill="#7c3aed" stroke="#e9d5ff" stroke-width="1.8"/>
    <path d="M530,408 Q542,402 554,410 M532,417 Q544,422 552,414" fill="none" stroke="#c4b5fd" stroke-width="1.5" opacity="0.8"/>

    <!-- Midpiece Spiral Mitochondria -->
    <g fill="#f97316" stroke="#fed7aa" stroke-width="1.2">
      <rect x="578" y="401" width="9" height="22" rx="4.5"/>
      <rect x="590" y="401" width="9" height="22" rx="4.5"/>
      <rect x="602" y="401" width="9" height="22" rx="4.5"/>
      <rect x="614" y="401" width="9" height="22" rx="4.5"/>
      <rect x="626" y="401" width="9" height="22" rx="4.5"/>
    </g>
    <!-- Central Flagellum Microtubule Core + Sinuous Tail -->
    <path d="M636,412 C664,394 684,432 712,410 C734,392 754,426 774,406" fill="none" stroke="#38bdf8" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M636,412 C664,394 684,432 712,410 C734,392 754,426 774,406" fill="none" stroke="#e0f2fe" stroke-width="1.6" stroke-linecap="round"/>
    <!-- Bracket Guides beneath Sperm Regions -->
    <g stroke="#64748b" stroke-width="1.2">
      <path d="M490,450 L490,458 L566,458 L566,450" fill="none"/>
      <path d="M576,450 L576,458 L636,458 L636,450" fill="none"/>
      <path d="M644,450 L644,458 L772,458 L772,450" fill="none"/>
    </g>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="232" y="34" text-anchor="middle" fill="#bae6fd" font-size="12.5">بڕگەی تەنیشتی نێرە کۆئەندامی زاوزێ (شێوە 6-3)</text>
      <text x="626" y="34" text-anchor="middle" fill="#fecdd3" font-size="12">بڕگەی گون و ئاڵۆزە (شێوە 6-1)</text>
      <text x="626" y="328" text-anchor="middle" fill="#bae6fd" font-size="12">پێکهاتەی تۆوەخانەی پێگەیشتوو (شێوە 6-2)</text>

      <text x="242" y="182" text-anchor="middle" fill="#451a03" font-size="10.5">میزڵدان</text>
      <text x="396" y="236" text-anchor="middle" fill="#fed7aa" font-size="10" transform="rotate(-90 396 236)">ڕێکە</text>
      <text x="164" y="246" text-anchor="middle" fill="#0f172a" font-size="8.5">ئێسک</text>
      <text x="246" y="492" text-anchor="middle" fill="#7dd3fc" font-size="9.5" direction="ltr">34°C – 35°C</text>

      <text x="528" y="476" text-anchor="middle" fill="#c4b5fd" font-size="10.5">سەر (ئەنزیم + ناووک)</text>
      <text x="606" y="476" text-anchor="middle" fill="#fdba74" font-size="10">ناوەندە پارچە</text>
      <text x="708" y="476" text-anchor="middle" fill="#7dd3fc" font-size="10.5">کلک (قامچی)</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 244, y: 114,
        labelKu: "لوولەی گوێزەرەوە (Vas deferens)",
        labelEn: "Vas Deferens",
        desc: "دوو جۆگەن (یەکێک بۆ هەر گونێک)؛ لە ئاڵۆزەوە دەچنە ناو سکەکەلێن و بە دەوری میزڵداندا پێچدەخۆن و تۆوەکان بە گرژبوونی لووسەماسولکە دەگوازنەوە بۆ میزەڕۆ.",
        wizariNote: "ئاڵۆزە و لوولەی گوێزەرەوە پێکەوە پێیان دەوترێت «جۆگەکانی ناوەوەی زاوزێی نێرە»."
      },
      {
        num: 2, x: 336, y: 210,
        labelKu: "تۆواوە چیکڵدانە (Seminal Vesicle)",
        labelEn: "Seminal Vesicle (×2)",
        desc: "دوو ڕژێنی جۆگەداری پاشکۆن دەکەونە نێوان میزڵدان و ڕێکە؛ شلەیەک دەردەدەن پڕە لە شەکرەکان وەک سەرچاوەی وزە بۆ تۆوەخانەکان.",
        wizariNote: "تەڵەی وزاری: تۆوەکان بە ناو تۆواوە چیکڵدانەدا تێناپەڕن، بەڵام سەرەتا تێکەڵ بە شلەی ئەم ڕژێنە دەبن!"
      },
      {
        num: 3, x: 270, y: 256,
        labelKu: "ڕژێنی پڕۆستات (Prostate Gland)",
        labelEn: "Prostate Gland (×1)",
        desc: "یەک ڕژێنی جۆگەدارە ڕاستەوخۆ دەکەوێتە ژێر میزڵدانەوە؛ شلەیەکی تفت دەردەدات بۆ هاوتاکردنی ترشەکانی مێیە کۆئەندامی زاوزێ.",
        wizariNote: "تەڵە: پڕۆستات تەنها یەک دانەیە و شلە تفتەکەی لە «مێیە کۆئەندامی زاوزێ»دا کاردەکات!"
      },
      {
        num: 4, x: 304, y: 306,
        labelKu: "دوو ڕژێنی کۆپەر (Cowper's Glands)",
        labelEn: "Cowper's / Bulbourethral Glands (×2)",
        desc: "دوو ڕژێنی جۆگەدارن لە خوار پڕۆستات؛ شلەیەکی تفت دەردەدەن بۆ هاوتاکردنی پاشماوەی ترشێتی میز لە میزەڕۆدا پێش دەرچوونی تۆواو.",
        wizariNote: "جیاوازی کۆپەر و پڕۆستات: هەردووکیان شلەی تفتن، بەڵام کۆپەر بۆ ترشی میز لە میزەڕۆی نێرەیە!"
      },
      {
        num: 5, x: 132, y: 344,
        labelKu: "میزەڕۆ و چووک (Urethra & Penis)",
        labelEn: "Urethra (Single) & Penis",
        desc: "یەک میزەڕۆ بە چووکدا دەڕوات و ڕێڕەوی هاوبەشی دەرکردنی میز و تۆواوە (بەڵام نەک لە هەمان کاتدا!). لە یەک ڕشتندا 3–4 mL تۆواو (300–400 ملیۆن تۆو) دەردەچێت.",
        wizariNote: "تەڵەی ٢٠١٨ خ٢ و ٢٠٢٤: نێرە تەنها «یەک» میزەڕۆی هەیە و بەشێکە لە کۆئەندامی زاوزێ (بە پێچەوانەی مێیە کە میزەڕۆ بەشێک نییە!)."
      },
      {
        num: 6, x: 246, y: 428,
        labelKu: "گون و توورەکەی گون (Testis & Scrotum)",
        labelEn: "Testis & Scrotum (34–35°C)",
        desc: "دوو گون (درێژی 4 cm، تیرە 2.5 cm) لە ناو توورەکەی گوندان کە پلەی گەرمییەکەی 2–3°C کەمترە لە ناوسک (واتە 34–35°C) بۆ دروستبوونی سروشتی تۆو.",
        wizariNote: "وزاری ٢٠٢٤ خ١: هەردوو گون پێش لەدایکبوون لە ناو «سکەکەلێن» دروستدەبن (نەک حەوزەکەلێن!)؛ جلی تەسک پلەی گەرمی بەرزدەکاتەوە و ژمارەی تۆو کەمدەکات."
      },
      {
        num: 7, x: 586, y: 174,
        labelKu: "تۆوە بۆڕیچکەکان (Seminiferous Tubules)",
        labelEn: "Seminiferous Tubules (~500 m total)",
        desc: "لە هەر گونێکدا ~250 ژوور هەن پڕ لە تۆوە بۆڕیچکەی پێچخواردوو (کۆی هەردوو گون ~500 مەتر). لە دیواریاندا بە کەمەدابەشبوون تۆو دروستدەبێت (FSH + تێستیستێرۆن).",
        wizariNote: "تەڵەی گەورە: دیواری تۆوە بۆڕیچکەکان ← دروستکردنی تۆو؛ خانەکانی «نێوان» تۆوە بۆڕیچکەکان ← وەرگری LHیان هەیە و تێستیستێرۆن دەردەدەن!"
      },
      {
        num: 8, x: 688, y: 152,
        labelKu: "ئاڵۆزە / بوربوخ (Epididymis)",
        labelEn: "Epididymis (Storage & Maturation)",
        desc: "بۆڕییەکی درێژی پێچخواردووە بە گونەوە بەستراوە (بەشێک نییە لە گون!)؛ شوێنی کۆکردنەوە و پێگەیشتنی تۆوەکانە تا کلکیان تەواو دەبێت و توانای جووڵە پەیدادەکەن.",
        wizariNote: "تۆوی دەرچوو لە ئاڵۆزە هەردوو دابەشبوونی کەمەدابەشبوونی تەواو کردووە (جیاواز لە هێلکەی دەرچوو لە هێلکەدان!)."
      },
      {
        num: 9, x: 534, y: 412,
        labelKu: "سەری تۆوەخانە (ئەنزیمەکان و ناووک)",
        labelEn: "Sperm Head (Acrosome Enzymes & 1n Nucleus)",
        desc: "لە لووتکەیدا ئەنزیمی هەرسکەر هەیە بۆ سمینی چینە پارێزەرەکانی دەوری هێلکە، و ناووکەکەی 23 کرۆمۆسۆم (1n)ی تێدایە؛ سایتۆپلازمی زۆر کەمە بۆ خێرایی مەلەکردن.",
        wizariNote: "پێداچوونەوەی بەند پ٨: کام بەشەی تۆوەخانە ئەنزیمەکانی سمینی هێلکەی تێدایە؟ وەڵام: سەر."
      },
      {
        num: 10, x: 616, y: 412,
        labelKu: "ناوەندە پارچە (مایتۆکۆندریا) و کلک (قامچی)",
        labelEn: "Midpiece (Mitochondria) & Flagellum Tail",
        desc: "ناوەندە پارچە پڕە لە مایتۆکۆندریا بۆ دابینکردنی وزەی جووڵە؛ کلک یەک قامچی بەهێزە بۆ پاڵنان و جووڵاندنی تۆوەخانە.",
        wizariNote: "تەڵەی پیتێن: لە کاتی پیتێندا «ناووک و ناوەندە پارچە» دەچنە ناو هێلکە، بەڵام «کلک» لە دەرەوەی هێلکە جێدەمێنێت!"
      }
    ]
  },

  // =======================================================================
  // 6. diag-6-2 — Female Anatomy (Anterior & Sagittal) + 28-Day Cycle Chart
  // =======================================================================
  {
    id: "diag-6-2",
    chapter: 6,
    figRef: "شێوە 6-4, 6-5, 6-7",
    title: "مێیە کۆئەندامی زاوزێ و گرافی سووڕی ٢٨ ڕۆژەی هێلکەدان و مانگانە",
    subtitle: "Female Anatomy (Anterior & Sagittal) + Synchronized 28-Day Ovarian & Menstrual Cycles",
    priority: "P0",
    testedIn: "٢٠١٢–٢٠٢٤ (شێوە 6-4، 6-5، 6-7؛ ٢٠٢٤ خ١ و خ٢) • پێشبینیکراوی ٢٠٢٦–٢٠٢٧",
    examTip: "دوو تەڵەی هەرە بەناوبانگی وزاری: (١) لە شێوە 6-5دا میزڵدان، میزەڕۆ و ڕێکە بەشێک نین لە مێیە کۆئەندامی زاوزێ! (٢) لە گرافی ٢٨ ڕۆژەدا: پێش ڕۆژی ١٤ بەرزی ئیسترۆجین ← پەرچەپێدانەوەی ئەرێنی ← لووتکەی LH ← هێلکەدانان. دوای ڕۆژی ١٤ (تەنی زەرد) بەرزی پرۆجیسترۆن و ئیسترۆجین ← پەرچەپێدانەوەی نەرێنی ← نزمبوونەوەی FSH و LH!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="d62-panel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#131c33"/>
        <stop offset="100%" stop-color="#0b1222"/>
      </linearGradient>
      <linearGradient id="d62-uterus" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f43f5e"/>
        <stop offset="100%" stop-color="#9f1239"/>
      </linearGradient>
      <linearGradient id="d62-ovary" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="100%" stop-color="#d97706"/>
      </linearGradient>
      <linearGradient id="d62-endoGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fb7185"/>
        <stop offset="100%" stop-color="#881337"/>
      </linearGradient>
      <linearGradient id="d62-bladder" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fbbf24"/>
        <stop offset="100%" stop-color="#b45309"/>
      </linearGradient>
    </defs>

    <!-- ============ LEFT PANEL: ANTERIOR + SAGITTAL FEMALE ANATOMY (Fig 6-4 & 6-5) ============ -->
    <rect x="14" y="14" width="336" height="492" rx="16" fill="url(#d62-panel)" stroke="#334155" stroke-width="1.5"/>
    <rect x="14" y="14" width="336" height="30" rx="16" fill="#831843" opacity="0.82"/>
    <rect x="14" y="30" width="336" height="14" fill="#831843" opacity="0.82"/>

    <!-- TOP SUB-VIEW: ANTERIOR VIEW (Fig 6-4) -->
    <!-- Left & Right Fallopian Tubes with Fringed Fimbriae -->
    <path d="M144,96 C112,78 72,84 62,118 C58,128 66,136 74,132" fill="none" stroke="#fb7185" stroke-width="11" stroke-linecap="round"/>
    <path d="M220,96 C252,78 292,84 302,118 C306,128 298,136 290,132" fill="none" stroke="#fb7185" stroke-width="11" stroke-linecap="round"/>
    <!-- Fimbriae Fingers -->
    <path d="M62,126 L56,140 M68,128 L66,144 M74,130 L76,142 M302,126 L308,140 M296,128 L298,144 M290,130 L288,142" stroke="#fda4af" stroke-width="2.6" stroke-linecap="round"/>

    <!-- Two Almond-Shaped Ovaries -->
    <ellipse cx="94" cy="148" rx="22" ry="13" fill="url(#d62-ovary)" stroke="#fef9c3" stroke-width="1.6" transform="rotate(-14 94 148)"/>
    <ellipse cx="270" cy="148" rx="22" ry="13" fill="url(#d62-ovary)" stroke="#fef9c3" stroke-width="1.6" transform="rotate(14 270 148)"/>
    <circle cx="88" cy="146" r="3" fill="#fff"/><circle cx="98" cy="150" r="4" fill="#f59e0b"/>
    <circle cx="266" cy="148" r="3.5" fill="#fff"/><circle cx="276" cy="146" r="4" fill="#f59e0b"/>

    <!-- Muscular Pear-Shaped Uterus + Endometrial Cavity + Cervix + Vagina -->
    <path d="M138,84 C152,66 212,66 226,84 C236,104 220,148 202,172 L202,196 L208,236 L156,236 L162,196 L162,172 C144,148 128,104 138,84 Z" fill="url(#d62-uterus)" stroke="#fecdd3" stroke-width="1.8"/>
    <!-- Inner Uterine Cavity -->
    <path d="M156,96 C168,88 196,88 208,96 C206,120 192,152 182,168 C172,152 158,120 156,96 Z" fill="#4c0519" stroke="#fda4af" stroke-width="1.3"/>
    <!-- Cervical Canal & Sphincter Ring -->
    <path d="M178,168 L186,168 L188,234 L176,234 Z" fill="#4c0519"/>
    <ellipse cx="182" cy="186" rx="18" ry="6" fill="none" stroke="#fde047" stroke-width="1.6" stroke-dasharray="3,2"/>

    <!-- Divider between Anterior & Sagittal -->
    <line x1="28" y1="252" x2="336" y2="252" stroke="#334155" stroke-width="1.4" stroke-dasharray="5,4"/>

    <!-- BOTTOM SUB-VIEW: SAGITTAL PELVIS (Fig 6-5 — Wizari Trap Map!) -->
    <!-- Pelvis Contour -->
    <rect x="54" y="280" width="260" height="204" rx="10" fill="#1e293b" fill-opacity="0.35"/>
    <!-- Posterior Non-Reproductive Rectum -->
    <path d="M250,294 C264,344 266,412 246,482 L286,482 C300,414 298,346 286,294 Z" fill="#78350f" fill-opacity="0.58" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4,2"/>
    <!-- Anterior Pubic Bone -->
    <ellipse cx="76" cy="404" rx="14" ry="20" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.8" transform="rotate(-15 76 404)"/>
    <!-- Non-Reproductive Bladder + Separate Anterior Urethra (AMBER!) -->
    <path d="M92,382 C94,354 146,356 152,384 C154,404 134,414 114,412 C98,410 90,398 92,382 Z" fill="url(#d62-bladder)" fill-opacity="0.9" stroke="#fef08a" stroke-width="1.7"/>
    <path d="M114,412 C110,432 108,456 112,480" fill="none" stroke="#fbbf24" stroke-width="6" stroke-linecap="round"/>

    <!-- Anteverted Uterus + Fallopian Tube + Ovary -->
    <path d="M140,322 C164,306 206,316 206,348 C206,374 196,388 188,400 L166,396 C164,378 134,364 132,344 C131,334 134,326 140,322 Z" fill="url(#d62-uterus)" stroke="#fecdd3" stroke-width="1.8"/>
    <path d="M190,324 C210,302 234,308 232,330" fill="none" stroke="#fb7185" stroke-width="6.5" stroke-linecap="round"/>
    <ellipse cx="222" cy="340" rx="13" ry="9" fill="url(#d62-ovary)" stroke="#fef9c3" stroke-width="1.4"/>
    <!-- Vagina (Posterior to Urethra, Anterior to Rectum!) -->
    <path d="M168,396 L190,400 L176,482 L152,482 Z" fill="#be123c" stroke="#fda4af" stroke-width="1.7"/>


    <!-- ============ RIGHT PANEL: SYNCHRONIZED 28-DAY CHART (Fig 6-7) ============ -->
    <rect x="364" y="14" width="422" height="492" rx="16" fill="url(#d62-panel)" stroke="#334155" stroke-width="1.5"/>
    <rect x="364" y="14" width="422" height="30" rx="16" fill="#0e4a5c" opacity="0.85"/>
    <rect x="364" y="30" width="422" height="14" fill="#0e4a5c" opacity="0.85"/>

    <!-- Phase Banner Strip -->
    <rect x="406" y="50" width="178" height="22" rx="6" fill="#0284c7" opacity="0.28" stroke="#38bdf8" stroke-width="1"/>
    <rect x="588" y="50" width="178" height="22" rx="6" fill="#d97706" opacity="0.28" stroke="#fbbf24" stroke-width="1"/>

    <!-- Vertical Day Gridlines (Days 0=406, 7=496, 14=586, 21=676, 28=766) -->
    <g stroke="#334155" stroke-width="1" stroke-dasharray="3,3">
      <line x1="406" y1="76" x2="406" y2="474"/>
      <line x1="496" y1="76" x2="496" y2="474"/>
      <line x1="676" y1="76" x2="676" y2="474"/>
      <line x1="766" y1="76" x2="766" y2="474"/>
    </g>
    <!-- Glowing Day 14 Ovulation Marker Line -->
    <line x1="586" y1="74" x2="586" y2="474" stroke="#facc15" stroke-width="2" stroke-dasharray="6,3"/>

    <!-- TRACK 1: HORMONE CONCENTRATIONS (y:78..244) -->
    <rect x="406" y="78" width="360" height="166" fill="#0f172a" opacity="0.55" stroke="#1e293b" stroke-width="1"/>

    <!-- FSH Curve (Yellow — small peak at Day 14) -->
    <path d="M406,204 C432,190 462,188 496,204 C534,218 564,202 576,172 L586,142 L598,186 C618,218 666,222 716,220 C742,218 756,210 766,204" fill="none" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>

    <!-- LH Curve (Red — towering spike at Day 14!) -->
    <path d="M406,222 C464,220 536,220 562,212 C574,196 580,124 586,86 C592,124 598,196 610,214 C644,224 714,224 766,222" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>

    <!-- Estrogen Curve (Magenta-Lavender — rises to pre-ovulatory peak Day 12.5 + 2nd luteal dome) -->
    <path d="M406,226 C444,224 476,222 504,206 C534,186 556,136 570,134 C582,134 594,188 612,192 C636,196 654,162 680,162 C706,162 732,186 766,224" fill="none" stroke="#e879f9" stroke-width="3" stroke-linecap="round"/>

    <!-- Progesterone Curve (Emerald Green — flat Follicular, tall broad dome in Luteal!) -->
    <path d="M406,236 L574,236 C594,234 612,192 634,154 C654,120 684,114 708,136 C734,160 750,206 766,234" fill="none" stroke="#22c55e" stroke-width="3.2" stroke-linecap="round"/>

    <!-- TRACK 2: OVARIAN CYCLE (y:258..348) -->
    <rect x="406" y="258" width="360" height="90" fill="#0f172a" opacity="0.55" stroke="#1e293b" stroke-width="1"/>
    <!-- Growing Follicles (Days 2, 6, 11) -->
    <g>
      <circle cx="436" cy="304" r="11" fill="#fde68a" stroke="#f59e0b" stroke-width="1.5"/><circle cx="436" cy="304" r="4" fill="#be123c"/>
      <circle cx="486" cy="304" r="16" fill="#fde68a" stroke="#f59e0b" stroke-width="1.6"/><circle cx="484" cy="304" r="6" fill="#be123c"/><circle cx="493" cy="304" r="4" fill="#38bdf8" opacity="0.6"/>
      <circle cx="540" cy="304" r="22" fill="#fde68a" stroke="#f59e0b" stroke-width="1.8"/><circle cx="534" cy="300" r="7" fill="#be123c"/><ellipse cx="548" cy="306" rx="9" ry="12" fill="#38bdf8" opacity="0.5"/>
    </g>
    <!-- Day 14: OVULATION Burst -->
    <g transform="translate(586,304)">
      <path d="M-16,-18 C-24,-6 -24,14 -10,20 C4,26 18,16 18,0 L6,-4 L14,-16 C4,-24 -8,-22 -16,-18 Z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.6"/>
      <circle cx="14" cy="-22" r="7.5" fill="#fb7185" stroke="#ffffff" stroke-width="1.8"/>
      <circle cx="14" cy="-22" r="3" fill="#fef08a"/>
    </g>
    <!-- Days 18–22: Mature Golden Corpus Luteum -->
    <g transform="translate(668,304)">
      <path d="M-22,-10 C-26,-24 -4,-28 6,-18 C20,-26 30,-6 20,6 C26,20 4,28 -8,18 C-22,22 -30,2 -22,-10 Z" fill="#facc15" stroke="#fef9c3" stroke-width="1.8"/>
      <circle cx="0" cy="0" r="8" fill="#ea580c" opacity="0.5"/>
    </g>
    <!-- Day 26: Degenerating Corpus Luteum -->
    <path d="M732,298 C736,288 750,290 752,300 C756,310 744,318 736,314 C728,312 728,304 732,298 Z" fill="#94a3b8" stroke="#cbd5e1" stroke-width="1.4" opacity="0.75"/>

    <!-- TRACK 3: MENSTRUAL CYCLE / ENDOMETRIAL THICKNESS (y:362..474) -->
    <rect x="406" y="362" width="360" height="112" fill="#0f172a" opacity="0.55" stroke="#1e293b" stroke-width="1"/>
    <!-- Endometrial Lining Wave -->
    <path d="M406,412 C424,424 448,448 484,452 C518,446 550,420 586,404 C628,386 678,376 726,380 C746,382 758,394 766,408 L766,472 L406,472 Z" fill="url(#d62-endoGrad)" stroke="#fda4af" stroke-width="2"/>
    <!-- Menstruation Shedding Droplets (Days 0–6) -->
    <g fill="#ef4444" opacity="0.9">
      <circle cx="422" cy="400" r="3.5"/><circle cx="436" cy="414" r="3"/><circle cx="450" cy="426" r="3.5"/>
      <circle cx="464" cy="436" r="2.8"/><circle cx="430" cy="428" r="2.5"/><circle cx="444" cy="404" r="2.5"/>
    </g>
    <!-- Spiral Blood Vessels in Thick Secretory Endometrium (Days 14–26) -->
    <g fill="none" stroke="#fef08a" stroke-width="1.4" opacity="0.65">
      <path d="M614,470 Q608,448 616,434 Q622,420 614,406"/>
      <path d="M652,470 Q646,446 654,428 Q660,410 652,392"/>
      <path d="M690,470 Q684,444 692,426 Q698,408 690,390"/>
      <path d="M728,470 Q722,446 730,430 Q736,414 728,396"/>
    </g>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="182" y="33" text-anchor="middle" fill="#fce7f3" font-size="12">مێیە کۆئەندامی زاوزێ (شێوە 6-4 &amp; 6-5)</text>
      <text x="575" y="33" text-anchor="middle" fill="#bae6fd" font-size="12">گرافی هاوکاتی ٢٨ ڕۆژە (شێوە 6-7)</text>
      <text x="304" y="274" text-anchor="end" fill="#fda4af" font-size="9.5">بڕگەی تەنیشتی (6-5)</text>
      <text x="122" y="388" text-anchor="middle" fill="#451a03" font-size="9">میزڵدان</text>
      <text x="272" y="392" text-anchor="middle" fill="#fed7aa" font-size="9.5" transform="rotate(-90 272 392)">ڕێکە</text>
      <text x="166" y="458" text-anchor="middle" fill="#ffe4e6" font-size="9">زێ</text>
      <text x="98" y="458" text-anchor="middle" fill="#fde047" font-size="8.5">میزەڕۆ</text>

      <!-- Phase Headers -->
      <text x="495" y="65" text-anchor="middle" fill="#7dd3fc" font-size="10.5">قۆناغی چیکڵدانە (١–١٤)</text>
      <text x="677" y="65" text-anchor="middle" fill="#fde68a" font-size="10.5">قۆناغی تەنی زەرد (١٤–٢٨)</text>

      <!-- Hormone Curve Legend -->
      <text x="424" y="96" text-anchor="start" fill="#f87171" font-size="9.5" direction="ltr">● LH</text>
      <text x="466" y="96" text-anchor="start" fill="#facc15" font-size="9.5" direction="ltr">● FSH</text>
      <text x="424" y="112" text-anchor="start" fill="#e879f9" font-size="9.5">● ئیسترۆجین</text>
      <text x="492" y="112" text-anchor="start" fill="#4ade80" font-size="9.5">● پرۆجیسترۆن</text>

      <!-- Track Vertical Titles -->
      <text x="386" y="160" text-anchor="middle" fill="#cbd5e1" font-size="9.5" transform="rotate(-90 386 160)">هۆرمۆنەکان</text>
      <text x="386" y="304" text-anchor="middle" fill="#fde68a" font-size="9.5" transform="rotate(-90 386 304)">هێلکەدان</text>
      <text x="386" y="418" text-anchor="middle" fill="#fda4af" font-size="9.5" transform="rotate(-90 386 418)">ناوپۆش</text>

      <!-- Day Ticks -->
      <text x="406" y="492" text-anchor="middle" fill="#e2e8f0" font-size="11" direction="ltr">0</text>
      <text x="496" y="492" text-anchor="middle" fill="#e2e8f0" font-size="11" direction="ltr">7</text>
      <text x="586" y="492" text-anchor="middle" fill="#facc15" font-size="11.5" direction="ltr">14</text>
      <text x="676" y="492" text-anchor="middle" fill="#e2e8f0" font-size="11" direction="ltr">21</text>
      <text x="766" y="492" text-anchor="middle" fill="#e2e8f0" font-size="11" direction="ltr">28</text>
      <text x="452" y="388" text-anchor="middle" fill="#fca5a5" font-size="9.5">کەوتنەسەرخوێن</text>
      <text x="674" y="340" text-anchor="middle" fill="#fde047" font-size="9.5">تەنی زەرد</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 94, y: 148,
        labelKu: "هێلکەدان (Ovary)",
        labelEn: "Ovary (Almond-shaped)",
        desc: "دوو ئەندامی شێوە بادەمین (درێژی 3.5 cm، تیرە 2 cm)؛ هێلکەکان لە نزیک ڕووی هێلکەدان پێدەگەن، هەروەها کوێرە ڕژێنن و ئیسترۆجین و پرۆجیسترۆن دەردەدەن.",
        wizariNote: "لە لەدایکبووندا مێیە زیاتر لە 400,000 هێلکەی پێنەگەیشتووی هەیە (لە ئامادەیی یەکەمدا وەستاون)، تەنها 300–400یان پێدەگەن (<1%)."
      },
      {
        num: 2, x: 104, y: 92,
        labelKu: "جۆگەی فالوپ (Fallopian Tube)",
        labelEn: "Fallopian Tube (Oviduct)",
        desc: "بە جووڵەی کوڵکەکان هێلکە ڕادەکێشێت و بە گرژبوونی لووسەماسولکە بەرەو منداڵدانی دەگوازێتەوە؛ شوێنی پیتێن، دابەشبوونی دووەمی هێلکە، شەقبوون و مۆریۆلایە!",
        wizariNote: "هێلکە نەبزێوە (قامچی نییە) و تەنها ~24 کاتژمێر لە جۆگەی فالوپدا بە زیندوویی دەمێنێتەوە."
      },
      {
        num: 3, x: 182, y: 122,
        labelKu: "منداڵدان (Uterus)",
        labelEn: "Uterus (Endometrium & Muscular Wall)",
        desc: "ئەندامێکی ماسولکەیی کلۆرە بە قەبارەی مشتەکۆڵەیەکی بچووک؛ شوێنی چەقینی بلاستۆچیکڵدانە و گەشە و پەرەسەندنی کۆرپەلەیە.",
        wizariNote: "لە کاتی منداڵبووندا لووسەماسولکەکانی منداڵدان گرژدەبن (بەهۆی ئیسترۆجین + پرۆستاگلاندین + ئۆکسیتۆسین)، بەڵام ملی منداڵدان و زێ خاودەبنەوە!"
      },
      {
        num: 4, x: 182, y: 186,
        labelKu: "ملی منداڵدان و زێ (Cervix & Vagina)",
        labelEn: "Cervix (Sphincter) & Vagina",
        desc: "ملی منداڵدان دەروازەی خوارەوەی منداڵدانە و ماسولکەی گوشێنەری تێدایە؛ زێ بۆڕییەکی ماسولکەییە بۆ وەرگرتنی تۆو و جۆگەی منداڵبوون.",
        wizariNote: "ملی منداڵدان بە «زێ»ـەوە بەستراوە و لە کاتی منداڵبووندا خاودەبێتەوە و زۆر فراوان دەبێت."
      },
      {
        num: 5, x: 118, y: 386,
        labelKu: "میزڵدان، میزەڕۆ و ڕێکە (تەڵەی شێوە 6-5!)",
        labelEn: "Non-Reproductive Landmarks (Bladder, Urethra, Rectum)",
        desc: "لە بڕگەی تەنیشتیی مێیەدا میزڵدان و میزەڕۆ (لە پێش زێ) و ڕێکە (لە پشت زێ) دیارن — هیچیان بەشێک نین لە مێیە کۆئەندامی زاوزێ!",
        wizariNote: "تەڵەی ٢٠٢٤ خ١ و خ٢: لە نێرەدا میزەڕۆ بەشێکە لە کۆئەندامی زاوزێ، بەڵام لە مێیەدا میزەڕۆ بەشێک نییە لە کۆئەندامی زاوزێ!"
      },
      {
        num: 6, x: 586, y: 98,
        labelKu: "لووتکەی LH و پەرچەپێدانەوەی ئەرێنی (ڕۆژی ١٤)",
        labelEn: "LH Surge & Positive Feedback (Day 14)",
        desc: "لە کۆتایی قۆناغی چیکڵدانەدا، بەرزی ئیسترۆجین بە پەرچەپێدانەوەی ئەرێنی هانی دەردانی لەناکاوی LH دەدات کە دەبێتە هۆی تەقینی چیکڵدانە (هێلکەدانان).",
        wizariNote: "تەڵەی گرافی وزاری: کام هۆرمۆنە لووتکەیەکی زۆر بەرز لە ڕۆژی ١٤ دروستدەکات؟ وەڵام: LH (هۆرمۆنی هاندەری تەنی زەرد)."
      },
      {
        num: 7, x: 678, y: 124,
        labelKu: "بەرزبوونەوەی پرۆجیسترۆن و پەرچەپێدانەوەی نەرێنی",
        labelEn: "Progesterone Peak & Negative Feedback (Luteal)",
        desc: "تەنی زەرد بڕێکی زۆر پرۆجیسترۆن و ئیسترۆجین دەردەدات ← بە پەرچەپێدانەوەی نەرێنی ژێرمێشکە ڕژێن دەوەستێنێت لە دەردانی FSH و LH.",
        wizariNote: "پرۆجیسترۆن هانی گەشەی لوولەکانی خوێن و کۆکردنەوەی شلە و خۆراک دەدات لە ناوپۆشدا (بەڵام ئیسترۆجین لە ڕۆژانی 8–13 هانی دەزووە دابەشبوون دەدات!)."
      },
      {
        num: 8, x: 586, y: 302,
        labelKu: "هێلکەدانان و دروستبوونی تەنی زەرد",
        labelEn: "Ovulation → Corpus Luteum",
        desc: "لە نیوەی سووڕەکەدا (ڕۆژی ١٤) چیکڵدانە دەتەقێت و هێلکەی 1n (دابەشبوونی یەکەم تەواوبوو) دەردەپەڕێت؛ پاشماوەی چیکڵدانەکە دەبێتە تەنی زەرد (کوێرە ڕژێنی کاتی).",
        wizariNote: "وزاری ٢٠١٩ بەرایی: لە چ قۆناغێکی سووڕی هێلکەداندا پیتێن و شەقبوون و چەقین ڕوودەدەن؟ وەڵام: قۆناغی تەنی زەرد!"
      },
      {
        num: 9, x: 454, y: 432,
        labelKu: "کەوتنەسەرخوێن (٥–٧ ڕۆژ) و گۆڕانی ناوپۆش",
        labelEn: "Menstruation (Days 1–7) & Endometrial Lining",
        desc: "ئەگەر پیتێن ڕوونەدات، تەنی زەرد دەوەستێت ← نەبوونی ئیسترۆجین و پرۆجیسترۆن ناوپۆشی منداڵدان شیدەکاتەوە بۆ ماوەی 5 تا 7 ڕۆژ (هاوکات لەگەڵ سەرەتای قۆناغی چیکڵدانە!).",
        wizariNote: "ئاگاداربە: کەوتنەسەرخوێن بەشێکە لە سووڕی «مانگانە» نەک سووڕی «هێلکەدان»! و لە سکپڕی (بەهۆی HCG) و تەمەنی بێ ئومێدی (~50 ساڵی) ڕوونادات."
      }
    ]
  },

  // =======================================================================
  // 7. diag-6-3 — Fertilization, Cleavage, Morula, Blastocyst & Implantation
  // =======================================================================
  {
    id: "diag-6-3",
    chapter: 6,
    figRef: "شێوە 6-9",
    title: "ڕێڕەوی پیتێن، شەقبوون، مۆریۆلا، بلاستۆچیکڵدانە و چەقین",
    subtitle: "Panoramic Journey: Ovulation → Fertilization → Cleavage → Morula → Blastocyst → Implantation",
    priority: "P0",
    testedIn: "٢٠١٣–٢٠٢٤ (شێوە 6-9؛ ٢٠٢٤ بەرایی، خ١، خ٢) • پێشبینیکراوی ٢٠٢٦–٢٠٢٧",
    examTip: "پرسیاری زێڕینی شوێن و کات: (١) پیتێن + دابەشبوونی دووەمی هێلکە + شەقبوون + مۆریۆلا هەموویان لە «جۆگەی فالوپ» دان! (٢) لە شەقبووندا قەبارەی خانەکان زیاد ناکات! (٣) مۆریۆلا شلە دەردەدات ← بلاستۆچیکڵدانە ← پاش ~١ هەفتە لە پیتێن ئەنزیم دەردەدات و لە ناوپۆشی منداڵدان دەچەقێت (= دەستپێکی سکپڕی!).",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="d63-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#131c33"/>
        <stop offset="100%" stop-color="#0b1222"/>
      </linearGradient>
      <radialGradient id="d63-ovaryGrad" cx="45%" cy="45%" r="58%">
        <stop offset="0%" stop-color="#fde68a"/>
        <stop offset="68%" stop-color="#d97706"/>
        <stop offset="100%" stop-color="#92400e"/>
      </radialGradient>
      <linearGradient id="d63-tubeWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#be123c"/>
        <stop offset="50%" stop-color="#9f1239"/>
        <stop offset="100%" stop-color="#4c0519"/>
      </linearGradient>
      <linearGradient id="d63-endoWall" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#fb7185"/>
        <stop offset="65%" stop-color="#e11d48"/>
        <stop offset="100%" stop-color="#881337"/>
      </linearGradient>
      <radialGradient id="d63-eggGrad" cx="38%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fef9c3"/>
        <stop offset="60%" stop-color="#fbbf24"/>
        <stop offset="100%" stop-color="#ea580c"/>
      </radialGradient>
      <radialGradient id="d63-blastFluid" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stop-color="#67e8f9" stop-opacity="0.75"/>
        <stop offset="100%" stop-color="#0284c7" stop-opacity="0.45"/>
      </radialGradient>
      <marker id="d63-arrGold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fde047"/>
      </marker>
    </defs>

    <!-- Panoramic Background Frame -->
    <rect x="14" y="14" width="772" height="492" rx="16" fill="url(#d63-bg)" stroke="#334155" stroke-width="1.5"/>
    <rect x="14" y="14" width="772" height="32" rx="16" fill="#0e4a5c" opacity="0.82"/>
    <rect x="14" y="30" width="772" height="16" fill="#0e4a5c" opacity="0.82"/>

    <!-- ============ RIGHT: UTERUS WALL & THICK VASCULAR ENDOMETRIUM ============ -->
    <!-- Outer Uterine Myometrium Shell -->
    <path d="M518,176 C560,152 678,154 776,174 L776,472 L532,472 C522,380 518,274 518,176 Z" fill="#881337" stroke="#fda4af" stroke-width="2"/>
    <!-- Hollow Uterine Cavity -->
    <path d="M532,196 C572,188 624,200 648,224 C664,284 664,394 646,466 L544,466 C534,376 530,278 532,196 Z" fill="#2e0a1a" stroke="#be123c" stroke-width="1.5"/>
    <!-- Thick Spongy Secretory Endometrium (Right Side where Implantation Happens!) -->
    <path d="M648,200 C694,194 742,198 766,208 L766,464 L646,464 C662,402 666,356 664,344 C648,334 652,312 668,314 C666,272 660,232 648,200 Z" fill="url(#d63-endoWall)" stroke="#fecdd3" stroke-width="1.6"/>
    <!-- Spiral Arteries & Nutrient Glands inside Endometrium -->
    <g fill="none" stroke="#fef08a" stroke-width="1.8" opacity="0.58">
      <path d="M756,232 Q728,242 706,232 Q688,224 670,236"/>
      <path d="M756,276 Q724,286 704,274 Q686,266 672,278"/>
      <path d="M756,396 Q726,408 704,396 Q684,386 666,400"/>
      <path d="M756,438 Q726,448 702,438 Q682,428 664,442"/>
    </g>

    <!-- ============ CENTER-TOP: FALLOPIAN TUBE PANORAMIC ARCH CUTAWAY ============ -->
    <!-- Outer Muscular Fallopian Tube Arch -->
    <path d="M126,204 C138,94 248,46 392,52 C502,56 560,104 574,196 L526,208 C516,136 472,118 386,118 C272,118 192,146 184,212 Z" fill="url(#d63-tubeWall)" stroke="#fda4af" stroke-width="2.2"/>
    <!-- Inner Ciliated Lumen of Fallopian Tube -->
    <path d="M144,198 C158,108 256,64 390,68 C490,72 544,114 556,196 L538,200 C526,126 476,104 388,104 C272,104 182,134 172,204 Z" fill="#2e0a1a" opacity="0.88"/>
    <!-- Fringed Ciliated Fimbriae Sweeping Over Ovary -->
    <path d="M126,204 C108,214 102,232 114,242 M138,204 C128,224 128,238 140,244 M156,208 C154,226 164,238 176,234 M176,206 C188,220 198,228 206,216" fill="none" stroke="#fb7185" stroke-width="5.5" stroke-linecap="round"/>

    <!-- ============ LEFT: OVARY CUTAWAY (Follicle -> Ovulation -> Corpus Luteum) ============ -->
    <ellipse cx="132" cy="340" rx="94" ry="104" fill="url(#d63-ovaryGrad)" stroke="#fef08a" stroke-width="2.4"/>
    <ellipse cx="132" cy="340" rx="84" ry="94" fill="#78350f" fill-opacity="0.35"/>

    <!-- Primordial Follicles (Lower Left) -->
    <circle cx="82" cy="382" r="9" fill="#fde68a" stroke="#f59e0b" stroke-width="1.3"/><circle cx="82" cy="382" r="3.5" fill="#be123c"/>
    <circle cx="106" cy="404" r="11" fill="#fde68a" stroke="#f59e0b" stroke-width="1.3"/><circle cx="106" cy="404" r="4" fill="#be123c"/>

    <!-- 1. Developing Mature Follicle (Left-Mid) -->
    <g transform="translate(84,306)">
      <circle cx="0" cy="0" r="24" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
      <ellipse cx="6" cy="2" rx="11" ry="15" fill="#38bdf8" opacity="0.55"/>
      <circle cx="-8" cy="-2" r="8" fill="url(#d63-eggGrad)" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="-8" cy="-2" r="3" fill="#7c3aed"/>
    </g>

    <!-- 2. OVULATION (Top of Ovary Bursting into Fimbriae) -->
    <g transform="translate(138,242)">
      <path d="M-22,12 C-28,-4 -14,-16 0,-12 L-4,0 L12,-10 C24,-2 22,16 6,22 C-8,26 -18,22 -22,12 Z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.8"/>
      <!-- Expelled Egg Surrounded by Jelly Coat & Corona Follicle Cells -->
      <circle cx="4" cy="-32" r="17" fill="#fde68a" fill-opacity="0.32" stroke="#fef08a" stroke-width="1.4" stroke-dasharray="3,2"/>
      <circle cx="4" cy="-32" r="11" fill="url(#d63-eggGrad)" stroke="#ffffff" stroke-width="1.6"/>
      <circle cx="4" cy="-32" r="3.5" fill="#7c3aed"/>
    </g>

    <!-- 3. Corpus Luteum (Lower Right Inside Ovary) -->
    <g transform="translate(174,352)">
      <path d="M-26,-12 C-30,-28 -4,-34 10,-22 C26,-30 36,-6 24,10 C32,26 4,34 -12,22 C-28,28 -36,2 -26,-12 Z" fill="#facc15" stroke="#fef9c3" stroke-width="2"/>
      <path d="M-12,-6 C-6,-14 8,-12 10,-2 C14,8 2,16 -8,10 Z" fill="#ea580c" opacity="0.55"/>
    </g>
    <!-- Internal Cycle Arrows in Ovary -->
    <path d="M90,276 Q104,254 118,248" fill="none" stroke="#fef08a" stroke-width="1.8" stroke-dasharray="3,2" marker-end="url(#d63-arrGold)"/>
    <path d="M164,258 Q186,282 184,316" fill="none" stroke="#fef08a" stroke-width="1.8" stroke-dasharray="3,2" marker-end="url(#d63-arrGold)"/>

    <!-- ============ EMBRYONIC PROGRESSION ALONG FALLOPIAN TUBE & UTERUS ============ -->
    <!-- Progression Dotted Flow Line -->
    <path d="M148,194 C172,138 206,120 226,112 M270,104 L322,92 M370,88 L404,90 M454,96 L486,112 M526,144 Q556,178 574,218 M604,274 Q634,306 654,328" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#d63-arrGold)"/>

    <!-- 4. FERTILIZATION & ZYGOTE (Proximal Fallopian Tube, x=244, y=110) -->
    <g transform="translate(244,110)">
      <circle cx="0" cy="0" r="22" fill="#fde68a" fill-opacity="0.28" stroke="#fef08a" stroke-width="1.5" stroke-dasharray="4,2"/>
      <circle cx="0" cy="0" r="15" fill="url(#d63-eggGrad)" stroke="#ffffff" stroke-width="1.7"/>
      <!-- Two Pronuclei Fusing (1n + 1n -> 2n = 46!) -->
      <circle cx="-4" cy="-2" r="4.5" fill="#7c3aed" stroke="#e9d5ff" stroke-width="1"/>
      <circle cx="5" cy="3" r="4.5" fill="#0284c7" stroke="#bae6fd" stroke-width="1"/>
      <!-- Multiple Sperm Surrounding Egg (Only ONE Penetrates; Tail Outside!) -->
      <g stroke="#38bdf8" stroke-width="1.6" fill="#38bdf8">
        <ellipse cx="18" cy="10" rx="4" ry="2.2" transform="rotate(28 18 10)"/><path d="M22,12 Q30,16 34,22" fill="none"/>
        <ellipse cx="-24" cy="-12" rx="3.5" ry="2" transform="rotate(28 -24 -12)"/><path d="M-28,-14 Q-36,-18 -40,-22" fill="none"/>
        <ellipse cx="22" cy="-16" rx="3.5" ry="2" transform="rotate(-35 22 -16)"/><path d="M26,-19 Q34,-24 38,-22" fill="none"/>
        <ellipse cx="-16" cy="22" rx="3.5" ry="2" transform="rotate(-55 -16 22)"/><path d="M-19,26 Q-24,32 -28,36" fill="none"/>
      </g>
    </g>

    <!-- 5. CLEAVAGE: 2-CELL STAGE (x=346, y=88 — Same Total Size!) -->
    <g transform="translate(346,88)">
      <circle cx="0" cy="0" r="20" fill="none" stroke="#fef08a" stroke-width="1.4" stroke-dasharray="3,2"/>
      <ellipse cx="-7.5" cy="0" rx="8.5" ry="13" fill="#fbbf24" stroke="#ffffff" stroke-width="1.5"/>
      <ellipse cx="7.5" cy="0" rx="8.5" ry="13" fill="#fbbf24" stroke="#ffffff" stroke-width="1.5"/>
      <circle cx="-7.5" cy="0" r="3" fill="#7c3aed"/><circle cx="7.5" cy="0" r="3" fill="#7c3aed"/>
    </g>

    <!-- 6. CLEAVAGE: 4-CELL STAGE (x=428, y=92 — Same Total Size!) -->
    <g transform="translate(428,92)">
      <circle cx="0" cy="0" r="20" fill="none" stroke="#fef08a" stroke-width="1.4" stroke-dasharray="3,2"/>
      <circle cx="-7" cy="-7" r="7.8" fill="#fbbf24" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="7" cy="-7" r="7.8" fill="#fbbf24" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="-7" cy="7" r="7.8" fill="#fbbf24" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="7" cy="7" r="7.8" fill="#fbbf24" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="-7" cy="-7" r="2.2" fill="#7c3aed"/><circle cx="7" cy="-7" r="2.2" fill="#7c3aed"/>
      <circle cx="-7" cy="7" r="2.2" fill="#7c3aed"/><circle cx="7" cy="7" r="2.2" fill="#7c3aed"/>
    </g>

    <!-- 7. SOLID MORULA (x=506, y=126 — Mulberry Solid Cell Ball in Fallopian Tube!) -->
    <g transform="translate(506,126)">
      <circle cx="0" cy="0" r="21" fill="#f59e0b" fill-opacity="0.3" stroke="#fef08a" stroke-width="1.4"/>
      <g fill="#fbbf24" stroke="#ffffff" stroke-width="1.1">
        <circle cx="-9" cy="-9" r="6"/><circle cx="0" cy="-12" r="6"/><circle cx="9" cy="-8" r="6"/>
        <circle cx="-12" cy="1" r="6"/><circle cx="0" cy="0" r="6.5"/><circle cx="12" cy="2" r="6"/>
        <circle cx="-8" cy="10" r="6"/><circle cx="2" cy="11" r="6"/><circle cx="10" cy="9" r="5.5"/>
      </g>
    </g>

    <!-- 8. HOLLOW BLASTOCYST IN UTERINE CAVITY (x=586, y=248) -->
    <g transform="translate(586,248)">
      <!-- Fluid-Filled Hollow Cavity -->
      <circle cx="0" cy="0" r="28" fill="url(#d63-blastFluid)" stroke="#fde047" stroke-width="2"/>
      <!-- Outer Trophoblast Cell Ring -->
      <g fill="#fbbf24" stroke="#78350f" stroke-width="0.9">
        <circle cx="0" cy="-26" r="4.5"/><circle cx="14" cy="-22" r="4.5"/><circle cx="23" cy="-12" r="4.5"/>
        <circle cx="26" cy="2" r="4.5"/><circle cx="22" cy="15" r="4.5"/><circle cx="12" cy="24" r="4.5"/>
        <circle cx="-2" cy="26" r="4.5"/><circle cx="-15" cy="22" r="4.5"/><circle cx="-24" cy="12" r="4.5"/>
        <circle cx="-26" cy="-2" r="4.5"/><circle cx="-22" cy="-15" r="4.5"/><circle cx="-12" cy="-24" r="4.5"/>
      </g>
      <!-- Inner Cell Mass (Becomes Fetus!) clustered on right-upper pole -->
      <g fill="#a855f7" stroke="#f3e8ff" stroke-width="1.1">
        <circle cx="8" cy="-12" r="5.5"/><circle cx="15" cy="-4" r="5.5"/><circle cx="6" cy="-2" r="5.5"/>
        <circle cx="13" cy="6" r="5"/><circle cx="2" cy="-14" r="5"/>
      </g>
    </g>

    <!-- 9. IMPLANTATION INTO THICK UTERINE ENDOMETRIUM (x=686, y=338 — Day 7!) -->
    <g transform="translate(686,338)">
      <!-- Enzyme Digestion Halo -->
      <circle cx="4" cy="0" r="36" fill="#facc15" opacity="0.22" stroke="#fde047" stroke-width="1.5" stroke-dasharray="4,3"/>
      <!-- Burrowing Blastocyst Embedded in Endometrium -->
      <circle cx="0" cy="0" r="24" fill="url(#d63-blastFluid)" stroke="#fde047" stroke-width="2.2"/>
      <!-- Inner Cell Mass Facing Deep into Endometrium -->
      <g fill="#c084fc" stroke="#ffffff" stroke-width="1.1">
        <circle cx="9" cy="-8" r="5"/><circle cx="13" cy="1" r="5"/><circle cx="7" cy="9" r="5"/><circle cx="2" cy="0" r="5"/>
      </g>
      <!-- Tiny Early Chorionic Sprouts Burrowing Right -->
      <path d="M22,-14 L34,-20 M24,0 L38,0 M22,14 L34,20" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    </g>

    <!-- Bottom Timeline Banner -->
    <rect x="260" y="458" width="262" height="36" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="400" y="34" text-anchor="middle" fill="#bae6fd" font-size="13">ڕێڕەوی هێلکەدانان، پیتێن، شەقبوون، مۆریۆلا، بلاستۆچیکڵدانە و چەقین (شێوە 6-9)</text>
      <text x="132" y="464" text-anchor="middle" fill="#fde68a" font-size="11.5">هێلکەدان (Ovary)</text>
      <text x="386" y="138" text-anchor="middle" fill="#fecdd3" font-size="11">جۆگەی فالوپ (Fallopian Tube)</text>
      <text x="596" y="450" text-anchor="middle" fill="#fda4af" font-size="11">کەلێنی منداڵدان</text>
      <text x="724" y="450" text-anchor="middle" fill="#ffe4e6" font-size="10.5">ناوپۆشی منداڵدان</text>
      <text x="391" y="474" text-anchor="middle" fill="#7dd3fc" font-size="9.5">پیتێن ← شەقبوون و مۆریۆلا (فالوپ) ← چەقین (~١ هەفتە)</text>
      <text x="391" y="488" text-anchor="middle" fill="#fde047" font-size="9">دەستپێکی سکپڕی = کاتی چەقین لە منداڵدان</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 84, y: 306,
        labelKu: "چیکڵدانەی گەشەکردوو لە هێلکەداندا",
        labelEn: "Developing Ovarian Follicle",
        desc: "لە ژێر کاریگەری FSHدا، چیکڵدانەخانەکان دابەش دەبن، خۆراک دەدەن بە هێلکە و ئیسترۆجین دەردەدەن؛ هێلکە دابەشبوونی یەکەمی کەمەدابەشبوون تەواو دەکات.",
        wizariNote: "هەر ٢٨ ڕۆژێک هۆرمۆنەکان هانی 10 تا 20 هێلکە دەدەن، بەڵام تەنها یەکێک دابەشبوونی یەکەم تەواو دەکات و دەردەچێت!"
      },
      {
        num: 2, x: 142, y: 212,
        labelKu: "هێلکەدانان (Ovulation)",
        labelEn: "Ovulation (Day 14)",
        desc: "بەهۆی زۆر بەرزبوونەوەی LH چیکڵدانە دەتەقێت و هێلکەی 1n دەردەپەڕێتە سکەکەلێن و بە جووڵەی کوڵکەکان پاڵدەنرێتە ناو جۆگەی فالوپ.",
        wizariNote: "پێداچوونەوەی بەند پ١١: ئەم دیمەنەی تەقینی چیکڵدانە و دەرچوونی هێلکە بە «هێلکەدانان» دەناسرێتەوە."
      },
      {
        num: 3, x: 174, y: 352,
        labelKu: "تەنی زەرد (Corpus Luteum)",
        labelEn: "Corpus Luteum",
        desc: "دوای هێلکەدانان، خانەکانی چیکڵدانە تەقیوەکە کەلێنەکە پڕدەکەنەوە و تەنی زەرد پێکدێنن کە پرۆجیسترۆن و ئیسترۆجین دەردەدات بۆ پاراستنی ناوپۆشی منداڵدان.",
        wizariNote: "ئەگەر پیتێن ڕووبدات، هۆرمۆنی HCGـی وێڵاش هانی تەنی زەرد دەدات بەردەوام بێت (خانەی ئامانجی HCG = تەنی زەردە!)."
      },
      {
        num: 4, x: 244, y: 110,
        labelKu: "پیتێن و دروستبوونی زایگۆت (2n = 46)",
        labelEn: "Fertilization & Zygote (Fallopian Tube)",
        desc: "لە جۆگەی فالوپدا تەنها یەک تۆو چینە دەرەکییەکانی هێلکە دەسمێت؛ ناووک و ناوەندە پارچە دەچنە ژوورەوە و کلک لە دەرەوە جێدەمێنێت ← دابەشبوونی دووەمی هێلکە تەواو دەبێت ← زایگۆتی 2n.",
        wizariNote: "تەڵەی وزاری: ئەگەر پیتێن ڕوونەدات، دابەشبوونی دووەمی کەمەدابەشبوونی هێلکە هەرگیز ڕوونادات! گۆڕانکارییەکانی پەردەی هێلکە ڕێ لە فرەپیتێن دەگرن."
      },
      {
        num: 5, x: 346, y: 88,
        labelKu: "شەقبوون — قۆناغی دووخانەیی",
        labelEn: "Cleavage — 2-Cell Stage",
        desc: "ڕاستەوخۆ پاش پیتێن لە جۆگەی فالوپدا، زایگۆت دەستدەکات بە زنجیرە دەزووە دابەشبوونێکی ئاسایی کە تێیدا قەبارەی گشتی و قەبارەی خانە پەیدابووەکان زیاد ناکات.",
        wizariNote: "تایبەتمەندییەکی گرنگی وزاری بۆ شەقبوون: دەزووە دابەشبوونی ئاساییە، خانەکان لێکدەچن و قەبارەیان زیاد ناکات!"
      },
      {
        num: 6, x: 428, y: 92,
        labelKu: "قۆناغی ٤ خانەیی",
        labelEn: "4-Cell Stage (Fallopian Tube)",
        desc: "بەردەوامبوونی کرداری شەقبوون لە ناو جۆگەی فالوپدا لە کاتێکدا کۆرپەلەی سەرەتایی بەرەو منداڵدان دەگوازرێتەوە.",
        wizariNote: "هەموو خانەکانی قۆناغی ٢ خانەیی و ٤ خانەیی جووت کۆمەڵەی کرۆمۆسۆمین (2n = 46)."
      },
      {
        num: 7, x: 506, y: 126,
        labelKu: "مۆریۆلا (Morula)",
        labelEn: "Morula (Solid Ball of Cells)",
        desc: "تۆپەڵێکی پڕ لە خانەیە لە ئەنجامی شەقبوون لە جۆگەی فالوپدا پەیدادەبێت و قەبارەی زۆر گەورەتر نییە لە هێلکەی پیتراو.",
        wizariNote: "جیاوازی مۆریۆلا و بلاستۆچیکڵدانە: مۆریۆلا تۆپەڵە خانەی پڕە، پاشان خانەکانی شلەیەک دەردەدەن و دەبێتە بلاستۆچیکڵدانە!"
      },
      {
        num: 8, x: 586, y: 248,
        labelKu: "بلاستۆچیکڵدانە (Blastocyst)",
        labelEn: "Blastocyst (Hollow Sphere + Inner Cell Mass)",
        desc: "تۆپەڵێک خانەیە بۆشاییەکی گەورەی پڕ لە شلەی تێدایە و دەگاتە کەلێنی منداڵدان؛ خودی کۆرپەلە لە تۆپەڵە خانەکانی «ڕووی ناوەوەی» بلاستۆچیکڵدانە گەشە دەکات.",
        wizariNote: "وزاری ٢٠٢٤ خ١: کۆرپەلە لە کام بەشەوە گەشە دەکات؟ وەڵام: تۆپەڵە خانەکانی ڕووی ناوەوەی (لایەکی) بلاستۆچیکڵدانە."
      },
      {
        num: 9, x: 686, y: 338,
        labelKu: "چەقین لە ناوپۆشی منداڵدان (دەستپێکی سکپڕی)",
        labelEn: "Implantation (~1 Week After Fertilization)",
        desc: "پاش نزیکەی یەک هەفتە لە پیتێن، بلاستۆچیکڵدانە ئەنزیمێک دەردەدات ڕووکەشە شانەی ناوپۆشی منداڵدان تێکدەشکێنێت و تێیدا نوقم دەبێت.",
        wizariNote: "تەڵەی گەورە: سکپڕی لە کاتی «چەقین» دەستپێدەکات (نەک لە کاتی پیتێن!) و مۆریۆلا ئەنزیمی چەقین دەرناپەڕێنێت بەڵکو بلاستۆچیکڵدانە!"
      }
    ]
  },

  // =======================================================================
  // 8. diag-6-4 — Embryonic Membranes, 3 Germ Layers & Placenta/Umbilical Cord
  // =======================================================================
  {
    id: "diag-6-4",
    chapter: 6,
    figRef: "شێوە 6-10 & 6-11",
    title: "پەردە کۆرپەلەییەکان، ٣ چینەکە و پێکهاتەی وێڵاش و ناوکەپەتک",
    subtitle: "Four Embryonic Membranes, 3 Primary Germ Layers & Placenta–Umbilical Circulation",
    priority: "P0",
    testedIn: "٢٠١٣–٢٠٢٤ هەموو ساڵێک (شێوە 6-10أ/ب/ج و 6-11؛ ٢٠٢٣ و ٢٠٢٤) • پێشبینیکراوی ٢٠٢٦–٢٠٢٧",
    examTip: "سێ تەڵەی زێڕینی وزاری: (١) توورەکەی زەردێنە = خانەکانی یەکەمی خوێن؛ ئەلەنتۆیس = لوولە خوێنەکانی گۆچکەی کۆریۆن (دوا پەردەیە لە ڕۆژی ١٦!). (٢) لە ناوکەپەتکدا: ٢ ناوکە خوێنبەر (شینن — تێر CO₂ بەرەو وێڵاش!) و ١ ناوکە خوێنهێنەر (سوورە — تێر O₂ بەرەو کۆرپەلە!). (٣) خوێنی دایک و کۆرپەلە هەرگیز تێکەڵ نابن!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="d64-panel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#131c33"/>
        <stop offset="100%" stop-color="#0b1222"/>
      </linearGradient>
      <radialGradient id="d64-amnioFluid" cx="45%" cy="45%" r="58%">
        <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#0369a1" stop-opacity="0.25"/>
      </radialGradient>
      <radialGradient id="d64-yolkGrad" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="65%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#b45309"/>
      </radialGradient>
      <linearGradient id="d64-matWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#9f1239"/>
        <stop offset="100%" stop-color="#be123c"/>
      </linearGradient>
      <linearGradient id="d64-matPool" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#dc2626" stop-opacity="0.42"/>
        <stop offset="100%" stop-color="#7f1d1d" stop-opacity="0.62"/>
      </linearGradient>
      <linearGradient id="d64-cordBody" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#f1f5f9" stop-opacity="0.25"/>
        <stop offset="50%" stop-color="#cbd5e1" stop-opacity="0.4"/>
        <stop offset="100%" stop-color="#94a3b8" stop-opacity="0.25"/>
      </linearGradient>
      <marker id="d64-arrRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fca5a5"/>
      </marker>
      <marker id="d64-arrBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#93c5fd"/>
      </marker>
    </defs>

    <!-- ============ LEFT PANEL: EMBRYONIC MEMBRANES (Week 4) & 3 GERM LAYERS (Day 16) ============ -->
    <rect x="14" y="14" width="366" height="492" rx="16" fill="url(#d64-panel)" stroke="#334155" stroke-width="1.5"/>
    <rect x="14" y="14" width="366" height="32" rx="16" fill="#065f46" opacity="0.8"/>
    <rect x="14" y="30" width="366" height="16" fill="#065f46" opacity="0.8"/>

    <!-- Outermost Chorion with Finger-Like Chorionic Villi (Week 4 — Fig 6-10c) -->
    <g transform="translate(196,204)">
      <!-- Lush Chorionic Villi Ring -->
      <g fill="none" stroke="#34d399" stroke-width="4.5" stroke-linecap="round">
        <path d="M0,-108 L0,-128 M-12,-124 L0,-116 L12,-124"/>
        <path d="M56,-94 L72,-112 M60,-114 L64,-102 L78,-102"/>
        <path d="M98,-52 L118,-64 M110,-72 L108,-58 L120,-52"/>
        <path d="M114,0 L136,0 M128,-10 L124,0 L130,10"/>
        <path d="M98,52 L118,64 M120,52 L108,58 L110,72"/>
        <path d="M56,94 L70,112"/>
        <path d="M0,108 L0,126"/>
        <path d="M-56,94 L-70,112"/>
        <path d="M-98,52 L-118,64"/>
        <path d="M-114,0 L-134,0 M-128,-10 L-122,0 L-128,10"/>
        <path d="M-98,-52 L-118,-64 M-118,-52 L-106,-58 L-108,-72"/>
        <path d="M-56,-94 L-70,-112 M-76,-102 L-62,-102 L-58,-114"/>
      </g>
      <!-- Main Chorion Sac -->
      <ellipse cx="0" cy="0" rx="114" ry="108" fill="#064e3b" fill-opacity="0.32" stroke="#34d399" stroke-width="3.2"/>

      <!-- Amnion Membrane & Amniotic Cavity -->
      <ellipse cx="-8" cy="-12" rx="74" ry="66" fill="url(#d64-amnioFluid)" stroke="#7dd3fc" stroke-width="2.6"/>

      <!-- Curved C-Shaped Week 4 Embryo inside Amniotic Cavity -->
      <path d="M-24,-46 C-4,-52 14,-36 10,-16 C22,-8 20,18 6,30 C-10,42 -34,36 -36,18 C-38,8 -28,6 -22,12 C-16,18 -8,14 -8,4 C-16,0 -20,-8 -14,-16 C-26,-18 -38,-36 -24,-46 Z" fill="#fda4af" stroke="#ffe4e6" stroke-width="1.8"/>
      <!-- Embryo Optic Spot, Heart Bulge & Dorsal Somites -->
      <circle cx="-22" cy="-34" r="3" fill="#1e293b"/>
      <circle cx="-10" cy="-6" r="5" fill="#ef4444" stroke="#fecaca" stroke-width="1"/>
      <g fill="#f43f5e" opacity="0.6">
        <circle cx="8" cy="-2" r="2.2"/><circle cx="10" cy="6" r="2.2"/><circle cx="8" cy="14" r="2.2"/><circle cx="2" cy="21" r="2.2"/>
      </g>

      <!-- Ventral Yolk Sac (First Blood Cells!) -->
      <path d="M-14,22 L-42,56" stroke="#fde047" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="-52" cy="70" rx="26" ry="20" fill="url(#d64-yolkGrad)" stroke="#fef9c3" stroke-width="2"/>
      <!-- Blood Islands inside Yolk Sac -->
      <circle cx="-58" cy="66" r="3" fill="#dc2626"/><circle cx="-46" cy="72" r="3.2" fill="#dc2626"/><circle cx="-54" cy="78" r="2.5" fill="#dc2626"/>

      <!-- Allantois + Connecting Umbilical Stalk Carrying Vessels to Chorion -->
      <path d="M4,24 C28,36 52,50 86,58" fill="none" stroke="#c084fc" stroke-width="12" stroke-linecap="round" opacity="0.72"/>
      <path d="M4,24 C28,36 52,50 96,56" fill="none" stroke="#ef4444" stroke-width="2.4"/>
      <path d="M6,28 C28,42 52,56 96,62" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
    </g>

    <!-- Bottom Inset: DAY 16 — 3 PRIMARY GERM LAYERS (Fig 6-10b) -->
    <rect x="28" y="360" width="338" height="132" rx="12" fill="#0f172a" stroke="#475569" stroke-width="1.3"/>
    <!-- Amniotic dome above germ layers -->
    <path d="M98,412 C98,386 294,386 294,412 Z" fill="#0284c7" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="1.5"/>
    <!-- 3 Stacked Primary Germ Layers -->
    <rect x="98" y="412" width="196" height="13" rx="3" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.2"/>
    <rect x="98" y="427" width="196" height="13" rx="3" fill="#fb7185" stroke="#ffe4e6" stroke-width="1.2"/>
    <rect x="98" y="442" width="196" height="13" rx="3" fill="#fbbf24" stroke="#fef9c3" stroke-width="1.2"/>
    <!-- Yolk sac curve below germ layers -->
    <path d="M98,455 C98,480 294,480 294,455 Z" fill="#d97706" fill-opacity="0.25" stroke="#fde047" stroke-width="1.5"/>


    <!-- ============ RIGHT PANEL: PLACENTA & UMBILICAL CORD CUTAWAY (Fig 6-11) ============ -->
    <rect x="394" y="14" width="392" height="492" rx="16" fill="url(#d64-panel)" stroke="#334155" stroke-width="1.5"/>
    <rect x="394" y="14" width="392" height="32" rx="16" fill="#881337" opacity="0.82"/>
    <rect x="394" y="30" width="392" height="16" fill="#881337" opacity="0.82"/>

    <!-- TOP: MATERNAL UTERINE WALL / ENDOMETRIUM (Maternal Portion of Placenta) -->
    <path d="M408,58 L772,58 L772,154 C714,162 652,148 590,156 C528,164 462,150 408,158 Z" fill="url(#d64-matWall)" stroke="#fda4af" stroke-width="1.8"/>

    <!-- Maternal Blood Pool (Intervillous Space — Maternal Blood Bathes Villi Without Mixing!) -->
    <path d="M408,154 L772,154 L772,306 C714,316 654,322 590,322 C526,322 462,316 408,306 Z" fill="url(#d64-matPool)" stroke="#f87171" stroke-width="1.3"/>

    <!-- MATERNAL ARTERY (BRIGHT RED, O2 + Nutrients Entering Pool — Top Left) -->
    <path d="M416,86 C452,86 472,96 476,128 L476,170" fill="none" stroke="#ef4444" stroke-width="12" stroke-linecap="round"/>
    <path d="M446,90 C464,96 474,114 476,144" fill="none" stroke="#ffffff" stroke-width="2" marker-end="url(#d64-arrRed)"/>
    <!-- Secondary maternal spiral arteriole branch -->
    <path d="M476,112 C526,112 550,126 552,168" fill="none" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>

    <!-- MATERNAL VEIN (DEEP BLUE, CO2 + Wastes Exiting Pool — Top Right) -->
    <path d="M704,170 L704,128 C708,96 728,86 764,86" fill="none" stroke="#3b82f6" stroke-width="12" stroke-linecap="round"/>
    <path d="M704,146 C706,114 716,96 734,90" fill="none" stroke="#ffffff" stroke-width="2" marker-end="url(#d64-arrBlue)"/>
    <!-- Secondary maternal venous drain -->
    <path d="M628,168 C630,126 654,112 704,112" fill="none" stroke="#3b82f6" stroke-width="8" stroke-linecap="round"/>

    <!-- FETAL CHORIONIC PLATE & BRANCHING CHORIONIC VILLI TREES (Diffusion Barrier!) -->
    <!-- Outer Yellowish Semi-Permeable Villus Membrane Outlines -->
    <g fill="#1e293b" fill-opacity="0.72" stroke="#fde047" stroke-width="2.4" stroke-linejoin="round">
      <!-- Left Villus Tree -->
      <path d="M484,316 L484,264 L452,232 C444,218 456,204 468,214 L486,234 L486,196 C486,182 504,182 504,196 L504,234 L522,214 C534,204 546,218 538,232 L508,264 L508,316 Z"/>
      <!-- Center Villus Tree -->
      <path d="M578,322 L578,256 L544,220 C536,204 550,190 562,202 L580,224 L580,184 C580,168 602,168 602,184 L602,224 L620,202 C632,190 646,204 638,220 L604,256 L604,322 Z"/>
      <!-- Right Villus Tree -->
      <path d="M674,316 L674,264 L644,232 C636,218 648,204 660,214 L678,234 L678,196 C678,182 696,182 696,196 L696,234 L714,214 C726,204 738,218 730,232 L698,264 L698,316 Z"/>
    </g>

    <!-- Fetal Capillary Loops INSIDE Villi (Blue Arriving -> Red Leaving — ZERO MIXING!) -->
    <g fill="none" stroke-width="3.2" stroke-linecap="round">
      <!-- Left Villus Capillaries -->
      <path d="M492,326 L492,202 C492,194 498,194 498,202" stroke="#38bdf8"/>
      <path d="M498,202 L498,326" stroke="#ef4444"/>
      <path d="M492,246 L464,220" stroke="#38bdf8"/><path d="M498,246 L526,220" stroke="#ef4444"/>
      <!-- Center Villus Capillaries -->
      <path d="M586,332 L586,188 C586,178 596,178 596,188" stroke="#38bdf8"/>
      <path d="M596,188 L596,332" stroke="#ef4444"/>
      <path d="M586,238 L556,210" stroke="#38bdf8"/><path d="M596,238 L626,210" stroke="#ef4444"/>
      <!-- Right Villus Capillaries -->
      <path d="M682,326 L682,202 C682,194 690,194 690,202" stroke="#38bdf8"/>
      <path d="M690,202 L690,326" stroke="#ef4444"/>
      <path d="M682,246 L656,220" stroke="#38bdf8"/><path d="M690,246 L718,220" stroke="#ef4444"/>
    </g>

    <!-- Horizontal Fetal Chorionic Plate Base -->
    <path d="M408,306 C468,322 528,328 590,328 C652,328 712,322 772,306 L772,340 C712,354 652,358 590,358 C528,358 468,354 408,340 Z" fill="#1e293b" stroke="#7dd3fc" stroke-width="1.8"/>
    <!-- Collecting Fetal Vessels Along Chorionic Plate -->
    <path d="M492,330 Q540,342 574,350 M682,330 Q636,342 604,350" fill="none" stroke="#38bdf8" stroke-width="4.5"/>
    <path d="M498,338 Q544,348 588,354 M690,338 Q640,348 592,354" fill="none" stroke="#ef4444" stroke-width="5"/>

    <!-- UMBILICAL CORD DESCENDING (2 BLUE ARTERIES CO2-RICH + 1 RED VEIN O2-RICH!) -->
    <!-- Translucent Umbilical Sheath -->
    <path d="M554,352 C550,404 516,442 496,494 L574,494 C594,444 624,404 626,352 Z" fill="url(#d64-cordBody)" stroke="#94a3b8" stroke-width="1.8"/>

    <!-- ONE Red Umbilical Vein (O2-Rich, Flowing DOWN to Fetus!) -->
    <path d="M590,352 C586,396 558,442 536,494" fill="none" stroke="#ef4444" stroke-width="9" stroke-linecap="round"/>
    <path d="M582,386 L562,434" fill="none" stroke="#ffffff" stroke-width="2" marker-end="url(#d64-arrRed)"/>

    <!-- TWO Blue Umbilical Arteries (CO2-Rich, Coiling UP from Fetus to Placenta!) -->
    <path d="M514,494 C526,456 592,434 574,394 C564,374 568,364 574,352" fill="none" stroke="#2563eb" stroke-width="6.2" stroke-linecap="round"/>
    <path d="M556,494 C584,458 536,422 572,386 C588,370 600,362 604,352" fill="none" stroke="#38bdf8" stroke-width="6.2" stroke-linecap="round"/>
    <!-- Upward Flow Arrow on Blue Umbilical Artery -->
    <path d="M524,474 Q544,456 562,442" fill="none" stroke="#ffffff" stroke-width="1.8" marker-end="url(#d64-arrBlue)"/>

    <!-- High-Contrast Vessel Legend Card (Bottom Right) -->
    <rect x="630" y="378" width="144" height="114" rx="10" fill="#0f172a" stroke="#475569" stroke-width="1.3"/>
    <circle cx="758" cy="402" r="5" fill="#ef4444"/>
    <circle cx="758" cy="428" r="5" fill="#38bdf8"/>
    <rect x="640" y="454" width="124" height="28" rx="6" fill="#7f1d1d" stroke="#f87171" stroke-width="1"/>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="197" y="34" text-anchor="middle" fill="#a7f3d0" font-size="12">پەردە کۆرپەلەییەکان و ٣ چینەکە (شێوە 6-10)</text>
      <text x="590" y="34" text-anchor="middle" fill="#ffe4e6" font-size="12">وێڵاش و ناوکەپەتک (شێوە 6-11)</text>

      <!-- Left Inset Germ Layers Labels -->
      <text x="197" y="378" text-anchor="middle" fill="#e2e8f0" font-size="10.5">ڕۆژی ١٦: سێ چینە دروستکەرە یەکەمییەکە (6-10ب)</text>
      <text x="196" y="422" text-anchor="middle" fill="#0f172a" font-size="9">چینی دەرەوە (Ectoderm)</text>
      <text x="196" y="437" text-anchor="middle" fill="#0f172a" font-size="9">چینی ناوەڕاست (Mesoderm)</text>
      <text x="196" y="452" text-anchor="middle" fill="#0f172a" font-size="9">چینی ناوەوە (Endoderm)</text>
      <text x="197" y="484" text-anchor="middle" fill="#fde68a" font-size="9">ڕۆژی ٩: سەراو + زەردێنە + کۆریۆن | ڕۆژی ١٦: + ئەلەنتۆیس</text>

      <!-- Right Panel Labels -->
      <text x="590" y="80" text-anchor="middle" fill="#ffe4e6" font-size="10.5">کەرتی وێڵاشی دایک (ناوپۆشی منداڵدان)</text>
      <text x="444" y="138" text-anchor="middle" fill="#fecaca" font-size="9.5" direction="ltr">O₂ ↓</text>
      <text x="738" y="138" text-anchor="middle" fill="#bfdbfe" font-size="9.5" direction="ltr">CO₂ ↑</text>
      <text x="446" y="428" text-anchor="middle" fill="#cbd5e1" font-size="10.5">ناوکەپەتک</text>
      <text x="746" y="406" text-anchor="end" fill="#fca5a5" font-size="9.5">١ ناوکە خوێنهێنەر (O₂)</text>
      <text x="746" y="432" text-anchor="end" fill="#7dd3fc" font-size="9.5">٢ ناوکە خوێنبەر (CO₂)</text>
      <text x="702" y="472" text-anchor="middle" fill="#fef2f2" font-size="9.5">خوێنی دایک و کۆرپەلە تێکەڵ نابن!</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 102, y: 142,
        labelKu: "کۆریۆن و گۆچکەکانی کۆریۆن (Chorion & Villi)",
        labelEn: "Chorion & Chorionic Villi",
        desc: "دەوری هەموو پەردە کۆرپەلەییەکانی دیکە دەدات؛ دەرپەڕیوی لە شێوەی پەنجەی بچووک (گۆچکەکانی کۆریۆن) بەرەو ناوپۆشی منداڵدان درێژدەکاتەوە و بەشدارە لە وێڵاش و ناوکەپەتک.",
        wizariNote: "کۆریۆن لە ڕۆژی ٩ دەردەکەوێت و لەگەڵ ئەلەنتۆیس پێکەوە وێڵاش و ناوکەپەتک دروستدەکەن."
      },
      {
        num: 2, x: 226, y: 162,
        labelKu: "پەردەی سەراو و بۆشایی سەراو (Amnion)",
        labelEn: "Amnion & Amniotic Cavity",
        desc: "توورەکەی سەراوی پڕ لە شلە پێکدێنێت؛ دەوری کۆرپەلە دەدات، لە زیان (بەرکەوتن) دەیپارێزێت و بە شێداری دەیهێڵێتەوە.",
        wizariNote: "ئاگاداربە: پەردەی سەراو بەشێکە لە پزدان/پاوەر (وێڵاش + پەردەی سەراو + ناوپۆشی منداڵدان) و لە سەرەتای منداڵبووندا دەدڕێت."
      },
      {
        num: 3, x: 144, y: 274,
        labelKu: "توورەکەی زەردێنە (Yolk Sac)",
        labelEn: "Yolk Sac (First Blood Cells)",
        desc: "لە ڕۆژی ٩ دەردەکەوێت؛ هەرچەندە زەردێنەی تێدا نییە، بەڵام زۆر گرنگە چونکە «خانەکانی یەکەمی خوێن»ی تێدا پەیدادەبن!",
        wizariNote: "تەڵەی ٢٠٢٤ بەرایی: خانەکانی یەکەمی خوێن لە توورەکەی زەردێنەدان، بەڵام لوولەکانی خوێنی گۆچکەی کۆریۆن لە ئەلەنتۆیسەوە پەیدادەبن!"
      },
      {
        num: 4, x: 256, y: 256,
        labelKu: "ئەلەنتۆیس (Allantois)",
        labelEn: "Allantois (Day 16 — Villus Vessels)",
        desc: "دوا پەردەیە دروستدەبێت (لە ڕۆژی ١٦، لە ڕۆژی ٩ نییە!)؛ لوولەکانی خوێنی ناو گۆچکەکانی کۆریۆنی لێ پەیدادەبن و بەشدارە لە دروستبوونی وێڵاش و ناوکەپەتک.",
        wizariNote: "زۆر دووبارەدەبێتەوە لە وزاری (٢٠١٥–٢٠٢٣): لە شێوە 6-10أ (ڕۆژی ٩)دا ئەلەنتۆیس هێشتا دروست نەبووە!"
      },
      {
        num: 5, x: 196, y: 434,
        labelKu: "سێ چینە دروستکەرە یەکەمییەکە (ڕۆژی ١٦)",
        labelEn: "3 Primary Germ Layers (Ectoderm, Mesoderm, Endoderm)",
        desc: "لە سێیەکی یەکەمدا (ڕۆژی ١٦) سێ چینەکە پەرەدەسێنن: چینی دەرەوە (سەرەوە)، چینی ناوەڕاست، چینی ناوەوە (خوارەوە) — هەموو بەشەکانی لەش لەم سێ چینەوە پەیدادەبن.",
        wizariNote: "وزاری ٢٠٢٣ خ١: پەردە کۆرپەلەییەکان چینە دروستکەرە یەکەمییەکان دروست ناکەن!"
      },
      {
        num: 6, x: 472, y: 108,
        labelKu: "خوێنبەری دایک (سوور — O₂ و خۆراک)",
        labelEn: "Maternal Artery (O₂ & Nutrients)",
        desc: "خوێنی تێر ئۆکسجین و خۆراکە ماددەکانی دایک دەهێنێتە ناو کەلێنەکانی وێڵاش تا بە بڵاوبوونەوە بگەنە گۆچکەکانی کۆریۆن.",
        wizariNote: "خۆراکە ماددە، گازەکان، دەرمان (وەک سالیدۆماید) و هۆکارەکانی نەخۆشی بە وێڵاشدا تێدەپەڕن، بەڵام خڕۆکەی سوور ناگوازرێتەوە!"
      },
      {
        num: 7, x: 706, y: 108,
        labelKu: "خوێنهێنەری دایک (شین — CO₂ و پاشەڕۆ)",
        labelEn: "Maternal Vein (CO₂ & Wastes)",
        desc: "خوێنی تێر CO₂ و پاشەڕۆ بڵاوبووەوەکانی کۆرپەلە لە کەلێنەکانی وێڵاشەوە دەباتەوە بۆ سووڕی خوێنی دایک بۆ دەرهاوێشتن.",
        wizariNote: "چونکە خوێنی دایک و کۆرپەلە تێکەڵ نابن، جیاوازی کۆمەڵەی خوێنی دایک (بۆ نموونە A) و کۆرپەلە (B) نابێتە هۆی خوێنمەیین!"
      },
      {
        num: 8, x: 590, y: 236,
        labelKu: "گۆچکەکانی کۆریۆنی لە وێڵاشدا (شوێنی ئاڵوگۆڕ)",
        labelEn: "Placental Chorionic Villi (Diffusion Site)",
        desc: "وێڵاش لە گۆچکەکانی کۆریۆنی + ناوپۆشی منداڵدان پێکدێت (پاش ~٢ هەفتە دروستدەبێت)؛ لە هەفتەی ٢دا HCG دەردەدات و دواتر پرۆجیسترۆن و ئیسترۆجین دەردەدات.",
        wizariNote: "تەڵەی ٢٠٢٠ خ١ و ٢٠٢٤ خ١: وێڵاش HCG و پرۆجیسترۆن و ئیسترۆجین دەردەدات (نەک FSH و LH!) و ئاڵوگۆڕ لە وێڵاشدایە نەک ناوکەپەتک."
      },
      {
        num: 9, x: 564, y: 422,
        labelKu: "ناوکەپەتک: ٢ ناوکە خوێنبەر (شین) + ١ ناوکە خوێنهێنەر (سوور)",
        labelEn: "Umbilical Cord: 2 Blue Arteries (CO₂) & 1 Red Vein (O₂)",
        desc: "کۆرپەلە بە وێڵاشەوە دەبەستێت؛ ٢ ناوکە خوێنبەر خوێنی تێر CO₂ لە کۆرپەلەوە دەبەن بۆ وێڵاش، و ١ ناوکە خوێنهێنەر خوێنی تێر O₂ لە وێڵاشەوە دەهێنێت بۆ کۆرپەلە.",
        wizariNote: "وزاری ٢٠١٨ خ١ و ٢٠٢١ خ٣: ڕەنگی ناوکە لوولەکان پێچەوانەی خوێنبەر و خوێنهێنەری گشتی لەشن! و دوای لەدایکبوون لە ماوەی 30 خولەکدا ساڕێژ دەبن."
      }
    ]
  }

);
