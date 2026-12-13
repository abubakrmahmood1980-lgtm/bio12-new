// =========================================================================
// Bio12 Master Platform — Extra HD Vector Scientific Diagrams (v2.0)
// Chapters 5, 6, 7 & 8 — 14 Standalone Museum-Grade SVG Diagrams
// IDs: diag-5-5..diag-5-8, diag-6-5..diag-6-8, diag-7-5..diag-7-7, diag-8-5..diag-8-7
// Kurdistan Region Grade 12 Scientific Biology (STRICTLY Ch 5–8 ONLY)
// =========================================================================

window.BIO12 = window.BIO12 || {};
window.BIO12.diagrams = window.BIO12.diagrams || [];

window.BIO12.diagrams.push(

  // =======================================================================
  // 1. diag-5-5 — Post-Meal Blood Glucose Curve & Pancreatic Islets (315×)
  // =======================================================================
  {
    id: "diag-5-5",
    chapter: 5,
    figRef: "شێوە 5-7 & گرافی ل 104",
    title: "گرافی خەستی گلوکۆزی خوێن و پانەبڕگەی دوورگەکانی لانگەرهانز",
    subtitle: "Post-Meal Blood Glucose Regulation Curve (p. 104), Dual Pancreas Histology (315×) & Diabetes Types",
    priority: "P0",
    testedIn: "پێداچوونەوەی ل 104 (پ7–8) • ٢٠١٧ ب، ٢٠٢١ خ١، ٢٠٢٤ خ٢ • پێشبینیکراوی ٢٠٢٦–٢٠٢٧",
    examTip: "تەڵەی گەورەی وزاری: پەنکریاس ڕژێنێکی تێکەڵە (هەم کوێرە ڕژێنە و هەم جۆگەدارە)، بەڵام «دوورگەکانی لانگەرهانز» تەنها کوێرە ڕژێنن (ئەنسۆلین و گلوکاگۆن)! لە گرافی ل 104دا دوای خواردن لە کاتژمێر 5دا گلوکۆز بەرزدەبێتەوە بۆ سەرووی 130 و ئەنسۆلین لە ماوەی 2 کاتژمێردا دایدەبەزێنێتەوە بۆ ~90 mg/100mL.",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="de55-bgL" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#111d35"/>
        <stop offset="100%" stop-color="#0a1224"/>
      </linearGradient>
      <linearGradient id="de55-bgR" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#171636"/>
        <stop offset="100%" stop-color="#0b1024"/>
      </linearGradient>
      <linearGradient id="de55-areaGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f43f5e" stop-opacity="0.42"/>
        <stop offset="55%" stop-color="#fb923c" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0.02"/>
      </linearGradient>
      <linearGradient id="de55-curveStroke" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#34d399"/>
        <stop offset="48%" stop-color="#fbbf24"/>
        <stop offset="62%" stop-color="#f43f5e"/>
        <stop offset="82%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#34d399"/>
      </linearGradient>
      <radialGradient id="de55-histBg" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stop-color="#4c1d95"/>
        <stop offset="62%" stop-color="#3b0764"/>
        <stop offset="100%" stop-color="#1e1b4b"/>
      </radialGradient>
      <radialGradient id="de55-islet" cx="44%" cy="42%" r="58%">
        <stop offset="0%" stop-color="#fbcfe8"/>
        <stop offset="55%" stop-color="#f472b6"/>
        <stop offset="100%" stop-color="#be185d"/>
      </radialGradient>
      <radialGradient id="de55-acinar" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#7c3aed"/>
        <stop offset="100%" stop-color="#4c1d95"/>
      </radialGradient>
      <linearGradient id="de55-duct" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#0284c7"/>
        <stop offset="50%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#0369a1"/>
      </linearGradient>
      <filter id="de55-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3.5" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <marker id="de55-arrRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fb7185"/>
      </marker>
      <marker id="de55-arrBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#38bdf8"/>
      </marker>
      <marker id="de55-arrGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#34d399"/>
      </marker>
    </defs>

    <!-- ============ LEFT PANEL: POST-MEAL BLOOD GLUCOSE GRAPH (p. 104) ============ -->
    <rect x="14" y="14" width="444" height="492" rx="16" fill="url(#de55-bgL)" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="14" y="14" width="444" height="36" rx="16" fill="#0c4a6e" opacity="0.65"/>
    <rect x="14" y="34" width="444" height="16" fill="#0c4a6e" opacity="0.65"/>

    <!-- Graph Plot Grid (x: 78..434 => 356px for 0..10 hrs; y: 80..320 => 240px for 150..30 mg/100mL) -->
    <!-- y-scale: 150->80, 120->140, 90->200, 60->260, 30->320 (2px per mg) -->
    <!-- x-scale: 0->78, 2->149, 4->220, 5->256, 6->291, 8->362, 10->434 (35.6px per hr) -->
    <rect x="78" y="80" width="356" height="240" rx="6" fill="#081020" stroke="#1e3a5f" stroke-width="1.2"/>
    <!-- Normal Homeostasis Band (80..100 mg => y:180..220) -->
    <rect x="78" y="182" width="356" height="36" fill="#10b981" opacity="0.14"/>
    <line x1="78" y1="200" x2="434" y2="200" stroke="#34d399" stroke-width="1.4" stroke-dasharray="5,4"/>
    <!-- Horizontal Gridlines -->
    <g stroke="#334155" stroke-width="0.9" opacity="0.65">
      <line x1="78" y1="80" x2="434" y2="80"/>
      <line x1="78" y1="140" x2="434" y2="140"/>
      <line x1="78" y1="260" x2="434" y2="260"/>
      <line x1="78" y1="320" x2="434" y2="320"/>
    </g>
    <!-- Vertical Gridlines -->
    <g stroke="#334155" stroke-width="0.8" stroke-dasharray="3,4" opacity="0.55">
      <line x1="149" y1="80" x2="149" y2="320"/>
      <line x1="220" y1="80" x2="220" y2="320"/>
      <line x1="256" y1="80" x2="256" y2="320" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="4,3" opacity="0.85"/>
      <line x1="291" y1="80" x2="291" y2="320"/>
      <line x1="362" y1="80" x2="362" y2="320"/>
    </g>
    <!-- Axes -->
    <path d="M78,74 L78,320 L440,320" fill="none" stroke="#94a3b8" stroke-width="2"/>

    <!-- Shaded Area Under Glucose Curve -->
    <path d="M78,204 C112,202 150,208 188,214 C216,216 238,212 256,204 C268,184 278,108 292,102 C308,96 322,158 344,192 C362,216 382,206 434,200 L434,320 L78,320 Z" fill="url(#de55-areaGrad)"/>

    <!-- Blood Glucose Curve (Baseline ~90 -> Slight Fasting Dip -> Meal at Hr 5 -> Peak ~139 at Hr 6 -> Insulin Normalizes by Hr 7-8) -->
    <path d="M78,204 C112,202 150,208 188,214 C216,216 238,212 256,204 C268,184 278,108 292,102 C308,96 322,158 344,192 C362,216 382,206 434,200" fill="none" stroke="url(#de55-curveStroke)" stroke-width="4" stroke-linecap="round" filter="url(#de55-glow)"/>

    <!-- Key Markers on Curve -->
    <!-- Fasting Glucagon Dip -->
    <circle cx="188" cy="214" r="6" fill="#10b981" stroke="#ecfdf5" stroke-width="1.8"/>
    <path d="M188,244 L188,224" stroke="#34d399" stroke-width="2.2" marker-end="url(#de55-arrGreen)"/>
    <!-- Meal Marker at Hour 5 -->
    <circle cx="256" cy="204" r="6.5" fill="#f59e0b" stroke="#fef3c7" stroke-width="2"/>
    <path d="M256,312 L256,282" stroke="#fbbf24" stroke-width="2.2"/>
    <!-- Peak Glucose (>135 mg/100mL) -->
    <circle cx="292" cy="102" r="7" fill="#f43f5e" stroke="#ffe4e6" stroke-width="2"/>
    <!-- Insulin Drop Arrow -->
    <path d="M312,118 Q336,136 346,174" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4,2" marker-end="url(#de55-arrBlue)"/>
    <!-- Normalized 2h after meal -->
    <circle cx="362" cy="206" r="6" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.8"/>

    <!-- Bottom Strip inside Left Panel: Diabetes & Hypoglycemia Clinical Cards -->
    <rect x="28" y="366" width="134" height="124" rx="11" fill="#1e1b38" stroke="#f43f5e" stroke-width="1.4"/>
    <circle cx="52" cy="390" r="12" fill="#be185d" opacity="0.35" stroke="#fb7185" stroke-width="1.3"/>
    <path d="M46,390 L58,390 M52,384 L52,396" stroke="#fda4af" stroke-width="2"/>

    <rect x="170" y="366" width="134" height="124" rx="11" fill="#1b2238" stroke="#fb923c" stroke-width="1.4"/>
    <circle cx="194" cy="390" r="12" fill="#9a3412" opacity="0.4" stroke="#fb923c" stroke-width="1.3"/>
    <rect x="188" y="385" width="12" height="10" rx="2" fill="none" stroke="#fed7aa" stroke-width="1.6"/>

    <rect x="312" y="366" width="132" height="124" rx="11" fill="#0f2938" stroke="#38bdf8" stroke-width="1.4"/>
    <circle cx="336" cy="390" r="12" fill="#0369a1" opacity="0.4" stroke="#38bdf8" stroke-width="1.3"/>
    <path d="M336,384 L336,396 M331,392 L336,397 L341,392" fill="none" stroke="#7dd3fc" stroke-width="1.8"/>

    <!-- ============ RIGHT PANEL: PANCREAS HISTOLOGY 315× (Fig 5-7) ============ -->
    <rect x="472" y="14" width="314" height="492" rx="16" fill="url(#de55-bgR)" stroke="#f472b6" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="472" y="14" width="314" height="36" rx="16" fill="#831843" opacity="0.68"/>
    <rect x="472" y="34" width="314" height="16" fill="#831843" opacity="0.68"/>

    <!-- Circular Microscope Field of View (315×, center 629, 206, r=132) -->
    <circle cx="629" cy="206" r="136" fill="#0f172a" stroke="#475569" stroke-width="3"/>
    <circle cx="629" cy="206" r="128" fill="url(#de55-histBg)" stroke="#a855f7" stroke-width="1.5"/>

    <!-- Surrounding Darker Exocrine Acinar Clusters (Digestive Juice Producers) -->
    <g fill="url(#de55-acinar)" stroke="#c084fc" stroke-width="1.1" opacity="0.9">
      <circle cx="546" cy="144" r="24"/><circle cx="598" cy="110" r="23"/><circle cx="664" cy="108" r="24"/>
      <circle cx="712" cy="146" r="24"/><circle cx="724" cy="206" r="24"/><circle cx="708" cy="266" r="24"/>
      <circle cx="660" cy="298" r="23"/><circle cx="596" cy="300" r="23"/><circle cx="546" cy="266" r="24"/>
      <circle cx="534" cy="204" r="24"/>
    </g>
    <!-- Acinar Cell Nuclei & Zymogen Granules -->
    <g fill="#e9d5ff" opacity="0.55">
      <circle cx="540" cy="138" r="4"/><circle cx="553" cy="148" r="3.5"/>
      <circle cx="596" cy="106" r="4"/><circle cx="668" cy="104" r="4"/>
      <circle cx="716" cy="144" r="4"/><circle cx="728" cy="204" r="4"/>
      <circle cx="712" cy="270" r="4"/><circle cx="662" cy="302" r="4"/>
      <circle cx="594" cy="304" r="4"/><circle cx="542" cy="270" r="4"/>
      <circle cx="530" cy="202" r="4"/>
    </g>

    <!-- Exocrine Pancreatic Duct Carrying Digestive Juices Out (Secretin Target!) -->
    <path d="M712,262 C730,276 742,296 746,326" fill="none" stroke="url(#de55-duct)" stroke-width="14" stroke-linecap="round"/>
    <path d="M712,262 C730,276 742,296 746,326" fill="none" stroke="#bae6fd" stroke-width="2" stroke-dasharray="5,4"/>

    <!-- Central Lighter Pink Islet of Langerhans (Endocrine Cluster — Insulin & Glucagon!) -->
    <path d="M584,168 C604,142 664,142 682,172 C698,198 688,248 656,262 C622,276 576,258 570,224 C566,200 572,182 584,168 Z" fill="url(#de55-islet)" stroke="#fdf2f8" stroke-width="2.2" filter="url(#de55-glow)"/>
    <!-- Endocrine Islet Cells + Tiny Fenestrated Blood Capillaries Inside Islet -->
    <g fill="#fce7f3" stroke="#9d174d" stroke-width="0.9">
      <circle cx="606" cy="184" r="10"/><circle cx="634" cy="176" r="10"/><circle cx="660" cy="192" r="10"/>
      <circle cx="596" cy="214" r="10"/><circle cx="628" cy="212" r="11"/><circle cx="658" cy="226" r="10"/>
      <circle cx="614" cy="242" r="10"/><circle cx="644" cy="246" r="9.5"/>
    </g>
    <g fill="#831843">
      <circle cx="606" cy="184" r="3.5"/><circle cx="634" cy="176" r="3.5"/><circle cx="660" cy="192" r="3.5"/>
      <circle cx="596" cy="214" r="3.5"/><circle cx="628" cy="212" r="4"/><circle cx="658" cy="226" r="3.5"/>
      <circle cx="614" cy="242" r="3.5"/><circle cx="644" cy="246" r="3.5"/>
    </g>
    <!-- Red Blood Capillary Exiting Islet Directly to Bloodstream -->
    <path d="M622,206 C600,220 572,238 548,242" fill="none" stroke="#ef4444" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M622,206 C600,220 572,238 548,242" fill="none" stroke="#fecaca" stroke-width="1.3" stroke-dasharray="4,3"/>

    <!-- Antagonistic Hormone Summary Boxes Below Microscope -->
    <rect x="488" y="366" width="282" height="58" rx="10" fill="#0f2942" stroke="#38bdf8" stroke-width="1.4"/>
    <rect x="488" y="434" width="282" height="58" rx="10" fill="#062c22" stroke="#34d399" stroke-width="1.4"/>
    <path d="M629,424 L629,434" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="2,2"/>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="236" y="37" text-anchor="middle" fill="#e0f2fe" font-size="12.5">گرافی خەستی گلوکۆزی خوێن پاش خۆراک خواردن (ل 104)</text>
      <text x="629" y="37" text-anchor="middle" fill="#fce7f3" font-size="12.5">شێوە 5-7: پانەبڕگەی پەنکریاس (315×)</text>

      <!-- Y-axis ticks & label -->
      <text x="70" y="84" text-anchor="end" fill="#cbd5e1" font-size="10">150</text>
      <text x="70" y="144" text-anchor="end" fill="#cbd5e1" font-size="10">120</text>
      <text x="70" y="204" text-anchor="end" fill="#34d399" font-size="10.5">90</text>
      <text x="70" y="264" text-anchor="end" fill="#cbd5e1" font-size="10">60</text>
      <text x="70" y="324" text-anchor="end" fill="#cbd5e1" font-size="10">30</text>
      <text x="34" y="200" text-anchor="middle" fill="#94a3b8" font-size="10" transform="rotate(-90 34 200)">خەستی گلوکۆز (mg / 100 mL)</text>

      <!-- X-axis ticks & label -->
      <text x="78" y="336" text-anchor="middle" fill="#cbd5e1" font-size="10">0</text>
      <text x="149" y="336" text-anchor="middle" fill="#cbd5e1" font-size="10">2</text>
      <text x="220" y="336" text-anchor="middle" fill="#cbd5e1" font-size="10">4</text>
      <text x="256" y="336" text-anchor="middle" fill="#fde047" font-size="10.5">5</text>
      <text x="291" y="336" text-anchor="middle" fill="#cbd5e1" font-size="10">6</text>
      <text x="362" y="336" text-anchor="middle" fill="#cbd5e1" font-size="10">8</text>
      <text x="434" y="336" text-anchor="middle" fill="#cbd5e1" font-size="10">10</text>
      <text x="256" y="354" text-anchor="middle" fill="#94a3b8" font-size="10.5">کات (بە کاتژمێر)</text>

      <!-- Graph callouts -->
      <text x="144" y="176" text-anchor="middle" fill="#6ee7b7" font-size="9.5">ئاستی سروشتی (~90)</text>
      <text x="188" y="256" text-anchor="middle" fill="#34d399" font-size="9.5">گلوکاگۆن (نێوان ژەمەکان)</text>
      <text x="256" y="276" text-anchor="middle" fill="#fde047" font-size="10">خۆراک خواردن</text>
      <text x="292" y="92" text-anchor="middle" fill="#fda4af" font-size="10">لووتکە (&gt;130)</text>
      <text x="378" y="142" text-anchor="middle" fill="#7dd3fc" font-size="10">ئەنسۆلین دوای</text>
      <text x="378" y="156" text-anchor="middle" fill="#7dd3fc" font-size="10">٢ کاتژمێر</text>

      <!-- 3 Clinical Cards Labels -->
      <text x="108" y="394" text-anchor="middle" fill="#fda4af" font-size="10.5">شەکرەی جۆری I</text>
      <text x="95" y="420" text-anchor="middle" fill="#e2e8f0" font-size="9.2">خۆییە بەرگرییە نەخۆشی</text>
      <text x="95" y="438" text-anchor="middle" fill="#cbd5e1" font-size="9">تێکدانی خانەکانی ئەنسۆلین</text>
      <text x="95" y="458" text-anchor="middle" fill="#fecdd3" font-size="9">چارەسەر: دەرزی ئەنسۆلین</text>
      <text x="95" y="476" text-anchor="middle" fill="#fecdd3" font-size="8.8">یان چاندنی لانگەرهانز</text>

      <text x="252" y="394" text-anchor="middle" fill="#fdba74" font-size="10.5">شەکرەی جۆری II</text>
      <text x="237" y="420" text-anchor="middle" fill="#e2e8f0" font-size="9.2">باوترە • دوای ٤٠ ساڵی</text>
      <text x="237" y="438" text-anchor="middle" fill="#cbd5e1" font-size="9">کەمی وەڵامدانەوەی وەرگر</text>
      <text x="237" y="458" text-anchor="middle" fill="#fed7aa" font-size="9">هۆکار: قەڵەوی و سستی</text>
      <text x="237" y="476" text-anchor="middle" fill="#fed7aa" font-size="8.8">چارەسەر: وەرزش و پارێز</text>

      <text x="394" y="394" text-anchor="middle" fill="#7dd3fc" font-size="10.5">کەمی شەکر</text>
      <text x="378" y="420" text-anchor="middle" fill="#e2e8f0" font-size="9.2">زێدەڕۆیی لە ئەنسۆلین</text>
      <text x="378" y="438" text-anchor="middle" fill="#cbd5e1" font-size="9">سستی، وڕبوون، توڕەبوون</text>
      <text x="378" y="458" text-anchor="middle" fill="#bae6fd" font-size="9">جووڵەی زێدەڕۆ ← بورانەوە</text>
      <text x="378" y="476" text-anchor="middle" fill="#6ee7b7" font-size="8.8">بەدوایدا: گلوکاگۆن+ئیپینیفرین</text>

      <!-- Right Microscope Labels -->
      <text x="629" y="136" text-anchor="middle" fill="#fdf2f8" font-size="10.5">دوورگەکانی لانگەرهانز</text>
      <text x="530" y="96" text-anchor="middle" fill="#d8b4fe" font-size="9.5">خانە جۆگەدارەکان</text>
      <text x="742" y="346" text-anchor="middle" fill="#7dd3fc" font-size="9.5">جۆگەی هەرسە ئاوگ</text>
      <text x="518" y="254" text-anchor="middle" fill="#fca5a5" font-size="9.5">خوێن</text>

      <!-- Antagonistic Summary Boxes -->
      <text x="629" y="388" text-anchor="middle" fill="#7dd3fc" font-size="11.5">ئەنسۆلین (Insulin) ↓ گلوکۆزی خوێن</text>
      <text x="629" y="410" text-anchor="middle" fill="#cbd5e1" font-size="9.5">خانەکانی لەش (بەتایبەت ماسولکە) گلوکۆز کۆدەکەنەوە/بەکاردێنن</text>

      <text x="629" y="456" text-anchor="middle" fill="#6ee7b7" font-size="11.5">گلوکاگۆن (Glucagon) ↑ گلوکۆزی خوێن</text>
      <text x="629" y="478" text-anchor="middle" fill="#cbd5e1" font-size="9.5">خانەکانی جگەر گلایکۆجین هەڵدەوەشێنن و گلوکۆز دەدەنە خوێن</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 118, y: 202,
        labelKu: "ئاستی سروشتیی گلوکۆزی خوێن (~90 mg/100mL)",
        labelEn: "Normal Fasting Blood Glucose Baseline",
        desc: "پێش خۆراک خواردن، خەستی گلوکۆز لە خوێندا بە شێوەیەکی جێگیر لە نزیکەی 90 mg/100mL دەمێنێتەوە بە هاوسەنگی نێوان ئەنسۆلین و گلوکاگۆن.",
        wizariNote: "ئەنسۆلین و گلوکاگۆن «هاودژە هۆرمۆنن» چونکە بە جووتە و بە کاریگەری پێچەوانە هاوسەنگی گلوکۆز دەپارێزن (بێ کۆنترۆڵی ژێرمێشکە ڕژێن!)."
      },
      {
        num: 2, x: 188, y: 214,
        labelKu: "دەردانی گلوکاگۆن لە نێوان ژەمەکاندا",
        labelEn: "Glucagon Action Between Meals",
        desc: "کاتێک خەستی گلوکۆز لە نێوان ژەمەکاندا کەمێک دادەبەزێت، دوورگەکانی لانگەرهانز گلوکاگۆن دەردەدەن کە خانەکانی جگەر هاندەدات گلوکۆز بنێرنە ناو خوێن.",
        wizariNote: "خانەی ئامانجی سەرەکی گلوکاگۆن خانەکانی جگەرن (و شوێنەکانی کۆکردنەوە)، و بە سیستەمی نێردراوی دووەم (AMPـی ئەڵقەیی) کاردەکات."
      },
      {
        num: 3, x: 256, y: 204,
        labelKu: "کاتی خۆراک خواردن (کاتژمێر ٥)",
        labelEn: "Meal Ingestion Point (~Hour 5)",
        desc: "پاش خواردنی ژەمێکی خۆراک لە کاتژمێر 5دا، کاربۆهیدرات هەرس دەکرێت و گلوکۆز دەچێتە ناو خوێنەوە و خەستییەکەی بە خێرایی بەرزدەبێتەوە.",
        wizariNote: "پرسیاری 7ـی پێداچوونەوەی بەند (ل 104): ڕاستەوخۆ دوای خۆراک خواردن خەستی گلوکۆز لە خوێندا بەرزدەبێتەوە."
      },
      {
        num: 4, x: 292, y: 102,
        labelKu: "لووتکەی گلوکۆزی خوێن (>130 mg/100mL)",
        labelEn: "Post-Prandial Glucose Peak",
        desc: "لە ماوەی یەک کاتژمێر دوای خواردن، گلوکۆز دەگاتە سەرووی 130 mg/100mL؛ ئەم بەرزییە ڕاستەوخۆ دوورگەکانی لانگەرهانز وریادەکاتەوە بۆ دەردانی ئەنسۆلین.",
        wizariNote: "لە نەخۆشی شەکرەدا گلوکۆزی زیادە ڕێگە لە گورچیلەکان دەگرێت بۆ دووبارە مژینەوەی ئاو ← بڕێکی زۆر میز ← وشکبوونەوە!"
      },
      {
        num: 5, x: 356, y: 196,
        labelKu: "ئاساییکردنەوە بە ئەنسۆلین (پاش ٢ کاتژمێر)",
        labelEn: "Insulin-Driven Normalization (2 Hours Post-Meal)",
        desc: "ئەنسۆلین هانی خانەکانی لەش (بەتایبەتی ماسولکەکان و جگەر) دەدات گلوکۆز لە خوێنەوە وەربگرن بۆ کۆکردنەوە یان وزە، تا خەستی دەگەڕێتەوە ئاستی سروشتی.",
        wizariNote: "پرسیاری 8ـی ل 104: ئەنسۆلین بەرپرسە لە گۆڕان (دابەزین)ی خەستی گلوکۆز پاش دوو کاتژمێر لە خواردنی خۆراک."
      },
      {
        num: 6, x: 629, y: 206,
        labelKu: "دوورگەکانی لانگەرهانز (کوێرەخانە ڕەنگ کاڵەکان)",
        labelEn: "Islets of Langerhans (Endocrine Cluster, 315×)",
        desc: "کۆبوونەوەی کوێرەخانەی تایبەتمەندن لە پەنکریاسدا کە لە بڕگەی مایکرۆسکۆپیدا ڕەنگیان کاڵترە و هەردوو پیپتیدە هۆرمۆنی ئەنسۆلین و گلوکاگۆن دەردەدەنە ناو خوێن.",
        wizariNote: "تەڵەی وزاری ٢٠٢١ خ١: پەنکریاس ڕژێنی تێکەڵە، بەڵام دوورگەکانی لانگەرهانز تەنها کوێرە ڕژێنن (هەرسە ئاوگ دەرناپەڕێنن!)."
      },
      {
        num: 7, x: 716, y: 274,
        labelKu: "خانە جۆگەدارەکانی پەنکریاس و جۆگەی هەرس",
        labelEn: "Exocrine Acinar Cells & Pancreatic Duct",
        desc: "خانە تۆخەکانی دەوری دوورگەکانی لانگەرهانز ڕژێنی جۆگەدارن، هەرسە ئاوگ بەرهەمدێنن و لە ڕێی جۆگەوە دەینێرن بۆ ڕیخۆڵە باریکە.",
        wizariNote: "تەنها ئەم خانە جۆگەدارانەی پەنکریاس خانەی ئامانجی هۆرمۆنی «سیکریتین»ـن (نەک دوورگەکانی لانگەرهانز!)."
      },
      {
        num: 8, x: 378, y: 424,
        labelKu: "شەکرەی جۆری I و II و کەمی شەکر (Hypoglycemia)",
        labelEn: "Diabetes Type I, Type II & Hypoglycemia",
        desc: "جۆری I خۆییە بەرگرییە و دەرزی ئەنسۆلینی دەوێت؛ جۆری II باوترە و دوای ٤٠ ساڵییە؛ کەمی شەکر لە زێدەڕۆیی ئەنسۆلینەوە ڕوودەدات.",
        wizariNote: "وردەکاری ل 100: لە کاتی کەمی شەکردا (سستی، وڕبوون، توڕەبوون، جووڵەی زێدەڕۆ) بەدوایدا هەردوو هۆرمۆنی «گلوکاگۆن و ئیپینیفرین» دەردەدرێن!"
      }
    ]
  },

  // =======================================================================
  // 2. diag-5-6 — Pineal Gland (Fig 5-8), Thymus, Digestive & Local Hormones
  // =======================================================================
  {
    id: "diag-5-6",
    chapter: 5,
    figRef: "شێوە 5-8 & ل 91، 93، 100",
    title: "ڕژێنی کاژیی (میلاتۆنین)، ثایمۆس، هەرسەخانەکان و دەمارە پیپتید/پرۆستاگلاندین",
    subtitle: "Pineal Gland (Fig 5-8) & Melatonin Rhythm, Thymus, Gastrin/Secretin & Neuropeptides/Prostaglandins",
    priority: "P0",
    testedIn: "٢٠١٤–٢٠٢٤ • ٢٠٢٥–٢٠٢٦ خ٢ (پ28، پ30) • پێشبینیکراوی ٢٠٢٦–٢٠٢٧",
    examTip: "سێ تەڵەی زێڕینی وزاری: (١) لە شێوە 5-8دا شوێنی ڕژێنی کاژیی لە پشت ژێرلانک و سەروو/پشتی ژێرمێشکە ڕژێنە و لە شەودا میلاتۆنین زیاد دەکات! (٢) ڕژێنەکان پرۆستاگلاندین دەرناپەڕێنن (زۆربەی خانەکانی لەش دەریدەدەن) و ئەسپرین/ئەسیتامینۆفین دروستبوونی پرۆستاگلاندین دەوەستێنن. (٣) سیکریتین لە ڕیخۆڵە باریکەوە کار لە خانە جۆگەدارەکانی پەنکریاس دەکات.",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="de56-plate" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#131e36"/>
        <stop offset="100%" stop-color="#0a1122"/>
      </linearGradient>
      <linearGradient id="de56-brain" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#475569"/>
        <stop offset="55%" stop-color="#334155"/>
        <stop offset="100%" stop-color="#1e293b"/>
      </linearGradient>
      <radialGradient id="de56-pinealGlow" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="55%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#b45309"/>
      </radialGradient>
      <linearGradient id="de56-nightGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#1e1b4b" stop-opacity="0.75"/>
        <stop offset="28%" stop-color="#0284c7" stop-opacity="0.22"/>
        <stop offset="68%" stop-color="#0284c7" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0.8"/>
      </linearGradient>
      <linearGradient id="de56-thymus" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#34d399"/>
        <stop offset="100%" stop-color="#047857"/>
      </linearGradient>
      <linearGradient id="de56-stomach" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fb7185"/>
        <stop offset="100%" stop-color="#9f1239"/>
      </linearGradient>
      <linearGradient id="de56-intestine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#fbbf24"/>
        <stop offset="100%" stop-color="#d97706"/>
      </linearGradient>
      <marker id="de56-arrCyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#38bdf8"/>
      </marker>
      <marker id="de56-arrGold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fde047"/>
      </marker>
      <marker id="de56-arrGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#34d399"/>
      </marker>
      <marker id="de56-arrRose" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fb7185"/>
      </marker>
    </defs>

    <!-- ============ TOP-LEFT: FIG 5-8 SAGITTAL BRAIN — PINEAL, HYPOTHALAMUS, PITUITARY ============ -->
    <rect x="14" y="14" width="380" height="286" rx="16" fill="url(#de56-plate)" stroke="#f59e0b" stroke-opacity="0.5" stroke-width="1.5"/>
    <rect x="14" y="14" width="380" height="32" rx="16" fill="#451a03" opacity="0.72"/>
    <rect x="14" y="30" width="380" height="16" fill="#451a03" opacity="0.72"/>

    <!-- Sagittal Brain Silhouette -->
    <g transform="translate(36, 56)">
      <!-- Cerebral Hemisphere Outer Outline -->
      <path d="M40,118 C14,96 20,40 62,18 C108,-6 184,-4 226,24 C260,46 270,92 252,126 C238,150 212,158 190,152 C176,148 164,138 150,136 C130,134 118,144 96,144 C72,144 54,132 40,118 Z" fill="url(#de56-brain)" stroke="#94a3b8" stroke-width="1.6"/>
      <!-- Corpus Callosum Arch -->
      <path d="M78,86 C94,54 164,52 194,76 C198,82 190,90 180,86 C156,70 106,72 90,94 C82,98 74,92 78,86 Z" fill="#cbd5e1" opacity="0.55" stroke="#e2e8f0" stroke-width="1"/>
      <!-- Cerebellum -->
      <path d="M188,150 C216,146 244,158 242,184 C240,206 212,216 186,204 C174,196 174,162 188,150 Z" fill="#64748b" stroke="#94a3b8" stroke-width="1.4"/>
      <path d="M192,164 Q214,174 234,168 M188,180 Q212,188 234,182 M194,194 Q212,198 228,194" fill="none" stroke="#cbd5e1" stroke-width="1.1" opacity="0.5"/>
      <!-- Brainstem (Midbrain, Pons, Medulla) -->
      <path d="M148,136 C166,138 178,150 176,174 C174,192 164,206 168,230 L144,230 C142,204 134,184 132,166 C130,150 136,138 148,136 Z" fill="#475569" stroke="#94a3b8" stroke-width="1.3"/>
      <!-- Thalamus Oval -->
      <ellipse cx="144" cy="106" rx="28" ry="17" fill="#6366f1" opacity="0.45" stroke="#a5b4fc" stroke-width="1.2"/>
      <!-- 1. Hypothalamus (purple funnel under thalamus) -->
      <path d="M110,114 C122,110 138,116 138,128 C134,136 122,138 114,132 Z" fill="#a855f7" stroke="#f3e8ff" stroke-width="1.6"/>
      <!-- 2. Pituitary Gland (reddish dual-lobe hanging from stalk) -->
      <line x1="118" y1="134" x2="112" y2="148" stroke="#e9d5ff" stroke-width="2.4"/>
      <ellipse cx="106" cy="154" rx="9" ry="7.5" fill="#f43f5e" stroke="#fecdd3" stroke-width="1.5"/>
      <ellipse cx="117" cy="154" rx="7" ry="6.5" fill="#fb923c" stroke="#fed7aa" stroke-width="1.4"/>
      <!-- 3. PINEAL GLAND (Glowing Gold Pinecone at posterior base of thalamus/brain!) -->
      <circle cx="182" cy="112" r="18" fill="#f59e0b" opacity="0.22"/>
      <ellipse cx="182" cy="112" rx="9.5" ry="7" transform="rotate(-18 182 112)" fill="url(#de56-pinealGlow)" stroke="#fef08a" stroke-width="2"/>
      <!-- Callout pointers -->
      <line x1="188" y1="106" x2="238" y2="70" stroke="#fde047" stroke-width="1.6" stroke-dasharray="3,2"/>
      <line x1="114" y1="120" x2="48" y2="150" stroke="#c084fc" stroke-width="1.5" stroke-dasharray="3,2"/>
      <line x1="104" y1="160" x2="54" y2="196" stroke="#fb7185" stroke-width="1.5" stroke-dasharray="3,2"/>
    </g>

    <!-- ============ BOTTOM-LEFT: MELATONIN CIRCADIAN CURVE (DAY vs NIGHT) ============ -->
    <rect x="14" y="312" width="380" height="194" rx="16" fill="url(#de56-plate)" stroke="#6366f1" stroke-opacity="0.5" stroke-width="1.5"/>
    <!-- Day/Night Sky Band inside chart (x: 52..374, y: 356..466) -->
    <rect x="52" y="356" width="322" height="110" rx="8" fill="url(#de56-nightGrad)" stroke="#334155" stroke-width="1.2"/>
    <!-- Sun & Moon Icons -->
    <circle cx="212" cy="376" r="10" fill="#fde047" stroke="#fef08a" stroke-width="1.5"/>
    <path d="M92,368 A10,10 0 1,0 102,384 A8,8 0 1,1 92,368 Z" fill="#e0e7ff"/>
    <path d="M336,368 A10,10 0 1,0 346,384 A8,8 0 1,1 336,368 Z" fill="#e0e7ff"/>
    <!-- Melatonin Concentration Curve (High at Night, Drops Sharply in Day, Rises Again at Night) -->
    <path d="M56,384 C84,368 110,378 134,424 C156,456 190,458 214,458 C242,458 272,454 294,420 C316,382 342,368 370,382" fill="none" stroke="#c084fc" stroke-width="3.8" stroke-linecap="round"/>
    <circle cx="94" cy="376" r="5" fill="#e879f9" stroke="#ffffff" stroke-width="1.4"/>
    <circle cx="212" cy="458" r="5" fill="#38bdf8" stroke="#ffffff" stroke-width="1.4"/>
    <circle cx="338" cy="376" r="5" fill="#e879f9" stroke="#ffffff" stroke-width="1.4"/>

    <!-- ============ TOP-RIGHT: THYMUS + STOMACH (GASTRIN) + SMALL INTESTINE (SECRETIN) ============ -->
    <rect x="408" y="14" width="378" height="286" rx="16" fill="url(#de56-plate)" stroke="#34d399" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="408" y="14" width="378" height="32" rx="16" fill="#064e3b" opacity="0.72"/>
    <rect x="408" y="30" width="378" height="16" fill="#064e3b" opacity="0.72"/>

    <!-- Sub-Box A: Thymus Gland Behind Sternum -->
    <rect x="422" y="56" width="166" height="232" rx="12" fill="#0c1b2e" stroke="#10b981" stroke-opacity="0.45" stroke-width="1.2"/>
    <!-- Lungs Silhouette + Sternum Outline + Thymus Behind It -->
    <g transform="translate(454, 80)">
      <path d="M36,16 C12,24 2,66 10,104 C16,118 32,114 38,96 Z" fill="#1e3a5f" stroke="#475569" stroke-width="1.2"/>
      <path d="M64,16 C88,24 98,66 90,104 C84,118 68,114 62,96 Z" fill="#1e3a5f" stroke="#475569" stroke-width="1.2"/>
      <!-- Sternum (Semi-transparent overlay showing Thymus is BEHIND sternum!) -->
      <path d="M44,8 L56,8 L55,104 L50,114 L45,104 Z" fill="#94a3b8" opacity="0.28" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3,2"/>
      <!-- Bilobed Thymus Gland -->
      <path d="M48,26 C36,24 32,42 36,60 C40,72 48,74 50,64 C52,74 60,72 64,60 C68,42 64,24 52,26 Z" fill="url(#de56-thymus)" stroke="#a7f3d0" stroke-width="1.6"/>
      <!-- T-cell maturation icons -->
      <path d="M50,76 L50,126" stroke="#34d399" stroke-width="2.2" marker-end="url(#de56-arrGreen)"/>
      <circle cx="32" cy="144" r="11" fill="#065f46" stroke="#6ee7b7" stroke-width="1.4"/>
      <circle cx="68" cy="144" r="11" fill="#065f46" stroke="#6ee7b7" stroke-width="1.4"/>
    </g>

    <!-- Sub-Box B: Non-Gland Digestive Endocrine Cells (Stomach Gastrin & Intestine Secretin) -->
    <rect x="598" y="56" width="174" height="232" rx="12" fill="#1a162e" stroke="#fb7185" stroke-opacity="0.45" stroke-width="1.2"/>
    <!-- Stomach J-shape -->
    <path d="M648,84 C644,104 626,118 632,142 C638,162 666,166 686,154 C702,144 696,118 674,114 C664,112 662,98 662,84 Z" fill="url(#de56-stomach)" stroke="#fecdd3" stroke-width="1.5"/>
    <!-- Gastrin Self-Loop on Stomach Wall -->
    <path d="M694,126 C720,122 720,148 692,148" fill="none" stroke="#fda4af" stroke-width="2" marker-end="url(#de56-arrRose)"/>
    <!-- Duodenum / Small Intestine C-Loop -->
    <path d="M634,154 C614,168 614,202 638,214 C654,222 676,220 692,226" fill="none" stroke="url(#de56-intestine)" stroke-width="14" stroke-linecap="round"/>
    <!-- Mini Exocrine Pancreas Leaf Targeted by Secretin -->
    <path d="M666,184 C684,174 724,178 742,188 C750,192 746,204 732,206 C708,208 678,202 666,184 Z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.4"/>
    <path d="M632,210 Q662,216 692,202" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="3,2" marker-end="url(#de56-arrCyan)"/>

    <!-- ============ BOTTOM-RIGHT: NEUROPEPTIDES & PROSTAGLANDINS (l 93) ============ -->
    <rect x="408" y="312" width="378" height="194" rx="16" fill="url(#de56-plate)" stroke="#c084fc" stroke-opacity="0.5" stroke-width="1.5"/>
    <!-- Two Side-by-Side Local Hormone Cards -->
    <rect x="422" y="348" width="170" height="146" rx="11" fill="#1e1538" stroke="#a855f7" stroke-width="1.3"/>
    <!-- Neuron Synaptic Block Icon (Enkephalin blocking pain) -->
    <path d="M442,388 L496,388" stroke="#c084fc" stroke-width="4" stroke-linecap="round"/>
    <circle cx="504" cy="388" r="7" fill="#a855f7" stroke="#f3e8ff" stroke-width="1.3"/>
    <path d="M518,388 L566,388" stroke="#64748b" stroke-width="3" stroke-dasharray="4,3"/>
    <line x1="511" y1="376" x2="511" y2="400" stroke="#f43f5e" stroke-width="2.6"/>

    <rect x="602" y="348" width="170" height="146" rx="11" fill="#231624" stroke="#fb923c" stroke-width="1.3"/>
    <!-- Injured Tissue + Aspirin/Acetaminophen Stop Icon -->
    <path d="M626,384 Q648,370 670,384 T714,384" fill="none" stroke="#fb923c" stroke-width="2.6"/>
    <circle cx="652" cy="386" r="5" fill="#fde047"/><circle cx="672" cy="382" r="5" fill="#fb923c"/>
    <circle cx="726" cy="384" r="12" fill="#991b1b" stroke="#fca5a5" stroke-width="1.8"/>
    <line x1="719" y1="377" x2="733" y2="391" stroke="#ffffff" stroke-width="2.2"/>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="204" y="35" text-anchor="middle" fill="#fef08a" font-size="12">شێوە 5-8: ڕژێنی کاژیی، ژێرلانک و ژێرمێشکە ڕژێن</text>
      <text x="597" y="35" text-anchor="middle" fill="#a7f3d0" font-size="12">ثایمۆسە ڕژێن و هۆرمۆنەکانی هەرسە خانەکان</text>

      <!-- Brain Labels (Fig 5-8) -->
      <rect x="278" y="102" width="104" height="24" rx="6" fill="#451a03" stroke="#fde047"/>
      <text x="330" y="118" text-anchor="middle" fill="#fef08a" font-size="10.5">ڕژێنی کاژیی ★</text>

      <rect x="22" y="196" width="76" height="22" rx="6" fill="#2e1065" stroke="#c084fc"/>
      <text x="60" y="211" text-anchor="middle" fill="#f3e8ff" font-size="10">ژێرلانک</text>

      <rect x="22" y="246" width="94" height="22" rx="6" fill="#4c0519" stroke="#fb7185"/>
      <text x="69" y="261" text-anchor="middle" fill="#fecdd3" font-size="9.5">ژێرمێشکە ڕژێن</text>

      <!-- Melatonin Chart Labels -->
      <text x="204" y="336" text-anchor="middle" fill="#e9d5ff" font-size="11.5">ڕێژەی میلاتۆنین لە شەو و ڕۆژدا (شێوازەکانی نوستن)</text>
      <text x="96" y="400" text-anchor="middle" fill="#f5d0fe" font-size="10">شەو (بەرز)</text>
      <text x="212" y="400" text-anchor="middle" fill="#fef08a" font-size="10">ڕۆژ (نزم)</text>
      <text x="334" y="400" text-anchor="middle" fill="#f5d0fe" font-size="10">شەو (بەرز)</text>
      <text x="212" y="488" text-anchor="middle" fill="#cbd5e1" font-size="10">تاریکی ← میلاتۆنین زۆر زیاد دەکات • ڕووناکی ← بە ئاشکرا کەمدەکات</text>

      <!-- Thymus Labels -->
      <text x="505" y="74" text-anchor="middle" fill="#6ee7b7" font-size="11">ثایمۆسە ڕژێن</text>
      <text x="505" y="192" text-anchor="middle" fill="#cbd5e1" font-size="9.5">پشتی ئێسکی کۆڵە</text>
      <text x="486" y="228" text-anchor="middle" fill="#ecfdf5" font-size="10" direction="ltr">T</text>
      <text x="522" y="228" text-anchor="middle" fill="#ecfdf5" font-size="10" direction="ltr">T</text>
      <text x="505" y="256" text-anchor="middle" fill="#6ee7b7" font-size="9.5">ثایمۆسین ← پێگەیشتنی</text>
      <text x="505" y="272" text-anchor="middle" fill="#a7f3d0" font-size="9.5">لیمفەخانەکانی T</text>

      <!-- Digestive Hormones Labels -->
      <text x="685" y="74" text-anchor="middle" fill="#fda4af" font-size="11">گاسترین و سیکریتین</text>
      <text x="734" y="138" text-anchor="middle" fill="#fecdd3" font-size="9.5">گاسترین</text>
      <text x="685" y="172" text-anchor="middle" fill="#fbcfe8" font-size="8.8">گەدە ← HCl + ئەنزیم</text>
      <text x="685" y="248" text-anchor="middle" fill="#fde68a" font-size="9.5">ڕیخۆڵە باریکە ← سیکریتین</text>
      <text x="685" y="266" text-anchor="middle" fill="#7dd3fc" font-size="9">ئامانج: خانە جۆگەدارەکانی</text>
      <text x="685" y="280" text-anchor="middle" fill="#7dd3fc" font-size="9">پەنکریاس (ئاوگی هەرس)</text>

      <!-- Bottom-Right Neuropeptides & Prostaglandins Labels -->
      <text x="597" y="335" text-anchor="middle" fill="#f3e8ff" font-size="11.5">جۆری دیکەی هۆرمۆنەکان (نەک لە کوێرە ڕژێنەوە! — ل 93)</text>

      <text x="507" y="366" text-anchor="middle" fill="#d8b4fe" font-size="10.5">دەمارە پیپتیدەکان</text>
      <text x="507" y="422" text-anchor="middle" fill="#e2e8f0" font-size="9.2">دەمارەخانە دەریدەدات</text>
      <text x="507" y="442" text-anchor="middle" fill="#f5d0fe" font-size="9.2">• ئیندۆرفین: سۆز، ئازار، زۆربوون</text>
      <text x="507" y="460" text-anchor="middle" fill="#fca5a5" font-size="9.2">• ئینکیفالین: وەستاندنی</text>
      <text x="507" y="476" text-anchor="middle" fill="#fca5a5" font-size="9">گواستنەوەی ئازار بۆ دەماخ</text>

      <text x="687" y="366" text-anchor="middle" fill="#fdba74" font-size="10.5">پرۆستاگلاندینەکان</text>
      <text x="687" y="422" text-anchor="middle" fill="#e2e8f0" font-size="9.2">ترشە چەوری گۆڕاو (زۆربەی خانە)</text>
      <text x="687" y="442" text-anchor="middle" fill="#fed7aa" font-size="9.2">• تا، پەستانی خوێن، لووسەماسولکە</text>
      <text x="687" y="460" text-anchor="middle" fill="#fca5a5" font-size="9.2">• ئەسپرین و ئەسیتامینۆفین:</text>
      <text x="687" y="476" text-anchor="middle" fill="#fca5a5" font-size="9">دروستبوونیان دەوەستێنن</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 218, y: 168,
        labelKu: "ڕژێنی کاژیی (Pineal Gland — شێوە 5-8)",
        labelEn: "Pineal Gland (Near Base of Brain)",
        desc: "کوێرە ڕژێنێکی بچووکە نزیک بنکەی دەماخ (پشت ژێرلانک و سەروو/پشتی ژێرمێشکە ڕژێن)، هۆرمۆنی میلاتۆنین دەردەدات بۆ ڕێکخستنی شێوازەکانی نوستن.",
        wizariNote: "لە وزاری بە شێوە 5-8 بە ژمارە (١، ٢، ٣) دەپرسن کامەیان میلاتۆنین دەردەدات — هەمیشە شوێنەکەی لە پشتەوەی ژێرلانک بناسەرەوە!"
      },
      {
        num: 2, x: 156, y: 176,
        labelKu: "ژێرلانک (Hypothalamus)",
        labelEn: "Hypothalamus (Brain–Endocrine Bridge)",
        desc: "ناوچەیەکی دەماخە کە دەمارەکۆئەندام و کوێرە ڕژێنە کۆئەندام پێکەوە دەبەستێتەوە و چالاکی ژێرمێشکە ڕژێن ڕێکدەخات.",
        wizariNote: "ژێرلانک ڕاستەوخۆ ڕژێنی کاژیی یان ثایمۆس کۆنترۆڵ ناکات؛ ڕژێنی کاژیی بە ڕووناکی و تاریکی ڕێکدەخرێت."
      },
      {
        num: 3, x: 146, y: 210,
        labelKu: "ژێرمێشکە ڕژێن (Pituitary Gland)",
        labelEn: "Pituitary Gland (Suspended Below Hypothalamus)",
        desc: "بە قەدۆکەیەکی کورت بە ژێرلانکەوە بەستراوە و لە دوو پل (پێشەوە و دواوە) پێکدێت.",
        wizariNote: "ژێرمێشکە ڕژێن تەنها ٤ ڕژێن کۆنترۆڵ دەکات: ثایرۆید (T3/T4)، توێکڵی ئەدریناڵ، گون، هێلکەدان — نەک کاژیی، ثایمۆس، پەنکریاس یان پاراثایرۆید!"
      },
      {
        num: 4, x: 96, y: 376,
        labelKu: "هۆرمۆنی میلاتۆنین (بەرزی لە شەودا)",
        labelEn: "Melatonin Nocturnal Peak",
        desc: "خەستی میلاتۆنین لە شەودا زۆر زیاد دەکات و لە ڕۆژدا بە ئاشکرا کەمدەکات، ئەمەش کاتژمێری خەو و بەئاگاهاتن ڕێکدەخات.",
        wizariNote: "لە ٢٠٢٥–٢٠٢٦ خ٢ پ30 خشتەی چارەسەری میلاتۆنین (ڕێکخستنی خەو) لەگەڵ ثایرۆکسین و ئینتەرفیرۆن هاتەوە!"
      },
      {
        num: 5, x: 504, y: 126,
        labelKu: "ثایمۆسە ڕژێن و ثایمۆسین (پشتی ئێسکی کۆڵە)",
        labelEn: "Thymus Gland & Thymosin (Behind Sternum)",
        desc: "دەکەوێتە پشتی ئێسکی کۆڵە لە نێوان سییەکاندا؛ هۆرمۆنی پیپتیدی ثایمۆسین دەردەدات کە هانی پێگەیشتنی خانەکانی T دەدات لە کۆئەندامی بەرگریدا.",
        wizariNote: "تەڵەی شوێن (وزاری ٢٠١٨ ب، ٢٠١٩ خ١): ثایمۆس لە «پشتی» ئێسکی کۆڵەیە (نەک پێشەوە) و تەنها خانەی T تێیدا پێدەگات (نەک B!)."
      },
      {
        num: 6, x: 662, y: 132,
        labelKu: "هۆرمۆنی گاسترین (دیواری گەدە)",
        labelEn: "Gastrin (Stomach Wall Endocrine Cells)",
        desc: "کوێرەخانەکانی دیواری گەدە لە کاتی خواردنی خۆراکدا گاسترین دەردەدەن کە خانەکانی دیکەی گەدە هاندەدات بۆ دەردانی هەرسە ئەنزیمەکان و ترشی HCl.",
        wizariNote: "بەڵگەیە لەسەر ئەوەی هەموو هۆرمۆنێک لە کوێرە ڕژێنەوە دەرناپەڕێنرێت — ئەندامەکانی وەک گەدە و ڕیخۆڵەش خانەی هۆرمۆندەریان هەیە."
      },
      {
        num: 7, x: 696, y: 196,
        labelKu: "هۆرمۆنی سیکریتین (ڕیخۆڵە باریکە ← پەنکریاس)",
        labelEn: "Secretin (Small Intestine → Exocrine Pancreas)",
        desc: "لە خانەکانی دیواری ڕیخۆڵە باریکەوە دەردەدرێت کاتێک خۆراک دەگاتێ، و تەنها خانە جۆگەدارەکانی پەنکریاس هاندەدات بۆ دەردانی ئاوگەکانی هەرس.",
        wizariNote: "تەڵەی زۆر گرنگ (٢٠٢٠ خ١، ٢٠٢١ خ١، ٢٠٢٣ خ٢): خانەی ئامانجی سیکریتین خانە «جۆگەدارەکانی» پەنکریاسە نەک دوورگەکانی لانگەرهانز!"
      },
      {
        num: 8, x: 604, y: 406,
        labelKu: "دەمارە پیپتیدەکان و پرۆستاگلاندینەکان",
        labelEn: "Neuropeptides (Endorphins/Enkephalins) & Prostaglandins",
        desc: "دەمارە پیپتیدەکان دەمارەخانە دەریدەدات (ئیندۆرفین: سۆز/ئازار/زۆربوون؛ ئینکیفالین: وەستاندنی ئازار). پرۆستاگلاندین ترشە چەوری گۆڕاوە لە زۆربەی خانەکانەوە.",
        wizariNote: "٢٠٢٥–٢٠٢٦ خ٢ پ28: ئەسپرین و ئەسیتامینۆفین دروستبوونی پرۆستاگلاندین دەوەستێنن؛ ڕژێنەکان پرۆستاگلاندین دەرناپەڕێنن!"
      }
    ]
  },

  // =======================================================================
  // 3. diag-5-7 — Calcium Homeostasis (Calcitonin vs PTH) & Thyroid Disorders
  // =======================================================================
  {
    id: "diag-5-7",
    chapter: 5,
    figRef: "شێوە 5-5، 5-9 & ل 96، 100، 104",
    title: "هاوسەنگی کالیسیۆم (کالسیتۆنین vs پاراثایرۆید) و تێکچوونەکانی ثایرۆید",
    subtitle: "Antagonistic Blood Ca²⁺ Regulation (Calcitonin vs PTH), Official Thyroid Disorders & 12-Hr TSH Table",
    priority: "P1",
    testedIn: "٢٠١٤–٢٠٢٤ (خ١، خ٢، بەرایی) • ل 104 پ10 • ئامانجی سەرەکی ٢٠٢٦–٢٠٢٧",
    examTip: "چوار تەڵەی گرنگ: (١) کالسیتۆنین لە «ثایرۆیدەوە» دەردەدرێت و کالیسیۆم لە خوێنەوە دەباتە ئێسک (نەک پاراثایرۆید!). (٢) چوار ڕژێنی پاراثایرۆید لە پشتی ثایرۆیدن (٢ لە هەر پلێکدا) و کالیسیۆم لە ئێسکەوە دەبەنە خوێن. (٣) هیچکامیان لە ژێر کۆنترۆڵی ژێرمێشکە ڕژێندا نین! (٤) لە خشتەی ل 104دا کاتێک TSH بەرزە (کاتژمێر 4)، ثایرۆیدە هۆرمۆنەکان لە کەمترین ئاستدان!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="de57-bgL" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#111d36"/>
        <stop offset="100%" stop-color="#0b1325"/>
      </linearGradient>
      <linearGradient id="de57-bgR" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1a1736"/>
        <stop offset="100%" stop-color="#0d1124"/>
      </linearGradient>
      <linearGradient id="de57-thyroid" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fb7185"/>
        <stop offset="55%" stop-color="#e11d48"/>
        <stop offset="100%" stop-color="#881337"/>
      </linearGradient>
      <radialGradient id="de57-para" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="60%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#b45309"/>
      </radialGradient>
      <linearGradient id="de57-bone" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#e2e8f0"/>
        <stop offset="50%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#cbd5e1"/>
      </linearGradient>
      <linearGradient id="de57-blood" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#991b1b"/>
        <stop offset="50%" stop-color="#dc2626"/>
        <stop offset="100%" stop-color="#7f1d1d"/>
      </linearGradient>
      <marker id="de57-arrCyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#38bdf8"/>
      </marker>
      <marker id="de57-arrGold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fbbf24"/>
      </marker>
    </defs>

    <!-- ============ LEFT PANEL: ANTAGONISTIC CALCIUM BALANCE LOOP ============ -->
    <rect x="14" y="14" width="406" height="492" rx="16" fill="url(#de57-bgL)" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="14" y="14" width="406" height="34" rx="16" fill="#0c4a6e" opacity="0.72"/>
    <rect x="14" y="32" width="406" height="16" fill="#0c4a6e" opacity="0.72"/>

    <!-- Top-Left: Anterior Thyroid (Fig 5-5) -->
    <g transform="translate(52, 66)">
      <!-- Hyoid Bone + Larynx + Trachea -->
      <path d="M22,6 Q50,16 78,6" fill="none" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>
      <rect x="36" y="18" width="28" height="24" rx="6" fill="#475569" stroke="#94a3b8" stroke-width="1.3"/>
      <rect x="38" y="42" width="24" height="72" rx="4" fill="#334155" stroke="#64748b" stroke-width="1.2"/>
      <g stroke="#94a3b8" stroke-width="1.4" opacity="0.6">
        <line x1="38" y1="54" x2="62" y2="54"/><line x1="38" y1="68" x2="62" y2="68"/>
        <line x1="38" y1="82" x2="62" y2="82"/><line x1="38" y1="96" x2="62" y2="96"/>
      </g>
      <!-- Butterfly Thyroid Gland -->
      <path d="M40,56 C24,42 12,60 16,82 C20,100 34,102 42,84 L58,84 C66,102 80,100 84,82 C88,60 76,42 60,56 C55,62 45,62 40,56 Z" fill="url(#de57-thyroid)" stroke="#fda4af" stroke-width="1.5"/>
    </g>

    <!-- Top-Right: Posterior Thyroid + 4 Parathyroid Glands (Fig 5-9) -->
    <g transform="translate(268, 66)">
      <rect x="38" y="24" width="24" height="90" rx="4" fill="#334155" stroke="#64748b" stroke-width="1.2"/>
      <path d="M40,54 C24,40 12,58 16,80 C20,98 34,100 42,82 L58,82 C66,100 80,98 84,80 C88,58 76,40 60,54 C55,60 45,60 40,54 Z" fill="#9f1239" stroke="#fb7185" stroke-width="1.4"/>
      <!-- 4 Bright Golden Parathyroid Glands (2 per lobe!) -->
      <circle cx="28" cy="64" r="6" fill="url(#de57-para)" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="28" cy="84" r="6" fill="url(#de57-para)" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="72" cy="64" r="6" fill="url(#de57-para)" stroke="#ffffff" stroke-width="1.4"/>
      <circle cx="72" cy="84" r="6" fill="url(#de57-para)" stroke="#ffffff" stroke-width="1.4"/>
    </g>

    <!-- Center Antagonistic Ca2+ Exchange Engine: Blood Vessel (top) <-> Long Bone (bottom) -->
    <!-- Blood Vessel -->
    <rect x="52" y="218" width="330" height="34" rx="17" fill="url(#de57-blood)" stroke="#fca5a5" stroke-width="1.5"/>
    <!-- Floating Ca2+ ions in blood -->
    <g fill="#fde047" stroke="#ffffff" stroke-width="0.8">
      <circle cx="94" cy="235" r="5"/><circle cx="140" cy="231" r="5"/><circle cx="216" cy="236" r="5"/>
      <circle cx="294" cy="232" r="5"/><circle cx="342" cy="236" r="5"/>
    </g>

    <!-- Downward Cyan Arrow (Calcitonin: Blood -> Bone) -->
    <path d="M126,256 C126,282 126,294 126,318" fill="none" stroke="#38bdf8" stroke-width="4" marker-end="url(#de57-arrCyan)"/>
    <path d="M102,164 C96,192 108,202 122,216" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="4,3" marker-end="url(#de57-arrCyan)"/>

    <!-- Upward Gold Arrow (PTH: Bone -> Blood) -->
    <path d="M308,322 C308,296 308,284 308,260" fill="none" stroke="#fbbf24" stroke-width="4" marker-end="url(#de57-arrGold)"/>
    <path d="M318,162 C328,188 326,204 316,216" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="4,3" marker-end="url(#de57-arrGold)"/>

    <!-- Long Bone Target Organ -->
    <g transform="translate(80, 326)">
      <path d="M22,12 C8,4 2,16 10,24 C2,32 8,44 22,36 L248,36 C262,44 268,32 260,24 C268,16 262,4 248,12 Z" fill="url(#de57-bone)" stroke="#94a3b8" stroke-width="1.8"/>
      <rect x="40" y="18" width="190" height="12" rx="6" fill="#cbd5e1" opacity="0.65"/>
    </g>

    <!-- Bottom Strip inside Left Panel: 4 Essential Roles of Ca2+ (p. 100) -->
    <rect x="28" y="402" width="378" height="90" rx="12" fill="#0d1b30" stroke="#6366f1" stroke-opacity="0.5" stroke-width="1.3"/>
    <rect x="38" y="432" width="84" height="48" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>
    <rect x="130" y="432" width="84" height="48" rx="8" fill="#1e293b" stroke="#f472b6" stroke-width="1"/>
    <rect x="222" y="432" width="84" height="48" rx="8" fill="#1e293b" stroke="#f43f5e" stroke-width="1"/>
    <rect x="314" y="432" width="82" height="48" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="1"/>

    <!-- ============ RIGHT PANEL: OFFICIAL THYROID DISORDERS + TSH 12-HR TABLE (p. 96 & 104) ============ -->
    <rect x="434" y="14" width="352" height="492" rx="16" fill="url(#de57-bgR)" stroke="#fb7185" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="434" y="14" width="352" height="34" rx="16" fill="#4c0519" opacity="0.72"/>
    <rect x="434" y="32" width="352" height="16" fill="#4c0519" opacity="0.72"/>

    <!-- 4 Official Textbook Thyroid Disorder Cards -->
    <rect x="448" y="58" width="324" height="66" rx="10" fill="#2a1122" stroke="#f43f5e" stroke-width="1.4"/>
    <rect x="448" y="132" width="324" height="66" rx="10" fill="#112238" stroke="#38bdf8" stroke-width="1.4"/>
    <rect x="448" y="206" width="324" height="62" rx="10" fill="#1f1738" stroke="#a855f7" stroke-width="1.4"/>
    <rect x="448" y="276" width="324" height="68" rx="10" fill="#291c0d" stroke="#f59e0b" stroke-width="1.4"/>

    <!-- Swollen Goiter Mini Icon inside Card 4 -->
    <g transform="translate(460, 290)">
      <path d="M18,6 C8,10 6,28 16,36 C24,42 36,42 44,36 C54,28 52,10 42,6 C34,12 26,12 18,6 Z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.4"/>
      <circle cx="20" cy="24" r="5" fill="#b45309" opacity="0.45"/>
      <circle cx="40" cy="24" r="5" fill="#b45309" opacity="0.45"/>
    </g>

    <!-- Textbook p. 104 Q10 — 12-Hour TSH Concentration Table! -->
    <rect x="448" y="356" width="324" height="136" rx="12" fill="#0d172a" stroke="#10b981" stroke-width="1.5"/>
    <rect x="448" y="356" width="324" height="28" rx="12" fill="#064e3b" opacity="0.75"/>
    <rect x="448" y="372" width="324" height="12" fill="#064e3b" opacity="0.75"/>
    <!-- Table Grid (5 cols × 3 rows) -->
    <g stroke="#334155" stroke-width="1">
      <line x1="458" y1="414" x2="762" y2="414"/>
      <line x1="458" y1="444" x2="762" y2="444"/>
      <line x1="528" y1="388" x2="528" y2="474"/>
      <line x1="586" y1="388" x2="586" y2="474"/>
      <line x1="644" y1="388" x2="644" y2="474"/>
      <line x1="702" y1="388" x2="702" y2="474"/>
    </g>
    <!-- Highlight Hour 4 (High TSH -> Lowest T3/T4) & Hour 12 (Low TSH -> Highest T3/T4) -->
    <rect x="587" y="389" width="56" height="84" fill="#f43f5e" opacity="0.18"/>
    <rect x="703" y="389" width="58" height="84" fill="#38bdf8" opacity="0.18"/>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="217" y="35" text-anchor="middle" fill="#e0f2fe" font-size="12">هاوسەنگی کالیسیۆم: کالسیتۆنین vs پاراثایرۆید (شێوە 5-5 &amp; 5-9)</text>
      <text x="610" y="35" text-anchor="middle" fill="#fecdd3" font-size="12">تێکچوونەکانی ثایرۆید (ل 96) و خشتەی TSH (ل 104)</text>

      <!-- Anterior/Posterior Gland Labels -->
      <text x="102" y="62" text-anchor="middle" fill="#fda4af" font-size="10.5">ثایرۆید (دیوی پێشەوە)</text>
      <text x="102" y="196" text-anchor="middle" fill="#cbd5e1" font-size="9">خوار قورگ و سەر بۆڕی هەوا</text>
      <text x="318" y="62" text-anchor="middle" fill="#fde047" font-size="10.5">٤ پاراثایرۆید (پشتی ثایرۆید)</text>
      <text x="318" y="196" text-anchor="middle" fill="#fde68a" font-size="9">٢ ڕژێن لە هەر پلێکدا</text>

      <!-- Exchange Engine Labels -->
      <text x="217" y="239" text-anchor="middle" fill="#ffffff" font-size="11">خەستی ئایۆنەکانی کالیسیۆم (Ca²⁺) لە خوێندا</text>
      <text x="72" y="286" text-anchor="middle" fill="#7dd3fc" font-size="10">کالسیتۆنین</text>
      <text x="72" y="302" text-anchor="middle" fill="#bae6fd" font-size="9">خوێن ← ئێسک</text>
      <text x="358" y="286" text-anchor="middle" fill="#fde047" font-size="10">پاراثایرۆید</text>
      <text x="358" y="302" text-anchor="middle" fill="#fef08a" font-size="9">ئێسک ← خوێن</text>
      <text x="217" y="354" text-anchor="middle" fill="#1e293b" font-size="11.5">شانەی ئێسک (ئەندامی ئامانجی هەردووکیان)</text>

      <!-- 4 Roles of Ca2+ -->
      <text x="217" y="421" text-anchor="middle" fill="#c7d2fe" font-size="10.5">گرنگیی هاوسەنگی کالیسیۆم لە لەشدا (٤ فرمان — ل 100):</text>
      <text x="80" y="454" text-anchor="middle" fill="#7dd3fc" font-size="9.5">دابەشبوونی</text>
      <text x="80" y="470" text-anchor="middle" fill="#e2e8f0" font-size="9.5">خانە</text>
      <text x="172" y="454" text-anchor="middle" fill="#f9a8d4" font-size="9.5">گرژبوونی</text>
      <text x="172" y="470" text-anchor="middle" fill="#e2e8f0" font-size="9.5">ماسولکە</text>
      <text x="264" y="454" text-anchor="middle" fill="#fda4af" font-size="9.5">خوێنمەیین</text>
      <text x="264" y="470" text-anchor="middle" fill="#e2e8f0" font-size="9.5">(مەیینی خوێن)</text>
      <text x="355" y="454" text-anchor="middle" fill="#fde047" font-size="9.5">دروستبوونی</text>
      <text x="355" y="470" text-anchor="middle" fill="#e2e8f0" font-size="9.5">دەمارە ڕاگەیاندن</text>

      <!-- 4 Official Thyroid Disorders Labels -->
      <text x="610" y="76" text-anchor="middle" fill="#fda4af" font-size="11">١) زێدەڕۆیی ثایرۆید (Hyperthyroidism)</text>
      <text x="610" y="96" text-anchor="middle" fill="#e2e8f0" font-size="9.2">کەمبوونی کێش، بەرزی لێدانی دڵ و پەستان و پلەی گەرمی</text>
      <text x="610" y="114" text-anchor="middle" fill="#fecdd3" font-size="9">چارەسەر: دەرمان یان نەشتەرگەری لابردنی بەشێکی ڕژێن</text>

      <text x="610" y="150" text-anchor="middle" fill="#7dd3fc" font-size="11">٢) کەم بەرهەمهێنانی ثایرۆید (Hypothyroidism)</text>
      <text x="610" y="170" text-anchor="middle" fill="#e2e8f0" font-size="9.2">دواکەوتنی گەشە، سستبوون، زیادبوونی کێش، نزمی دڵ و گەرمی</text>
      <text x="610" y="188" text-anchor="middle" fill="#bae6fd" font-size="9">چارەسەر: پێدانی هۆرمۆنی ثایرۆکسین بە نەخۆش</text>

      <text x="610" y="224" text-anchor="middle" fill="#d8b4fe" font-size="11">٣) باری گێلی (Cretinism)</text>
      <text x="610" y="244" text-anchor="middle" fill="#e2e8f0" font-size="9.2">کەمی ثایرۆیدە هۆرمۆن لە ماوەی پەرەسەندنی کۆرپەلەدا</text>
      <text x="610" y="260" text-anchor="middle" fill="#e9d5ff" font-size="9">دەبێتە هۆی ناتەواوی ژیری • چارەسەر: پێدانی ثایرۆکسین</text>

      <text x="640" y="294" text-anchor="middle" fill="#fde047" font-size="11">٤) گەورەبوون / هەڵئاوسان (Goiter)</text>
      <text x="640" y="314" text-anchor="middle" fill="#e2e8f0" font-size="9.2">کەمی یۆد ← بەردەوامیی TRH و TSH ← ئاوسانی ثایرۆید</text>
      <text x="640" y="332" text-anchor="middle" fill="#fef08a" font-size="9">خۆپاراستن: خوێی یۆد • چارەسەر: پێدانی ثایرۆکسین</text>

      <!-- TSH 12-hr Table Labels (p. 104 Q10) -->
      <text x="610" y="375" text-anchor="middle" fill="#a7f3d0" font-size="10.5">خشتەی ل 104 (پ10): پەیوەندیی پێچەوانەی TSH و T3/T4</text>
      <text x="492" y="405" text-anchor="middle" fill="#94a3b8" font-size="9.5">کاتژمێر</text>
      <text x="557" y="405" text-anchor="middle" fill="#e2e8f0" font-size="10">0</text>
      <text x="615" y="405" text-anchor="middle" fill="#fda4af" font-size="10.5">4 ★</text>
      <text x="673" y="405" text-anchor="middle" fill="#e2e8f0" font-size="10">8</text>
      <text x="732" y="405" text-anchor="middle" fill="#7dd3fc" font-size="10.5">12</text>

      <text x="492" y="434" text-anchor="middle" fill="#a7f3d0" font-size="9.5">ئاستی TSH</text>
      <text x="557" y="434" text-anchor="middle" fill="#cbd5e1" font-size="9.2">سروشتی</text>
      <text x="615" y="434" text-anchor="middle" fill="#fb7185" font-size="9.5">بەرز ↑</text>
      <text x="673" y="434" text-anchor="middle" fill="#cbd5e1" font-size="9.2">سروشتی</text>
      <text x="732" y="434" text-anchor="middle" fill="#38bdf8" font-size="9.5">نزم ↓</text>

      <text x="492" y="463" text-anchor="middle" fill="#fde047" font-size="9.2">ثایرۆکسین</text>
      <text x="557" y="463" text-anchor="middle" fill="#cbd5e1" font-size="9">سروشتی</text>
      <text x="615" y="463" text-anchor="middle" fill="#fde047" font-size="9.2">کەمترین ↓</text>
      <text x="673" y="463" text-anchor="middle" fill="#cbd5e1" font-size="9">سروشتی</text>
      <text x="732" y="463" text-anchor="middle" fill="#6ee7b7" font-size="9.2">بەرزترین ↑</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 102, y: 136,
        labelKu: "ثایرۆیدە ڕژێن (دیوی پێشەوە — شێوە 5-5)",
        labelEn: "Thyroid Gland (Anterior View Below Larynx)",
        desc: "ڕژێنێکی دوو پڵە، دەکەوێتە خوارەوەی قورگ و سەر بۆڕی هەوا (ژێر ئێسکی لامی)؛ سێ هۆرمۆن دەردەدات: ثایرۆکسین، ثایرۆنینی سیانەیۆد، و کالسیتۆنین.",
        wizariNote: "ئاگاداربە: TSH تەنها دەردانی ثایرۆکسین و ثایرۆنینی سیانەیۆد ڕێکدەخات، نەک کالسیتۆنین!"
      },
      {
        num: 2, x: 126, y: 288,
        labelKu: "هۆرمۆنی کالسیتۆنین (خوێن ← ئێسک)",
        labelEn: "Calcitonin (Lowers Blood Ca²⁺)",
        desc: "پیپتیدە هۆرمۆنێکە ثایرۆیدە ڕژێن دەریدەدات کاتێک کالیسیۆمی خوێن بەرزدەبێتەوە؛ هانی گواستنەوەی کالیسیۆم لە خوێنەوە بۆ ئێسک دەدات.",
        wizariNote: "کالسیتۆنین خەستی کالیسیۆمی خوێن کەمدەکاتەوە و یارمەتی بەرهەمهێنانی ئێسکەشانە دەدات."
      },
      {
        num: 3, x: 318, y: 140,
        labelKu: "چوار ڕژێنی پاراثایرۆید (شێوە 5-9)",
        labelEn: "Four Parathyroid Glands (Posterior Surface)",
        desc: "چوار ڕژێنی بچووکن دەچەقنە لای پشتەوەی ثایرۆیدە ڕژێن (دوو لە هەر پلێکدا) و هۆرمۆنی پاراثایرۆید دەردەدەن.",
        wizariNote: "تەڵەی ژمارە لە وزاری: پاراثایرۆید ٤ ڕژێنن (نەک ٢!) و ژێرمێشکە ڕژێن کۆنترۆڵیان ناکات."
      },
      {
        num: 4, x: 308, y: 288,
        labelKu: "هۆرمۆنی پاراثایرۆید (ئێسک ← خوێن)",
        labelEn: "Parathyroid Hormone — PTH (Raises Blood Ca²⁺)",
        desc: "کاتێک کالیسیۆمی خوێن دادەبەزێت، هۆرمۆنی پاراثایرۆید هانی گواستنەوەی کالیسیۆم لە ئێسکەوە بۆ خوێن دەدات — هاودژە لەگەڵ کالسیتۆنین.",
        wizariNote: "هەردوو کالسیتۆنین و پاراثایرۆید هەمان ئەندامی ئامانجیان هەیە (ئێسک) بەڵام لە دوو ڕژێنی جیاوازەوە دەردەدرێن!"
      },
      {
        num: 5, x: 217, y: 454,
        labelKu: "چوار فرمانی سەرەکیی کالیسیۆم لە لەشدا",
        labelEn: "Four Vital Physiological Roles of Blood Ca²⁺",
        desc: "پاراستنی خەستی ئایۆنەکانی کالیسیۆم پێویستە بۆ: (١) دابەشبوونی خانە، (٢) گرژبوونی ماسولکە، (٣) خوێنمەیین، (٤) دروستبوونی دەمارە ڕاگەیاندن.",
        wizariNote: "بۆ پرسیاری تێکەڵاوی وزاری: هەر تێکچوونێک لە پاراثایرۆیددا کاردەکاتە سەر خوێنمەیین، ماسولکە، و دەمارەڕاگەیاندن."
      },
      {
        num: 6, x: 610, y: 128,
        labelKu: "زێدەڕۆیی vs کەم بەرهەمهێنانی ثایرۆید",
        labelEn: "Hyperthyroidism vs Hypothyroidism",
        desc: "زێدەڕۆیی: کەمبوونی کێش و بەرزی دڵ و گەرمی (دەرمان یان نەشتەرگەری). کەمبەرهەمهێنان: زیادبوونی کێش، سستبوون، دواکەوتنی گەشە (ثایرۆکسین).",
        wizariNote: "وردەکاری ل 96: هۆرمۆنەکانی ثایرۆید وا لە خانەکان دەکەن «کاربۆهیدرات لە جیاتی چەوری» بۆ وزە بەکاربهێنن!"
      },
      {
        num: 7, x: 610, y: 240,
        labelKu: "باری گێلی (Cretinism) و گەورەبوون (Goiter)",
        labelEn: "Cretinism & Iodine-Deficiency Goiter",
        desc: "باری گێلی لە کەمی ثایرۆیدە هۆرمۆنی کۆرپەلەوە (ناتەواوی ژیری) و گەورەبوون (Goiter) لە کەمی یۆد و بەردەوامبوونی TRH و TSHـەوە ڕوودەدات.",
        wizariNote: "تێبینی پڕۆگرام: کتێبی پۆلی ١٢ تەنها ئەم چوار بارەی ثایرۆید باس دەکات؛ خۆپاراستن لە گەورەبوون بە خوێی یۆدە."
      },
      {
        num: 8, x: 615, y: 432,
        labelKu: "خشتەی کاتژمێرەکانی TSH (پێداچوونەوەی ل 104 پ10)",
        labelEn: "12-Hour TSH Feedback Table Trap",
        desc: "بەهۆی پەرچەپێدانەوەی نەرێنییەوە، کاتێک TSH لە کاتژمێر 4دا بەرزە واتە ثایرۆیدە هۆرمۆنەکان لە کەمترین ئاستدان؛ و لە کاتژمێر 12دا (TSH نزم) ثایرۆکسین لە بەرزترین ئاستدایە.",
        wizariNote: "پرسیاری ڕاستەوخۆی کتێب ل 104 پ10: «لە چ کاتژمێرێکدا ثایرۆیدە هۆرمۆنەکان لە کەمترین ئاستدان؟» ← کاتژمێر ٤!"
      }
    ]
  },

  // =======================================================================
  // 4. diag-5-8 — Adrenal Stress Dual Pathway, Endocrine vs Exocrine & Solubility Lab
  // =======================================================================
  {
    id: "diag-5-8",
    chapter: 5,
    figRef: "شێوە 5-6 & ل 91، 92، 97",
    title: "دوو ڕێڕەوی ئەدریناڵ لە دڵەڕاوکێدا، کوێرە vs جۆگەدار و تاقیکردنەوەی توانەوە",
    subtitle: "Adrenal Medulla (Nervous) vs Cortex (ACTH) Stress Pathways, Endocrine vs Exocrine & Quick Lab (p. 92)",
    priority: "P1",
    testedIn: "٢٠١٥–٢٠٢٤ • ٢٠٢٤–٢٠٢٥ خ١ (پ27) • ئامانجی نوێی ٢٠٢٦–٢٠٢٧",
    examTip: "سێ تەڵەی ڕۆژانەی وزاری: (١) هەردوو کرۆکی ئەدریناڵ (بە دەمارەکۆئەندام، پیپتیدی) و توێکڵی ئەدریناڵ (بە ACTH، ستیرۆیدی) وەڵامی دڵەڕاوکێ دەدەنەوە — وەک دوو کوێرە ڕژێنی سەربەخۆن! (٢) فراوانبوونی بیلبیلەی چاو بە ئیپینیفرین (٢٠٢٤–٢٠٢٥ خ١ پ27). (٣) تاقیکردنەوەی ل 92: جیلاتین (پڕۆتین/پیپتید) لە ئاودا دەتوێتەوە، ڤیتامین E (چەوری/ستیرۆید) لە ڕۆندا دەتوێتەوە!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="de58-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#121c34"/>
        <stop offset="100%" stop-color="#0a1122"/>
      </linearGradient>
      <linearGradient id="de58-cortex" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fbbf24"/>
        <stop offset="100%" stop-color="#b45309"/>
      </linearGradient>
      <linearGradient id="de58-medulla" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f43f5e"/>
        <stop offset="100%" stop-color="#881337"/>
      </linearGradient>
      <linearGradient id="de58-kidney" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#9f1239"/>
        <stop offset="100%" stop-color="#4c0519"/>
      </linearGradient>
      <linearGradient id="de58-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.65"/>
        <stop offset="100%" stop-color="#0284c7" stop-opacity="0.85"/>
      </linearGradient>
      <linearGradient id="de58-oil" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fde047" stop-opacity="0.65"/>
        <stop offset="100%" stop-color="#ca8a04" stop-opacity="0.85"/>
      </linearGradient>
      <marker id="de58-arrRose" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fb7185"/>
      </marker>
      <marker id="de58-arrGold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fbbf24"/>
      </marker>
      <marker id="de58-arrCyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#38bdf8"/>
      </marker>
    </defs>

    <!-- ============ TOP BANNER PANEL: ADRENAL DUAL STRESS RESPONSE (Fig 5-6, p. 97) ============ -->
    <rect x="14" y="14" width="772" height="284" rx="16" fill="url(#de58-bg)" stroke="#f59e0b" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="14" y="14" width="772" height="32" rx="16" fill="#451a03" opacity="0.7"/>
    <rect x="14" y="30" width="772" height="16" fill="#451a03" opacity="0.7"/>

    <!-- Center-Top Stress Trigger & Dual Control Split -->
    <rect x="316" y="54" width="168" height="34" rx="17" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.6"/>

    <!-- LEFT TRACK: FAST NERVOUS PATHWAY -> ADRENAL MEDULLA (Fight or Flight) -->
    <path d="M316,71 C240,71 210,82 184,104" fill="none" stroke="#fb7185" stroke-width="2.6" marker-end="url(#de58-arrRose)"/>
    <rect x="30" y="106" width="234" height="178" rx="12" fill="#231020" stroke="#f43f5e" stroke-width="1.4"/>
    <!-- Lightning bolt icon -->
    <polygon points="52,116 42,132 50,132 45,146 60,128 52,128" fill="#fde047"/>
    <!-- 4 Mini Target Icons (Heart, Bronchiole, Pupil, Glucose) -->
    <g fill="#4c0519" stroke="#fb7185" stroke-width="1.1">
      <rect x="42" y="196" width="100" height="36" rx="7"/>
      <rect x="150" y="196" width="102" height="36" rx="7"/>
      <rect x="42" y="238" width="100" height="36" rx="7"/>
      <rect x="150" y="238" width="102" height="36" rx="7"/>
    </g>

    <!-- CENTER: MAGNIFIED ADRENAL CROSS-SECTION OVER KIDNEY (Fig 5-6) -->
    <g transform="translate(318, 108)">
      <!-- Kidney Bean -->
      <path d="M48,74 C12,74 4,132 36,154 C64,174 106,154 110,116 C112,86 86,74 70,92 C60,104 60,74 48,74 Z" fill="url(#de58-kidney)" stroke="#fda4af" stroke-width="1.4"/>
      <!-- Outer Adrenal Cortex Pyramid (Gold) -->
      <path d="M18,74 L68,14 L122,74 Q70,90 18,74 Z" fill="url(#de58-cortex)" stroke="#fef08a" stroke-width="2"/>
      <!-- Inner Adrenal Medulla Core (Crimson) -->
      <path d="M40,68 L68,34 L98,68 Q69,78 40,68 Z" fill="url(#de58-medulla)" stroke="#fecdd3" stroke-width="1.6"/>
      <!-- Arrows leaving Medulla (left) and Cortex (right) -->
      <path d="M48,58 L-48,58" stroke="#fb7185" stroke-width="2.4" marker-end="url(#de58-arrRose)"/>
      <path d="M108,58 L206,58" stroke="#fbbf24" stroke-width="2.4" marker-end="url(#de58-arrGold)"/>
    </g>

    <!-- RIGHT TRACK: HORMONAL PATHWAY (Hypothalamus -> Anterior Pituitary ACTH -> Adrenal Cortex) -->
    <path d="M484,71 C560,71 590,82 616,104" fill="none" stroke="#fbbf24" stroke-width="2.6" marker-end="url(#de58-arrGold)"/>
    <rect x="536" y="106" width="234" height="178" rx="12" fill="#231c0e" stroke="#f59e0b" stroke-width="1.4"/>
    <!-- Two Steroid Hormone Boxes: Cortisol & Aldosterone -->
    <rect x="548" y="168" width="210" height="50" rx="8" fill="#451a03" stroke="#fbbf24" stroke-width="1.2"/>
    <rect x="548" y="224" width="210" height="50" rx="8" fill="#172554" stroke="#38bdf8" stroke-width="1.2"/>

    <!-- ============ BOTTOM-LEFT: ENDOCRINE (DUCTLESS) vs EXOCRINE (DUCTED) — p. 91 ============ -->
    <rect x="14" y="310" width="444" height="196" rx="16" fill="url(#de58-bg)" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.5"/>
    <!-- Endocrine Ductless Cluster + Capillary -->
    <g transform="translate(34, 356)">
      <rect x="0" y="0" width="194" height="136" rx="11" fill="#0f1e36" stroke="#38bdf8" stroke-width="1.2"/>
      <!-- Cluster of Endocrine Cells -->
      <g fill="#7c3aed" stroke="#ddd6fe" stroke-width="1.1">
        <circle cx="52" cy="48" r="14"/><circle cx="78" cy="40" r="14"/><circle cx="104" cy="48" r="14"/>
        <circle cx="64" cy="70" r="14"/><circle cx="92" cy="70" r="14"/>
      </g>
      <!-- Capillary Directly Beneath -->
      <rect x="16" y="96" width="162" height="22" rx="11" fill="#dc2626" stroke="#fca5a5" stroke-width="1.3"/>
      <!-- Hormone Dots Entering Blood -->
      <g fill="#38bdf8">
        <circle cx="64" cy="88" r="3"/><circle cx="78" cy="92" r="3"/><circle cx="92" cy="88" r="3"/>
        <circle cx="122" cy="107" r="3.2"/><circle cx="144" cy="105" r="3.2"/><circle cx="162" cy="108" r="3.2"/>
      </g>
    </g>

    <!-- Exocrine Ducted Gland Leading to Surface/Cavity -->
    <g transform="translate(246, 356)">
      <rect x="0" y="0" width="194" height="136" rx="11" fill="#152424" stroke="#34d399" stroke-width="1.2"/>
      <!-- Epithelial Surface -->
      <rect x="16" y="20" width="162" height="10" rx="3" fill="#065f46" stroke="#6ee7b7" stroke-width="1"/>
      <!-- Tube/Duct + Bulbous Glandular Pocket -->
      <path d="M84,30 L84,68 C62,74 58,108 82,114 C96,118 110,114 118,104 C130,90 124,72 108,68 L108,30 Z" fill="#047857" stroke="#6ee7b7" stroke-width="1.6"/>
      <path d="M90,30 L90,74 C76,80 76,102 96,104 C112,102 114,80 102,74 L102,30 Z" fill="#0f172a"/>
      <!-- Secretion Droplets Going Up Duct -->
      <path d="M96,94 L96,34" stroke="#34d399" stroke-width="2.4" stroke-dasharray="3,2" marker-end="url(#de58-arrCyan)"/>
    </g>

    <!-- ============ BOTTOM-RIGHT: QUICK LAB SOLUBILITY (p. 92 — Gelatin vs Vitamin E) ============ -->
    <rect x="472" y="310" width="314" height="196" rx="16" fill="url(#de58-bg)" stroke="#a855f7" stroke-opacity="0.45" stroke-width="1.5"/>
    <!-- Beaker 1: Water + Gelatin (Dissolves = Peptide model!) -->
    <g transform="translate(498, 366)">
      <path d="M12,10 L12,92 Q12,104 24,104 L102,104 Q114,104 114,92 L114,10" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>
      <rect x="15" y="36" width="96" height="65" rx="6" fill="url(#de58-water)"/>
      <!-- Dissolved protein dots -->
      <g fill="#a7f3d0" opacity="0.9">
        <circle cx="38" cy="58" r="4"/><circle cx="62" cy="70" r="4.5"/><circle cx="86" cy="54" r="4"/>
        <circle cx="50" cy="84" r="3.5"/><circle cx="78" cy="82" r="4"/>
      </g>
    </g>
    <!-- Beaker 2: Oil + Vitamin E (Dissolves = Steroid/Thyroid model!) -->
    <g transform="translate(642, 366)">
      <path d="M12,10 L12,92 Q12,104 24,104 L102,104 Q114,104 114,92 L114,10" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>
      <rect x="15" y="36" width="96" height="65" rx="6" fill="url(#de58-oil)"/>
      <!-- Dissolved lipid hexagons -->
      <g fill="#fde047" stroke="#ffffff" stroke-width="1">
        <polygon points="46,54 53,58 53,66 46,70 39,66 39,58"/>
        <polygon points="82,66 89,70 89,78 82,82 75,78 75,70"/>
        <polygon points="56,78 63,82 63,90 56,94 49,90 49,82"/>
      </g>
    </g>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="400" y="35" text-anchor="middle" fill="#fef08a" font-size="12.5">شێوە 5-6: دوو کوێرە ڕژێنی سەربەخۆ لە ئەدریناڵدا لە کاتی دڵەڕاوکێدا (ل 97)</text>
      <text x="400" y="75" text-anchor="middle" fill="#ffe4e6" font-size="11">دڵەڕاوکێ و مەترسی (Stress)</text>

      <!-- Left Medulla Track Labels -->
      <text x="152" y="128" text-anchor="middle" fill="#fda4af" font-size="11">کرۆکی ئەدریناڵ (کاکڵی ناوەکی)</text>
      <text x="147" y="148" text-anchor="middle" fill="#fef08a" font-size="9.5">کۆنترۆڵ: دەمارەکۆئەندام (نەک ژێرمێشک!)</text>
      <text x="147" y="168" text-anchor="middle" fill="#fecdd3" font-size="10">ئیپینیفرین + نۆرئیپینیفرین (پیپتیدی)</text>
      <text x="147" y="186" text-anchor="middle" fill="#e2e8f0" font-size="9.2">وەڵامدانەوەی «هێرشبردن یان هەڵاتن»:</text>
      <text x="92" y="218" text-anchor="middle" fill="#ffe4e6" font-size="9.2">↑ لێدانی دڵ و پەستان</text>
      <text x="201" y="218" text-anchor="middle" fill="#ffe4e6" font-size="9.2">↑ خوێن بۆ دڵ و سی</text>
      <text x="92" y="260" text-anchor="middle" fill="#fde047" font-size="9.2">فراوانبوونی بیلبیلە ★</text>
      <text x="201" y="260" text-anchor="middle" fill="#6ee7b7" font-size="9.2">فراوانبوونی بۆڕیچکە + ↑گلوکۆز</text>

      <!-- Center Adrenal Labels -->
      <text x="386" y="120" text-anchor="middle" fill="#fde047" font-size="10">توێکڵ</text>
      <text x="386" y="168" text-anchor="middle" fill="#ffe4e6" font-size="10">کرۆک</text>
      <text x="386" y="246" text-anchor="middle" fill="#fecdd3" font-size="10.5">گورچیلە</text>

      <!-- Right Cortex Track Labels -->
      <text x="653" y="128" text-anchor="middle" fill="#fde047" font-size="11">توێکڵی ئەدریناڵ (چینی دەرەوە)</text>
      <text x="653" y="148" text-anchor="middle" fill="#fed7aa" font-size="9.3">کۆنترۆڵ: ژێرلانک ← پلی پێشەوە (ACTH)</text>
      <text x="653" y="188" text-anchor="middle" fill="#fef08a" font-size="10.5">کۆرتیزۆڵ (ستیرۆیدی)</text>
      <text x="653" y="208" text-anchor="middle" fill="#e2e8f0" font-size="9.2">بەرهەمهێنانی گلوکۆز لە پڕۆتینەکان بۆ وزە</text>
      <text x="653" y="244" text-anchor="middle" fill="#7dd3fc" font-size="10.5">ئەڵدۆستیرۆن (ستیرۆیدی)</text>
      <text x="653" y="264" text-anchor="middle" fill="#e2e8f0" font-size="9.2">گورچیلە ئاو و خوێ دەپارێزێت ← ↑پەستان و قەبارە</text>

      <!-- Bottom-Left Endocrine vs Exocrine Labels -->
      <text x="236" y="336" text-anchor="middle" fill="#e0f2fe" font-size="11.5">بەراوردی کوێرە ڕژێن و ڕژێنی جۆگەدار (ل 91)</text>
      <text x="131" y="375" text-anchor="middle" fill="#7dd3fc" font-size="10.5">کوێرە ڕژێن (بێ جۆگە)</text>
      <text x="131" y="484" text-anchor="middle" fill="#bae6fd" font-size="9.2">هۆرمۆن ← ڕاستەوخۆ بۆ خوێن</text>
      <text x="343" y="375" text-anchor="middle" fill="#6ee7b7" font-size="10.5">ڕژێنی جۆگەدار (بۆڕیدار)</text>
      <text x="343" y="484" text-anchor="middle" fill="#a7f3d0" font-size="9.2">ئاو، ئەنزیم، لینجە (نەک هۆرمۆن!)</text>

      <!-- Bottom-Right Quick Lab Labels -->
      <text x="629" y="336" text-anchor="middle" fill="#e9d5ff" font-size="11">کردەچالاکی ل 92: توانای توانەوە</text>
      <text x="561" y="362" text-anchor="middle" fill="#7dd3fc" font-size="10">جیلاتین لە ئاودا</text>
      <text x="561" y="492" text-anchor="middle" fill="#bae6fd" font-size="9.3">هاوشێوەی پیپتیدە هۆرمۆن</text>
      <text x="705" y="362" text-anchor="middle" fill="#fde047" font-size="10">ڤیتامین E لە ڕۆندا</text>
      <text x="705" y="492" text-anchor="middle" fill="#fef08a" font-size="9.3">هاوشێوەی ستیرۆید و ثایرۆید</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 386, y: 164,
        labelKu: "کرۆکی ئەدریناڵ (کاکڵی ناوەکی)",
        labelEn: "Adrenal Medulla (Inner Core)",
        desc: "بەشی ناوەوەی ئەدریناڵە ڕژێنە و وەک کوێرە ڕژێنێکی سەربەخۆ لە ژێر کۆنترۆڵی ڕاستەوخۆی دەمارەکۆئەندامدا ئیپینیفرین و نۆرئیپینیفرین دەردەدات.",
        wizariNote: "تەڵەی وزاری ٢٠٢٣ خ١ و ٢٠٢٤ خ١: کرۆکی ئەدریناڵ ژێرمێشکە ڕژێن کۆنترۆڵی ناکات و هۆرمۆنەکانی پیپتیدین (لە ترشی ئەمینین)!"
      },
      {
        num: 2, x: 147, y: 230,
        labelKu: "کاردانەوەی هێرشبردن یان هەڵاتن (ئیپینیفرین)",
        labelEn: "Fight-or-Flight Response Targets",
        desc: "ئیپینیفرین و نۆرئیپینیفرین لێدانی دڵ، پەستانی خوێن، گلوکۆزی خوێن و ورووژمی خوێن بۆ دڵ و سییەکان زیاد دەکەن، و بۆڕیچکەکانی هەوا و بیلبیلەی چاو فراوان دەکەن.",
        wizariNote: "٢٠٢٤–٢٠٢٥ خ١ پ27: فراوانبوونی بیلبیلەی چاو بە هاوکاری نێوان ڕووناکی کەم (بەندی ٤) و کرۆکی ئەدریناڵ (بەندی ٥) هاتەوە!"
      },
      {
        num: 3, x: 386, y: 132,
        labelKu: "توێکڵی ئەدریناڵ (چینی دەرەوە)",
        labelEn: "Adrenal Cortex (Outer Layer)",
        desc: "چینی دەرەوەی ئەدریناڵە ڕژێنە، لە کاتی دڵەڕاوکێدا لە ڕێی هۆرمۆنی ACTHـی پلی پێشەوەی ژێرمێشکە ڕژێنەوە هاندەدرێت بۆ دەردانی دوو ستیرۆیدە هۆرمۆن.",
        wizariNote: "پێداچوونەوەی ل 102: هەردوو کرۆک و توێکڵی ئەدریناڵ وەڵامی دڵەڕاوکێ دەدەنەوە، نەک تەنها کرۆک!"
      },
      {
        num: 4, x: 653, y: 192,
        labelKu: "کۆرتیزۆڵ (ستیرۆیدە هۆرمۆن)",
        labelEn: "Cortisol (Glucose from Proteins)",
        desc: "ستیرۆیدە هۆرمۆنێکە لە توێکڵی ئەدریناڵەوە دەردەدرێت و کاردەکاتە سەر بەرهەمهێنانی گلوکۆز لە پڕۆتینەکان بۆ دابینکردنی وزە بۆ خانەکان.",
        wizariNote: "جیاوازی کۆرتیزۆڵ و گلوکاگۆن: گلوکاگۆن گلوکۆز لە گلایکۆجینی جگەر دەردەهێنێت؛ کۆرتیزۆڵ گلوکۆز لە «پڕۆتینەکان» بەرهەمدێنێت!"
      },
      {
        num: 5, x: 653, y: 248,
        labelKu: "ئەڵدۆستیرۆن (ستیرۆیدە هۆرمۆن)",
        labelEn: "Aldosterone (Kidney Water & Salt Retention)",
        desc: "ستیرۆیدە هۆرمۆنێکە کار لە گورچیلەکان دەکات تا پارێزگاری لە ئاو و خوێیەکان بکەن، بەمەش پەستانی خوێن و قەبارەی خوێن بەرزدەکاتەوە.",
        wizariNote: "کۆرتیزۆڵ و ئەڵدۆستیرۆن دووانن لە ٥ ستیرۆیدە هۆرمۆنەکەی کتێب (و هاودژە هۆرمۆن نین!)."
      },
      {
        num: 6, x: 130, y: 422,
        labelKu: "کوێرە ڕژێنەکان (بێ جۆگە)",
        labelEn: "Endocrine Glands (Ductless → Bloodstream)",
        desc: "جۆگەیان نییە و هۆرمۆنەکانیان ڕاستەوخۆ دەردەدەنە ناو خوێن یان شلەی دەوروبەری خانەکانەوە؛ سەر بە کوێرە ڕژێنە کۆئەندامن.",
        wizariNote: "پێداچوونەوەی ل 104 پ6: کوێرە ڕژێنەکان دەردراوەکانیان دەکرێتە ناو ڕێڕەوی خوێن."
      },
      {
        num: 7, x: 342, y: 422,
        labelKu: "ڕژێنە جۆگەدارەکان (Exocrine Glands)",
        labelEn: "Exocrine Glands (Ducted, Non-Hormonal)",
        desc: "جۆگەی شێوە بۆڕییان هەیە و ماددەی ناهۆرمۆنی (ئاو، ئەنزیم، لینجەماددە) دەنێرن بۆ ناوچەیەکی دیاریکراو یان دەرەوەی لەش (وەک ئارەقە، لیک، لینجە ڕژێن).",
        wizariNote: "ڕژێنە جۆگەدارەکان هۆرمۆن دەرناپەڕێنن و سەر بە کوێرە ڕژێنە کۆئەندام نین (نموونەی تەنها جۆگەدار: لینجە ڕژێن، ئارەقە ڕژێن)."
      },
      {
        num: 8, x: 632, y: 422,
        labelKu: "کردەچالاکی توانای توانەوە (ل 92)",
        labelEn: "Quick Lab: Gelatin (Water) vs Vitamin E (Oil)",
        desc: "جیلاتین (پڕۆتین) لە ئاودا دەتوێتەوە نەک لە ڕۆن (وەک پیپتیدە هۆرمۆنە جەمسەرگرەکان)؛ ڤیتامین E (چەوری) لە ڕۆندا دەتوێتەوە (وەک ستیرۆید و ثایرۆیدە هۆرمۆنەکان).",
        wizariNote: "لەبەرئەوەی پەردەی خانە جووتەچینی چەوری فۆسفۆڕکراوە، تەنها چەوری-تواوەکان (ستیرۆید و ثایرۆید) دەتوانن پیایدا بڵاوببنەوە!"
      }
    ]
  },

  // =======================================================================
  // 5. diag-6-5 — Male Testosterone Loop (V->Z) & Spermatogenesis vs Oogenesis
  // =======================================================================
  {
    id: "diag-6-5",
    chapter: 6,
    figRef: "شێوە 6-6، 6-8 & ل 105، 108، 111",
    title: "پەرچەپێدانەوەی نێرە (تێستیستێرۆن) و بەراوردی دروستبوونی تۆو vs هێلکە",
    subtitle: "Male Testosterone Negative Feedback Loop (V→Z) & Spermatogenesis vs. Oogenesis + Fertilization (1165×)",
    priority: "P0",
    testedIn: "٢٠٢٢–٢٠٢٣ خ١ (پ30)، ٢٠٢٣ خ٢، ٢٠٢٤–٢٠٢٥ خ١، ٢٠٢٥–٢٠٢٦ خ٢ (پ32)",
    examTip: "سێ تەڵەی ڕۆژانەی وزاری: (١) لە نێرەدا LH کار لە «خانەکانی نێوان تۆوە بۆڕیچکەکان» دەکات (تێستیستێرۆن)، بەڵام FSH + تێستیستێرۆن کار لە «دیواری تۆوە بۆڕیچکەکان» دەکەن (٤ تۆوی کارا). (٢) لە مێیەدا دابەشبوونی یەکەم لە هێلکەدان تەواودەبێت (جەمسەرەتەنی یەکەم دەمرێت)، بەڵام دابەشبوونی دووەم «تەنها لە جۆگەی فالوپ و تەنها ئەگەر پیتێن ڕووبدات»! (٣) هێلکە 75,000 جار گەورەترە لە تۆو؛ ناووک و ناوەندە پارچەی تۆو دەچنە ناو هێلکە بەڵام کلک لە دەرەوە جێدەمێنێت!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="de65-bgL" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#111d36"/>
        <stop offset="100%" stop-color="#0b1324"/>
      </linearGradient>
      <linearGradient id="de65-bgR" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#191636"/>
        <stop offset="100%" stop-color="#0c1022"/>
      </linearGradient>
      <radialGradient id="de65-egg" cx="38%" cy="34%" r="68%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="48%" stop-color="#fbbf24"/>
        <stop offset="85%" stop-color="#d97706"/>
        <stop offset="100%" stop-color="#92400e"/>
      </radialGradient>
      <radialGradient id="de65-nuc" cx="40%" cy="38%" r="60%">
        <stop offset="0%" stop-color="#c084fc"/>
        <stop offset="100%" stop-color="#581c87"/>
      </radialGradient>
      <linearGradient id="de65-nodeBlue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1d4ed8"/>
        <stop offset="100%" stop-color="#1e3a8a"/>
      </linearGradient>
      <linearGradient id="de65-nodePurple" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#7c3aed"/>
        <stop offset="100%" stop-color="#4c1d95"/>
      </linearGradient>
      <linearGradient id="de65-nodeGreen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#059669"/>
        <stop offset="100%" stop-color="#064e3b"/>
      </linearGradient>
      <marker id="de65-arrCyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#38bdf8"/>
      </marker>
      <marker id="de65-arrRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#f43f5e"/>
      </marker>
      <marker id="de65-arrGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#34d399"/>
      </marker>
      <marker id="de65-arrGold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fde047"/>
      </marker>
    </defs>

    <!-- ============ LEFT PANEL: MALE HORMONAL NEGATIVE FEEDBACK LOOP (p. 105 / 22-23 X1 Q30) ============ -->
    <rect x="14" y="14" width="320" height="492" rx="16" fill="url(#de65-bgL)" stroke="#38bdf8" stroke-opacity="0.48" stroke-width="1.5"/>
    <rect x="14" y="14" width="320" height="34" rx="16" fill="#0c4a6e" opacity="0.72"/>
    <rect x="14" y="32" width="320" height="16" fill="#0c4a6e" opacity="0.72"/>

    <!-- Node V: Hypothalamus -->
    <rect x="94" y="64" width="186" height="44" rx="11" fill="url(#de65-nodePurple)" stroke="#d8b4fe" stroke-width="1.6"/>
    <!-- Arrow V -> W (Releasing Hormone) -->
    <line x1="187" y1="108" x2="187" y2="146" stroke="#38bdf8" stroke-width="2.6" marker-end="url(#de65-arrCyan)"/>
    <!-- Node W: Anterior Pituitary -->
    <rect x="94" y="150" width="186" height="48" rx="11" fill="url(#de65-nodeBlue)" stroke="#7dd3fc" stroke-width="1.6"/>

    <!-- Dual Branch Out of Pituitary: LH (Right) & FSH (Left) -->
    <path d="M226,198 L226,244" stroke="#fde047" stroke-width="2.6" marker-end="url(#de65-arrGold)"/>
    <path d="M148,198 L148,244" stroke="#34d399" stroke-width="2.6" marker-end="url(#de65-arrGreen)"/>

    <!-- Node Y: Testes Box Split into Interstitial Cells (LH) & Tubule Walls (FSH) -->
    <rect x="66" y="248" width="246" height="114" rx="14" fill="#0f2438" stroke="#34d399" stroke-width="1.6"/>
    <!-- Left sub-box: Seminiferous Tubule Wall (FSH + Testosterone -> Sperm) -->
    <rect x="76" y="274" width="110" height="78" rx="9" fill="#064e3b" stroke="#6ee7b7" stroke-width="1.2"/>
    <!-- Right sub-box: Interstitial Cells (LH -> Testosterone) -->
    <rect x="194" y="274" width="108" height="78" rx="9" fill="#451a03" stroke="#fbbf24" stroke-width="1.2"/>
    <!-- Cooperative arrow from Testosterone to Tubule wall -->
    <path d="M194,322 L187,322" stroke="#fde047" stroke-width="2.2" marker-end="url(#de65-arrGold)"/>

    <!-- Arrow down to Testosterone Output Pill -->
    <line x1="248" y1="362" x2="248" y2="404" stroke="#fde047" stroke-width="2.6" marker-end="url(#de65-arrGold)"/>
    <rect x="86" y="408" width="222" height="52" rx="12" fill="#451a03" stroke="#fde047" stroke-width="1.8"/>

    <!-- DUAL NEGATIVE FEEDBACK (-) LOOPS Back to Anterior Pituitary AND Hypothalamus! -->
    <path d="M86,434 L34,434 L34,86 L90,86" fill="none" stroke="#f43f5e" stroke-width="2.8" stroke-dasharray="6,3" marker-end="url(#de65-arrRed)"/>
    <path d="M34,174 L90,174" fill="none" stroke="#f43f5e" stroke-width="2.8" stroke-dasharray="6,3" marker-end="url(#de65-arrRed)"/>
    <!-- Minus Badges on Loops -->
    <circle cx="34" cy="174" r="11" fill="#be123c" stroke="#fecdd3" stroke-width="1.5"/>
    <line x1="29" y1="174" x2="39" y2="174" stroke="#ffffff" stroke-width="2.5"/>
    <circle cx="34" cy="86" r="11" fill="#be123c" stroke="#fecdd3" stroke-width="1.5"/>
    <line x1="29" y1="86" x2="39" y2="86" stroke="#ffffff" stroke-width="2.5"/>

    <!-- ============ RIGHT PANEL: SPERMATOGENESIS vs OOGENESIS & FERTILIZATION (1165×) ============ -->
    <rect x="348" y="14" width="438" height="492" rx="16" fill="url(#de65-bgR)" stroke="#a855f7" stroke-opacity="0.48" stroke-width="1.5"/>
    <rect x="348" y="14" width="438" height="34" rx="16" fill="#4c1d95" opacity="0.72"/>
    <rect x="348" y="32" width="438" height="16" fill="#4c1d95" opacity="0.72"/>

    <!-- TOP HALF OF RIGHT PANEL: SPERMATOGENESIS (Left) vs OOGENESIS (Right) -->
    <!-- Column A: Spermatogenesis (1 cell 2n -> 4 functional motile 1n sperm, equal cytoplasm) -->
    <rect x="362" y="58" width="198" height="252" rx="12" fill="#0d1e33" stroke="#38bdf8" stroke-opacity="0.5" stroke-width="1.3"/>
    <!-- 2n Diploid Precursor Cell -->
    <circle cx="461" cy="100" r="16" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.6"/>
    <circle cx="461" cy="100" r="7" fill="#60a5fa"/>
    <!-- Meiosis I Split -->
    <path d="M454,116 L422,146 M468,116 L500,146" stroke="#38bdf8" stroke-width="1.8"/>
    <circle cx="418" cy="160" r="13" fill="#0369a1" stroke="#7dd3fc" stroke-width="1.4"/>
    <circle cx="504" cy="160" r="13" fill="#0369a1" stroke="#7dd3fc" stroke-width="1.4"/>
    <!-- Meiosis II Split -> 4 Equal 1n Sperm Cells -->
    <path d="M412,173 L392,204 M424,173 L440,204 M498,173 L482,204 M510,173 L530,204" stroke="#38bdf8" stroke-width="1.6"/>
    <!-- 4 Mini Motile Sperm Icons -->
    <g fill="#38bdf8" stroke="#bae6fd" stroke-width="1.1">
      <ellipse cx="390" cy="216" rx="5" ry="7"/><path d="M390,223 Q384,234 391,244 T389,260" fill="none" stroke="#7dd3fc" stroke-width="1.8"/>
      <ellipse cx="438" cy="216" rx="5" ry="7"/><path d="M438,223 Q432,234 439,244 T437,260" fill="none" stroke="#7dd3fc" stroke-width="1.8"/>
      <ellipse cx="484" cy="216" rx="5" ry="7"/><path d="M484,223 Q478,234 485,244 T483,260" fill="none" stroke="#7dd3fc" stroke-width="1.8"/>
      <ellipse cx="532" cy="216" rx="5" ry="7"/><path d="M532,223 Q526,234 533,244 T531,260" fill="none" stroke="#7dd3fc" stroke-width="1.8"/>
    </g>

    <!-- Column B: Oogenesis (1 cell 2n -> 1 huge 1n Ovum + dying 1st & 2nd Polar Bodies!) -->
    <rect x="572" y="58" width="200" height="252" rx="12" fill="#1f142e" stroke="#f472b6" stroke-opacity="0.5" stroke-width="1.3"/>
    <!-- 2n Oocyte Arrested in Prophase I since birth -->
    <circle cx="662" cy="100" r="17" fill="#be185d" stroke="#fbcfe8" stroke-width="1.6"/>
    <circle cx="662" cy="100" r="7" fill="#f472b6"/>
    <!-- Meiosis I in Ovary -> Unequal Cytoplasm! -->
    <path d="M652,117 L636,146 M674,117 L726,146" stroke="#f472b6" stroke-width="1.8"/>
    <!-- Large 1n Egg leaving Ovary -->
    <circle cx="634" cy="164" r="18" fill="url(#de65-egg)" stroke="#fef08a" stroke-width="1.6"/>
    <circle cx="634" cy="164" r="6" fill="url(#de65-nuc)"/>
    <!-- Tiny 1st Polar Body (DIES — X mark!) -->
    <circle cx="730" cy="160" r="7" fill="#475569" stroke="#94a3b8" stroke-width="1.2"/>
    <path d="M725,155 L735,165 M735,155 L725,165" stroke="#f43f5e" stroke-width="1.8"/>
    <!-- Meiosis II ONLY in Fallopian Tube upon Fertilization! -->
    <path d="M634,182 L634,208 M648,180 L724,218" stroke="#fde047" stroke-width="1.8" stroke-dasharray="4,2"/>
    <!-- Mature Ovum (1n -> Fertilized 2n) + 2nd Polar Body (DIES) -->
    <circle cx="634" cy="236" r="22" fill="url(#de65-egg)" stroke="#ffffff" stroke-width="1.8"/>
    <circle cx="634" cy="236" r="8" fill="url(#de65-nuc)"/>
    <circle cx="730" cy="226" r="6.5" fill="#475569" stroke="#94a3b8" stroke-width="1.2"/>
    <path d="M726,222 L734,230 M734,222 L726,230" stroke="#f43f5e" stroke-width="1.8"/>

    <!-- BOTTOM HALF OF RIGHT PANEL: FIG 6-6 & 6-8 (1165×) SPERM-EGG SIZE RATIO & FERTILIZATION MECHANISM -->
    <rect x="362" y="322" width="410" height="172" rx="14" fill="#10182d" stroke="#fbbf24" stroke-opacity="0.55" stroke-width="1.5"/>
    <!-- Giant Curved Egg Arc (showing 75,000× size contrast + gelatinous coat + follicle cells) -->
    <g transform="translate(362, 322)">
      <!-- Follicle corona cells & semi-gelatinous zona coat -->
      <path d="M270,12 C216,32 198,86 218,144 C224,158 232,166 242,170 L408,170 L408,12 Z" fill="#78350f" opacity="0.38"/>
      <!-- Outer Follicle Cell Ring -->
      <g fill="#f472b6" opacity="0.5" stroke="#fbcfe8" stroke-width="0.9">
        <circle cx="242" cy="36" r="10"/><circle cx="222" cy="60" r="10"/><circle cx="212" cy="88" r="10"/>
        <circle cx="214" cy="118" r="10"/><circle cx="226" cy="146" r="10"/>
      </g>
      <!-- Egg Plasma Membrane & Cytoplasm -->
      <path d="M294,14 C244,34 232,88 248,142 C254,156 262,166 270,170 L408,170 L408,14 Z" fill="url(#de65-egg)" stroke="#fef08a" stroke-width="2.5"/>
      <!-- Egg Nucleus (1n = 23) -->
      <circle cx="348" cy="96" r="24" fill="url(#de65-nuc)" stroke="#e9d5ff" stroke-width="2"/>
      <!-- Penetrating Sperm: Head + Midpiece ENTERING, Tail STAYING OUTSIDE! -->
      <ellipse cx="268" cy="92" rx="11" ry="6.5" fill="#38bdf8" stroke="#ffffff" stroke-width="1.6"/>
      <rect x="248" y="88" width="10" height="8" rx="3" fill="#f59e0b" stroke="#fef08a" stroke-width="1.2"/>
      <!-- Detached Tail Left Outside! -->
      <path d="M238,92 C222,86 210,98 194,92 C180,86 168,98 152,92" fill="none" stroke="#fca5a5" stroke-width="2.6" stroke-dasharray="4,2"/>
      <!-- Blocked Second & Third Sperm (Polyspermy Block!) -->
      <g opacity="0.65">
        <ellipse cx="182" cy="54" rx="7" ry="4" transform="rotate(18 182 54)" fill="#94a3b8"/>
        <path d="M174,52 Q154,44 138,48" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
        <ellipse cx="184" cy="136" rx="7" ry="4" transform="rotate(-16 184 136)" fill="#94a3b8"/>
        <path d="M176,138 Q156,146 140,142" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
      </g>
    </g>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="174" y="35" text-anchor="middle" fill="#e0f2fe" font-size="11.5">پەرچەپێدانەوەی نەرێنیی نێرە (ل 105)</text>
      <text x="567" y="35" text-anchor="middle" fill="#f3e8ff" font-size="11.5">دروستبوونی تۆو vs هێلکە و پیتێن (شێوە 6-6 &amp; 6-8)</text>

      <!-- Left Loop Labels -->
      <text x="187" y="83" text-anchor="middle" fill="#f3e8ff" font-size="11">ژێرلانک (V)</text>
      <text x="187" y="99" text-anchor="middle" fill="#d8b4fe" font-size="9">هۆرمۆنی دەرپەڕاندن (W)</text>
      <text x="187" y="170" text-anchor="middle" fill="#e0f2fe" font-size="10.5">پلی پێشەوەی ژێرمێشکە ڕژێن</text>
      <text x="187" y="188" text-anchor="middle" fill="#7dd3fc" font-size="9.5">دەردانی FSH و LH (X)</text>

      <text x="122" y="226" text-anchor="middle" fill="#6ee7b7" font-size="10.5" direction="ltr">FSH</text>
      <text x="252" y="226" text-anchor="middle" fill="#fde047" font-size="10.5" direction="ltr">LH</text>
      <text x="189" y="266" text-anchor="middle" fill="#a7f3d0" font-size="10.5">هەردوو گون (Y)</text>
      <text x="131" y="294" text-anchor="middle" fill="#a7f3d0" font-size="9.2">دیواری تۆوە</text>
      <text x="131" y="310" text-anchor="middle" fill="#a7f3d0" font-size="9.2">بۆڕیچکەکان</text>
      <text x="131" y="334" text-anchor="middle" fill="#ecfdf5" font-size="9">بەرهەمهێنانی تۆو</text>
      <text x="248" y="294" text-anchor="middle" fill="#fef08a" font-size="9.2">خانەکانی نێوان</text>
      <text x="248" y="310" text-anchor="middle" fill="#fef08a" font-size="9.2">تۆوە بۆڕیچکەکان</text>
      <text x="248" y="334" text-anchor="middle" fill="#fde047" font-size="9">تێستیستێرۆن</text>

      <text x="197" y="429" text-anchor="middle" fill="#fef08a" font-size="11">تێستیستێرۆن (Z) ↑</text>
      <text x="197" y="449" text-anchor="middle" fill="#fed7aa" font-size="9">دوو ئەڵقەی نەرێنی (-) دەوەستێنن</text>
      <text x="174" y="488" text-anchor="middle" fill="#fda4af" font-size="9.5">وەستاندنی ژێرلانک و ژێرمێشکە ڕژێن کاتێک بەرزدەبێت</text>

      <!-- Right Top Comparison Labels -->
      <text x="461" y="75" text-anchor="middle" fill="#7dd3fc" font-size="10.5">دروستبوونی تۆو (لە گون)</text>
      <text x="461" y="134" text-anchor="middle" fill="#cbd5e1" font-size="9">کەمەدابەشبوونی ١ و ٢</text>
      <text x="461" y="282" text-anchor="middle" fill="#7dd3fc" font-size="9.5">٤ تۆوەخانەی کارا (1n=23)</text>
      <text x="461" y="298" text-anchor="middle" fill="#94a3b8" font-size="8.8">دابەشبوونی یەکسانی سایتۆپلازم</text>

      <text x="672" y="75" text-anchor="middle" fill="#f9a8d4" font-size="10.5">دروستبوونی هێلکە (نایەکسان!)</text>
      <text x="728" y="138" text-anchor="middle" fill="#fda4af" font-size="8.5">جەمسەرەتەنی ١</text>
      <text x="728" y="180" text-anchor="middle" fill="#fda4af" font-size="8.5">(دەمرێت!)</text>
      <text x="728" y="246" text-anchor="middle" fill="#fda4af" font-size="8.5">جەمسەرەتەنی ٢</text>
      <text x="672" y="282" text-anchor="middle" fill="#fde047" font-size="9.3">تەنها ١ هێلکەی کارا (1n=23)</text>
      <text x="672" y="298" text-anchor="middle" fill="#fbcfe8" font-size="8.7">دابەشبوونی ٢ تەنها لە پیتێن (فالوپ)</text>

      <!-- Bottom Right Fertilization Labels -->
      <text x="456" y="346" text-anchor="middle" fill="#fef08a" font-size="10.5">پیتێن (شێوە 6-6 &amp; 6-8 — 1165×)</text>
      <text x="452" y="366" text-anchor="middle" fill="#fde68a" font-size="9.2">هێلکە 75,000 جار گەورەترە!</text>
      <text x="454" y="400" text-anchor="middle" fill="#fca5a5" font-size="9.2">کلک لە دەرەوە جێدەمێنێت!</text>
      <text x="454" y="454" text-anchor="middle" fill="#cbd5e1" font-size="8.8">گۆڕانی پەردەی هێلکە ڕێ لە</text>
      <text x="454" y="470" text-anchor="middle" fill="#cbd5e1" font-size="8.8">چوونی تۆوی دیکە دەگرێت</text>
      <text x="710" y="422" text-anchor="middle" fill="#ffffff" font-size="10">ناووک (23)</text>
      <text x="710" y="474" text-anchor="middle" fill="#451a03" font-size="9.5">ناووک+ناوەندە پارچە دەچنە ژوورەوە</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 187, y: 86,
        labelKu: "ژێرلانک و هۆرمۆنی دەرپەڕاندن (V → W)",
        labelEn: "Hypothalamus & Releasing Hormone",
        desc: "کاتێک خەستی تێستیستێرۆن لە خوێندا دادەبەزێت، ژێرلانک هۆرمۆنی دەرپەڕاندن دەردەدات بۆ وریاکردنەوەی پلی پێشەوەی ژێرمێشکە ڕژێن.",
        wizariNote: "ئەم هێڵکارییە (V→W→X→Y→Z) لە ل 105ـە و لە وزاری ٢٠٢٢–٢٠٢٣ خ١ پ30 هاتەوە!"
      },
      {
        num: 2, x: 187, y: 174,
        labelKu: "پلی پێشەوەی ژێرمێشکە ڕژێن (FSH و LH)",
        labelEn: "Anterior Pituitary Secretion of FSH & LH",
        desc: "پلی پێشەوە هەردوو هۆرمۆنی LH و FSH دەردەداتە خوێن کە دەگەنە دوو جۆر خانەی جیاواز لە ناو هەردوو گوندا.",
        wizariNote: "هەردوو FSH و LH هەم لە نێرە و هەم لە مێیەدا هەن و پیپتیدە هۆرمۆنن."
      },
      {
        num: 3, x: 248, y: 314,
        labelKu: "خانەکانی نێوان تۆوە بۆڕیچکەکان (LH ← تێستیستێرۆن)",
        labelEn: "Interstitial Cells Between Tubules (LH Target)",
        desc: "تەنها خانەکانی نێوان تۆوە بۆڕیچکەکان وەرگری LHـیان هەیە و لە وەڵامدا ستیرۆیدە هۆرمۆنی تێستیستێرۆن دەردەدەن.",
        wizariNote: "تەڵەی وزاری ٢٠٢٤ خ١: تێستیستێرۆن لە «دیواری» تۆوە بۆڕیچکەکان دروست نابێت بەڵکو لە خانەکانی «نێوان» تۆوە بۆڕیچکەکانەوە دەردەدرێت!"
      },
      {
        num: 4, x: 131, y: 314,
        labelKu: "دیواری تۆوە بۆڕیچکەکان (FSH + تێستیستێرۆن ← تۆو)",
        labelEn: "Seminiferous Tubule Wall (Spermatogenesis)",
        desc: "FSH بە هاوکاری لەگەڵ تێستیستێرۆن هانی دیواری تۆوە بۆڕیچکەکان دەدەن بۆ بەرهەمهێنانی تۆوەخانەکان بە کەمەدابەشبوون (لە هەر خانەیەک ٤ تۆوی 1n).",
        wizariNote: "ئەگەر ٦ خانە بچنە کەمەدابەشبوون: لە نێرە ٢٤ تۆوی کارا دروستدەبێت، بەڵام لە مێیە تەنها ٦ هێلکەی کارا!"
      },
      {
        num: 5, x: 34, y: 174,
        labelKu: "دوو ئەڵقەی پەرچەپێدانەوەی نەرێنی (-)",
        labelEn: "Dual Negative Feedback Loops of Testosterone",
        desc: "کاتێک خەستی تێستیستێرۆن بەرزدەبێتەوە، دوو ئەڵقەی نەرێنی هەردوو ژێرلانک و پلی پێشەوە دەوەستێنن تا ئاستی تێستیستێرۆن بە جێگیری بمێنێتەوە.",
        wizariNote: "تێستیستێرۆن وەک ثایرۆکسین دوو ئەڵقەی نەرێنی هەیە (بۆ ژێرلانک و بۆ پلی پێشەوە)."
      },
      {
        num: 6, x: 461, y: 218,
        labelKu: "دروستبوونی تۆو: ٤ تۆوەخانەی کارا (یەکسان)",
        labelEn: "Spermatogenesis: 4 Equal Functional 1n Sperm",
        desc: "هەردوو دابەشبوونی کەمەدابەشبوون لە گوندا تەواو دەبن؛ سایتۆپلازم بە یەکسانی و بە بڕێکی کەم دابەش دەبێت تا تۆو سووک بێت و خێرا مەلە بکات.",
        wizariNote: "جیاوازی تۆوی دەرچوو لە ئاڵۆزە و هێلکەی دەرچوو لە هێلکەدان (٢٠٢٣ خ٢): تۆو هەردوو دابەشبوونی تەواو کردووە، بەڵام هێلکە تەنها یەکەم!"
      },
      {
        num: 7, x: 672, y: 164,
        labelKu: "دروستبوونی هێلکە: دابەشبوونی نایەکسان و جەمسەرەتەنەکان",
        labelEn: "Oogenesis: Unequal Cytoplasm & Polar Bodies",
        desc: "لە هێلکەداندا دابەشبوونی یەکەم تەواو دەبێت (١ هێلکەی 1n + جەمسەرەتەنی یەکەم کە دەمرێت بێ دابەشبوون)؛ دابەشبوونی دووەم تەنها لە جۆگەی فالوپ و تەنها لە کاتی پیتێندا تەواو دەبێت!",
        wizariNote: "مێیە بە زیاتر لە 400,000 هێلکەی پێنەگەیشتوو (لە ئامادەیی یەکەمدا وەستاو) لەدایک دەبێت، تەنها 300–400 دانە (<1%) تا 50 ساڵی پێدەگەن."
      },
      {
        num: 8, x: 632, y: 414,
        labelKu: "پیتێن (1165×): ناووک و ناوەندە پارچە دەچنە ناو هێلکە",
        labelEn: "Fertilization Entry & Polyspermy Block (Fig 6-6 & 6-8)",
        desc: "هێلکە 75,000 جار گەورەترە و بە چاوی ئاسایی دەبینرێت؛ لە پیتێندا تەنها ناووک و ناوەندە پارچەی تۆو دەچنە ژوورەوە و کلک لە دەرەوە جێدەمێنێت، و گۆڕانی پەردەی هێلکە ڕێ لە تۆوی دیکە دەگرێت.",
        wizariNote: "تەڵەی ٢٠٢٥–٢٠٢٦ خ٢ پ32: ماددەی بۆماوەیی لە سەری تۆو (ناووک) و ناووکی هێلکەدایە؛ ئەگەر زیاتر لە تۆوێک هێلکە بسمێت، کرۆمۆسۆمە زیادەکان گەشە ڕادەگرن!"
      }
    ]
  },

  // =======================================================================
  // 6. diag-6-6 — Full-Width 28-Day Ovarian & Menstrual Cycle Synchronized Chart
  // =======================================================================
  {
    id: "diag-6-6",
    chapter: 6,
    figRef: "شێوە 6-7 (پانۆرامای تەواو — ل 112–113)",
    title: "پانۆرامای گرافی سووڕی ٢٨ ڕۆژەی هێلکەدان و مانگانە (پەرچەپێدانەوەی ئەرێنی و نەرێنی)",
    subtitle: "Full-Scale Synchronized 28-Day Chart: 4 Hormone Curves, Ovarian Follicle/Corpus Luteum & Endometrium",
    priority: "P0",
    testedIn: "٢٠٢٢–٢٠٢٣ خ٢ (پ9)، ٢٠٢٤–٢٠٢٥ خ٢ (پ50)، ٢٠٢٥–٢٠٢٦ خ٢ (پ29)",
    examTip: "پرسیاری زێڕینی ٢٠٢٥–٢٠٢٦ خ٢ (پ29) و ٢٠٢٢–٢٠٢٣ خ٢ (پ9): لە ڕۆژی ١ تا ١٤ (قۆناغی چیکڵدانە) ئیسترۆجین بەرزدەبێتەوە ← «پەرچەپێدانەوەی ئەرێنی» ← دەردانی لەناکاوی لووتکەی LH (سوور) ← هێلکەدانان لە ڕۆژی ١٤! لە ڕۆژی ١٤ تا ٢٨ (قۆناغی تەنی زەرد) پرۆجیسترۆن (سەوز) و ئیسترۆجین بەرزدەبنەوە ← «پەرچەپێدانەوەی نەرێنی» ← FSH و LH نزم دەکەن!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="de66-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#111b33"/>
        <stop offset="100%" stop-color="#091020"/>
      </linearGradient>
      <linearGradient id="de66-endoGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f43f5e"/>
        <stop offset="60%" stop-color="#be123c"/>
        <stop offset="100%" stop-color="#881337"/>
      </linearGradient>
      <radialGradient id="de66-foll" cx="45%" cy="42%" r="58%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="55%" stop-color="#f472b6"/>
        <stop offset="100%" stop-color="#9d174d"/>
      </radialGradient>
      <radialGradient id="de66-luteum" cx="42%" cy="38%" r="60%">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="60%" stop-color="#eab308"/>
        <stop offset="100%" stop-color="#a16207"/>
      </radialGradient>
      <filter id="de66-glow" x="-15%" y="-15%" width="130%" height="130%">
        <feGaussianBlur stdDeviation="2.5" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    <!-- Full-Canvas Frame -->
    <rect x="12" y="12" width="776" height="496" rx="16" fill="url(#de66-bg)" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="12" y="12" width="776" height="34" rx="16" fill="#1e1b4b" opacity="0.82"/>
    <rect x="12" y="30" width="776" height="16" fill="#1e1b4b" opacity="0.82"/>

    <!-- Shared X-Axis Timeline Geometry: x=76 (Day 0) to x=748 (Day 28) => 672px => 24px per Day! -->
    <!-- Day 0=76, Day 7=244, Day 14=412, Day 21=580, Day 28=748 -->

    <!-- Phase Background Columns Spanning All 3 Tiers -->
    <rect x="76" y="72" width="168" height="392" fill="#9f1239" opacity="0.11"/>
    <rect x="244" y="72" width="168" height="392" fill="#0284c7" opacity="0.09"/>
    <rect x="412" y="72" width="336" height="392" fill="#065f46" opacity="0.11"/>
    <!-- Vertical Day Guides -->
    <g stroke="#334155" stroke-width="1" stroke-dasharray="4,4">
      <line x1="244" y1="72" x2="244" y2="464"/>
      <line x1="580" y1="72" x2="580" y2="464"/>
      <line x1="748" y1="72" x2="748" y2="464"/>
    </g>
    <!-- Day 14 Ovulation Highlight Line -->
    <line x1="412" y1="68" x2="412" y2="468" stroke="#f43f5e" stroke-width="2.2" stroke-dasharray="6,3"/>

    <!-- ==================== TIER 1: 4 HORMONE CONCENTRATION CURVES (y: 74..254) ==================== -->
    <rect x="76" y="74" width="672" height="180" rx="6" fill="#070d1c" fill-opacity="0.55" stroke="#334155" stroke-width="1.2"/>
    <!-- Subtle Horizontal Grid -->
    <g stroke="#1e293b" stroke-width="1">
      <line x1="76" y1="118" x2="748" y2="118"/><line x1="76" y1="164" x2="748" y2="164"/><line x1="76" y1="210" x2="748" y2="210"/>
    </g>

    <!-- 1. LH Curve (RED — Sharp Towering Spike at Day 14!) -->
    <path d="M76,226 C150,226 244,224 336,220 C374,216 394,148 410,88 C422,148 442,216 482,226 C560,232 660,232 748,228" fill="none" stroke="#f43f5e" stroke-width="3.6" stroke-linecap="round" filter="url(#de66-glow)"/>
    <circle cx="410" cy="88" r="6" fill="#f43f5e" stroke="#ffffff" stroke-width="1.8"/>

    <!-- 2. FSH Curve (GOLD/YELLOW — Early Follicular Rise + Smaller Day 14 Peak + Luteal Suppression) -->
    <path d="M76,204 C132,190 198,196 266,206 C328,214 374,208 410,148 C442,208 490,228 572,232 C648,234 704,224 748,208" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
    <circle cx="410" cy="148" r="5" fill="#facc15" stroke="#ffffff" stroke-width="1.4"/>

    <!-- 3. Estrogen Curve (CYAN/BLUE — Big Pre-Ovulatory Peak Day 12-13 triggering +Feedback, plus 2nd Luteal Dome!) -->
    <path d="M76,238 C164,236 244,226 308,196 C348,174 374,124 390,126 C408,128 426,206 468,204 C518,202 554,162 592,162 C642,162 694,202 748,236" fill="none" stroke="#38bdf8" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="388" cy="126" r="5.5" fill="#38bdf8" stroke="#ffffff" stroke-width="1.5"/>

    <!-- 4. Progesterone Curve (EMERALD GREEN — Flat Low in Follicular Phase, Massive Luteal Peak Day 21!) -->
    <path d="M76,244 L396,244 C432,240 472,194 522,144 C554,114 584,104 614,114 C658,132 706,192 748,240" fill="none" stroke="#34d399" stroke-width="3.8" stroke-linecap="round" filter="url(#de66-glow)"/>
    <circle cx="592" cy="108" r="6" fill="#34d399" stroke="#ffffff" stroke-width="1.8"/>

    <!-- Positive Feedback Callout Box (Day 12-14) & Negative Feedback Box (Day 18-24) -->
    <rect x="256" y="84" width="128" height="44" rx="8" fill="#4c0519" fill-opacity="0.88" stroke="#fb7185" stroke-width="1.3"/>
    <rect x="448" y="84" width="120" height="44" rx="8" fill="#064e3b" fill-opacity="0.88" stroke="#34d399" stroke-width="1.3"/>

    <!-- ==================== TIER 2: OVARIAN CYCLE EVENTS (y: 264..352) ==================== -->
    <rect x="76" y="264" width="672" height="88" rx="6" fill="#0b152a" stroke="#334155" stroke-width="1.2"/>
    <!-- Stage 1: Primary Follicle (Day 3) -->
    <circle cx="144" cy="308" r="14" fill="url(#de66-foll)" stroke="#fbcfe8" stroke-width="1.3"/>
    <circle cx="144" cy="308" r="5" fill="#fef08a"/>
    <!-- Stage 2: Growing Follicle (Day 8) -->
    <circle cx="268" cy="308" r="22" fill="url(#de66-foll)" stroke="#fbcfe8" stroke-width="1.5"/>
    <circle cx="264" cy="304" r="7" fill="#fef08a" stroke="#be185d" stroke-width="1"/>
    <!-- Stage 3: Mature Follicle (Day 12) -->
    <circle cx="354" cy="308" r="27" fill="url(#de66-foll)" stroke="#ffffff" stroke-width="1.5"/>
    <ellipse cx="360" cy="312" rx="12" ry="9" fill="#0f172a" opacity="0.55"/>
    <circle cx="346" cy="302" r="8" fill="#fef08a"/>
    <!-- Stage 4: OVULATION RUPTURE (Day 14 — Egg Bursting Out!) -->
    <g transform="translate(412, 308)">
      <path d="M-22,-14 A24,24 0 1,0 -22,14 L-6,6 L-12,-6 Z" fill="#be185d" stroke="#fda4af" stroke-width="1.6"/>
      <circle cx="16" cy="-14" r="10" fill="#fde047" stroke="#ffffff" stroke-width="1.8"/>
      <path d="M-4,-4 L8,-10" stroke="#fef08a" stroke-width="2" stroke-dasharray="2,2"/>
    </g>
    <!-- Stage 5: Developing Corpus Luteum (Day 17) -->
    <path d="M494,284 C512,282 522,296 520,312 C518,328 500,334 486,326 C474,318 476,288 494,284 Z" fill="url(#de66-luteum)" stroke="#fef08a" stroke-width="1.5"/>
    <!-- Stage 6: Peak Corpus Luteum (Day 21 — Secretes Progesterone & Estrogen!) -->
    <path d="M582,276 C606,274 622,294 618,316 C614,336 586,342 566,332 C550,322 554,280 582,276 Z" fill="url(#de66-luteum)" stroke="#ffffff" stroke-width="1.8"/>
    <circle cx="584" cy="308" r="8" fill="#92400e" opacity="0.55"/>
    <!-- Stage 7: Degenerating Corpus Luteum if No Fertilization (Day 26) -->
    <path d="M694,296 C706,294 712,306 708,318 C702,326 688,324 684,314 C682,304 686,298 694,296 Z" fill="#64748b" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,2"/>

    <!-- ==================== TIER 3: MENSTRUAL CYCLE — ENDOMETRIUM THICKNESS (y: 362..462) ==================== -->
    <rect x="76" y="362" width="672" height="100" rx="6" fill="#0b1325" stroke="#334155" stroke-width="1.2"/>
    <!-- Endometrial Lining Contour: Thick shedding Days 0-5/7 -> Thin -> Estrogen Mitotic Build Days 8-13 -> Rich Vascular Progesterone Thickening Days 15-27 -> Drop Day 28 -->
    <path d="M76,396 C110,406 146,430 192,442 C220,446 244,444 268,438 C316,426 364,404 412,396 C468,386 530,374 596,374 C658,374 706,382 748,398 L748,462 L76,462 Z" fill="url(#de66-endoGrad)" opacity="0.88" stroke="#fda4af" stroke-width="1.8"/>
    <!-- Shedding Blood Droplets (Days 0-7 Menstruation!) -->
    <g fill="#fb7185" opacity="0.85">
      <circle cx="104" cy="384" r="3.5"/><circle cx="128" cy="396" r="3"/><circle cx="154" cy="410" r="3.5"/>
      <circle cx="178" cy="420" r="2.8"/><circle cx="204" cy="428" r="2.5"/>
    </g>
    <!-- Spiral Blood Vessels & Nutrient Glands in Luteal Endometrium (Progesterone effect!) -->
    <g stroke="#fde047" stroke-width="1.4" fill="none" opacity="0.72">
      <path d="M474,458 Q480,440 472,424 T476,394"/>
      <path d="M524,458 Q532,438 522,418 T528,386"/>
      <path d="M582,458 Q590,436 578,414 T584,382"/>
      <path d="M640,458 Q648,436 636,416 T642,386"/>
      <path d="M694,458 Q700,440 692,420 T696,394"/>
    </g>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="400" y="34" text-anchor="middle" fill="#e0e7ff" font-size="12.5">شێوە 6-7: هاوکاتیی ٢٨ ڕۆژەی هۆرمۆنەکان، سووڕی هێلکەدان و سووڕی مانگانە</text>

      <!-- Top Phase Headers -->
      <text x="244" y="64" text-anchor="middle" fill="#7dd3fc" font-size="11">قۆناغی چیکڵدانە (~14 ڕۆژ)</text>
      <text x="412" y="64" text-anchor="middle" fill="#fda4af" font-size="11">هێلکەدانان (ڕۆژی 14)</text>
      <text x="580" y="64" text-anchor="middle" fill="#6ee7b7" font-size="11">قۆناغی تەنی زەرد (~14 ڕۆژ)</text>

      <!-- Left Vertical Tier Titles -->
      <text x="42" y="164" text-anchor="middle" fill="#e2e8f0" font-size="10.5" transform="rotate(-90 42 164)">خەستی هۆرمۆنەکان</text>
      <text x="42" y="308" text-anchor="middle" fill="#fde68a" font-size="10.5" transform="rotate(-90 42 308)">سووڕی هێلکەدان</text>
      <text x="42" y="412" text-anchor="middle" fill="#fda4af" font-size="10.5" transform="rotate(-90 42 412)">ناوپۆشی منداڵدان</text>

      <!-- 4 Hormone Curve Legend Labels -->
      <text x="434" y="96" text-anchor="start" fill="#fda4af" font-size="10.5" direction="ltr">LH</text>
      <text x="428" y="156" text-anchor="start" fill="#fde047" font-size="10" direction="ltr">FSH</text>
      <text x="292" y="192" text-anchor="end" fill="#7dd3fc" font-size="10">ئیسترۆجین</text>
      <text x="668" y="106" text-anchor="middle" fill="#6ee7b7" font-size="10.5">پرۆجیسترۆن</text>

      <!-- Feedback Boxes Text -->
      <text x="320" y="102" text-anchor="middle" fill="#fda4af" font-size="9.5">پەرچەپێدانەوەی ئەرێنی (+)</text>
      <text x="320" y="119" text-anchor="middle" fill="#ffe4e6" font-size="8.7">↑ ئیسترۆجین ← لووتکەی LH</text>
      <text x="508" y="102" text-anchor="middle" fill="#6ee7b7" font-size="9.5">پەرچەپێدانەوەی نەرێنی (-)</text>
      <text x="508" y="119" text-anchor="middle" fill="#d1fae5" font-size="8.7">↑ پرۆجیسترۆن+ئیسترۆجین ← ↓FSH/LH</text>

      <!-- Ovarian Tier Labels -->
      <text x="256" y="346" text-anchor="middle" fill="#fbcfe8" font-size="9.5">گەشە و پەرەسەندنی چیکڵدانە</text>
      <text x="430" y="346" text-anchor="middle" fill="#fde047" font-size="9.5">تەقینی چیکڵدانە</text>
      <text x="584" y="346" text-anchor="middle" fill="#fef08a" font-size="9.5">تەنی زەرد (کوێرە ڕژێنی کاتی)</text>
      <text x="698" y="346" text-anchor="middle" fill="#94a3b8" font-size="8.8">شیبوونەوە (بێ پیتێن)</text>

      <!-- Menstrual Tier Labels -->
      <text x="156" y="382" text-anchor="middle" fill="#fda4af" font-size="10">کەوتنەسەرخوێن (ڕۆژانی 0–7)</text>
      <text x="328" y="452" text-anchor="middle" fill="#e0f2fe" font-size="9.5">ئیسترۆجین: دابەشبوونی خانەکانی ناوپۆش</text>
      <text x="584" y="452" text-anchor="middle" fill="#fef08a" font-size="9.5">پرۆجیسترۆن: گەشەی لوولەی خوێن و خۆراکە ماددە</text>

      <!-- Bottom Day Axis -->
      <text x="76" y="482" text-anchor="middle" fill="#cbd5e1" font-size="10.5">0</text>
      <text x="244" y="482" text-anchor="middle" fill="#cbd5e1" font-size="10.5">7</text>
      <text x="412" y="482" text-anchor="middle" fill="#fda4af" font-size="11">14</text>
      <text x="580" y="482" text-anchor="middle" fill="#cbd5e1" font-size="10.5">21</text>
      <text x="748" y="482" text-anchor="middle" fill="#cbd5e1" font-size="10.5">28</text>
      <text x="412" y="499" text-anchor="middle" fill="#94a3b8" font-size="10.5">ڕۆژانی سووڕەکە (ئەگەر پیتێن ڕووبدات: HCG لە هەفتەی ٢دا تەنی زەرد دەپارێزێت)</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 156, y: 416,
        labelKu: "کەوتنەسەرخوێن (ڕۆژانی ٠ تا ٥–٧)",
        labelEn: "Menstruation (Days 0–7)",
        desc: "بەهۆی وەستانی تەنی زەرد و نەبوونی ئیسترۆجین و پرۆجیسترۆن، ناوپۆشی منداڵدان شیدەبێتەوە و لەگەڵ خوێن لە زێوە دەکرێتە دەرەوە (هاوکاتە لەگەڵ سەرەتای قۆناغی چیکڵدانە!).",
        wizariNote: "تەڵەی وزاری: «کەوتنەسەرخوێن» قۆناغی سووڕی مانگانەیە نەک سووڕی هێلکەدان! و لە سکپڕی و تەمەنی بێ ئومێدیدا (~50 ساڵی) ڕوونادات."
      },
      {
        num: 2, x: 268, y: 308,
        labelKu: "قۆناغی چیکڵدانە و دەردانی FSH",
        labelEn: "Follicular Phase (FSH Stimulates Follicle)",
        desc: "پلی پێشەوەی ژێرمێشکە ڕژێن FSH دەردەدات کە هانی دابەشبوونی خانەکانی چیکڵدانە دەدات؛ چیکڵدانە خۆراک بە هێلکە دەدات و ئیسترۆجین دەردەدات.",
        wizariNote: "لەم قۆناغەدا هێلکەخانە «دابەشبوونی یەکەمی کەمەدابەشبوون» لە هێلکەداندا تەواو دەکات و بەرەو ڕووی هێلکەدان دەجووڵێت."
      },
      {
        num: 3, x: 328, y: 422,
        labelKu: "ئەستووربوونی ناوپۆشی منداڵدان بە ئیسترۆجین (ڕۆژانی ٨–١٣)",
        labelEn: "Estrogen-Driven Endometrial Mitosis",
        desc: "ئیسترۆجینی دەردراوی چیکڵدانە هانی «دەزووە دابەشبوونی ئاسایی» خانەکانی ناوپۆشی منداڵدان دەدات بۆ سەرلەنوێ ئەستووربوونەوەی.",
        wizariNote: "جیاوازی ئەستوورکردنی ناوپۆش (٢٠١٦ خ٢، ٢٠٢٢ خ١): ئیسترۆجین ← دەزووە دابەشبوون؛ پرۆجیسترۆن ← گەشەی لوولەی خوێن و کۆکردنەوەی شلە و خۆراک!"
      },
      {
        num: 4, x: 388, y: 126,
        labelKu: "پەرچەپێدانەوەی ئەرێنی: ئیسترۆجین ← LH",
        labelEn: "Positive Feedback: High Estrogen Triggers LH Surge",
        desc: "تاکە نموونەی پەرچەپێدانەوەی ئەرێنی لە کتێبدا: خەستی بەرزبووەوەی ئیسترۆجین لە کۆتایی قۆناغی چیکڵدانەدا هانی پلی پێشەوە دەدات بۆ دەردانی لەناکاوی LH!",
        wizariNote: "لە ٢٠٢٥–٢٠٢٦ خ٢ پ29 بە خشتەی سێ-بۆشایی پرسیاری ئەم پەرچەپێدانەوە ئەرێنییە هاتەوە!"
      },
      {
        num: 5, x: 412, y: 88,
        labelKu: "لووتکەی LH و هێلکەدانان (ڕۆژی ١٤)",
        labelEn: "LH Surge & Ovulation (Day 14)",
        desc: "زۆر بەرزبوونەوەی خەستی LH دەبێتە هۆی تەقینەوەی چیکڵدانە و دەرپەڕینی هێلکە (کۆتایی قۆناغی چیکڵدانە)؛ هێلکە نزیکەی ٢٤ کاتژمێر لە جۆگەی فالوپدا زیندوو دەمێنێتەوە.",
        wizariNote: "لە گرافی شێوە 6-7دا بەرزترین لووتکەی ڕۆژی ١٤ هەمیشە هۆرمۆنی LHـە (سوور)، و لووتکە بچووکترەکەی ژێری FSHـە (زەرد)."
      },
      {
        num: 6, x: 584, y: 308,
        labelKu: "تەنی زەرد (Corpus Luteum — قۆناغی تەنی زەرد)",
        labelEn: "Corpus Luteum (Temporary Endocrine Gland)",
        desc: "خانەکانی چیکڵدانەی تەقیو کەلێنەکە پڕدەکەنەوە و تەنی زەرد پێکدێنن کە بڕێکی زۆر پرۆجیسترۆن و ئیسترۆجین دەردەدات بۆ ئامادەکردنی منداڵدان.",
        wizariNote: "تەڵەی وزاری ٢٠١٩ ب: یەکبوونی هێلکە و تۆو (پیتێن) و چەقین لە قۆناغی «تەنی زەرد»دا ڕوودەدەن!"
      },
      {
        num: 7, x: 592, y: 108,
        labelKu: "لووتکەی پرۆجیسترۆن و پەرچەپێدانەوەی نەرێنی (ڕۆژی ٢١)",
        labelEn: "Progesterone Peak & Negative Feedback",
        desc: "بەرزی پرۆجیسترۆن و ئیسترۆجین لە قۆناغی تەنی زەرددا بە پەرچەپێدانەوەی نەرێنی ژێرمێشکە ڕژێن دەوەستێنن لە دەردانی FSH و LH تا هێلکەی نوێ پێنەگات.",
        wizariNote: "چەماوەی سەوزی پرۆجیسترۆن لە قۆناغی چیکڵدانەدا نزمە و تەنها لە قۆناغی تەنی زەرددا زۆر بەرزدەبێتەوە (٢٠٢٢–٢٠٢٣ خ٢ پ9)."
      },
      {
        num: 8, x: 698, y: 312,
        labelKu: "شیبوونەوەی تەنی زەرد vs ڕزگارکردن بە HCG",
        labelEn: "Corpus Luteum Degeneration vs HCG Pregnancy Rescue",
        desc: "بێ پیتێن: تەنی زەرد دەوەستێت و کەوتنەسەرخوێن دەستپێدەکات. لە کاتی پیتێن و چەقیندا: وێڵاش لە هەفتەی ٢دا HCG دەردەدات تا تەنی زەرد بەردەوام بێت!",
        wizariNote: "ئەگەر تەنی زەرد لە هەفتەی ٢دا بووەستێت (نەبوونی HCG)، ناوپۆشی منداڵدان دادەماڵرێت و سکپڕی کۆتایی دێت."
      }
    ]
  },

  // =======================================================================
  // 7. diag-6-7 — Three Trimesters of Pregnancy & Fetal Milestones (Fig 6-12)
  // =======================================================================
  {
    id: "diag-6-7",
    chapter: 6,
    figRef: "شێوە 6-12 & ل 115–118، 121",
    title: "سێ قۆناغەکەی سکپڕی (سێیەکی ١، ٢، ٣) و وێستگەکانی گەشەی کۆرپەلە",
    subtitle: "Three Trimesters Visual Timeline: 12-Week, 21-Week & 8-Month Milestones (Fig 6-12) + Thalidomide Window",
    priority: "P0",
    testedIn: "٢٠١١–٢٠٢٤ هەموو ساڵێک! (ل 117–118، ٢٠٢٤ ب و خ٢) • پێشبینیکراوی ٢٠٢٦–٢٠٢٧",
    examTip: "٤ تەڵەی تێکەڵکردنی سێیەکەکان لە وزاری: (١) ئێسکەپەیکەر لە سێیەکی «دووەم» دەست بە دروستبوون دەکات (نەک یەکەم!) و لە مانگی ٨ ڕەق دەبێت. (٢) جووڵەی کۆرپەلە لە سێیەکی «یەکەم» (دوای هەفتەی ٦) دەستپێدەکات بەڵام دایک هەستی پێ ناکات؛ هەستپێکردنی دایک و مژینی پەنجەگەورە لە سێیەکی «دووەم»ە! (٣) گەندەموو لە سێیەکی دووەم گەشە دەکات و لە مانگی ٨ (سێیەکی سێیەم) ون دەبێت! (٤) ٢٠ گۆپکەی ددان دوای ١٢ هەفتە دەردەکەون!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="de67-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#131c34"/>
        <stop offset="100%" stop-color="#0a1122"/>
      </linearGradient>
      <linearGradient id="de67-t1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2e1065" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#131b33"/>
      </linearGradient>
      <linearGradient id="de67-t2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0c4a6e" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#111d34"/>
      </linearGradient>
      <linearGradient id="de67-t3" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#064e3b" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#0f1d2e"/>
      </linearGradient>
      <radialGradient id="de67-fetus" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fed7aa"/>
        <stop offset="55%" stop-color="#fb923c"/>
        <stop offset="100%" stop-color="#c2410c"/>
      </radialGradient>
      <radialGradient id="de67-sac" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0.65"/>
      </radialGradient>
    </defs>

    <!-- Main Container -->
    <rect x="12" y="12" width="776" height="496" rx="16" fill="url(#de67-bg)" stroke="#a855f7" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="12" y="12" width="776" height="34" rx="16" fill="#3b0764" opacity="0.75"/>
    <rect x="12" y="30" width="776" height="16" fill="#3b0764" opacity="0.75"/>

    <!-- ==================== 3 EQUAL TRIMESTER COLUMNS ==================== -->
    <!-- COLUMN 1: FIRST TRIMESTER (Months 1–3 / Weeks 1–12) -->
    <rect x="24" y="56" width="244" height="378" rx="14" fill="url(#de67-t1)" stroke="#a855f7" stroke-width="1.5"/>
    <!-- 12-Week Fetus Illustration inside Amniotic Bubble (Fig 6-12a — 5 cm!) -->
    <circle cx="146" cy="166" r="56" fill="url(#de67-sac)" stroke="#c084fc" stroke-width="1.5" stroke-dasharray="4,3"/>
    <g transform="translate(146, 164)">
      <!-- Small curved 12-week fetus (large head, tiny limbs & fingers) -->
      <circle cx="0" cy="-22" r="17" fill="url(#de67-fetus)" stroke="#ffedd5" stroke-width="1.3"/>
      <circle cx="-7" cy="-24" r="2.2" fill="#431407"/>
      <path d="M4,-6 C18,0 20,24 6,34 C-6,40 -14,32 -12,20 C-10,10 -8,0 4,-6 Z" fill="url(#de67-fetus)" stroke="#ffedd5" stroke-width="1.2"/>
      <!-- Tiny arm & leg buds -->
      <path d="M-4,6 C-16,10 -18,16 -12,18" fill="none" stroke="#fdba74" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M-2,28 C-12,36 -10,44 -2,44" fill="none" stroke="#fdba74" stroke-width="5" stroke-linecap="round"/>
      <!-- Umbilical cord -->
      <path d="M-8,18 C-26,22 -36,12 -46,24" fill="none" stroke="#fb7185" stroke-width="3" stroke-linecap="round"/>
    </g>
    <!-- 5 cm Scale Bar -->
    <line x1="212" y1="126" x2="212" y2="206" stroke="#fde047" stroke-width="1.6"/>
    <line x1="207" y1="126" x2="217" y2="126" stroke="#fde047" stroke-width="1.6"/>
    <line x1="207" y1="206" x2="217" y2="206" stroke="#fde047" stroke-width="1.6"/>
    <!-- Milestone List Cards (1st Trimester) -->
    <rect x="34" y="232" width="224" height="58" rx="8" fill="#1e1538" stroke="#c084fc" stroke-width="1"/>
    <rect x="34" y="296" width="224" height="62" rx="8" fill="#1e1538" stroke="#c084fc" stroke-width="1"/>
    <rect x="34" y="364" width="224" height="60" rx="8" fill="#2e1065" stroke="#fde047" stroke-width="1.2"/>

    <!-- COLUMN 2: SECOND TRIMESTER (Months 4–6 / Weeks 13–24) -->
    <rect x="278" y="56" width="244" height="378" rx="14" fill="url(#de67-t2)" stroke="#38bdf8" stroke-width="1.5"/>
    <!-- 21-Week Fetus Illustration (Fig 6-12b — Sucking Thumb, Lanugo, Eyelashes/Nails!) -->
    <circle cx="400" cy="166" r="56" fill="url(#de67-sac)" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4,3"/>
    <g transform="translate(400, 166)">
      <!-- Proportioned 21-week fetus curled gently with thumb near mouth -->
      <circle cx="-4" cy="-24" r="19" fill="url(#de67-fetus)" stroke="#ffedd5" stroke-width="1.4"/>
      <!-- Eyebrow & closed eyelash arc -->
      <path d="M-15,-28 Q-11,-31 -7,-28" fill="none" stroke="#431407" stroke-width="1.5"/>
      <path d="M-14,-23 Q-10,-21 -7,-23" fill="none" stroke="#431407" stroke-width="1.4"/>
      <path d="M6,-6 C24,2 26,30 8,40 C-8,46 -18,34 -14,18 C-10,6 -4,-2 6,-6 Z" fill="url(#de67-fetus)" stroke="#ffedd5" stroke-width="1.3"/>
      <!-- Arm raised sucking thumb! -->
      <path d="M0,4 C-14,4 -20,-4 -16,-14" fill="none" stroke="#fdba74" stroke-width="5.5" stroke-linecap="round"/>
      <!-- Bent legs & toes -->
      <path d="M2,34 C-14,38 -18,48 -6,50" fill="none" stroke="#fdba74" stroke-width="6" stroke-linecap="round"/>
      <!-- Delicate lanugo hair stippling around back -->
      <path d="M18,-2 C28,10 28,28 16,38" fill="none" stroke="#fef08a" stroke-width="1.8" stroke-dasharray="2,3"/>
      <!-- Umbilical cord -->
      <path d="M-10,20 C-28,24 -36,12 -46,24" fill="none" stroke="#fb7185" stroke-width="3.4" stroke-linecap="round"/>
    </g>
    <!-- Milestone List Cards (2nd Trimester) -->
    <rect x="288" y="232" width="224" height="58" rx="8" fill="#0d2238" stroke="#38bdf8" stroke-width="1"/>
    <rect x="288" y="296" width="224" height="62" rx="8" fill="#0d2238" stroke="#38bdf8" stroke-width="1"/>
    <rect x="288" y="364" width="224" height="60" rx="8" fill="#0c4a6e" stroke="#7dd3fc" stroke-width="1.2"/>

    <!-- COLUMN 3: THIRD TRIMESTER (Months 7–9 / Weeks 25–38) -->
    <rect x="532" y="56" width="244" height="378" rx="14" fill="url(#de67-t3)" stroke="#34d399" stroke-width="1.5"/>
    <!-- 8-Month Full Plump Fetus (Fig 6-12c — Subcutaneous Fat, Smooth Skin, Hard Bones, No Lanugo!) -->
    <circle cx="654" cy="166" r="56" fill="url(#de67-sac)" stroke="#34d399" stroke-width="1.5" stroke-dasharray="4,3"/>
    <g transform="translate(654, 168)">
      <!-- Plump full-term head-down/curled 8-month fetus -->
      <circle cx="-2" cy="22" r="21" fill="url(#de67-fetus)" stroke="#fef3c7" stroke-width="1.6"/>
      <path d="M-14,18 Q-10,15 -6,18" fill="none" stroke="#431407" stroke-width="1.4"/>
      <path d="M8,6 C28,-4 30,-34 10,-44 C-10,-50 -24,-34 -18,-14 C-12,0 -4,8 8,6 Z" fill="url(#de67-fetus)" stroke="#fef3c7" stroke-width="1.5"/>
      <!-- Subcutaneous warm fat glow layer -->
      <path d="M12,-40 C26,-30 28,-8 12,4" fill="none" stroke="#fde047" stroke-width="3.2" opacity="0.65"/>
      <!-- Plump arms & legs -->
      <path d="M-6,-4 C-20,-2 -24,8 -16,14" fill="none" stroke="#fdba74" stroke-width="7" stroke-linecap="round"/>
      <path d="M-4,-34 C-20,-34 -24,-22 -14,-18" fill="none" stroke="#fdba74" stroke-width="7.5" stroke-linecap="round"/>
      <!-- Thick umbilical cord -->
      <path d="M-12,-14 C-32,-16 -38,2 -46,16" fill="none" stroke="#fb7185" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- Milestone List Cards (3rd Trimester) -->
    <rect x="542" y="232" width="224" height="58" rx="8" fill="#082a24" stroke="#34d399" stroke-width="1"/>
    <rect x="542" y="296" width="224" height="62" rx="8" fill="#082a24" stroke="#34d399" stroke-width="1"/>
    <rect x="542" y="364" width="224" height="60" rx="8" fill="#064e3b" stroke="#6ee7b7" stroke-width="1.2"/>

    <!-- ==================== BOTTOM RISK BAR: THALIDOMIDE & TERATOGEN WARNING (p. 117 & 121) ==================== -->
    <rect x="24" y="444" width="752" height="54" rx="12" fill="#2a0d16" stroke="#f43f5e" stroke-width="1.5"/>
    <!-- Risk intensity gradient bar aligned under the 3 trimesters -->
    <rect x="38" y="454" width="224" height="10" rx="5" fill="#f43f5e"/>
    <rect x="288" y="454" width="224" height="10" rx="5" fill="#fb923c"/>
    <rect x="542" y="454" width="220" height="10" rx="5" fill="#facc15" opacity="0.72"/>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="400" y="34" text-anchor="middle" fill="#f3e8ff" font-size="12.5">شێوە 6-12: سێ قۆناغە یەکسانەکەی سکپڕی (٩ مانگ = ٣ × ٣ مانگ)</text>

      <!-- Trimester Headers -->
      <text x="146" y="78" text-anchor="middle" fill="#e9d5ff" font-size="12">سێیەکی یەکەم (مانگی ١–٣)</text>
      <text x="146" y="96" text-anchor="middle" fill="#fde047" font-size="9.5">شێوە 6-12: کۆرپەلەی ١٢ هەفتەیی</text>
      <text x="234" y="170" text-anchor="middle" fill="#fde047" font-size="10">5 cm</text>

      <text x="400" y="78" text-anchor="middle" fill="#bae6fd" font-size="12">سێیەکی دووەم (مانگی ٤–٦)</text>
      <text x="400" y="96" text-anchor="middle" fill="#7dd3fc" font-size="9.5">شێوە 6-12: کۆرپەلەی ٢١ هەفتەیی</text>

      <text x="654" y="78" text-anchor="middle" fill="#a7f3d0" font-size="12">سێیەکی سێیەم (مانگی ٧–٩)</text>
      <text x="654" y="96" text-anchor="middle" fill="#6ee7b7" font-size="9.5">شێوە 6-12: کۆرپەلەی ٨ مانگە</text>

      <!-- Trimester 1 Details -->
      <text x="146" y="250" text-anchor="middle" fill="#d8b4fe" font-size="9.5">هەفتەی ١: چەقین (دەستپێکی سکپڕی)</text>
      <text x="146" y="268" text-anchor="middle" fill="#e2e8f0" font-size="9.2">هەفتەی ٢: وێڵاش + HCG</text>
      <text x="146" y="284" text-anchor="middle" fill="#fda4af" font-size="9.2">هەفتەی ٣: دەماخ + ڕۆژی ٢١ لێدانی دڵ ★</text>

      <text x="146" y="314" text-anchor="middle" fill="#e2e8f0" font-size="9.2">هەفتەی ٥: باڵ، قاچ، چاو، گوێ</text>
      <text x="146" y="332" text-anchor="middle" fill="#e2e8f0" font-size="9.2">دوای هەفتەی ٦: پەنجەکان و کاری دەماخ</text>
      <text x="146" y="350" text-anchor="middle" fill="#fde047" font-size="9">دەست بە جووڵە دەکات (دایک هەست ناکات!)</text>

      <text x="146" y="384" text-anchor="middle" fill="#fef08a" font-size="10">کۆتایی ١٢ هەفتە: درێژی 5 cm</text>
      <text x="146" y="402" text-anchor="middle" fill="#f3e8ff" font-size="9.2">هەموو کۆئەندامەکان دەستیان پێکردووە</text>
      <text x="146" y="418" text-anchor="middle" fill="#fde047" font-size="9.2">+ دەرکەوتنی ٢٠ گۆپکەی ددان ★</text>

      <!-- Trimester 2 Details -->
      <text x="400" y="250" text-anchor="middle" fill="#7dd3fc" font-size="9.5">ئێسکەپەیکەر دەست بە دروستبوون دەکات ★</text>
      <text x="400" y="268" text-anchor="middle" fill="#e2e8f0" font-size="9.2">لێدانی دڵی دەبیسترێت • گەورەبوونی منداڵدان</text>
      <text x="400" y="284" text-anchor="middle" fill="#bae6fd" font-size="9.2">دەخەوێت و هەڵدەستێت • دایک هەست دەکات</text>

      <text x="400" y="314" text-anchor="middle" fill="#fde047" font-size="9.5">هەفتەی ٢١: برژانگ، برۆ، نینۆک، گەندەموو ★</text>
      <text x="400" y="332" text-anchor="middle" fill="#e2e8f0" font-size="9.2">پەنجەگەورەی خۆی دەمژێت (مژینی خۆراک)</text>
      <text x="400" y="350" text-anchor="middle" fill="#cbd5e1" font-size="9">مشتەکۆڵە، لەقە هاویشتن، نوشتاندنەوەی پەنجەی پێ</text>

      <text x="400" y="386" text-anchor="middle" fill="#e0f2fe" font-size="10.5">کۆتایی سێیەکی دووەم (٢٤ هەفتە):</text>
      <text x="400" y="410" text-anchor="middle" fill="#fde047" font-size="10.5">درێژی ~34 cm  •  کێش ~900 گرام</text>

      <!-- Trimester 3 Details -->
      <text x="654" y="250" text-anchor="middle" fill="#6ee7b7" font-size="9.5">گەشەی خێرا بۆ ژیانی دەرەوەی دایک</text>
      <text x="654" y="268" text-anchor="middle" fill="#e2e8f0" font-size="9.2">وەڵامدانەوەی بۆ دەنگە بەرزەکان هەیە ★</text>
      <text x="654" y="284" text-anchor="middle" fill="#a7f3d0" font-size="9">نیشتنی چەوری ژێر پێست (نیوەی کۆتایی)</text>

      <text x="654" y="314" text-anchor="middle" fill="#fde047" font-size="9.5">دوو سوودی چەوری ژێر پێست (ل 118):</text>
      <text x="654" y="332" text-anchor="middle" fill="#e2e8f0" font-size="9.2">١) پێست کەمتر لۆچدار دەبێت</text>
      <text x="654" y="350" text-anchor="middle" fill="#a7f3d0" font-size="9.2">٢) چینی نەگەیەنەر ← پاراستنی پلەی گەرمی</text>

      <text x="654" y="384" text-anchor="middle" fill="#fef08a" font-size="10">بە تێپەڕبوونی مانگی هەشتەم (شێوە 6-12):</text>
      <text x="654" y="402" text-anchor="middle" fill="#ecfdf5" font-size="9.2">ئێسکەکان ڕەق دەبن • چەوری گەشە دەکات</text>
      <text x="654" y="418" text-anchor="middle" fill="#fda4af" font-size="9.2">گەندەمووەکان (Lanugo) ون دەبن ★</text>

      <!-- Bottom Risk Warning Bar -->
      <text x="400" y="486" text-anchor="middle" fill="#fecdd3" font-size="10">مەترسی دەرمانە ناپێویستەکان و سالیدۆماید (ل 121): بە وێڵاشدا تێدەپەڕن ← سێیەکی یەکەم هەستیارترینە بۆ ناتەواوی پەلەکان!</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 146, y: 266,
        labelKu: "هەفتەی ١ تا ٣: چەقین، وێڵاش، HCG و لێدانی دڵ لە ڕۆژی ٢١",
        labelEn: "Weeks 1–3: Implantation, Placenta, HCG & Day-21 Heartbeat",
        desc: "سکپڕی بە چەقین (هەفتەی ١) دەستپێدەکات؛ لە هەفتەی ٢ وێڵاش و HCG؛ لە هەفتەی ٣ دەماخ و دڕکەپەتک دروستدەبن و لە ڕۆژی ٢١دا دڵ دەست بە لێدان دەکات!",
        wizariNote: "بۆ وزاری جیابکەرەوە: دڵ لە «ڕۆژی ٢١» (سێیەکی یەکەم) لێدەدات، بەڵام لە «سێیەکی دووەم»دا دەبیسترێت!"
      },
      {
        num: 2, x: 146, y: 330,
        labelKu: "هەفتەی ٥ و دوای ٦: پەلەکان، پەنجەکان و جووڵەی بێ هەستپێکردن",
        labelEn: "Weeks 5–6: Limbs, Fingers, Brain Activity & Silent Movement",
        desc: "لە هەفتەی ٥دا باڵ و قاچ و چاو و گوێ دروستدەبن؛ دوای هەفتەی ٦ پەنجەکان دروستدەبن، دەماخ کار دەکات و کۆرپەلە دەست بە جووڵە دەکات بێ ئەوەی دایک هەستی پێ بکات.",
        wizariNote: "تەڵەی ساڵانەی وزاری: «دەستپێکردنی جووڵەی کۆرپەلە» سێیەکی یەکەمە؛ «هەستپێکردنی دایک بە جووڵەکە» سێیەکی دووەمە!"
      },
      {
        num: 3, x: 146, y: 166,
        labelKu: "کۆتایی سێیەکی یەکەم (١٢ هەفتە — شێوە 6-12)",
        labelEn: "12-Week Fetus (5 cm, All Organ Systems, 20 Tooth Buds)",
        desc: "لە کۆتایی سێیەکی یەکەمدا درێژی کۆرپەلە تەنها 5 cmـە، هەموو کۆئەندامە ئەندامییەکان دەستیان بە دروستبوون کردووە و ٢٠ گۆپکە بۆ ددانی داهاتوو دەردەکەون.",
        wizariNote: "پێداچوونەوەی ل 120 پ7: لە کۆتایی سێیەکی یەکەمدا هەموو ئەندامەکانی کۆرپەلە دەست بە دروستبوون دەکەن."
      },
      {
        num: 4, x: 150, y: 468,
        labelKu: "مەترسی دەرمانەکان و سالیدۆماید (ل 117 & 121)",
        labelEn: "Thalidomide & Drug Teratogen Window",
        desc: "دەرمانەکان بە وێڵاشدا تێدەپەڕن؛ سالیدۆماید لە سێیەکی یەکەمدا بووە هۆی ناتەواوی توند لە پەلەکان چونکە لە هەفتەی ٥–٦دا پەل و پەنجە دروستدەبن.",
        wizariNote: "فراوانکردنی بیرکردنەوە ل 121: سالیدۆماید لە هەردوو سێیەکی ١ و ٢دا بێ مەترسی نییە، تەنانەت لە سێیەکی ٣شدا بەتەواوی بێ مەترسی نییە."
      },
      {
        num: 5, x: 400, y: 256,
        labelKu: "سێیەکی دووەم: دەستپێکی ئێسکەپەیکەر و بیستنی لێدانی دڵ",
        labelEn: "2nd Trimester: Skeleton Begins & Audible Heartbeat",
        desc: "منداڵدانی دایک گەورە دەبێت، لێدانی دڵی کۆرپەلە دەبیسترێت، ئێسکەپەیکەر دەست بە دروستبوون دەکات و دایک هەست بە جووڵەی کۆرپەلە دەکات.",
        wizariNote: "زۆرترین تەڵەی دووبارە (٢٠١١، ٢٠١٣، ٢٠١٥، ٢٠٢١): ئێسکەپەیکەر لە سێیەکی «دووەم» دەست بە دروستبوون دەکات، نەک یەکەم!"
      },
      {
        num: 6, x: 400, y: 166,
        labelKu: "هەفتەی ٢١: گەندەموو، برژانگ، نینۆک و مژینی پەنجەگەورە",
        labelEn: "21-Week Milestone (Lanugo, Lashes, Nails, Thumb-Sucking)",
        desc: "لە هەفتەی ٢١دا برژانگ و برۆ و نینۆکەکان دەردەکەون، پێست بە مووی نەرمی گەندەموو (Lanugo) دادەپۆشرێت، و کۆرپەلە پەنجەگەورەی خۆی دەمژێت.",
        wizariNote: "لە کۆتایی سێیەکی دووەمدا درێژی کۆرپەلە نزیکەی 34 cm و کێشی نزیکەی 900 گرامە (ل 117)."
      },
      {
        num: 7, x: 654, y: 316,
        labelKu: "سێیەکی سێیەم: دەنگە بەرزەکان و چەوری ژێر پێست",
        labelEn: "3rd Trimester: Sound Response & Subcutaneous Fat",
        desc: "کۆرپەلە وەڵامی دەنگە بەرزەکان دەداتەوە؛ لە نیوەی کۆتایی سێیەکی سێیەمدا چەوری لە ژێر پێستدا دەنیشێت تا پێست کەمتر لۆچدار بێت و چینێکی نەگەیەنەری گەرمی پێکبێنێت.",
        wizariNote: "چینی چەوری ژێر پێست یارمەتی پارێزگاریکردن لە پلەی گەرمی چەسپاوی لەشی منداڵ دەدات دوای لەدایکبوون."
      },
      {
        num: 8, x: 654, y: 168,
        labelKu: "مانگی هەشتەم: ڕەقبوونی ئێسک و ونبوونی گەندەموو",
        labelEn: "Month 8 Milestone (Bone Hardening & Lanugo Loss)",
        desc: "بە تێپەڕبوونی مانگی هەشتەم (شێوە 6-12)، ئێسکەکان ڕەق دەبن، گەندەمووەکان (Lanugo) ون دەبن و چەوری لەش گەشە دەکات.",
        wizariNote: "وزاری ٢٠٢٤ خ٢ و ٢٠٢٥–٢٠٢٦: گەشەی گەندەموو لە سێیەکی دووەمە، بەڵام «ونبوونی گەندەموو» لە مانگی هەشتەم (سێیەکی سێیەم)ە!"
      }
    ]
  },

  // =======================================================================
  // 8. diag-6-8 — Placenta Vessel Color-Trap & Labor/Childbirth (Figs 6-11 & 6-13)
  // =======================================================================
  {
    id: "diag-6-8",
    chapter: 6,
    figRef: "شێوە 6-11 & 6-13 (ل 116–118)",
    title: "دۆخی منداڵبوون، سێ هاندەری ژان و لوولە خوێنەکانی وێڵاش و ناوکەپەتک",
    subtitle: "Childbirth / Labor Position (Fig 6-13), Hormonal Triad & Placental Maternal–Fetal Vessels (Fig 6-11)",
    priority: "P0",
    testedIn: "٢٠١٧–٢٠٢٤ • ٢٠٢٤–٢٠٢٥ خ٢ (پ34: خوێنهێنەری دایک vs ناوکە خوێنبەر) • پێشبینیکراوی ٢٠٢٦–٢٠٢٧",
    examTip: "سێ تەڵەی زۆر بەهێزی وزاری: (١) لە شێوە 6-11دا (٢٠٢٤–٢٠٢٥ خ٢ پ34) هەردوو «خوێنهێنەری دایک» و «٢ ناوکە خوێنبەرەکە» شینن (تێر CO₂)، و هەردوو «خوێنبەری دایک» و «١ ناوکە خوێنهێنەرەکە» سوورن (تێر O₂) — خوێنی دایک و کۆرپەلە هەرگیز تێکەڵ نابن! (٢) لە منداڵبووندا منداڵدان «گرژدەبێت» (بە ئیسترۆجین + پرۆستاگلاندینی پەردە کۆرپەلەییەکان + ئۆکسیتۆسین، نەک پرۆجیسترۆن!) بەڵام ملی منداڵدان و زێ «خاودەبنەوە و فراوان دەبن»! (٣) پزدان = وێڵاش + پەردەی سەراو + ناوپۆشی منداڵدان!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="de68-bgL" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#191634"/>
        <stop offset="100%" stop-color="#0b1022"/>
      </linearGradient>
      <linearGradient id="de68-bgR" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#121e36"/>
        <stop offset="100%" stop-color="#091224"/>
      </linearGradient>
      <linearGradient id="de68-uterus" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#9f1239"/>
        <stop offset="55%" stop-color="#be123c"/>
        <stop offset="100%" stop-color="#4c0519"/>
      </linearGradient>
      <radialGradient id="de68-baby" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#ffedd5"/>
        <stop offset="55%" stop-color="#fb923c"/>
        <stop offset="100%" stop-color="#c2410c"/>
      </radialGradient>
      <linearGradient id="de68-matWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#881337"/>
        <stop offset="100%" stop-color="#4c0519"/>
      </linearGradient>
      <linearGradient id="de68-cord" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#475569"/>
        <stop offset="50%" stop-color="#94a3b8"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
      <marker id="de68-arrRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#f87171"/>
      </marker>
      <marker id="de68-arrBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#60a5fa"/>
      </marker>
      <marker id="de68-arrGold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fde047"/>
      </marker>
    </defs>

    <!-- ============ LEFT PANEL: FIG 6-13 CHILDBIRTH / LABOR MECHANISM (~270 Days / 38 Weeks) ============ -->
    <rect x="14" y="14" width="386" height="492" rx="16" fill="url(#de68-bgL)" stroke="#fb7185" stroke-opacity="0.48" stroke-width="1.5"/>
    <rect x="14" y="14" width="386" height="34" rx="16" fill="#4c0519" opacity="0.75"/>
    <rect x="14" y="32" width="386" height="16" fill="#4c0519" opacity="0.75"/>

    <!-- Muscular Contracting Uterus + Dilated Cervix + Vagina Birth Canal (Fig 6-13) -->
    <g transform="translate(56, 60)">
      <!-- Thick Contracting Uterine Smooth Muscle Wall -->
      <path d="M148,18 C62,18 22,88 26,174 C30,238 72,282 104,306 L104,356 L192,356 L192,306 C224,282 266,238 270,174 C274,88 234,18 148,18 Z" fill="url(#de68-uterus)" stroke="#fda4af" stroke-width="2.2"/>
      <!-- Inner Uterine Cavity -->
      <path d="M148,38 C82,38 48,96 52,172 C56,226 90,264 118,286 L118,356 L178,356 L178,286 C206,264 240,226 244,172 C248,96 214,38 148,38 Z" fill="#1e1b4b" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="5,3"/>
      <!-- Ruptured Amniotic Sac Opening at Bottom -->
      <path d="M118,308 Q148,324 178,308" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3,3"/>
      <!-- Placenta Attached to Upper-Right Uterine Wall -->
      <path d="M168,40 C212,48 242,88 242,134 C224,132 206,112 196,88 C186,68 176,52 168,40 Z" fill="#991b1b" stroke="#fca5a5" stroke-width="1.8"/>
      <!-- Umbilical Cord Connecting Placenta to Fetus -->
      <path d="M204,98 C194,126 210,152 182,168" fill="none" stroke="#f472b6" stroke-width="5.5" stroke-linecap="round"/>

      <!-- Full-Term Head-Down Fetus Entering Dilated Cervix & Vagina -->
      <!-- Curled Torso & Limbs -->
      <path d="M132,76 C178,70 198,118 188,164 C180,200 150,214 126,204 C98,192 94,148 104,114 C110,92 118,80 132,76 Z" fill="url(#de68-baby)" stroke="#ffedd5" stroke-width="1.6"/>
      <!-- Bent Legs & Knees tucked at top -->
      <path d="M116,100 C88,108 82,132 104,142" fill="none" stroke="#fdba74" stroke-width="15" stroke-linecap="round"/>
      <path d="M122,160 C98,166 96,184 114,192" fill="none" stroke="#fdba74" stroke-width="13" stroke-linecap="round"/>
      <!-- Baby Head Engaged Downward in Dilated Cervix -->
      <circle cx="148" cy="242" r="34" fill="url(#de68-baby)" stroke="#ffedd5" stroke-width="1.8"/>
      <path d="M134,254 Q142,258 148,254" fill="none" stroke="#7c2d12" stroke-width="1.5"/>

      <!-- Contraction Force Arrows Pushing Downward from Uterine Fundus -->
      <path d="M84,24 L104,54" stroke="#fde047" stroke-width="2.8" marker-end="url(#de68-arrGold)"/>
      <path d="M148,4 L148,34" stroke="#fde047" stroke-width="2.8" marker-end="url(#de68-arrGold)"/>
      <path d="M212,24 L192,54" stroke="#fde047" stroke-width="2.8" marker-end="url(#de68-arrGold)"/>
      <!-- Dilation Outward Arrows at Cervix & Vagina -->
      <path d="M114,328 L86,328" stroke="#34d399" stroke-width="2.6" marker-end="url(#de68-arrGold)"/>
      <path d="M182,328 L210,328" stroke="#34d399" stroke-width="2.6" marker-end="url(#de68-arrGold)"/>
    </g>

    <!-- Labor Hormone Triad Pill + Afterbirth Pill at Bottom of Left Panel -->
    <rect x="26" y="424" width="362" height="72" rx="11" fill="#230c18" stroke="#fb7185" stroke-width="1.3"/>

    <!-- ============ RIGHT PANEL: FIG 6-11 MAGNIFIED PLACENTA VESSELS (24-25 X2 Q34!) ============ -->
    <rect x="412" y="14" width="374" height="492" rx="16" fill="url(#de68-bgR)" stroke="#38bdf8" stroke-opacity="0.48" stroke-width="1.5"/>
    <rect x="412" y="14" width="374" height="34" rx="16" fill="#0c4a6e" opacity="0.75"/>
    <rect x="412" y="32" width="374" height="16" fill="#0c4a6e" opacity="0.75"/>

    <!-- TOP PART: MATERNAL PORTION OF PLACENTA (Uterine Endometrium + Maternal Artery RED & Maternal Vein BLUE!) -->
    <rect x="426" y="58" width="346" height="114" rx="12" fill="url(#de68-matWall)" stroke="#fb7185" stroke-width="1.5"/>
    <!-- Maternal Intervillous Blood Pool -->
    <path d="M436,126 L762,126 L762,196 Q600,214 436,196 Z" fill="#7f1d1d" opacity="0.78"/>
    <!-- Maternal Artery (RED — O2-rich entering blood pool) -->
    <path d="M492,62 L492,146" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
    <path d="M492,76 L492,124" stroke="#fecaca" stroke-width="2" marker-end="url(#de68-arrRed)"/>
    <!-- Maternal Vein (BLUE — O2-poor leaving blood pool — 24-25 X2 Q34 Pointer #1!) -->
    <path d="M706,146 L706,62" stroke="#3b82f6" stroke-width="11" stroke-linecap="round"/>
    <path d="M706,128 L706,80" stroke="#bfdbfe" stroke-width="2" marker-end="url(#de68-arrBlue)"/>

    <!-- MIDDLE PART: FETAL PORTION — CHORIONIC VILLI BRANCHING INTO MATERNAL POOL (NO BLOOD MIXING!) -->
    <rect x="426" y="176" width="346" height="168" rx="12" fill="#0f1c34" stroke="#38bdf8" stroke-width="1.5"/>
    <!-- Chorionic Villi Finger Projections with Capillary Loops -->
    <g fill="#1e293b" stroke="#fda4af" stroke-width="2">
      <path d="M468,266 C452,232 454,192 480,186 C504,180 512,210 502,248"/>
      <path d="M566,266 C552,226 566,184 598,184 C630,184 644,226 630,266"/>
      <path d="M684,266 C672,224 686,184 714,186 C740,188 742,230 726,266"/>
    </g>
    <!-- Fetal Capillaries Inside Villi: Blue (O2-poor from Umbilical Arteries) -> Red (O2-rich to Umbilical Vein) -->
    <g fill="none" stroke-width="3.6" stroke-linecap="round">
      <path d="M488,264 C470,236 468,200 482,194" stroke="#3b82f6"/>
      <path d="M482,194 C496,200 498,236 496,264" stroke="#ef4444"/>
      <path d="M584,264 C568,232 578,194 598,194" stroke="#3b82f6"/>
      <path d="M598,194 C618,194 626,232 612,264" stroke="#ef4444"/>
      <path d="M700,264 C688,230 698,194 714,194" stroke="#3b82f6"/>
      <path d="M714,194 C728,194 732,230 718,264" stroke="#ef4444"/>
    </g>

    <!-- Diffusion Exchange Arrows Across Villus Wall (No Mixing Barrier!) -->
    <path d="M524,180 L552,202" stroke="#34d399" stroke-width="2.2" stroke-dasharray="3,2" marker-end="url(#de68-arrGold)"/>
    <path d="M648,202 L676,180" stroke="#93c5fd" stroke-width="2.2" stroke-dasharray="3,2" marker-end="url(#de68-arrBlue)"/>

    <!-- UMBILICAL CORD STALK EXITING BOTTOM OF PLACENTA: 2 BLUE ARTERIES + 1 RED VEIN! -->
    <rect x="556" y="268" width="86" height="122" rx="22" fill="url(#de68-cord)" stroke="#cbd5e1" stroke-width="1.6"/>
    <!-- Two Blue Umbilical Arteries (Deoxygenated CO2-rich from Fetus -> Placenta — 24-25 X2 Q34 Pointer #2!) -->
    <path d="M578,386 C568,354 584,316 576,272" fill="none" stroke="#2563eb" stroke-width="7.5" stroke-linecap="round"/>
    <path d="M620,386 C630,354 614,316 622,272" fill="none" stroke="#2563eb" stroke-width="7.5" stroke-linecap="round"/>
    <!-- One Red Umbilical Vein (Oxygenated O2-rich from Placenta -> Fetus!) -->
    <path d="M599,272 C592,312 606,348 599,386" fill="none" stroke="#ef4444" stroke-width="9" stroke-linecap="round"/>
    <path d="M599,306 L599,352" stroke="#fecaca" stroke-width="2" marker-end="url(#de68-arrRed)"/>

    <!-- BOTTOM EXCHANGE RULE BOX (Crosses vs NEVER Crosses + 30-Min Closure) -->
    <rect x="426" y="400" width="346" height="96" rx="11" fill="#0d182d" stroke="#34d399" stroke-width="1.4"/>
    <rect x="436" y="424" width="160" height="62" rx="8" fill="#064e3b" stroke="#6ee7b7" stroke-width="1.1"/>
    <rect x="604" y="424" width="158" height="62" rx="8" fill="#4c0519" stroke="#fb7185" stroke-width="1.1"/>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="207" y="35" text-anchor="middle" fill="#fecdd3" font-size="12">شێوە 6-13: منداڵبوون (دوای ~٢٧٠ ڕۆژ / ٣٨ هەفتە)</text>
      <text x="599" y="35" text-anchor="middle" fill="#e0f2fe" font-size="12">شێوە 6-11: وێڵاش و ناوکەپەتک (تێکەڵنەبوونی خوێن!)</text>

      <!-- Left Childbirth Labels -->
      <text x="80" y="96" text-anchor="middle" fill="#fde047" font-size="9.5">گرژبوونی منداڵدان</text>
      <text x="336" y="138" text-anchor="middle" fill="#fca5a5" font-size="9.5">وێڵاش</text>
      <text x="342" y="182" text-anchor="middle" fill="#fbcfe8" font-size="9.5">ناوکەپەتک</text>
      <text x="74" y="350" text-anchor="middle" fill="#6ee7b7" font-size="9.2">خاوبوونەوە و</text>
      <text x="74" y="366" text-anchor="middle" fill="#6ee7b7" font-size="9.2">فراوانبوونی</text>
      <text x="74" y="382" text-anchor="middle" fill="#6ee7b7" font-size="9.2">ملی منداڵدان</text>
      <text x="330" y="370" text-anchor="middle" fill="#6ee7b7" font-size="9.5">فراوانبوونی زێ</text>
      <text x="330" y="388" text-anchor="middle" fill="#7dd3fc" font-size="8.8">دڕانی توورەکەی سەراو</text>

      <!-- Bottom Left Box: Triad + Afterbirth -->
      <text x="207" y="444" text-anchor="middle" fill="#fde047" font-size="10">سێ هاندەری گرژبوونی منداڵدان: ئیسترۆجین + پرۆستاگلاندین + ئۆکسیتۆسین</text>
      <text x="207" y="464" text-anchor="middle" fill="#fecdd3" font-size="9.3">پرۆستاگلاندین لە «پەردە کۆرپەلەییەکان»ەوە دێت! (نەک پرۆجیسترۆن!)</text>
      <text x="207" y="484" text-anchor="middle" fill="#bae6fd" font-size="9.2">پزدان (Afterbirth) = وێڵاش + پەردەی سەراو + ناوپۆشی منداڵدان</text>

      <!-- Right Placenta Labels -->
      <text x="599" y="76" text-anchor="middle" fill="#fecdd3" font-size="10.5">کەرتی وێڵاشی دایک (ناوپۆشی منداڵدان)</text>
      <text x="492" y="108" text-anchor="middle" fill="#ffffff" font-size="9.5">خوێنبەری دایک (O₂)</text>
      <text x="706" y="108" text-anchor="middle" fill="#ffffff" font-size="9.5">خوێنهێنەری دایک (CO₂)</text>

      <text x="599" y="252" text-anchor="middle" fill="#fde047" font-size="10">گۆچکەکانی کۆریۆنی (کەرتی کۆرپەلەیی)</text>
      <text x="488" y="316" text-anchor="middle" fill="#93c5fd" font-size="9.5">٢ ناوکە خوێنبەر (شین)</text>
      <text x="488" y="334" text-anchor="middle" fill="#bfdbfe" font-size="8.8">تێر CO₂ ← بەرەو وێڵاش</text>
      <text x="708" y="316" text-anchor="middle" fill="#fca5a5" font-size="9.5">١ ناوکە خوێنهێنەر (سوور)</text>
      <text x="708" y="334" text-anchor="middle" fill="#fecaca" font-size="8.8">تێر O₂ ← بەرەو کۆرپەلە</text>
      <text x="599" y="395" text-anchor="middle" fill="#e2e8f0" font-size="9">ناوکەپەتک (دوای ٣٠ خولەک لە لەدایکبوون ساڕێژ دەبن)</text>

      <!-- Bottom Right Barrier Rule Box -->
      <text x="599" y="418" text-anchor="middle" fill="#e0f2fe" font-size="10">ئاڵوگۆڕ بە بڵاوبوونەوەیە — خوێنی دایک و کۆرپەلە هەرگیز تێکەڵ نابن!</text>
      <text x="516" y="446" text-anchor="middle" fill="#a7f3d0" font-size="9.5">✓ تێدەپەڕن بە وێڵاشدا:</text>
      <text x="516" y="464" text-anchor="middle" fill="#ecfdf5" font-size="8.8">خۆراک، O₂ و CO₂، پاشەڕۆ،</text>
      <text x="516" y="479" text-anchor="middle" fill="#fde047" font-size="8.8">هۆکاری نەخۆشی و دەرمان!</text>
      <text x="683" y="446" text-anchor="middle" fill="#fda4af" font-size="9.5">✕ تێناپەڕن بە وێڵاشدا:</text>
      <text x="683" y="464" text-anchor="middle" fill="#ffe4e6" font-size="8.8">خڕۆکە سوورەکانی خوێن</text>
      <text x="683" y="479" text-anchor="middle" fill="#fecdd3" font-size="8.8">(جیاوازی گروپی A/B نامەیێت!)</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 146, y: 92,
        labelKu: "گرژبوونی لووسەماسولکەکانی منداڵدان (سێ هاندەر)",
        labelEn: "Uterine Smooth Muscle Contraction (Hormonal Triad)",
        desc: "بەرزی خەستی ئیسترۆجین + پرۆستاگلاندین (لە پەردە کۆرپەلەییەکان) + ئۆکسیتۆسین (لە پلی دواوەی ژێرمێشک) دەبێتە هۆی گرژبوونی بەهێزی منداڵدان.",
        wizariNote: "تەڵەی وزاری ٢٠١٧ خ١: سەرچاوەی پرۆستاگلاندینی منداڵبوون «پەردەکانی کۆرپەلەیی»ـن؛ و پرۆجیسترۆن بەشداری گرژبوونی منداڵدان ناکات!"
      },
      {
        num: 2, x: 164, y: 368,
        labelKu: "خاوبوونەوە و فراوانبوونی ملی منداڵدان و زێ",
        labelEn: "Relaxation & Dilation of Cervix and Vagina",
        desc: "لە کاتی منداڵبووندا توورەکەی سەراو دەدڕێت و ماسولکەی گوشێنەری ملی منداڵدان و بۆڕیی زێ خاودەبنەوە و زۆر فراوان دەبن بۆ تێپەڕبوونی کۆرپەلە.",
        wizariNote: "ئاگاداربە لە پێچەوانەکردن (٢٠١٨–٢٠٢٣): منداڵدان «گرژدەبێت»، بەڵام ملی منداڵدان و زێ «خاودەبنەوە و فراوان دەبن»!"
      },
      {
        num: 3, x: 204, y: 298,
        labelKu: "دۆخی کۆرپەلە لە کاتی منداڵبوون (~٢٧٠ ڕۆژ / ٣٨ هەفتە)",
        labelEn: "Head-Down Full-Term Fetus (Fig 6-13)",
        desc: "دوای نزیکەی ٢٧٠ ڕۆژ (٣٨ هەفتە) لە پیتێن، کۆرپەلە سەرەوبەرەوخوار بە ملی منداڵدان و زێدا پاڵدەنرێتە دەرەوە؛ لەگەڵ لەدایکبوون سییەکانی دەکشێن و هەناسە دەدات.",
        wizariNote: "دوای لەدایکبوون، خوێنبەر و خوێنهێنەرەکانی ناوکەپەتک لە ماوەی تەنها «٣٠ خولەک»دا ساڕێژ دەبن (ل 118)."
      },
      {
        num: 4, x: 207, y: 472,
        labelKu: "پزدان / پاوەر (Afterbirth)",
        labelEn: "Afterbirth Expulsion Components",
        desc: "پاش منداڵبوون بە ماوەیەکی کەم، پزدان دەکرێتە دەرەوە کە پێکدێت لە: وێڵاش + پەردەی (توورەکەی) سەراو + ناوپۆشی منداڵدان.",
        wizariNote: "تەڵەی وزاری ٢٠١٥ ب، ٢٠١٧ ب، ٢٠٢٣ خ١: توورەکەی زەردێنە و خودی منداڵدان بەشێک نین لە پزدان!"
      },
      {
        num: 5, x: 706, y: 108,
        labelKu: "خوێنهێنەری دایک (شین) vs خوێنبەری دایک (سوور)",
        labelEn: "Maternal Vein (Blue, CO₂) & Maternal Artery (Red, O₂)",
        desc: "خوێنبەری دایک خوێنی تێر O₂ و خۆراک دەهێنێتە ناو کەرتی دایکی وێڵاش، و خوێنهێنەری دایک خوێنی تێر CO₂ و پاشەڕۆ دەگەڕێنێتەوە بۆ سووڕی دایک.",
        wizariNote: "تەڵەی وێنەی ٢٠٢٤–٢٠٢٥ خ٢ پ34: هەردوو خوێنهێنەری دایک و ناوکە خوێنبەر بە ڕەنگی شینن — شوێنەکانیان لە کەرتی دایک و ناوکەپەتکدا جیابکەرەوە!"
      },
      {
        num: 6, x: 599, y: 214,
        labelKu: "گۆچکەکانی کۆریۆنی (شوێنی ئاڵوگۆڕ بە بڵاوبوونەوە)",
        labelEn: "Chorionic Villi (Fetal Diffusion Interface)",
        desc: "دەرپەڕیوی شێوە پەنجەن لە پەردەی کۆریۆنەوە، لوولە خوێنەکانی ناویان لە پەردەی ئەلەنتۆیسەوە پەیدابوون، و ماددەکان بە بڵاوبوونەوە لەگەڵ خوێنی دایک ئاڵوگۆڕ دەکەن.",
        wizariNote: "پێداچوونەوەی ل 120 پ6: هەردوو پەردەی «کۆریۆن و ئەلەنتۆیس» بەشدارن لە دروستبوونی وێڵاش و ناوکەپەتک!"
      },
      {
        num: 7, x: 578, y: 332,
        labelKu: "٢ ناوکە خوێنبەر (شین، CO₂) و ١ ناوکە خوێنهێنەر (سوور، O₂)",
        labelEn: "Two Blue Umbilical Arteries & One Red Umbilical Vein",
        desc: "ناوکەپەتک ٢ ناوکە خوێنبەری تێدایە (خوێنی کەم O₂ لە کۆرپەلەوە بۆ وێڵاش — وەک سییە خوێنبەر!) و ١ ناوکە خوێنهێنەر (خوێنی تێر O₂ لە وێڵاشەوە بۆ کۆرپەلە).",
        wizariNote: "زۆر گرنگ (٢٠١٨ خ١، ٢٠٢١ خ٣، ٢٠٢٤–٢٠٢٥ خ٢ پ34): ناوکە خوێنبەر شینە و ٢ دانەیە؛ ناوکە خوێنهێنەر سوورە و ١ دانەیە!"
      },
      {
        num: 8, x: 683, y: 454,
        labelKu: "تێکەڵنەبوونی خوێنی دایک و کۆرپەلە (ل 118)",
        labelEn: "No Maternal–Fetal Blood Mixing (RBCs Blocked)",
        desc: "خۆراک، گاز، پاشەڕۆ، هۆکاری نەخۆشی و دەرمان بە وێڵاشدا تێدەپەڕن، بەڵام خوێنی دایک و کۆرپەلە هەرگیز تێکەڵ نابن و خڕۆکەی سوور ناگوازرێتەوە.",
        wizariNote: "پێداچوونەوەی ل 118: دایک گروپی خوێنی A بێت و کۆرپەلە B بێت، خوێنمەیین ڕوونادات چونکە خڕۆکەی سووریان تێکەڵ نابێت!"
      }
    ]
  },

  // =======================================================================
  // 9. diag-7-5 — Monohybrid Punnett Atlas (Figs 7-4, 7-6..7-9) & Probability
  // =======================================================================
  {
    id: "diag-7-5",
    chapter: 7,
    figRef: "شێوە 7-4، 7-6، 7-7، 7-8، 7-9 & ل 140",
    title: "ئەتڵەسی تاکە دووڕەگبوون (پۆڵکە، بەرازی غینی، کەروێشک)، ئەگەر و کرۆمۆسۆمە لێکچووەکان",
    subtitle: "Complete Monohybrid Atlas: Pod Color (Fig 7-4), Phenotype/Genotype (Fig 7-6), Figs 7-7..7-9 & Review Q7",
    priority: "P0",
    testedIn: "٢٠٢٢–٢٠٢٣ خ١ (پ37)، ٢٠٢٣–٢٠٢٤ خ٢ (پ39)، ٢٠٢٤–٢٠٢٥ خ١/خ٢، ل 140 (پ7 و پ9)",
    examTip: "٤ تەڵەی ڕۆژانەی بەندی ٧: (١) شێوە 7-4: لە ڕەنگی کەلوودا «سەوز زاڵە» و «زەرد بەزیووە» (پێچەوانەی ڕەنگی تۆو!). (٢) شێوە 7-8 (بەرازی غینی BB × Bb): ٢ بۆماوەبابەت (1:1) بەڵام تەنها ١ ڕووخسارەبابەت (100% ڕەش)! (٣) شێوە 7-9 (کەروێشک Bb × Bb): ٥٠٪ یەکڕەگ (BB+bb) و ٥٠٪ دووڕەگ (Bb)! (٤) ل 140 پ7: کرۆمۆسۆمی (q, q) لێکچووی (Q, R) نییە چونکە بۆهێڵی R/rـی تێدا نییە!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="de75-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#131f36"/>
        <stop offset="100%" stop-color="#0b1324"/>
      </linearGradient>
      <linearGradient id="de75-greenPod" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#4ade80"/>
        <stop offset="100%" stop-color="#15803d"/>
      </linearGradient>
      <linearGradient id="de75-yellowPod" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="100%" stop-color="#ca8a04"/>
      </linearGradient>
      <radialGradient id="de75-blackFur" cx="38%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#475569"/>
        <stop offset="60%" stop-color="#1e293b"/>
        <stop offset="100%" stop-color="#020617"/>
      </radialGradient>
      <radialGradient id="de75-brownFur" cx="38%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#d97706"/>
        <stop offset="60%" stop-color="#92400e"/>
        <stop offset="100%" stop-color="#451a03"/>
      </radialGradient>
      <radialGradient id="de75-purpleFl" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#e879f9"/>
        <stop offset="100%" stop-color="#6b21a8"/>
      </radialGradient>
      <marker id="de75-arrGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#34d399"/>
      </marker>
    </defs>

    <!-- Main Container Frame -->
    <rect x="12" y="12" width="776" height="496" rx="16" fill="url(#de75-bg)" stroke="#22c55e" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="12" y="12" width="776" height="32" rx="16" fill="#064e3b" opacity="0.72"/>
    <rect x="12" y="28" width="776" height="16" fill="#064e3b" opacity="0.72"/>

    <!-- ==================== ROW 1 (3 CARDS: FIG 7-4, FIG 7-6, PROBABILITY) ==================== -->
    <!-- Card 1: Fig 7-4 Pod Color Cross (GG Green × gg Yellow -> F1 Green -> F2 3/4 Green : 1/4 Yellow) -->
    <rect x="24" y="54" width="246" height="202" rx="12" fill="#0f1d32" stroke="#22c55e" stroke-width="1.4"/>
    <!-- P Generation Pods -->
    <path d="M52,96 C66,80 96,80 112,96 C96,108 66,108 52,96 Z" fill="url(#de75-greenPod)" stroke="#bbf7d0" stroke-width="1.3"/>
    <path d="M180,96 C194,80 224,80 240,96 C224,108 194,108 180,96 Z" fill="url(#de75-yellowPod)" stroke="#fef08a" stroke-width="1.3"/>
    <!-- F1 Pod (100% Green Gg) -->
    <line x1="147" y1="108" x2="147" y2="128" stroke="#34d399" stroke-width="2" marker-end="url(#de75-arrGreen)"/>
    <path d="M116,144 C132,128 162,128 178,144 C162,156 132,156 116,144 Z" fill="url(#de75-greenPod)" stroke="#ffffff" stroke-width="1.4"/>
    <!-- F2 Ratio 3 Green : 1 Yellow -->
    <line x1="147" y1="158" x2="147" y2="176" stroke="#34d399" stroke-width="2" marker-end="url(#de75-arrGreen)"/>
    <g stroke-width="1.1">
      <path d="M40,196 C50,185 68,185 78,196 C68,205 50,205 40,196 Z" fill="url(#de75-greenPod)" stroke="#bbf7d0"/>
      <path d="M88,196 C98,185 116,185 126,196 C116,205 98,205 88,196 Z" fill="url(#de75-greenPod)" stroke="#bbf7d0"/>
      <path d="M136,196 C146,185 164,185 174,196 C164,205 146,205 136,196 Z" fill="url(#de75-greenPod)" stroke="#bbf7d0"/>
      <path d="M204,196 C214,185 232,185 242,196 C232,205 214,205 204,196 Z" fill="url(#de75-yellowPod)" stroke="#fef08a"/>
    </g>

    <!-- Card 2: Fig 7-6 Phenotype vs Genotype (Purple PP/Pp vs White pp + Environment!) -->
    <rect x="280" y="54" width="240" height="202" rx="12" fill="#181734" stroke="#c084fc" stroke-width="1.4"/>
    <!-- White Flower Icon (pp ONLY) -->
    <g transform="translate(338, 128)">
      <circle cx="0" cy="-14" r="14" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.2"/>
      <circle cx="-12" cy="4" r="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
      <circle cx="12" cy="4" r="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
      <circle cx="0" cy="0" r="5" fill="#facc15"/>
    </g>
    <!-- Purple Flower Icon (PP OR Pp!) -->
    <g transform="translate(460, 128)">
      <circle cx="0" cy="-14" r="14" fill="url(#de75-purpleFl)" stroke="#f5d0fe" stroke-width="1.2"/>
      <circle cx="-12" cy="4" r="12" fill="url(#de75-purpleFl)" stroke="#e879f9" stroke-width="1"/>
      <circle cx="12" cy="4" r="12" fill="url(#de75-purpleFl)" stroke="#e879f9" stroke-width="1"/>
      <circle cx="0" cy="0" r="5" fill="#facc15"/>
    </g>
    <rect x="292" y="210" width="216" height="36" rx="8" fill="#2e1065" stroke="#a855f7" stroke-width="1.1"/>

    <!-- Card 3: Probability Law & 4 Expressions + Review Q7 Homologous Chromosomes (p. 140)! -->
    <rect x="530" y="54" width="246" height="202" rx="12" fill="#0e1e36" stroke="#38bdf8" stroke-width="1.4"/>
    <!-- 4 Probability Chips (3/4, 75%, 0.75, 3:1) -->
    <g fill="#0c4a6e" stroke="#38bdf8" stroke-width="1">
      <rect x="542" y="88" width="50" height="26" rx="6"/>
      <rect x="598" y="88" width="52" height="26" rx="6"/>
      <rect x="656" y="88" width="52" height="26" rx="6"/>
      <rect x="714" y="88" width="50" height="26" rx="6"/>
    </g>
    <!-- Review Q7 p. 140: Reference Chromosome (Q, R) & 4 Candidates (#3 q,q is NOT homologous!) -->
    <rect x="542" y="138" width="222" height="106" rx="9" fill="#091326" stroke="#f59e0b" stroke-width="1.3"/>
    <!-- Reference Rod (Q, R) -->
    <rect x="556" y="168" width="16" height="62" rx="8" fill="#38bdf8" stroke="#bae6fd" stroke-width="1.3"/>
    <line x1="556" y1="186" x2="572" y2="186" stroke="#0f172a" stroke-width="2"/>
    <line x1="556" y1="212" x2="572" y2="212" stroke="#0f172a" stroke-width="2"/>
    <!-- 4 Candidate Rods: (1) Q,R ok | (2) q,R ok | (3) q,q INVALID! | (4) q,r ok -->
    <rect x="606" y="168" width="16" height="62" rx="8" fill="#10b981" stroke="#a7f3d0" stroke-width="1.2"/>
    <rect x="646" y="168" width="16" height="62" rx="8" fill="#10b981" stroke="#a7f3d0" stroke-width="1.2"/>
    <rect x="686" y="168" width="16" height="62" rx="8" fill="#be123c" stroke="#fda4af" stroke-width="1.8"/>
    <rect x="726" y="168" width="16" height="62" rx="8" fill="#10b981" stroke="#a7f3d0" stroke-width="1.2"/>

    <!-- ==================== ROW 2: THREE TEXTBOOK MONOHYBRID PUNNETT SQUARES (FIGS 7-7, 7-8, 7-9) ==================== -->
    <!-- Punnett 1: Fig 7-7 (PP × pp -> 100% Pp Purple) -->
    <rect x="24" y="268" width="246" height="228" rx="12" fill="#171532" stroke="#a855f7" stroke-width="1.4"/>
    <g transform="translate(86, 326)">
      <rect x="0" y="0" width="66" height="52" rx="6" fill="#3b0764" stroke="#c084fc" stroke-width="1.3"/>
      <rect x="72" y="0" width="66" height="52" rx="6" fill="#3b0764" stroke="#c084fc" stroke-width="1.3"/>
      <rect x="0" y="58" width="66" height="52" rx="6" fill="#3b0764" stroke="#c084fc" stroke-width="1.3"/>
      <rect x="72" y="58" width="66" height="52" rx="6" fill="#3b0764" stroke="#c084fc" stroke-width="1.3"/>
    </g>

    <!-- Punnett 2: Fig 7-8 (Guinea Pig BB × Bb -> 2 BB : 2 Bb, ALL 100% BLACK!) -->
    <rect x="280" y="268" width="240" height="228" rx="12" fill="#111d34" stroke="#fbbf24" stroke-width="1.4"/>
    <g transform="translate(338, 326)">
      <rect x="0" y="0" width="66" height="52" rx="6" fill="#1e293b" stroke="#fbbf24" stroke-width="1.3"/>
      <rect x="72" y="0" width="66" height="52" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.3"/>
      <rect x="0" y="58" width="66" height="52" rx="6" fill="#1e293b" stroke="#fbbf24" stroke-width="1.3"/>
      <rect x="72" y="58" width="66" height="52" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.3"/>
      <!-- Mini Black Guinea Pig Ovals in all 4 cells -->
      <ellipse cx="33" cy="20" rx="14" ry="9" fill="url(#de75-blackFur)" stroke="#94a3b8" stroke-width="1"/>
      <ellipse cx="105" cy="20" rx="14" ry="9" fill="url(#de75-blackFur)" stroke="#94a3b8" stroke-width="1"/>
      <ellipse cx="33" cy="78" rx="14" ry="9" fill="url(#de75-blackFur)" stroke="#94a3b8" stroke-width="1"/>
      <ellipse cx="105" cy="78" rx="14" ry="9" fill="url(#de75-blackFur)" stroke="#94a3b8" stroke-width="1"/>
    </g>

    <!-- Punnett 3: Fig 7-9 (Rabbit Bb × Bb -> 1 BB : 2 Bb : 1 bb = 3 Black : 1 Brown!) -->
    <rect x="530" y="268" width="246" height="228" rx="12" fill="#102032" stroke="#34d399" stroke-width="1.4"/>
    <g transform="translate(592, 326)">
      <rect x="0" y="0" width="66" height="52" rx="6" fill="#1e293b" stroke="#34d399" stroke-width="1.3"/>
      <rect x="72" y="0" width="66" height="52" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.3"/>
      <rect x="0" y="58" width="66" height="52" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.3"/>
      <rect x="72" y="58" width="66" height="52" rx="6" fill="#451a03" stroke="#fb923c" stroke-width="1.5"/>
      <!-- 3 Black Rabbit Icons + 1 Brown Rabbit Icon -->
      <ellipse cx="33" cy="20" rx="12" ry="9" fill="url(#de75-blackFur)" stroke="#94a3b8" stroke-width="1"/>
      <ellipse cx="105" cy="20" rx="12" ry="9" fill="url(#de75-blackFur)" stroke="#94a3b8" stroke-width="1"/>
      <ellipse cx="33" cy="78" rx="12" ry="9" fill="url(#de75-blackFur)" stroke="#94a3b8" stroke-width="1"/>
      <ellipse cx="105" cy="78" rx="12" ry="9" fill="url(#de75-brownFur)" stroke="#fdba74" stroke-width="1.2"/>
    </g>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="400" y="33" text-anchor="middle" fill="#a7f3d0" font-size="12">ئەتڵەسی تاکە دووڕەگبوونی کتێب (شێوەکانی 7-4 تا 7-9) و یاسای ئەگەر</text>

      <!-- Card 1 (Fig 7-4) -->
      <text x="147" y="74" text-anchor="middle" fill="#6ee7b7" font-size="10.5">شێوە 7-4: ڕەنگی کەلوو (سەوز زاڵە! ★)</text>
      <text x="147" y="100" text-anchor="middle" fill="#fde047" font-size="11">×</text>
      <text x="82" y="118" text-anchor="middle" fill="#86efac" font-size="9">سەوز (GG)</text>
      <text x="210" y="118" text-anchor="middle" fill="#fde047" font-size="9">زەرد (gg)</text>
      <text x="212" y="148" text-anchor="middle" fill="#86efac" font-size="9.5">F₁: 100% Gg</text>
      <text x="147" y="232" text-anchor="middle" fill="#bbf7d0" font-size="10">F₂ = 3/4 کەلوو سەوز : 1/4 کەلوو زەرد</text>
      <text x="147" y="248" text-anchor="middle" fill="#fda4af" font-size="8.8">تەڵە: کەلووی سەوز زاڵە، بەڵام تۆوی زەرد زاڵە!</text>

      <!-- Card 2 (Fig 7-6) -->
      <text x="400" y="74" text-anchor="middle" fill="#e9d5ff" font-size="10.5">شێوە 7-6: ڕووخسارەبابەت vs بۆماوەبابەت</text>
      <text x="338" y="170" text-anchor="middle" fill="#f1f5f9" font-size="10">سپی (بەزیوو)</text>
      <text x="338" y="188" text-anchor="middle" fill="#7dd3fc" font-size="10">هەمیشە pp</text>
      <text x="460" y="170" text-anchor="middle" fill="#f5d0fe" font-size="10">ئەرخەوانی (زاڵ)</text>
      <text x="460" y="188" text-anchor="middle" fill="#fde047" font-size="10">PP یان Pp ؟</text>
      <text x="400" y="226" text-anchor="middle" fill="#e9d5ff" font-size="8.8">ژینگە (کەمی خۆراک) ڕووخسار دەگۆڕێت</text>
      <text x="400" y="240" text-anchor="middle" fill="#d8b4fe" font-size="8.8">بێ ئەوەی بۆماوەبابەت بگۆڕێت (ل 132)</text>

      <!-- Card 3 (Probability & Q7) -->
      <text x="653" y="74" text-anchor="middle" fill="#7dd3fc" font-size="10.5">٤ شێوازی ئەگەر (6022 / 8023 ≈)</text>
      <text x="567" y="105" text-anchor="middle" fill="#e0f2fe" font-size="10.5">3/4</text>
      <text x="624" y="105" text-anchor="middle" fill="#e0f2fe" font-size="10.5">75%</text>
      <text x="682" y="105" text-anchor="middle" fill="#e0f2fe" font-size="10.5">0.75</text>
      <text x="739" y="105" text-anchor="middle" fill="#e0f2fe" font-size="10.5">3 : 1</text>
      <text x="653" y="156" text-anchor="middle" fill="#fde047" font-size="9.5">پ7 ل 140: کرۆمۆسۆمە لێکچووەکان (Q, R)</text>
      <text x="564" y="182" text-anchor="middle" fill="#0f172a" font-size="9.5">Q</text>
      <text x="564" y="224" text-anchor="middle" fill="#0f172a" font-size="9.5">R</text>
      <text x="614" y="182" text-anchor="middle" fill="#022c22" font-size="9">Q</text>
      <text x="614" y="224" text-anchor="middle" fill="#022c22" font-size="9">R</text>
      <text x="654" y="182" text-anchor="middle" fill="#022c22" font-size="9">q</text>
      <text x="654" y="224" text-anchor="middle" fill="#022c22" font-size="9">R</text>
      <text x="694" y="182" text-anchor="middle" fill="#ffffff" font-size="9">q</text>
      <text x="694" y="224" text-anchor="middle" fill="#ffffff" font-size="9">q</text>
      <text x="734" y="182" text-anchor="middle" fill="#022c22" font-size="9">q</text>
      <text x="734" y="224" text-anchor="middle" fill="#022c22" font-size="9">r</text>
      <text x="694" y="242" text-anchor="middle" fill="#fda4af" font-size="8.8">٣ ✕ ناگونجێت!</text>

      <!-- Punnett 1 (Fig 7-7) -->
      <text x="147" y="288" text-anchor="middle" fill="#e9d5ff" font-size="10.5">شێوە 7-7: یەکڕەگ × یەکڕەگ (PP × pp)</text>
      <text x="119" y="318" text-anchor="middle" fill="#cbd5e1" font-size="11">p</text>
      <text x="191" y="318" text-anchor="middle" fill="#cbd5e1" font-size="11">p</text>
      <text x="66" y="356" text-anchor="middle" fill="#e879f9" font-size="11">P</text>
      <text x="66" y="414" text-anchor="middle" fill="#e879f9" font-size="11">P</text>
      <text x="119" y="357" text-anchor="middle" fill="#f5d0fe" font-size="12">Pp</text>
      <text x="191" y="357" text-anchor="middle" fill="#f5d0fe" font-size="12">Pp</text>
      <text x="119" y="415" text-anchor="middle" fill="#f5d0fe" font-size="12">Pp</text>
      <text x="191" y="415" text-anchor="middle" fill="#f5d0fe" font-size="12">Pp</text>
      <text x="147" y="460" text-anchor="middle" fill="#e9d5ff" font-size="9.5">بۆماوەبابەت: 100% Pp (١ جۆر)</text>
      <text x="147" y="478" text-anchor="middle" fill="#c084fc" font-size="9.5">ڕووخسار: 100% ئەرخەوانی (١ جۆر)</text>

      <!-- Punnett 2 (Fig 7-8) -->
      <text x="400" y="288" text-anchor="middle" fill="#fde047" font-size="10.5">شێوە 7-8: بەرازی غینی (BB × Bb)</text>
      <text x="371" y="318" text-anchor="middle" fill="#fde047" font-size="11">B</text>
      <text x="443" y="318" text-anchor="middle" fill="#7dd3fc" font-size="11">b</text>
      <text x="320" y="356" text-anchor="middle" fill="#fde047" font-size="11">B</text>
      <text x="320" y="414" text-anchor="middle" fill="#fde047" font-size="11">B</text>
      <text x="371" y="368" text-anchor="middle" fill="#fde047" font-size="11">BB</text>
      <text x="443" y="368" text-anchor="middle" fill="#7dd3fc" font-size="11">Bb</text>
      <text x="371" y="426" text-anchor="middle" fill="#fde047" font-size="11">BB</text>
      <text x="443" y="426" text-anchor="middle" fill="#7dd3fc" font-size="11">Bb</text>
      <text x="400" y="460" text-anchor="middle" fill="#fef08a" font-size="9.5">بۆماوە: 1 BB : 1 Bb (٢ جۆر!)</text>
      <text x="400" y="478" text-anchor="middle" fill="#fda4af" font-size="9.5">ڕووخسار: 100% موو ڕەش (١ جۆر! ★)</text>

      <!-- Punnett 3 (Fig 7-9) -->
      <text x="653" y="288" text-anchor="middle" fill="#6ee7b7" font-size="10.5">شێوە 7-9: کەروێشک (Bb × Bb)</text>
      <text x="625" y="318" text-anchor="middle" fill="#6ee7b7" font-size="11">B</text>
      <text x="697" y="318" text-anchor="middle" fill="#fdba74" font-size="11">b</text>
      <text x="574" y="356" text-anchor="middle" fill="#6ee7b7" font-size="11">B</text>
      <text x="574" y="414" text-anchor="middle" fill="#fdba74" font-size="11">b</text>
      <text x="625" y="368" text-anchor="middle" fill="#6ee7b7" font-size="11">BB</text>
      <text x="697" y="368" text-anchor="middle" fill="#7dd3fc" font-size="11">Bb</text>
      <text x="625" y="426" text-anchor="middle" fill="#7dd3fc" font-size="11">Bb</text>
      <text x="697" y="426" text-anchor="middle" fill="#fdba74" font-size="11">bb</text>
      <text x="653" y="460" text-anchor="middle" fill="#a7f3d0" font-size="9.5">ڕووخسار: 3 ڕەش : 1 قاوەیی (3:1)</text>
      <text x="653" y="478" text-anchor="middle" fill="#fde047" font-size="9.3">50% یەکڕەگ (BB+bb) : 50% دووڕەگ (Bb)</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 147, y: 144,
        labelKu: "شێوە 7-4: جووتبوونی ڕەنگی کەلوو (سەوز زاڵە!)",
        labelEn: "Fig 7-4: Pea Pod Color Cross (Green Dominant)",
        desc: "لە لێکدانی کەلوو سەوزی یەکڕەگ (GG) × کەلوو زەردی یەکڕەگ (gg)، هەموو F₁ کەلوو سەوزن (Gg) و لە F₂دا 3/4 کەلوو سەوز : 1/4 کەلوو زەرد پەیدادەبن.",
        wizariNote: "بەناوبانگترین تەڵەی خشتەی 7-1: بۆ ڕەنگی «کەلوو» سەوز زاڵە، بەڵام بۆ ڕەنگی «تۆو» زەرد زاڵە!"
      },
      {
        num: 2, x: 460, y: 128,
        labelKu: "شێوە 7-6: ڕووخسارەبابەتی زاڵ دوو بۆماوەبابەتی هەیە",
        labelEn: "Fig 7-6: Dominant Phenotype Ambiguity (PP or Pp)",
        desc: "گوڵی سپی (بەزیوو) هەمیشە تەنها یەک بۆماوەبابەتی هەیە (pp)، بەڵام گوڵی ئەرخەوانی (زاڵ) دەکرێت زاڵی یەکڕەگ (PP) یان دووڕەگ (Pp) بێت.",
        wizariNote: "پێداچوونەوەی ل 141 پ13: پێویست ناکات بۆ ڕووخساری بەزیوو بوترێت یەکڕەگ چونکە مەرجە هەمیشە یەکڕەگ بێت."
      },
      {
        num: 3, x: 400, y: 228,
        labelKu: "کاریگەریی هۆکارە ژینگەیییەکان لەسەر ڕووخسارەبابەت",
        labelEn: "Environmental Influence on Phenotype (p. 132)",
        desc: "دووەم هۆکاری ئەوەی ڕووخسارەبابەت هەمیشە بۆماوەبابەت نانوێنێت: کەمیی خۆراک دەکرێت ڕووەکێکی بۆماوە قەد-درێژ بە کورتی بهێڵێتەوە بێ گۆڕینی بۆماوەبابەتەکەی!",
        wizariNote: "پێداچوونەوەی کەرتی ٧-٢ ل 138: هۆکارە ژینگەییەکان کار لە دەربڕینی ڕووخسار دەکەن نەک بۆماوەبابەت."
      },
      {
        num: 4, x: 653, y: 100,
        labelKu: "یاسای ئەگەر و چوار شێوازەکەی دەربڕین (ل 133)",
        labelEn: "Probability Law & Four Expression Forms",
        desc: "لە تاقیکردنەوەکەی مەندلدا (6022 تۆوی زەرد + 2001 سەوز = 8023)، ئەگەر بە ٤ شێواز دەردەبڕدرێت: کەرت (3/4)، ڕێژەی سەدی (75%)، دەیی (0.756)، و ڕێژە (3:1).",
        wizariNote: "هەرچەندە ژمارەی هەوڵەکان زیاد بکات (وەک پارچە دراو)، ئەنجامی ڕاستەقینە نزیکتر دەبێتەوە لە ڕێژەی چاوەڕوانکراو."
      },
      {
        num: 5, x: 694, y: 200,
        labelKu: "پرسیاری ٧ ل 140: تاقیکردنەوەی کرۆمۆسۆمە لێکچووەکان",
        labelEn: "Review Q7 (p. 140): Homologous Chromosome Test",
        desc: "کرۆمۆسۆمی سەرەوە بۆهێڵەکانی (Q و R) هەڵدەگرێت؛ تەنها کرۆمۆسۆمی ژمارە ٣ (q و q) لێکچووی نییە چونکە لە جیاتی بۆهێڵی R/r دوو ئەلیلی qـی هەیە!",
        wizariNote: "کرۆمۆسۆمە لێکچووەکان دەبێت هەمان کۆمەڵە بۆهێڵیان بە هەمان ڕیزبەندی لەسەر بێت (جا ئەلیلەکان گەورە بن یان بچووک)."
      },
      {
        num: 6, x: 155, y: 382,
        labelKu: "شێوە 7-7: لێکدانی یەکڕەگ × یەکڕەگ (PP × pp)",
        labelEn: "Fig 7-7: Homozygous Cross (100% Heterozygous F₁)",
        desc: "لێکدانی پۆڵکەی گوڵ ئەرخەوانی یەکڕەگ (PP) لەگەڵ گوڵ سپیی یەکڕەگ (pp) دەبێتە هۆی ١٠٠٪ وەچەی دووڕەگی ئەرخەوانی (Pp).",
        wizariNote: "لەم لێکدانەدا ڕێژەی بۆماوەبابەت (100% Pp) و ڕێژەی ڕووخسارەبابەت (100% ئەرخەوانی) هەردووکیان ١ جۆرن."
      },
      {
        num: 7, x: 407, y: 382,
        labelKu: "شێوە 7-8: بەرازی غینی (BB × Bb — تەڵەی 2:1)",
        labelEn: "Fig 7-8: Guinea Pig BB × Bb (2 Genotypes, 1 Phenotype)",
        desc: "لێکدانی زاڵی یەکڕەگ (BB) لەگەڵ زاڵی دووڕەگ (Bb): ٥٠٪ BB و ٥٠٪ Bb، کەواتە ٢ بۆماوەبابەت بەڵام تەنها ١ ڕووخسارەبابەت (١٠٠٪ موو ڕەش)!",
        wizariNote: "تەڵەی ٢٠٢٤–٢٠٢٥ خ١ پ42: لە کام لێکداندا ڕێژەی بۆماوەبابەت ≠ ڕێژەی ڕووخسارەبابەت؟ ← لە BB × Bb (1:1 vs 100%) و Bb × Bb (1:2:1 vs 3:1)!"
      },
      {
        num: 8, x: 661, y: 382,
        labelKu: "شێوە 7-9: کەروێشک (Bb × Bb — 3:1 و 50%:50%)",
        labelEn: "Fig 7-9: Heterozygous Cross (3:1 & 50% Homo : 50% Hetero)",
        desc: "لێکدانی دوو کەروێشکی موو ڕەشی دووڕەگ (Bb × Bb) ڕێژەی ڕووخساری 3 ڕەش : 1 قاوەیی و بۆماوەبابەتی 1 BB : 2 Bb : 1 bb دەدات.",
        wizariNote: "تەڵەی زۆر دووبارە: لە Bb × Bbدا ڕێژەی تاکە «یەکڕەگەکان» (BB + bb = 50%) یەکسانە بە ڕێژەی تاکە «دووڕەگەکان» (Bb = 50%)!"
      }
    ]
  },

  // =======================================================================
  // 10. diag-7-6 — Human MN Blood Group Codominance vs Incomplete vs Complete
  // =======================================================================
  {
    id: "diag-7-6",
    chapter: 7,
    figRef: "شێوە 7-11 & ل 136، 138 (کۆمەڵەی خوێنی M، N، MN)",
    title: "هاوزاڵبوون (کۆمەڵەی خوێنی مرۆڤ M، N، MN) بەراورد بە زاڵبوونی ناتەواو و تەواو",
    subtitle: "3-Way Dominance Matrix: Complete Dominance vs Incomplete (Four O'Clock & Cat Tail) vs Human MN Codominance (Lᴹ, Lᴺ)",
    priority: "P0",
    testedIn: "٢٠٢٣–٢٠٢٤ خ١ (پ41)، ٢٠٢٤–٢٠٢٥ خ١ (پ42)، ٢٠٢٥–٢٠٢٦ خ١ (پ42) • پێداچوونەوەی ل 138 پ6",
    examTip: "پرسیاری زێڕینی ٢٠٢٣–٢٠٢٦: لە «هاوزاڵبوون»دا (کۆمەڵەی خوێنی مرۆڤ M، N، MN بە دوو ئەلیلی Lᴹ و Lᴺ) هەردوو گەردی M و N لەسەر پەردەی خڕۆکە سوورەکان دەردەکەون «بێ هیچ تێکەڵبوونێک» و هیچ ئەلیلێک زاڵ یان بەزیوو نییە! لە هەموو لێکدانێکی زاڵبوونی ناتەواو و هاوزاڵبووندا ڕێژەی ڕووخسارەبابەت = ڕێژەی بۆماوەبابەت، و هەرگیز پێویستیان بە لێکدانی تاقیکاری نییە!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="de76-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#121c34"/>
        <stop offset="100%" stop-color="#091122"/>
      </linearGradient>
      <radialGradient id="de76-rbc" cx="38%" cy="34%" r="66%">
        <stop offset="0%" stop-color="#f87171"/>
        <stop offset="55%" stop-color="#dc2626"/>
        <stop offset="100%" stop-color="#7f1d1d"/>
      </radialGradient>
      <radialGradient id="de76-redFl" cx="38%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fb7185"/>
        <stop offset="100%" stop-color="#9f1239"/>
      </radialGradient>
      <radialGradient id="de76-pinkFl" cx="38%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fbcfe8"/>
        <stop offset="100%" stop-color="#db2777"/>
      </radialGradient>
      <radialGradient id="de76-purpleFl" cx="38%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#c084fc"/>
        <stop offset="100%" stop-color="#581c87"/>
      </radialGradient>
    </defs>

    <!-- Main Container -->
    <rect x="12" y="12" width="776" height="496" rx="16" fill="url(#de76-bg)" stroke="#f43f5e" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="12" y="12" width="776" height="34" rx="16" fill="#4c0519" opacity="0.72"/>
    <rect x="12" y="30" width="776" height="16" fill="#4c0519" opacity="0.72"/>

    <!-- ==================== COLUMN 1: COMPLETE DOMINANCE (Left, x:24..234) ==================== -->
    <rect x="24" y="56" width="212" height="378" rx="14" fill="#171432" stroke="#a855f7" stroke-width="1.5"/>
    <!-- 2x2 Pp x Pp Punnett -->
    <g transform="translate(56, 114)">
      <rect x="0" y="0" width="70" height="58" rx="7" fill="#3b0764" stroke="#c084fc" stroke-width="1.2"/>
      <rect x="76" y="0" width="70" height="58" rx="7" fill="#3b0764" stroke="#c084fc" stroke-width="1.2"/>
      <rect x="0" y="64" width="70" height="58" rx="7" fill="#3b0764" stroke="#c084fc" stroke-width="1.2"/>
      <rect x="76" y="64" width="70" height="58" rx="7" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.2"/>
      <!-- 3 Purple + 1 White circles -->
      <circle cx="35" cy="24" r="14" fill="url(#de76-purpleFl)" stroke="#f5d0fe" stroke-width="1"/>
      <circle cx="111" cy="24" r="14" fill="url(#de76-purpleFl)" stroke="#f5d0fe" stroke-width="1"/>
      <circle cx="35" cy="88" r="14" fill="url(#de76-purpleFl)" stroke="#f5d0fe" stroke-width="1"/>
      <circle cx="111" cy="88" r="14" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1"/>
    </g>
    <!-- Summary Box -->
    <rect x="34" y="256" width="192" height="166" rx="10" fill="#1e153b" stroke="#a855f7" stroke-width="1.1"/>

    <!-- ==================== COLUMN 2: INCOMPLETE DOMINANCE (Middle, x:246..482) ==================== -->
    <rect x="246" y="56" width="236" height="378" rx="14" fill="#1e132b" stroke="#ec4899" stroke-width="1.5"/>
    <!-- 2x2 RW x RW Punnett -->
    <g transform="translate(292, 114)">
      <rect x="0" y="0" width="70" height="58" rx="7" fill="#4c0519" stroke="#fb7185" stroke-width="1.2"/>
      <rect x="76" y="0" width="70" height="58" rx="7" fill="#500724" stroke="#f472b6" stroke-width="1.2"/>
      <rect x="0" y="64" width="70" height="58" rx="7" fill="#500724" stroke="#f472b6" stroke-width="1.2"/>
      <rect x="76" y="64" width="70" height="58" rx="7" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.2"/>
      <circle cx="35" cy="24" r="14" fill="url(#de76-redFl)" stroke="#fecdd3" stroke-width="1"/>
      <circle cx="111" cy="24" r="14" fill="url(#de76-pinkFl)" stroke="#fce7f3" stroke-width="1"/>
      <circle cx="35" cy="88" r="14" fill="url(#de76-pinkFl)" stroke="#fce7f3" stroke-width="1"/>
      <circle cx="111" cy="88" r="14" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1"/>
    </g>
    <!-- Textbook p. 138 Q6: Cat Tail Length Visual (Tailless × Long-tail -> Short-tail!) -->
    <rect x="256" y="256" width="216" height="166" rx="10" fill="#271230" stroke="#f472b6" stroke-width="1.2"/>
    <!-- 3 Minimal Cat Tail Silhouettes (0%, 50% Short, 100% Long) -->
    <g stroke-linecap="round" fill="none">
      <!-- Tailless Cat Silhouette -->
      <ellipse cx="294" cy="346" rx="14" ry="9" fill="#94a3b8"/>
      <circle cx="308" cy="338" r="6" fill="#94a3b8"/>
      <!-- Short-Tail Cat (Intermediate 50%!) -->
      <ellipse cx="364" cy="346" rx="14" ry="9" fill="#f472b6"/>
      <circle cx="378" cy="338" r="6" fill="#f472b6"/>
      <path d="M350,344 C342,340 340,334 344,328" stroke="#fbcfe8" stroke-width="3.5"/>
      <!-- Long-Tail Cat -->
      <ellipse cx="436" cy="346" rx="14" ry="9" fill="#38bdf8"/>
      <circle cx="450" cy="338" r="6" fill="#38bdf8"/>
      <path d="M422,344 C410,336 408,318 424,312 C432,310 436,314 434,318" stroke="#bae6fd" stroke-width="3.5"/>
    </g>

    <!-- ==================== COLUMN 3: CODOMINANCE — HUMAN M, MN, N BLOOD GROUPS (Right, x:492..776) ==================== -->
    <rect x="492" y="56" width="284" height="378" rx="14" fill="#101c34" stroke="#fbbf24" stroke-width="1.8"/>
    <!-- 2x2 L^M L^N x L^M L^N Punnett Square with RBC Membrane Glycoprotein Art! -->
    <g transform="translate(534, 114)">
      <!-- Top-Left: L^M L^M (M only — cyan triangles) -->
      <rect x="0" y="0" width="98" height="68" rx="8" fill="#0c2a3e" stroke="#22d3ee" stroke-width="1.4"/>
      <circle cx="49" cy="28" r="14" fill="url(#de76-rbc)" stroke="#fca5a5" stroke-width="1"/>
      <polygon points="49,9 45,15 53,15" fill="#22d3ee"/><polygon points="68,28 62,24 62,32" fill="#22d3ee"/>
      <polygon points="49,47 45,41 53,41" fill="#22d3ee"/><polygon points="30,28 36,24 36,32" fill="#22d3ee"/>

      <!-- Top-Right: L^M L^N (BOTH M cyan triangles & N gold circles!) -->
      <rect x="104" y="0" width="98" height="68" rx="8" fill="#2c2108" stroke="#fde047" stroke-width="1.6"/>
      <circle cx="153" cy="28" r="14" fill="url(#de76-rbc)" stroke="#fde047" stroke-width="1.2"/>
      <polygon points="153,9 149,15 157,15" fill="#22d3ee"/><polygon points="153,47 149,41 157,41" fill="#22d3ee"/>
      <circle cx="170" cy="28" r="3.4" fill="#fde047"/><circle cx="136" cy="28" r="3.4" fill="#fde047"/>

      <!-- Bottom-Left: L^M L^N (BOTH M & N!) -->
      <rect x="0" y="74" width="98" height="68" rx="8" fill="#2c2108" stroke="#fde047" stroke-width="1.6"/>
      <circle cx="49" cy="102" r="14" fill="url(#de76-rbc)" stroke="#fde047" stroke-width="1.2"/>
      <polygon points="49,83 45,89 53,89" fill="#22d3ee"/><polygon points="49,121 45,115 53,115" fill="#22d3ee"/>
      <circle cx="66" cy="102" r="3.4" fill="#fde047"/><circle cx="32" cy="102" r="3.4" fill="#fde047"/>

      <!-- Bottom-Right: L^N L^N (N only — gold circles) -->
      <rect x="104" y="74" width="98" height="68" rx="8" fill="#1e1b38" stroke="#f59e0b" stroke-width="1.4"/>
      <circle cx="153" cy="102" r="14" fill="url(#de76-rbc)" stroke="#fca5a5" stroke-width="1"/>
      <circle cx="153" cy="85" r="3.4" fill="#fde047"/><circle cx="170" cy="102" r="3.4" fill="#fde047"/>
      <circle cx="153" cy="119" r="3.4" fill="#fde047"/><circle cx="136" cy="102" r="3.4" fill="#fde047"/>
    </g>

    <!-- Magnified MN RBC Membrane Diagram Below Punnett -->
    <rect x="504" y="268" width="260" height="154" rx="10" fill="#162138" stroke="#fbbf24" stroke-width="1.2"/>
    <g transform="translate(634, 336)">
      <circle cx="0" cy="0" r="34" fill="url(#de76-rbc)" stroke="#fde047" stroke-width="2"/>
      <ellipse cx="0" cy="0" rx="16" ry="13" fill="#7f1d1d" opacity="0.72"/>
      <!-- Distinct Unblended M (Cyan Triangles) & N (Gold Spheres) Glycoproteins -->
      <polygon points="0,-44 -6,-34 6,-34" fill="#22d3ee"/><polygon points="0,44 -6,34 6,34" fill="#22d3ee"/>
      <polygon points="-32,-26 -24,-22 -28,-14" fill="#22d3ee"/><polygon points="32,26 24,22 28,14" fill="#22d3ee"/>
      <circle cx="39" cy="0" r="5" fill="#fde047" stroke="#ffffff" stroke-width="1"/>
      <circle cx="-39" cy="0" r="5" fill="#fde047" stroke="#ffffff" stroke-width="1"/>
      <circle cx="28" cy="-26" r="5" fill="#fde047" stroke="#ffffff" stroke-width="1"/>
      <circle cx="-28" cy="26" r="5" fill="#fde047" stroke="#ffffff" stroke-width="1"/>
    </g>

    <!-- ==================== BOTTOM GOLDEN WIZARI RULE BANNER ==================== -->
    <rect x="24" y="444" width="752" height="52" rx="12" fill="#0c2638" stroke="#38bdf8" stroke-width="1.5"/>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="400" y="34" text-anchor="middle" fill="#fecdd3" font-size="12">بەراوردی زاڵبوونی تەواو، زاڵبوونی ناتەواو و هاوزاڵبوون (خوێنی مرۆڤ M، N، MN — ل 136)</text>

      <!-- Col 1 Labels -->
      <text x="130" y="78" text-anchor="middle" fill="#d8b4fe" font-size="11.5">١) زاڵبوونی تەواو</text>
      <text x="130" y="96" text-anchor="middle" fill="#cbd5e1" font-size="9.5">پۆڵکە (Pp × Pp)</text>
      <text x="91" y="164" text-anchor="middle" fill="#f3e8ff" font-size="10">PP</text>
      <text x="167" y="164" text-anchor="middle" fill="#f3e8ff" font-size="10">Pp</text>
      <text x="91" y="228" text-anchor="middle" fill="#f3e8ff" font-size="10">Pp</text>
      <text x="167" y="228" text-anchor="middle" fill="#e2e8f0" font-size="10">pp</text>
      <text x="130" y="278" text-anchor="middle" fill="#e9d5ff" font-size="10">ڕووخسار: 3 : 1 (٢ جۆر)</text>
      <text x="130" y="298" text-anchor="middle" fill="#c084fc" font-size="10">بۆماوە: 1 : 2 : 1 (٣ جۆر)</text>
      <text x="130" y="324" text-anchor="middle" fill="#fda4af" font-size="9.5">ڕووخسار ≠ بۆماوەبابەت</text>
      <text x="130" y="348" text-anchor="middle" fill="#fde047" font-size="9.5">پێویستی بە لێکدانی</text>
      <text x="130" y="366" text-anchor="middle" fill="#fde047" font-size="9.5">تاقیکاری هەیە (بۆ زاڵ)</text>
      <text x="130" y="394" text-anchor="middle" fill="#cbd5e1" font-size="9">PP و Pp هەمان ڕووخسارن</text>

      <!-- Col 2 Labels -->
      <text x="364" y="78" text-anchor="middle" fill="#f9a8d4" font-size="11.5">٢) زاڵبوونی ناتەواو</text>
      <text x="364" y="96" text-anchor="middle" fill="#fbcfe8" font-size="9.5">شەوبۆ (RW × RW — شێوە 7-11)</text>
      <text x="327" y="164" text-anchor="middle" fill="#fecdd3" font-size="10">RR سوور</text>
      <text x="403" y="164" text-anchor="middle" fill="#fbcfe8" font-size="10">RW پەمەیی</text>
      <text x="327" y="228" text-anchor="middle" fill="#fbcfe8" font-size="10">RW پەمەیی</text>
      <text x="403" y="228" text-anchor="middle" fill="#f1f5f9" font-size="10">WW سپی</text>
      <text x="364" y="276" text-anchor="middle" fill="#f9a8d4" font-size="10">ڕووخساری دووڕەگ مامناوەندە!</text>
      <text x="364" y="294" text-anchor="middle" fill="#fde047" font-size="9.5">نموونەی ل 138 پ6: کلکی پشیلە</text>
      <text x="294" y="374" text-anchor="middle" fill="#cbd5e1" font-size="8.8">بێ کلک 25%</text>
      <text x="364" y="374" text-anchor="middle" fill="#fbcfe8" font-size="9">کلک کورت 50%</text>
      <text x="436" y="374" text-anchor="middle" fill="#bae6fd" font-size="8.8">کلک درێژ 25%</text>
      <text x="364" y="398" text-anchor="middle" fill="#6ee7b7" font-size="9.3">ڕووخسار = بۆماوە = 1 : 2 : 1</text>
      <text x="364" y="414" text-anchor="middle" fill="#e2e8f0" font-size="8.8">+ قژی شەپۆلدار لای قەفقاسییەکان</text>

      <!-- Col 3 Labels (Codominance MN) -->
      <text x="634" y="78" text-anchor="middle" fill="#fde047" font-size="11.5">٣) هاوزاڵبوون (خوێنی مرۆڤ M، N، MN)</text>
      <text x="634" y="96" text-anchor="middle" fill="#fef08a" font-size="9.5">دوو ئەلیلی Lᴹ و Lᴺ (LᴹLᴺ × LᴹLᴺ)</text>
      <text x="583" y="109" text-anchor="middle" fill="#22d3ee" font-size="10.5">Lᴹ</text>
      <text x="687" y="109" text-anchor="middle" fill="#fde047" font-size="10.5">Lᴺ</text>
      <text x="518" y="152" text-anchor="middle" fill="#22d3ee" font-size="10.5">Lᴹ</text>
      <text x="518" y="226" text-anchor="middle" fill="#fde047" font-size="10.5">Lᴺ</text>
      <text x="583" y="176" text-anchor="middle" fill="#67e8f9" font-size="10">LᴹLᴹ (M)</text>
      <text x="687" y="176" text-anchor="middle" fill="#fde047" font-size="10">LᴹLᴺ (MN ★)</text>
      <text x="583" y="250" text-anchor="middle" fill="#fde047" font-size="10">LᴹLᴺ (MN ★)</text>
      <text x="687" y="250" text-anchor="middle" fill="#fdba74" font-size="10">LᴺLᴺ (N)</text>

      <text x="634" y="286" text-anchor="middle" fill="#fef08a" font-size="10">خڕۆکە سووری کۆمەڵەی MN (LᴹLᴺ)</text>
      <text x="546" y="336" text-anchor="middle" fill="#67e8f9" font-size="9">گەردی M</text>
      <text x="722" y="336" text-anchor="middle" fill="#fde047" font-size="9">گەردی N</text>
      <text x="634" y="396" text-anchor="middle" fill="#6ee7b7" font-size="9.5">هەردوو گەردەکە بێ هیچ تێکەڵبوونێک دەردەکەون!</text>
      <text x="634" y="413" text-anchor="middle" fill="#fde68a" font-size="9">ڕووخسار = بۆماوە = 1 M : 2 MN : 1 N (1:2:1)</text>

      <!-- Bottom Banner -->
      <text x="400" y="466" text-anchor="middle" fill="#e0f2fe" font-size="10.5">یاسای زێڕینی وزاری (٢٠٢٣–٢٠٢٦): لە هەموو لێکدانێکی زاڵبوونی ناتەواو و هاوزاڵبووندا ڕێژەی ڕووخسارەبابەت = بۆماوەبابەت!</text>
      <text x="400" y="486" text-anchor="middle" fill="#fde047" font-size="9.8">تەنها ڕووخساری زاڵ لە «زاڵبوونی تەواو»دا پێویستی بە لێکدانی تاقیکاری هەیە — هەرگیز نە ناتەواو و نە هاوزاڵبوون!</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 130, y: 170,
        labelKu: "زاڵبوونی تەواو (Complete Dominance — Pp × Pp)",
        labelEn: "Complete Dominance (3:1 Pheno ≠ 1:2:1 Geno)",
        desc: "ئەلیلی زاڵ بەتەواوی ئەلیلی بەزیوو دادەپۆشێت؛ بۆیە تاکی زاڵی یەکڕەگ (PP) و دووڕەگ (Pp) هەمان ڕووخساریان هەیە و پێویست بە لێکدانی تاقیکاری دەکات.",
        wizariNote: "لە ٢٠٢٣–٢٠٢٤ خ١ پ41 سێ گوڵی شەوبۆ و یەک گوڵی پۆڵکەی ئەرخەوانی دانرابوو: تەنها پۆڵکە ئەرخەوانییەکە پێویستی بە لێکدانی تاقیکاری بوو!"
      },
      {
        num: 2, x: 364, y: 170,
        labelKu: "زاڵبوونی ناتەواو: ڕووەکی شەوبۆ (RW × RW)",
        labelEn: "Incomplete Dominance: Four O'Clock (Pink Intermediate)",
        desc: "لە لێکدانی دوو گوڵی پەمەیی (RW × RW)دا ١ سوور (RR) : ٢ پەمەیی (RW) : ١ سپی (WW) پەیدادەبێت؛ پەمەیی ڕووخسارێکی مامناوەندە لە نێوان سوور و سپیدا.",
        wizariNote: "لە زاڵبوونی ناتەواودا هیچ ئەلیلێک زاڵبوونی تەواوی نییە و لە هەموو لێکدانێکدا (وەک RW × RR ← 1:1) ڕووخسار = بۆماوەبابەت."
      },
      {
        num: 3, x: 364, y: 344,
        labelKu: "نموونەی ل 138 پ6: درێژی کلکی پشیلە",
        labelEn: "Textbook p. 138 Q6: Cat Tail Length (Incomplete Dominance)",
        desc: "جووتبوونی دوو پشیلەی کلک کورت (دووڕەگ) دەبێتە هۆی ٢٥٪ بێ کلک : ٥٠٪ کلک کورت : ٢٥٪ کلک درێژ — نموونەی ڕاستەوخۆی زاڵبوونی ناتەواوە!",
        wizariNote: "لەگەڵ قژی شەپۆلدار لای قەفقاسییەکان و گوڵی شەوبۆ، ئەم ٣ نموونەیە هەموو نموونەکانی زاڵبوونی ناتەواون لە بەندی ٧دا."
      },
      {
        num: 4, x: 634, y: 180,
        labelKu: "چوارگۆشەی پۆنیتی هاوزاڵبوون (LᴹLᴺ × LᴹLᴺ)",
        labelEn: "Human MN Codominance Cross (LᴹLᴺ × LᴹLᴺ)",
        desc: "لێکدانی دوو کەسی کۆمەڵەی خوێنی MN (LᴹLᴺ × LᴹLᴺ) ڕێژەی ١ کۆمەڵەی M (LᴹLᴹ) : ٢ کۆمەڵەی MN (LᴹLᴺ) : ١ کۆمەڵەی N (LᴺLᴺ) بەرهەمدێنێت.",
        wizariNote: "ئاگاداربە: سیستەمی خوێنی M، N، MN تەنها ٢ ئەلیلی هەیە (Lᴹ و Lᴺ)، ٣ بۆماوەبابەت و ٣ ڕووخسارەبابەت!"
      },
      {
        num: 5, x: 583, y: 142,
        labelKu: "کۆمەڵەی خوێنی M (بۆماوەبابەتی LᴹLᴹ)",
        labelEn: "Human Blood Group M (LᴹLᴹ — M Molecules Only)",
        desc: "کەسانی کۆمەڵەی خوێنی M دوو ئەلیلی Lᴹـیان هەیە و لەسەر پەردەی خانەی خڕۆکە سوورەکانیان تەنها گەردی M هەیە.",
        wizariNote: "پیتەکانی M و N دوو جۆر گەرد دەنوێنن لەسەر پەردەی خانەی خڕۆکە سوورەکانی خوێنی مرۆڤدا (ل 136)."
      },
      {
        num: 6, x: 634, y: 336,
        labelKu: "کۆمەڵەی خوێنی MN (LᴹLᴺ — دەربڕینی بێ تێکەڵبوون)",
        labelEn: "Human Blood Group MN (Both M & N Without Blending)",
        desc: "لە کەسی دووڕەگی LᴹLᴺـدا هەردوو ئەلیلەکە بە تەواوی دەردەبڕدرێن و هەردوو گەردی M و N لەسەر پەردەی خڕۆکە سوورەکان هەن بێ هیچ تێکەڵبوونێک!",
        wizariNote: "جیاوازی وردی هاوزاڵبوون لەگەڵ زاڵبوونی ناتەواو: لە ناتەواودا ڕووخساری «مامناوەند» پەیدادەبێت؛ لە هاوزاڵبووندا «هیچ تێکەڵبوونێک» ڕوونادات!"
      },
      {
        num: 7, x: 687, y: 216,
        labelKu: "کۆمەڵەی خوێنی N (بۆماوەبابەتی LᴺLᴺ)",
        labelEn: "Human Blood Group N (LᴺLᴺ — N Molecules Only)",
        desc: "کەسانی کۆمەڵەی خوێنی N بۆماوەبابەتی LᴺLᴺـیان هەیە و لەسەر پەردەی خڕۆکە سوورەکانیان تەنها گەردی N هەیە.",
        wizariNote: "ئەگەر دایک M بێت (LᴹLᴹ) و باوک N بێت (LᴺLᴺ)، ئەوا ١٠٠٪ منداڵەکانیان کۆمەڵەی خوێنی MN (LᴹLᴺ) دەبن!"
      },
      {
        num: 8, x: 400, y: 470,
        labelKu: "یاسای زێڕینی یەکسانیی ڕووخسارەبابەت و بۆماوەبابەت",
        labelEn: "Wizari Rule: Phenotype Ratio = Genotype Ratio",
        desc: "لە هەموو لێکدانێکی زاڵبوونی ناتەواو و هاوزاڵبووندا ڕێژەی ڕووخسارەبابەت هەمیشە یەکسانە بە ڕێژەی بۆماوەبابەت (1:2:1 یان 1:1 یان 100%)؛ لە زاڵبوونی تەواودا تەنها لە Aa×aa یان یەکڕەگ×یەکڕەگدا یەکسانن!",
        wizariNote: "ڕاستەوخۆ وەڵامی پرسیارە دووانەییەکانی ٢٠٢٤–٢٠٢٥ خ١ پ42 و ٢٠٢٥–٢٠٢٦ خ١ پ42 دەداتەوە!"
      }
    ]
  },

  // =======================================================================
  // 11. diag-7-7 — Fig 7-12 Dihybrid, Reverse Trait-Splitting & McClintock Transposons
  // =======================================================================
  {
    id: "diag-7-7",
    chapter: 7,
    figRef: "شێوە 7-12 & ل 123، 131، 137–138",
    title: "جووتە دووڕەگبوونی یەکڕەگ (7-12)، کورتەڕێی پێچەوانە و بۆهێڵە جێگۆڕەکانی ماکلینتۆک",
    subtitle: "Homozygous Dihybrid (Fig 7-12), 2ⁿ Gametes & Reverse Crosses + McClintock's Maize Transposons (p. 131)",
    priority: "P1",
    testedIn: "٢٠٢٣–٢٠٢٤ خ١ (پ50) و خ٢ (پ49)، ٢٠٢٥–٢٠٢٦ خ٢ (پ42) • خوێندنەوەی زانستی ل 131",
    examTip: "سێ چەکی نمرەی ١٠٠ لە بەندی ٧: (١) یاسای گەمیتەکان 2ⁿ: بۆ AaBB (n=1) تەنها ٢ جۆر گەمیت (هەریەکەی ٥٠٪)، بۆ AaBb (n=2) ٤ جۆر گەمیت (هەریەکەی ٢٥٪)! (٢) ڕێژەی 1:1:1:1 دوو چارەسەری باوانی هەیە: «AaBb × aabb» هەروەها «Aabb × aaBb» (٢٠٢٣–٢٠٢٤ خ٢ پ49)! (٣) باربارا ماکلینتۆک لە گەنمەشامیدا (Zea mays) بۆهێڵە جێگۆڕەکانی دۆزییەوە (چالاککار + هەڵوەشێنەر)!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="de77-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#121e36"/>
        <stop offset="100%" stop-color="#0a1122"/>
      </linearGradient>
      <radialGradient id="de77-sy" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="60%" stop-color="#eab308"/>
        <stop offset="100%" stop-color="#a16207"/>
      </radialGradient>
      <radialGradient id="de77-sg" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#86efac"/>
        <stop offset="60%" stop-color="#16a34a"/>
        <stop offset="100%" stop-color="#14532d"/>
      </radialGradient>
      <linearGradient id="de77-corn" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#ca8a04"/>
        <stop offset="50%" stop-color="#fde047"/>
        <stop offset="100%" stop-color="#a16207"/>
      </linearGradient>
      <marker id="de77-arrGold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fde047"/>
      </marker>
      <marker id="de77-arrPink" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#f472b6"/>
      </marker>
    </defs>

    <!-- Main Frame -->
    <rect x="12" y="12" width="776" height="496" rx="16" fill="url(#de77-bg)" stroke="#fbbf24" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="12" y="12" width="776" height="32" rx="16" fill="#451a03" opacity="0.72"/>
    <rect x="12" y="28" width="776" height="16" fill="#451a03" opacity="0.72"/>

    <!-- ============ TOP-LEFT: FIG 7-12 HOMOZYGOUS DIHYBRID (RRYY × rryy -> 100% RrYy) + 2^n RULE ============ -->
    <rect x="24" y="54" width="374" height="222" rx="14" fill="#101b32" stroke="#eab308" stroke-width="1.4"/>
    <!-- Parent 1 (RRYY Smooth Yellow) × Parent 2 (rryy Wrinkled Green) -->
    <circle cx="86" cy="116" r="20" fill="url(#de77-sy)" stroke="#fef08a" stroke-width="1.5"/>
    <path d="M180,104 C178,94 192,90 202,96 C212,92 222,100 218,110 C224,120 216,132 206,130 C198,138 184,134 182,126 C174,120 176,108 180,104 Z" fill="url(#de77-sg)" stroke="#86efac" stroke-width="1.4"/>
    <!-- Arrow to 100% RrYy F1 -->
    <path d="M234,116 L282,116" stroke="#fde047" stroke-width="2.6" marker-end="url(#de77-arrGold)"/>
    <rect x="288" y="88" width="96" height="58" rx="10" fill="#422006" stroke="#fde047" stroke-width="1.6"/>
    <circle cx="336" cy="112" r="14" fill="url(#de77-sy)" stroke="#ffffff" stroke-width="1.3"/>
    <!-- 2^n Gamete Formula Strip Inside Top-Left -->
    <rect x="36" y="168" width="350" height="96" rx="10" fill="#0c1528" stroke="#38bdf8" stroke-width="1.2"/>
    <rect x="46" y="198" width="104" height="56" rx="7" fill="#1e293b" stroke="#94a3b8" stroke-width="1"/>
    <rect x="159" y="198" width="104" height="56" rx="7" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.2"/>
    <rect x="272" y="198" width="104" height="56" rx="7" fill="#2e1065" stroke="#c084fc" stroke-width="1.2"/>

    <!-- ============ TOP-RIGHT: WIZARI REVERSE-DEDUCTION TRAIT-SPLITTING ENGINE ============ -->
    <rect x="410" y="54" width="366" height="222" rx="14" fill="#131934" stroke="#38bdf8" stroke-width="1.4"/>
    <!-- Case A: 3:3:1:1 Split (2023-2024 X1 Q50) -->
    <rect x="422" y="84" width="342" height="84" rx="10" fill="#0d2238" stroke="#34d399" stroke-width="1.3"/>
    <!-- Case B: 1:1:1:1 DOUBLE SOLUTION! (2023-2024 X2 Q49) -->
    <rect x="422" y="178" width="342" height="86" rx="10" fill="#291224" stroke="#f43f5e" stroke-width="1.5"/>

    <!-- ============ BOTTOM-LEFT: BARBARA McCLINTOCK'S TRANSPOSONS IN MAIZE (p. 131) ============ -->
    <rect x="24" y="288" width="490" height="208" rx="14" fill="#191632" stroke="#f472b6" stroke-width="1.5"/>
    <!-- Variegated Corn Cob (Zea mays) Art on Left -->
    <g transform="translate(44, 336)">
      <!-- Husk leaves -->
      <path d="M16,136 C-4,102 0,58 18,32 C14,76 18,112 30,136 Z" fill="#15803d" stroke="#4ade80" stroke-width="1"/>
      <path d="M74,136 C94,102 90,58 72,32 C76,76 72,112 60,136 Z" fill="#15803d" stroke="#4ade80" stroke-width="1"/>
      <!-- Cob Body -->
      <rect x="18" y="12" width="54" height="122" rx="24" fill="url(#de77-corn)" stroke="#fef08a" stroke-width="1.4"/>
      <!-- Kernels (Mostly Yellow + Transposon-Interrupted Purple & Spotted Kernels!) -->
      <g stroke="#78350f" stroke-width="0.8">
        <rect x="24" y="26" width="13" height="11" rx="3" fill="#fde047"/>
        <rect x="39" y="26" width="13" height="11" rx="3" fill="#7e22ce"/>
        <rect x="54" y="26" width="13" height="11" rx="3" fill="#fde047"/>
        <rect x="24" y="40" width="13" height="11" rx="3" fill="#7e22ce"/>
        <rect x="39" y="40" width="13" height="11" rx="3" fill="#fde047"/>
        <rect x="54" y="40" width="13" height="11" rx="3" fill="#a855f7"/>
        <rect x="24" y="54" width="13" height="11" rx="3" fill="#fde047"/>
        <rect x="39" y="54" width="13" height="11" rx="3" fill="#a855f7"/>
        <rect x="54" y="54" width="13" height="11" rx="3" fill="#fde047"/>
        <rect x="24" y="68" width="13" height="11" rx="3" fill="#fde047"/>
        <rect x="39" y="68" width="13" height="11" rx="3" fill="#fde047"/>
        <rect x="54" y="68" width="13" height="11" rx="3" fill="#7e22ce"/>
        <rect x="24" y="82" width="13" height="11" rx="3" fill="#a855f7"/>
        <rect x="39" y="82" width="13" height="11" rx="3" fill="#fde047"/>
        <rect x="54" y="82" width="13" height="11" rx="3" fill="#fde047"/>
        <rect x="24" y="96" width="13" height="11" rx="3" fill="#fde047"/>
        <rect x="39" y="96" width="13" height="11" rx="3" fill="#7e22ce"/>
        <rect x="54" y="96" width="13" height="11" rx="3" fill="#a855f7"/>
      </g>
    </g>

    <!-- Chromosome Transposon Jumping Schematic (Activator -> Dissociator Jumps into Neighbor Gene!) -->
    <g transform="translate(154, 344)">
      <!-- DNA Chromosome Bar 1 (Before Jump) -->
      <rect x="0" y="14" width="340" height="22" rx="11" fill="#1e293b" stroke="#64748b" stroke-width="1.4"/>
      <rect x="20" y="14" width="70" height="22" rx="6" fill="#0284c7" stroke="#7dd3fc" stroke-width="1.3"/>
      <rect x="122" y="14" width="76" height="22" rx="6" fill="#db2777" stroke="#fbcfe8" stroke-width="1.4"/>
      <rect x="236" y="14" width="84" height="22" rx="6" fill="#7c3aed" stroke="#e9d5ff" stroke-width="1.3"/>
      <!-- Signal Arrow (Activator -> Dissociator) & Jumping Arc (Dissociator -> Pigment Gene!) -->
      <path d="M55,12 Q90,-10 156,10" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#de77-arrGold)"/>
      <path d="M160,38 Q218,74 274,80" fill="none" stroke="#f472b6" stroke-width="2.6" marker-end="url(#de77-arrPink)"/>
      <!-- DNA Chromosome Bar 2 (After Jump — Pigment Gene Interrupted!) -->
      <rect x="0" y="84" width="340" height="22" rx="11" fill="#1e293b" stroke="#64748b" stroke-width="1.4"/>
      <rect x="20" y="84" width="70" height="22" rx="6" fill="#0284c7" stroke="#7dd3fc" stroke-width="1.3"/>
      <rect x="218" y="84" width="26" height="22" rx="4" fill="#7c3aed"/>
      <rect x="244" y="84" width="60" height="22" rx="4" fill="#db2777" stroke="#ffffff" stroke-width="1.5"/>
      <rect x="304" y="84" width="24" height="22" rx="4" fill="#7c3aed"/>
    </g>

    <!-- ============ BOTTOM-RIGHT: QUICK LAB (TONGUE ROLLING) + DROSOPHILA (8 CHR) & LEUCISM (p. 123–124) ============ -->
    <rect x="526" y="288" width="250" height="208" rx="14" fill="#0d1e34" stroke="#34d399" stroke-width="1.4"/>
    <rect x="538" y="320" width="226" height="52" rx="9" fill="#064e3b" stroke="#6ee7b7" stroke-width="1.1"/>
    <rect x="538" y="380" width="226" height="50" rx="9" fill="#1e1b4b" stroke="#a5b4fc" stroke-width="1.1"/>
    <rect x="538" y="438" width="226" height="48" rx="9" fill="#1e293b" stroke="#7dd3fc" stroke-width="1.1"/>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="400" y="33" text-anchor="middle" fill="#fef08a" font-size="12">شێوە 7-12 (جووتە دووڕەگبوونی یەکڕەگ)، کورتەڕێی پێچەوانە و بۆهێڵە جێگۆڕەکان</text>

      <!-- Top-Left Labels -->
      <text x="211" y="74" text-anchor="middle" fill="#fde047" font-size="10.5">شێوە 7-12: یەکڕەگ × یەکڕەگ (RRYY × rryy)</text>
      <text x="86" y="152" text-anchor="middle" fill="#fef08a" font-size="9.5">RRYY (لووس زەرد)</text>
      <text x="142" y="122" text-anchor="middle" fill="#fde047" font-size="13">×</text>
      <text x="200" y="152" text-anchor="middle" fill="#86efac" font-size="9.5">rryy (چرچ سەوز)</text>
      <text x="336" y="140" text-anchor="middle" fill="#fef08a" font-size="10">100% RrYy</text>

      <text x="211" y="188" text-anchor="middle" fill="#7dd3fc" font-size="10.5">یاسای ژمارەی جۆری گەمیتەکان = 2ⁿ (n = سیفەتە دووڕەگەکان)</text>
      <text x="98" y="218" text-anchor="middle" fill="#e2e8f0" font-size="10">AABB (n=0)</text>
      <text x="98" y="240" text-anchor="middle" fill="#cbd5e1" font-size="9.5">2⁰ = 1 جۆر (100%)</text>
      <text x="211" y="218" text-anchor="middle" fill="#7dd3fc" font-size="10">AaBB (n=1)</text>
      <text x="211" y="240" text-anchor="middle" fill="#bae6fd" font-size="9.5">2¹ = 2 جۆر (50%)</text>
      <text x="324" y="218" text-anchor="middle" fill="#e9d5ff" font-size="10">AaBb (n=2)</text>
      <text x="324" y="240" text-anchor="middle" fill="#d8b4fe" font-size="9.5">2² = 4 جۆر (25%)</text>

      <!-- Top-Right Reverse Crosses Labels -->
      <text x="593" y="74" text-anchor="middle" fill="#7dd3fc" font-size="10.5">فێڵی جیاکردنەوەی سیفەتەکان (دۆزینەوەی باوان لە وزاری!)</text>
      <text x="593" y="104" text-anchor="middle" fill="#6ee7b7" font-size="10.5">نموونەی ١ (٢٠٢٤ خ١): ڕێژەی وەچە 3 : 3 : 1 : 1</text>
      <text x="593" y="124" text-anchor="middle" fill="#e2e8f0" font-size="9.3">سیفەتی ١: (3+1):(3+1) = 1:1 ← باوان: Aa × aa</text>
      <text x="593" y="142" text-anchor="middle" fill="#e2e8f0" font-size="9.3">سیفەتی ٢: (3+3):(1+1) = 3:1 ← باوان: Gg × Gg</text>
      <text x="593" y="160" text-anchor="middle" fill="#fde047" font-size="9.5">دەرەنجامی باوان: AaGg × aaGg ✓</text>

      <text x="593" y="198" text-anchor="middle" fill="#fda4af" font-size="10.5">نموونەی ٢ (٢٠٢٣–٢٠٢٤ خ٢ پ49): ڕێژەی 1 : 1 : 1 : 1 ★</text>
      <text x="593" y="218" text-anchor="middle" fill="#ffe4e6" font-size="9.3">هەردوو سیفەتەکە 1:1 ← دوو چارەسەری باوانی ڕاست هەیە:</text>
      <text x="593" y="238" text-anchor="middle" fill="#fde047" font-size="10.5">چارەسەری ١: AaBb × aabb   |   چارەسەری ٢: Aabb × aaBb</text>
      <text x="593" y="256" text-anchor="middle" fill="#fecdd3" font-size="8.8">(لە هەردووکیاندا ڕووخسارەبابەت = بۆماوەبابەت = 1:1:1:1!)</text>

      <!-- Bottom-Left Transposons Labels -->
      <text x="269" y="310" text-anchor="middle" fill="#fbcfe8" font-size="11">خوێندنەوەی زانستی (ل 131): بۆهێڵە جێگۆڕەکان — باربارا ماکلینتۆک</text>
      <text x="89" y="486" text-anchor="middle" fill="#fde047" font-size="9.5">گەنمەشامی (Zea mays)</text>
      <text x="209" y="373" text-anchor="middle" fill="#e0f2fe" font-size="9.5">چالاککار</text>
      <text x="314" y="373" text-anchor="middle" fill="#fdf2f8" font-size="9.5">هەڵوەشێنەر</text>
      <text x="432" y="373" text-anchor="middle" fill="#f3e8ff" font-size="9.5">بۆهێڵی بۆیە</text>
      <text x="280" y="336" text-anchor="middle" fill="#fde047" font-size="9">ڕاگەیاندنی چالاککردن</text>
      <text x="428" y="443" text-anchor="middle" fill="#ffffff" font-size="9">جێگۆڕکێ!</text>
      <text x="328" y="476" text-anchor="middle" fill="#fbcfe8" font-size="9.3">بۆهێڵەکان جێگیر نین! هەڵوەشێنەر دەچێتە ناو بۆهێڵی هاوسێ ← پەڵەی ڕەنگ</text>

      <!-- Bottom-Right Quick Lab + Intro Facts Labels -->
      <text x="651" y="310" text-anchor="middle" fill="#a7f3d0" font-size="10.5">وردەکاریی گرنگی کتێب (ل 123–137)</text>
      <text x="651" y="340" text-anchor="middle" fill="#a7f3d0" font-size="9.8">لوولکردنی زمان (ل 137): ڕووخساری زاڵە</text>
      <text x="651" y="360" text-anchor="middle" fill="#ecfdf5" font-size="9">٣ منداڵ دەتوانن : ١ ناتوانێت ← باوان Tt × Tt</text>
      <text x="651" y="400" text-anchor="middle" fill="#c7d2fe" font-size="9.8">مێشی میوە (Drosophila — ل 123):</text>
      <text x="651" y="419" text-anchor="middle" fill="#e0e7ff" font-size="9">خێرا زۆردەبێت • تەنها ٨ کرۆمۆسۆمی هەیە!</text>
      <text x="651" y="458" text-anchor="middle" fill="#7dd3fc" font-size="9.8">تیمساحی پێست سپی و چاوشین (ل 124):</text>
      <text x="651" y="476" text-anchor="middle" fill="#bae6fd" font-size="9">سپی بوونی پێست (Leucism) — بۆماوەییە</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 146, y: 116,
        labelKu: "شێوە 7-12: جووتە دووڕەگبوونی یەکڕەگ (RRYY × rryy)",
        labelEn: "Fig 7-12: Homozygous Dihybrid Cross (100% RrYy)",
        desc: "لێکدانی تۆو لووسی زەردی یەکڕەگ (RRYY) لەگەڵ تۆو چرچی سەوزی یەکڕەگ (rryy): باوانی یەکەم تەنها RY و باوانی دووەم تەنها ry دەدات ← ١٠٠٪ RrYy!",
        wizariNote: "لە شێوە 7-12دا هەر ١٦ خانەکەی چوارگۆشەی پۆنیت دەبنە RrYy (یەک بۆماوەبابەت و یەک ڕووخسارەبابەت)."
      },
      {
        num: 2, x: 211, y: 224,
        labelKu: "یاسای ژمارەی جۆری گەمیتەکان (2ⁿ)",
        labelEn: "Gamete Diversity Rule (2ⁿ Where n = Heterozygous Pairs)",
        desc: "بۆ دۆزینەوەی ژمارەی جۆری گەمیتە جیاوازەکان: 2 بە توانی ژمارەی سیفەتە دووڕەگەکان (n). بۆ AABB (n=0) ← ١ جۆر؛ بۆ AaBB (n=1) ← ٢ جۆر (٥٠٪ هەریەک)؛ بۆ AaBb (n=2) ← ٤ جۆر (٢٥٪ هەریەک).",
        wizariNote: "زۆر دووبارەی وزاری ٢٠٢٤ خ١ و خ٢: بۆ تاکێکی وەک AaBB یان Aabb ئەگەری دروستبوونی هەر جۆرە گەمیتێک ٥٠٪ـە (١/٢)!"
      },
      {
        num: 3, x: 593, y: 126,
        labelKu: "کورتەڕێی جیاکردنەوەی سیفەتەکان (3:3:1:1)",
        labelEn: "Trait-Splitting Shortcut for Reverse Deduction",
        desc: "لە جیاتی کێشانی چوارگۆشەی ١٦ خانەیی، هەر سیفەتێک بە تەنها جیا بکەرەوە: 1:1 واتە Aa×aa و 3:1 واتە Gg×Gg ← پاشان باوانەکان تێکەڵ بکەوە (AaGg × aaGg)!",
        wizariNote: "بە هەمان شێوە ژمارەی جۆری بۆماوەبابەت = (سیفەتی ١) × (سیفەتی ٢)، و ئەگەری تاکێک = (ئەگەری ١) × (ئەگەری ٢)!"
      },
      {
        num: 4, x: 593, y: 224,
        labelKu: "تەڵەی دوو-چارەسەری ڕێژەی 1:1:1:1 (٢٠٢٣–٢٠٢٤ خ٢ پ49)",
        labelEn: "Double-Solution 1:1:1:1 Dihybrid Reverse Cross",
        desc: "کاتێک وەچەکان بە ڕێژەی 1:1:1:1 پەیدادەبن، هەردوو لێکدانی «AaBb × aabb» و «Aabb × aaBb» هەمان ڕێژەی 1:1:1:1 بۆ ڕووخسارەبابەت و بۆماوەبابەت دەدەن!",
        wizariNote: "زۆرجار لە وزاری بژاردەکان Aabb × aaBb دادەنێن لە جیاتی AaBb × aabb — هەردووکیان لەبیر بێت!"
      },
      {
        num: 5, x: 89, y: 400,
        labelKu: "گەنمەشامی هەمەڕەنگ (باربارا ماکلینتۆک — ل 131)",
        labelEn: "Barbara McClintock's Maize (Zea mays) Research",
        desc: "باربارا ماکلینتۆک لە زانکۆی کۆرنێل (١٩٤٤–١٩٤٥) دەنکە گەنمەشامی تیشکی سینی لێدراوی چاند و بینی پەڵەی نائاسایی ڕەنگ لەسەر گەڵا و دەنکەکان پەیدابوون.",
        wizariNote: "ماکلینتۆک سەلماندی کە بۆهێڵەکان لەسەر کرۆمۆسۆم جێگیر نین و سەرەتا ناوینان «ڕەگەزەکانی کۆنترۆڵکردن»."
      },
      {
        num: 6, x: 314, y: 386,
        labelKu: "بۆهێڵە جێگۆڕەکان (Transposons: چالاککار و هەڵوەشێنەر)",
        labelEn: "Transposons: Activator & Dissociator Jumping Genes",
        desc: "بۆهێڵە جێگۆڕەکان دوو جۆرن: «چالاککار» ڕاگەیاندن دەنێرێت بۆ «هەڵوەشێنەر» تا جێگۆڕکێ بکات بۆ ناو بۆهێڵێکی هاوسێ (وەک بۆهێڵی بۆیە) و گۆڕانکاریی ڕەنگ دروستبکات.",
        wizariNote: "بۆهێڵی هەڵوەشێنەر دەتوانێت بجوڵێت بۆ شوێنێکی نوێ لەسەر هەمان کرۆمۆسۆم یان کرۆمۆسۆمێکی دیکە!"
      },
      {
        num: 7, x: 651, y: 346,
        labelKu: "کردەچالاکی لوولکردنی زمان (ل 137)",
        labelEn: "Quick Lab: Tongue-Rolling Dominant Trait (Tt × Tt)",
        desc: "توانای لوولکردنی زمان بۆ سەرەوە ڕووخسارێکی زاڵە؛ ئەگەر خێزانێک ٣ منداڵیان بتوانن و ١ منداڵیان نەتوانێت، ئەوا هەردوو باوانەکە دووڕەگن (Tt × Tt).",
        wizariNote: "دەرکەوتنی تەنانەت یەک منداڵی بەزیوو (tt) لە دوو باوانی ڕووخسار زاڵ دەیسەلمێنێت هەردوو باوانەکە دووڕەگن!"
      },
      {
        num: 8, x: 651, y: 428,
        labelKu: "مێشی میوە (٨ کرۆمۆسۆم) و سپی بوونی پێست (Leucism)",
        labelEn: "Drosophila (8 Chromosomes) & Leucism Alligator (pp. 123–124)",
        desc: "مێشی میوە لە بۆماوەزانیدا بەکاردێت چونکە خێرا زۆردەبێت و تەنها ٨ کرۆمۆسۆمی هەیە (بۆهێڵە بازدان چاوی ڕاستی لابردووە)؛ تیمساحی پێست سپیی چاوشین دیاردەی سپی بوونی پێستە (Leucism).",
        wizariNote: "وردەکاریی پێشەکی یەکەی ٢ (ل 123–124): هۆکاری مێشی بێ چاوی ڕاست = بۆهێڵە بازدان؛ ژمارەی کرۆمۆسۆمی پۆڵکە = ١٤ (٧ لە گەمیت)."
      }
    ]
  },

  // =======================================================================
  // 12. diag-8-5 — Avery et al. 3-Enzyme Experiment, Fig 8-1 Colonies & Genome Hierarchy
  // =======================================================================
  {
    id: "diag-8-5",
    chapter: 8,
    figRef: "شێوە 8-1 & ل 144، 146، 160",
    title: "تاقیکردنەوەی ئاڤری (٣ ئەنزیم)، مۆڵگەی S و R و ڕیزبەندیی جینۆم تا نیوکلیۆتاید",
    subtitle: "Avery et al. 3-Enzyme Destruction Flowchart, S vs R Colonies (Fig 8-1) & Genetic Organization Hierarchy",
    priority: "P0",
    testedIn: "٢٠٢٣–٢٠٢٤ خ١ (پ44، پ47)، ٢٠٢٥–٢٠٢٦ خ١ (پ47) • پێشبینیکراوی ٢٠٢٦–٢٠٢٧",
    examTip: "سێ تەڵەی ڕۆژانەی وزاری لە بەندی ٨: (١) لە تاقیکردنەوەی ئاڤریدا، تەنها ئەنزیمی هەڵوەشێنەری DNA (DNase) ڕێگری لە گۆڕان کرد و مشکەکە «نەکوژرا»؛ بەبێ پرۆتین (Protease) و بەبێ RNA (RNase) گۆڕان هەر ڕوویدا و مشکەکە کوژرا! (٢) ڕیزبەندیی گەورەترین بۆ بچووکترین (٢٠٢٣–٢٠٢٤ خ١ پ47): جینۆم (٣.٢ ملیار جووت، ~٢٥٬٠٠٠ بۆهێڵ) ← کرۆمۆسۆم ← بۆهێڵ ← نیوکلیۆتاید! (٣) کەپسولی جۆری S لە «فرەشەکرەکان» پێکدێت.",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="de85-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#121c35"/>
        <stop offset="100%" stop-color="#0a1122"/>
      </linearGradient>
      <radialGradient id="de85-dish" cx="45%" cy="42%" r="58%">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="80%" stop-color="#0f172a"/>
        <stop offset="100%" stop-color="#020617"/>
      </radialGradient>
      <radialGradient id="de85-colS" cx="38%" cy="34%" r="65%">
        <stop offset="0%" stop-color="#f5d0fe"/>
        <stop offset="55%" stop-color="#c084fc"/>
        <stop offset="100%" stop-color="#7e22ce"/>
      </radialGradient>
      <linearGradient id="de85-tube" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#334155" stop-opacity="0.5"/>
        <stop offset="50%" stop-color="#94a3b8" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#334155" stop-opacity="0.5"/>
      </linearGradient>
      <marker id="de85-arrRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fb7185"/>
      </marker>
      <marker id="de85-arrGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#34d399"/>
      </marker>
      <marker id="de85-arrCyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#38bdf8"/>
      </marker>
    </defs>

    <!-- Main Frame -->
    <rect x="12" y="12" width="776" height="496" rx="16" fill="url(#de85-bg)" stroke="#a855f7" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="12" y="12" width="776" height="34" rx="16" fill="#2e1065" opacity="0.78"/>
    <rect x="12" y="30" width="776" height="16" fill="#2e1065" opacity="0.78"/>

    <!-- ==================== TOP-LEFT: FIG 8-1 PETRI DISHES (S SMOOTH vs R ROUGH COLONIES) ==================== -->
    <rect x="24" y="56" width="276" height="236" rx="14" fill="#10182e" stroke="#c084fc" stroke-width="1.4"/>
    <!-- Left Dish: Smooth S Colonies (Polysaccharide Capsule — Virulent!) -->
    <circle cx="94" cy="148" r="54" fill="url(#de85-dish)" stroke="#c084fc" stroke-width="2.2"/>
    <g fill="url(#de85-colS)" stroke="#fdf4ff" stroke-width="1.2">
      <circle cx="78" cy="130" r="11"/><circle cx="108" cy="134" r="13"/><circle cx="88" cy="162" r="12"/>
      <circle cx="116" cy="164" r="10"/><circle cx="68" cy="154" r="8.5"/>
    </g>
    <!-- Right Dish: Rough R Colonies (No Capsule — Harmless!) -->
    <circle cx="228" cy="148" r="54" fill="url(#de85-dish)" stroke="#38bdf8" stroke-width="2.2"/>
    <g fill="#0284c7" stroke="#7dd3fc" stroke-width="1.1">
      <path d="M206,124 L214,120 L218,128 L224,132 L214,138 L204,134 Z"/>
      <path d="M234,126 L244,122 L248,132 L242,140 L232,136 Z"/>
      <path d="M212,152 L222,148 L226,158 L218,166 L208,160 Z"/>
      <path d="M240,154 L250,150 L256,160 L246,168 L236,162 Z"/>
      <path d="M196,144 L204,142 L206,150 L198,154 Z"/>
    </g>

    <!-- ==================== TOP-RIGHT: AVERY ET AL. (1944) 3-ENZYME FLOWCHART ==================== -->
    <rect x="312" y="56" width="464" height="296" rx="14" fill="#131932" stroke="#34d399" stroke-width="1.5"/>
    <!-- Source Box: Heat-Killed S Extract (Contains Protein + RNA + DNA) -->
    <rect x="380" y="84" width="328" height="36" rx="10" fill="#451a03" stroke="#fbbf24" stroke-width="1.5"/>
    <!-- 3 Branches Down to 3 Test Tubes -->
    <path d="M442,120 L402,150 M544,120 L544,150 M646,120 L686,150" stroke="#94a3b8" stroke-width="2"/>

    <!-- TUBE 1: Protease (Destroys Protein; RNA+DNA remain -> +Live R -> Transformation -> MOUSE DIES!) -->
    <rect x="326" y="152" width="138" height="186" rx="11" fill="#23101d" stroke="#f43f5e" stroke-width="1.4"/>
    <rect x="378" y="182" width="34" height="58" rx="12" fill="url(#de85-tube)" stroke="#fb7185" stroke-width="1.4"/>
    <rect x="380" y="206" width="30" height="32" rx="9" fill="#f43f5e" opacity="0.55"/>
    <!-- Dead Mouse Badge -->
    <circle cx="395" cy="284" r="14" fill="#881337" stroke="#fda4af" stroke-width="1.5"/>
    <path d="M389,278 L401,290 M401,278 L389,290" stroke="#ffffff" stroke-width="2.4"/>

    <!-- TUBE 2: RNase (Destroys RNA; Protein+DNA remain -> +Live R -> Transformation -> MOUSE DIES!) -->
    <rect x="475" y="152" width="138" height="186" rx="11" fill="#23101d" stroke="#f43f5e" stroke-width="1.4"/>
    <rect x="527" y="182" width="34" height="58" rx="12" fill="url(#de85-tube)" stroke="#fb7185" stroke-width="1.4"/>
    <rect x="529" y="206" width="30" height="32" rx="9" fill="#fb923c" opacity="0.55"/>
    <!-- Dead Mouse Badge -->
    <circle cx="544" cy="284" r="14" fill="#881337" stroke="#fda4af" stroke-width="1.5"/>
    <path d="M538,278 L550,290 M550,278 L538,290" stroke="#ffffff" stroke-width="2.4"/>

    <!-- TUBE 3: DNase (Destroys DNA; Protein+RNA remain -> +Live R -> NO TRANSFORMATION -> MOUSE LIVES!) -->
    <rect x="624" y="152" width="138" height="186" rx="11" fill="#082a22" stroke="#34d399" stroke-width="2"/>
    <rect x="676" y="182" width="34" height="58" rx="12" fill="url(#de85-tube)" stroke="#34d399" stroke-width="1.6"/>
    <rect x="678" y="206" width="30" height="32" rx="9" fill="#10b981" opacity="0.65"/>
    <!-- Living Mouse Check Badge -->
    <circle cx="693" cy="284" r="14" fill="#065f46" stroke="#a7f3d0" stroke-width="1.8"/>
    <path d="M686,284 L691,289 L701,278" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>

    <!-- ==================== BOTTOM-LEFT: HISTORICAL TIMELINE (ONLY CURRICULUM SCIENTISTS!) ==================== -->
    <rect x="24" y="302" width="276" height="194" rx="14" fill="#121830" stroke="#fbbf24" stroke-width="1.3"/>
    <!-- Vertical Timeline Line (1928 -> 1940s -> 1949 -> 1952 -> 1953/1962) -->
    <line x1="50" y1="338" x2="50" y2="480" stroke="#fbbf24" stroke-width="2.2"/>
    <g fill="#fde047" stroke="#ffffff" stroke-width="1">
      <circle cx="50" cy="346" r="4.5"/><circle cx="50" cy="378" r="4.5"/><circle cx="50" cy="410" r="4.5"/>
      <circle cx="50" cy="442" r="4.5"/><circle cx="50" cy="474" r="4.5"/>
    </g>

    <!-- ==================== BOTTOM-RIGHT: GENETIC ORGANIZATION HIERARCHY (23-24 X1 Q47) & BIOINFORMATICS ==================== -->
    <rect x="312" y="362" width="464" height="134" rx="14" fill="#0d1d34" stroke="#38bdf8" stroke-width="1.5"/>
    <!-- 4 Step-Down Hierarchy Boxes (RTL visual order: Genome -> Chromosome -> Gene -> Nucleotide!) -->
    <rect x="656" y="394" width="108" height="62" rx="9" fill="#3b0764" stroke="#c084fc" stroke-width="1.5"/>
    <rect x="538" y="394" width="104" height="62" rx="9" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.5"/>
    <rect x="424" y="394" width="100" height="62" rx="9" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.5"/>
    <rect x="324" y="394" width="88" height="62" rx="9" fill="#064e3b" stroke="#34d399" stroke-width="1.5"/>
    <!-- RTL Arrows (Largest -> Smallest) -->
    <path d="M654,425 L644,425" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#de85-arrCyan)"/>
    <path d="M536,425 L526,425" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#de85-arrCyan)"/>
    <path d="M422,425 L414,425" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#de85-arrCyan)"/>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="400" y="34" text-anchor="middle" fill="#e9d5ff" font-size="12">شێوە 8-1 (S و R)، تاقیکردنەوەی ئۆزواڵد ئاڤری و ڕیزبەندیی جینۆم تا نیوکلیۆتاید</text>

      <!-- Petri Dishes Labels -->
      <text x="162" y="76" text-anchor="middle" fill="#e9d5ff" font-size="10.5">شێوە 8-1: بەکتریای S. pneumoniae</text>
      <text x="94" y="220" text-anchor="middle" fill="#f5d0fe" font-size="10.5">جۆری S (لێوار لووس)</text>
      <text x="94" y="238" text-anchor="middle" fill="#fda4af" font-size="9">توندڕەو (هەوکردنی سی)</text>
      <text x="94" y="254" text-anchor="middle" fill="#e2e8f0" font-size="8.8">کەپسولی فرەشەکرەی هەیە</text>
      <text x="94" y="270" text-anchor="middle" fill="#cbd5e1" font-size="8.5">لە بەرگری دەیپارێزێت</text>

      <text x="228" y="220" text-anchor="middle" fill="#7dd3fc" font-size="10.5">جۆری R (لێوار زبر)</text>
      <text x="228" y="238" text-anchor="middle" fill="#6ee7b7" font-size="9">بێ زیان (ناتوندڕەو)</text>
      <text x="228" y="254" text-anchor="middle" fill="#e2e8f0" font-size="8.8">کەپسولی نییە</text>
      <text x="228" y="270" text-anchor="middle" fill="#cbd5e1" font-size="8.5">بەرگری لەناوی دەبات</text>

      <!-- Avery Flowchart Labels -->
      <text x="544" y="74" text-anchor="middle" fill="#a7f3d0" font-size="11">تاقیکردنەوەکانی ئۆزواڵد ئاڤری و هاوەڵەکانی (سەرەتای چلەکان — ل 144)</text>
      <text x="544" y="106" text-anchor="middle" fill="#fef08a" font-size="10">خانەکانی Sـی بە گەرمی کوژراو (پرۆتین + RNA + DNA) + Rـی زیندوو</text>

      <text x="395" y="172" text-anchor="middle" fill="#fda4af" font-size="10">١) Protease</text>
      <text x="395" y="256" text-anchor="middle" fill="#fecdd3" font-size="9">پرۆتین تێکشکا</text>
      <text x="395" y="314" text-anchor="middle" fill="#fda4af" font-size="9.5">گۆڕان ڕوویدا ← کوژرا</text>
      <text x="395" y="330" text-anchor="middle" fill="#cbd5e1" font-size="8.7">پرۆتین بۆماوە نییە</text>

      <text x="544" y="172" text-anchor="middle" fill="#fdba74" font-size="10">٢) RNase</text>
      <text x="544" y="256" text-anchor="middle" fill="#fed7aa" font-size="9">RNA تێکشکا</text>
      <text x="544" y="314" text-anchor="middle" fill="#fda4af" font-size="9.5">گۆڕان ڕوویدا ← کوژرا</text>
      <text x="544" y="330" text-anchor="middle" fill="#cbd5e1" font-size="8.7">RNA بۆماوە نییە</text>

      <text x="693" y="172" text-anchor="middle" fill="#6ee7b7" font-size="10.5">٣) DNase ★</text>
      <text x="693" y="256" text-anchor="middle" fill="#a7f3d0" font-size="9">DNA تێکشکا</text>
      <text x="693" y="314" text-anchor="middle" fill="#6ee7b7" font-size="9.5">گۆڕان ڕووینەدا ← ژیا!</text>
      <text x="693" y="330" text-anchor="middle" fill="#fde047" font-size="8.8">DNA ڕەگەزی گۆڕاوە!</text>

      <!-- Timeline Labels (Official Curriculum Scientists) -->
      <text x="162" y="324" text-anchor="middle" fill="#fde047" font-size="10.5">کورتەی زانایانی بەندی ٨ (تەنها پرۆگرام)</text>
      <text x="64" y="350" text-anchor="start" fill="#e2e8f0" font-size="9.2">١٩٢٨ گریفیس: گۆڕان لە بەکتریا</text>
      <text x="64" y="382" text-anchor="start" fill="#6ee7b7" font-size="9.2">چلەکان ئاڤری: DNA لە بەکتریادا</text>
      <text x="64" y="414" text-anchor="start" fill="#7dd3fc" font-size="9.2">١٩٤٩ شارگاف: A=T و G=C</text>
      <text x="64" y="446" text-anchor="start" fill="#f9a8d4" font-size="9.2">١٩٥٢ هێرشی و چەیس: DNA لە ڤایرۆس</text>
      <text x="64" y="478" text-anchor="start" fill="#fde047" font-size="9.2">١٩٥٣ واتسۆن و کریک (نۆبڵ ١٩٦٢)</text>

      <!-- Hierarchy Labels (Largest -> Smallest, 23-24 X1 Q47) -->
      <text x="544" y="383" text-anchor="middle" fill="#7dd3fc" font-size="10.5">ڕیزبەندیی بۆماوە ماددە لە گەورەترین بۆ بچووکترین (٢٠٢٣–٢٠٢٤ خ١ پ47)</text>
      <text x="710" y="420" text-anchor="middle" fill="#e9d5ff" font-size="11">١) جینۆم</text>
      <text x="710" y="440" text-anchor="middle" fill="#d8b4fe" font-size="8.7">3.2 ملیار جووت</text>
      <text x="590" y="420" text-anchor="middle" fill="#bfdbfe" font-size="11">٢) کرۆمۆسۆم</text>
      <text x="590" y="440" text-anchor="middle" fill="#93c5fd" font-size="8.7">٢٣ جووت لە مرۆڤ</text>
      <text x="474" y="420" text-anchor="middle" fill="#bae6fd" font-size="11">٣) بۆهێڵ</text>
      <text x="474" y="440" text-anchor="middle" fill="#7dd3fc" font-size="8.7">~25,000 بۆهێڵ</text>
      <text x="368" y="420" text-anchor="middle" fill="#a7f3d0" font-size="10.5">٤) نیوکلیۆتاید</text>
      <text x="368" y="440" text-anchor="middle" fill="#6ee7b7" font-size="8.7">بچووکترین یەکە</text>
      <text x="544" y="482" text-anchor="middle" fill="#cbd5e1" font-size="9.3">زیندەزانیارییەکان (Bioinformatics): بەکارهێنانی کۆمپیوتەر بۆ شیکاری و بەراوردی DNA (ل 160)</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 94, y: 148,
        labelKu: "مۆڵگەکانی جۆری S (لێوار لووس و کەپسولدار — شێوە 8-1)",
        labelEn: "Smooth S-Strain Colonies (Polysaccharide Capsule)",
        desc: "بەکتریای Streptococcus pneumoniae جۆری S بە کەپسولێکی فرەشەکرەیی دەوردراوە کە لە بەرگرییە کۆئەندام دەیپارێزێت و دەبێتە هۆی هەوکردنی سی.",
        wizariNote: "مەبەستی گریفیس لە ساڵی ١٩٢٨ پەرەپێدانی «کوتاو» (Vaccine) بوو دژی جۆرە توندڕەوەکە."
      },
      {
        num: 2, x: 228, y: 148,
        labelKu: "مۆڵگەکانی جۆری R (لێوار زبر و بێ کەپسول — شێوە 8-1)",
        labelEn: "Rough R-Strain Colonies (Harmless, Unencapsulated)",
        desc: "جۆری R کەپسولی نییە، بۆیە بەرگرییە کۆئەندامی لەش بە ئاسانی لەناوی دەبات و نابێتە هۆی هەوکردنی سی.",
        wizariNote: "کەپسولی جۆری S لە «فرەشەکرەکان» پێکدێت نەک پرۆتین یان چەوری!"
      },
      {
        num: 3, x: 395, y: 220,
        labelKu: "ئاڤری — تاقیکردنەوەی ١: ئەنزیمی هەڵوەشێنەری پرۆتین (Protease)",
        labelEn: "Avery Exp 1: Protease (Mouse Dies → Protein ≠ Genetic Material)",
        desc: "کاتێک پرۆتینی خانەکانی Sـی کوژراو تێکشکێنرا (RNA و DNA مانەوە)، خانەکانی R هەر گۆڕان بۆ S و مشکەکە کوژرا ← کەواتە پرۆتین ڕەگەزی گۆڕاو نییە.",
        wizariNote: "تەڵەی ٢٠٢٤ خ١ و ٢٠٢٥–٢٠٢٦ خ١: «بەبێ پرۆتین و RNA» گۆڕان هەر ڕوودەدات و مشکەکە دەکوژرێت چونکە DNA ماوە!"
      },
      {
        num: 4, x: 544, y: 220,
        labelKu: "ئاڤری — تاقیکردنەوەی ٢: ئەنزیمی هەڵوەشێنەری RNA (RNase)",
        labelEn: "Avery Exp 2: RNase (Mouse Dies → RNA ≠ Genetic Material)",
        desc: "تێکشکاندنی گەردەکانی RNA ڕێگری لە گۆڕانی خانەکانی R بۆ S نەکرد و مشکەکە کوژرا ← کەواتە RNA ڕەگەزی گۆڕاو نییە.",
        wizariNote: "ئۆزواڵد ئاڤری و هاوەڵەکانی لە سەرەتای چلەکانی سەدەی بیستەمدا ئەم ٣ ئەنزیمەیان بەکارهێنا."
      },
      {
        num: 5, x: 693, y: 220,
        labelKu: "ئاڤری — تاقیکردنەوەی ٣: ئەنزیمی هەڵوەشێنەری DNA (DNase)",
        labelEn: "Avery Exp 3: DNase (Mouse LIVES → DNA = Transforming Agent!)",
        desc: "تەنها کاتێک DNA تێکشکێنرا، خانەکانی R نەگۆڕان بۆ S و مشکەکە بە زیندوویی مایەوە ← ئاڤری سەلماندی DNA بەرپرسی گۆڕان و بۆماوە ماددەیە لە بەکتریادا!",
        wizariNote: "جیاکردنەوەی زێڕین: ئاڤری سەلماندی DNA بۆماوە ماددەیە لە «بەکتریادا»؛ هێرشی و چەیس سەلماندیان DNA بۆماوە ماددەیە لە «ڤایرۆسەکاندا»!"
      },
      {
        num: 6, x: 158, y: 458,
        labelKu: "مۆدێلی واتسۆن و کریک (١٩٥٣، کامبردج — نۆبڵ ١٩٦٢)",
        labelEn: "Watson & Crick Double Helix Model (1953) & Chargaff (1949)",
        desc: "لە زانکۆی کامبردج لە ئینگلتەرا، واتسۆن و کریک ساڵی ١٩٥٣ مۆدێلی لوولپێچی هاوجووتی DNAـیان دانا (چۆنیەتی دووهێندبوونی ڕوونکردەوە) و ساڵی ١٩٦٢ خەڵاتی نۆبڵیان وەرگرت.",
        wizariNote: "لە پڕۆگرامی فەرمیی پۆلی ١٢ی کوردستاندا تەنها ئەم زانایانە داواکراون: گریفیس، ئاڤری، شارگاف، هێرشی و چەیس، واتسۆن و کریک."
      },
      {
        num: 7, x: 710, y: 425,
        labelKu: "ڕیزبەندیی گەورەترین بۆ بچووکترین: جینۆم ← کرۆمۆسۆم ← بۆهێڵ ← نیوکلیۆتاید",
        labelEn: "Genetic Hierarchy: Genome → Chromosome → Gene → Nucleotide",
        desc: "جینۆمی مرۆڤ ڕیزبەندی هەموو بۆهێڵەکانی زیندەوەرە (٣.٢ ملیار جووتە تفت و ~٢٥٬٠٠٠ بۆهێڵ لە ٢٣ جووت کرۆمۆسۆمدا) و خوێندنەوەی بە دەنگی بەرز ١٠ ساڵی دەوێت!",
        wizariNote: "پرسیاری ڕاستەوخۆی ٢٠٢٣–٢٠٢٤ خ١ پ47: هەرگیز کرۆمۆسۆم پێش جینۆم یان نیوکلیۆتاید پێش بۆهێڵ دامەنێ!"
      },
      {
        num: 8, x: 544, y: 480,
        labelKu: "زیندەزانیارییەکان (Bioinformatics — ل 160)",
        labelEn: "Bioinformatics & Human Genome Applications",
        desc: "بوارێکی نوێی گرنگە کۆمپیوتەر بەکاردەهێنێت بۆ بەراوردکردن و شیکردنەوەی ڕیزبەندیی نیوکلیۆتایدەکانی DNA و پێشبینیکردنی شوێنی بۆهێڵەکان.",
        wizariNote: "گرنگیی جینۆمی مرۆیی: دەستنیشانکردن، چارەسەرکردن، و خۆپاراستن لە تێکچوونە بۆماوەییەکان، شێرپەنجە، و نەخۆشییە درمەکان."
      }
    ]
  },

  // =======================================================================
  // 13. diag-8-6 — DNA Flat Ladder (Fig 8-7), Chargaff Table & Semi-Conservative Tracker
  // =======================================================================
  {
    id: "diag-8-6",
    chapter: 8,
    figRef: "شێوە 8-7، 8-8 & خشتەی ل 162، 163",
    title: "پەیژەی ڕێکی DNA (شێوە 8-7)، خشتەی شارگاف (ڤایرۆسی تاک زنجیرە) و دووهێندبوونی نیوەپارێزراو",
    subtitle: "DNA Flat Ladder (Fig 8-7b), 0 Identical DNA/RNA Nucleotides, Chargaff Table (p. 162) & Semi-Conservative Generations",
    priority: "P0",
    testedIn: "٢٠٢٤–٢٠٢٥ خ١ (پ41، پ44)، ٢٠٢٤–٢٠٢٥ خ٢ (پ41، پ46)، ٢٠٢٥–٢٠٢٦ خ١ (پ45، پ48)",
    examTip: "چوار تەڵەی قووڵی ٢٠٢٤–٢٠٢٦: (١) ژمارەی نیوکلیۆتایدە «جیاوازەکان» لە DNA+RNA = ٨ دانەن، بەڵام ژمارەی نیوکلیۆتایدە «چوونیەکەکان» لە نێوان DNA و RNA = «سفر (0)» چونکە شەکرەکانیان جیاوازن! (٢) لە خشتەی شارگافدا ئەگەر T هەبێت بەڵام A ≠ T و G ≠ C ئەوا «DNAـی تاک زنجیرەیە» (ڤایرۆس X — ٢٠٢٥–٢٠٢٦ خ١ پ48)! (٣) دوای ٢ یان ٣ دووهێندبوون (٤ یان ٨ گەردی DNA) هەمیشە تەنها «٢ زنجیرەی بنەڕەتی» لە ناو «٢ گەرددا» دەمێننەوە! (٤) تفتە نایترۆجینییەکە بە «شەکر»ـەوە دەبەسترێت نەک فۆسفات!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="de86-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#111d36"/>
        <stop offset="100%" stop-color="#091122"/>
      </linearGradient>
      <linearGradient id="de86-rail" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#0284c7"/>
      </linearGradient>
      <marker id="de86-arrCyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#38bdf8"/>
      </marker>
    </defs>

    <!-- Main Container -->
    <rect x="12" y="12" width="776" height="496" rx="16" fill="url(#de86-bg)" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.5"/>
    <rect x="12" y="12" width="776" height="34" rx="16" fill="#0c4a6e" opacity="0.78"/>
    <rect x="12" y="30" width="776" height="16" fill="#0c4a6e" opacity="0.78"/>

    <!-- ==================== LEFT PANEL: FIG 8-7(b) FLAT DNA LADDER + UNIFORM WIDTH (x:24..344) ==================== -->
    <rect x="24" y="56" width="320" height="440" rx="14" fill="#0e182e" stroke="#38bdf8" stroke-width="1.4"/>
    <!-- Two Vertical Sugar-Phosphate Backbones (Strong Covalent Lines!) -->
    <rect x="74" y="96" width="14" height="290" rx="7" fill="url(#de86-rail)" stroke="#bae6fd" stroke-width="1.2"/>
    <rect x="280" y="96" width="14" height="290" rx="7" fill="url(#de86-rail)" stroke="#bae6fd" stroke-width="1.2"/>
    <!-- Alternating Phosphate Dots & Pentose Sugars along Left & Right Backbones -->
    <g fill="#fbbf24" stroke="#ffffff" stroke-width="0.9">
      <circle cx="81" cy="108" r="5.5"/><circle cx="81" cy="154" r="5.5"/><circle cx="81" cy="200" r="5.5"/>
      <circle cx="81" cy="246" r="5.5"/><circle cx="81" cy="292" r="5.5"/><circle cx="81" cy="338" r="5.5"/>
      <circle cx="287" cy="108" r="5.5"/><circle cx="287" cy="154" r="5.5"/><circle cx="287" cy="200" r="5.5"/>
      <circle cx="287" cy="246" r="5.5"/><circle cx="287" cy="292" r="5.5"/><circle cx="287" cy="338" r="5.5"/>
    </g>

    <!-- 6 Base-Pair Rungs from Textbook Fig 8-7(b): A=T, C≡G, C≡G, T=A, G≡C, T=A (Uniform Width = 2-ring Purine + 1-ring Pyrimidine!) -->
    <!-- Rung 1: A (2-ring, blue) = T (1-ring, red) [2 H-bonds] -->
    <rect x="92" y="114" width="92" height="22" rx="6" fill="#2563eb" stroke="#93c5fd" stroke-width="1.2"/>
    <rect x="218" y="114" width="58" height="22" rx="6" fill="#dc2626" stroke="#fca5a5" stroke-width="1.2"/>
    <g stroke="#fde047" stroke-width="2" stroke-dasharray="3,2"><line x1="186" y1="120" x2="216" y2="120"/><line x1="186" y1="130" x2="216" y2="130"/></g>

    <!-- Rung 2: C (1-ring, green) ≡ G (2-ring, purple) [3 H-bonds] -->
    <rect x="92" y="160" width="58" height="22" rx="6" fill="#16a34a" stroke="#86efac" stroke-width="1.2"/>
    <rect x="184" y="160" width="92" height="22" rx="6" fill="#7e22ce" stroke="#d8b4fe" stroke-width="1.2"/>
    <g stroke="#fde047" stroke-width="1.8" stroke-dasharray="3,2"><line x1="152" y1="164" x2="182" y2="164"/><line x1="152" y1="171" x2="182" y2="171"/><line x1="152" y1="178" x2="182" y2="178"/></g>

    <!-- Rung 3: C (1-ring) ≡ G (2-ring) [3 H-bonds] -->
    <rect x="92" y="206" width="58" height="22" rx="6" fill="#16a34a" stroke="#86efac" stroke-width="1.2"/>
    <rect x="184" y="206" width="92" height="22" rx="6" fill="#7e22ce" stroke="#d8b4fe" stroke-width="1.2"/>
    <g stroke="#fde047" stroke-width="1.8" stroke-dasharray="3,2"><line x1="152" y1="210" x2="182" y2="210"/><line x1="152" y1="217" x2="182" y2="217"/><line x1="152" y1="224" x2="182" y2="224"/></g>

    <!-- Rung 4: T (1-ring) = A (2-ring) [2 H-bonds] -->
    <rect x="92" y="252" width="58" height="22" rx="6" fill="#dc2626" stroke="#fca5a5" stroke-width="1.2"/>
    <rect x="184" y="252" width="92" height="22" rx="6" fill="#2563eb" stroke="#93c5fd" stroke-width="1.2"/>
    <g stroke="#fde047" stroke-width="2" stroke-dasharray="3,2"><line x1="152" y1="258" x2="182" y2="258"/><line x1="152" y1="268" x2="182" y2="268"/></g>

    <!-- Rung 5: G (2-ring) ≡ C (1-ring) [3 H-bonds] -->
    <rect x="92" y="298" width="92" height="22" rx="6" fill="#7e22ce" stroke="#d8b4fe" stroke-width="1.2"/>
    <rect x="218" y="298" width="58" height="22" rx="6" fill="#16a34a" stroke="#86efac" stroke-width="1.2"/>
    <g stroke="#fde047" stroke-width="1.8" stroke-dasharray="3,2"><line x1="186" y1="302" x2="216" y2="302"/><line x1="186" y1="309" x2="216" y2="309"/><line x1="186" y1="316" x2="216" y2="316"/></g>

    <!-- Rung 6: T (1-ring) = A (2-ring) [2 H-bonds] -->
    <rect x="92" y="344" width="58" height="22" rx="6" fill="#dc2626" stroke="#fca5a5" stroke-width="1.2"/>
    <rect x="184" y="344" width="92" height="22" rx="6" fill="#2563eb" stroke="#93c5fd" stroke-width="1.2"/>
    <g stroke="#fde047" stroke-width="2" stroke-dasharray="3,2"><line x1="152" y1="350" x2="182" y2="350"/><line x1="152" y1="360" x2="182" y2="360"/></g>

    <!-- Uniform Width Bracket & 8 Distinct / 0 Identical Nucleotides Box -->
    <path d="M88,396 L280,396" stroke="#fde047" stroke-width="2"/>
    <line x1="88" y1="390" x2="88" y2="402" stroke="#fde047" stroke-width="2"/>
    <line x1="280" y1="390" x2="280" y2="402" stroke="#fde047" stroke-width="2"/>
    <rect x="36" y="424" width="296" height="60" rx="10" fill="#1f1538" stroke="#c084fc" stroke-width="1.3"/>

    <!-- ==================== TOP-RIGHT: CHARGAFF TABLE (p. 162 + 25-26 X1 Q48 ssDNA VIRUS!) ==================== -->
    <rect x="356" y="56" width="420" height="214" rx="14" fill="#101b32" stroke="#fbbf24" stroke-width="1.4"/>
    <!-- Table Grid (5 cols × 4 rows) -->
    <rect x="368" y="88" width="396" height="122" rx="8" fill="#091224" stroke="#334155" stroke-width="1.2"/>
    <g stroke="#334155" stroke-width="1">
      <line x1="368" y1="114" x2="764" y2="114"/><line x1="368" y1="146" x2="764" y2="146"/><line x1="368" y1="178" x2="764" y2="178"/>
      <line x1="476" y1="88" x2="476" y2="210"/><line x1="548" y1="88" x2="548" y2="210"/>
      <line x1="620" y1="88" x2="620" y2="210"/><line x1="692" y1="88" x2="692" y2="210"/>
    </g>
    <!-- Highlight Virus X Row (ssDNA: A≠T, G≠C!) -->
    <rect x="369" y="179" width="394" height="30" fill="#9f1239" opacity="0.34"/>
    <!-- Quick Math Strip Below Table -->
    <rect x="368" y="218" width="396" height="42" rx="8" fill="#0c283c" stroke="#38bdf8" stroke-width="1.2"/>

    <!-- ==================== BOTTOM-RIGHT: SEMI-CONSERVATIVE 3-GENERATION TRACKER (p. 163 Q2 & 24-25 X1 Q44) ==================== -->
    <rect x="356" y="282" width="420" height="214" rx="14" fill="#101d32" stroke="#34d399" stroke-width="1.5"/>
    <!-- Gen 0: 1 Original DNA Molecule (BOTH strands GOLD = Parent A & Parent B) -->
    <g transform="translate(384, 344)">
      <line x1="0" y1="0" x2="0" y2="66" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
      <line x1="16" y1="0" x2="16" y2="66" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
      <g stroke="#94a3b8" stroke-width="1.4"><line x1="2" y1="12" x2="14" y2="12"/><line x1="2" y1="26" x2="14" y2="26"/><line x1="2" y1="40" x2="14" y2="40"/><line x1="2" y1="54" x2="14" y2="54"/></g>
    </g>
    <path d="M416,377 L454,377" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#de86-arrCyan)"/>

    <!-- Gen 1: 2 Identical Molecules (Each = 1 GOLD Original + 1 CYAN New! 24-25 X1 Q44 Strands A,B,C,D!) -->
    <g transform="translate(470, 344)">
      <line x1="0" y1="0" x2="0" y2="66" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
      <line x1="16" y1="0" x2="16" y2="66" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
      <line x1="48" y1="0" x2="48" y2="66" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
      <line x1="64" y1="0" x2="64" y2="66" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
    </g>
    <path d="M548,377 L584,377" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#de86-arrCyan)"/>

    <!-- Gen 2 (After 2 Replications — p. 163 Q2!): 4 Molecules — STILL ONLY 2 GOLD ORIGINAL STRANDS! -->
    <g transform="translate(598, 344)">
      <!-- Mol 1: Gold + Cyan -->
      <line x1="0" y1="0" x2="0" y2="66" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="14" y1="0" x2="14" y2="66" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Mol 2: Cyan + Cyan -->
      <line x1="44" y1="0" x2="44" y2="66" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="58" y1="0" x2="58" y2="66" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Mol 3: Cyan + Cyan -->
      <line x1="88" y1="0" x2="88" y2="66" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="102" y1="0" x2="102" y2="66" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Mol 4: Cyan + Gold -->
      <line x1="132" y1="0" x2="132" y2="66" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="146" y1="0" x2="146" y2="66" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
    </g>
    <!-- Rule Footer Box inside Bottom-Right -->
    <rect x="368" y="438" width="396" height="46" rx="9" fill="#064e3b" stroke="#6ee7b7" stroke-width="1.2"/>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="400" y="34" text-anchor="middle" fill="#e0f2fe" font-size="12">شێوە 8-7 (پەیژەی DNA)، یاساکانی شارگاف (ل 162) و دووهێندبوونی نیوەپارێزراو</text>

      <!-- Left DNA Ladder Labels -->
      <text x="184" y="76" text-anchor="middle" fill="#7dd3fc" font-size="11">شێوە 8-7(ب): پەیژەی ڕێکی DNA</text>
      <text x="48" y="244" text-anchor="middle" fill="#7dd3fc" font-size="9.5" transform="rotate(-90 48 244)">پەیکەری شەکر – فۆسفاتی (هاوبەشە بەند)</text>
      <text x="320" y="244" text-anchor="middle" fill="#fde047" font-size="9.5" transform="rotate(90 320 244)">تفت بە شەکر دەبەسترێت (نەک فۆسفات!)</text>

      <!-- Base Letters inside Rungs -->
      <text x="138" y="130" text-anchor="middle" fill="#ffffff" font-size="11">A (٢ ئەڵقە)</text>
      <text x="247" y="130" text-anchor="middle" fill="#ffffff" font-size="11">T</text>
      <text x="121" y="176" text-anchor="middle" fill="#ffffff" font-size="11">C</text>
      <text x="230" y="176" text-anchor="middle" fill="#ffffff" font-size="11">G (٢ ئەڵقە)</text>
      <text x="121" y="222" text-anchor="middle" fill="#ffffff" font-size="11">C</text>
      <text x="230" y="222" text-anchor="middle" fill="#ffffff" font-size="11">G (٢ ئەڵقە)</text>
      <text x="121" y="268" text-anchor="middle" fill="#ffffff" font-size="11">T</text>
      <text x="230" y="268" text-anchor="middle" fill="#ffffff" font-size="11">A (٢ ئەڵقە)</text>
      <text x="138" y="314" text-anchor="middle" fill="#ffffff" font-size="11">G (٢ ئەڵقە)</text>
      <text x="247" y="314" text-anchor="middle" fill="#ffffff" font-size="11">C</text>
      <text x="121" y="360" text-anchor="middle" fill="#ffffff" font-size="11">T</text>
      <text x="230" y="360" text-anchor="middle" fill="#ffffff" font-size="11">A (٢ ئەڵقە)</text>

      <text x="184" y="414" text-anchor="middle" fill="#fde047" font-size="9.5">پانیی یەکسان = ١ پیورین (٢ ئەڵقە) + ١ پریمیدین (١ ئەڵقە)</text>
      <text x="184" y="446" text-anchor="middle" fill="#e9d5ff" font-size="10">تەڵەی ٢٠٢٤–٢٠٢٦ (پ41 و پ45):</text>
      <text x="184" y="466" text-anchor="middle" fill="#fde047" font-size="9.5">نیوکلیۆتایدە جیاوازەکان (DNA+RNA) = ٨  |  چوونیەکەکان = سفر (0)!</text>

      <!-- Top-Right Chargaff Table Labels -->
      <text x="566" y="76" text-anchor="middle" fill="#fde047" font-size="11">خشتەی شارگاف (ل 162) + تەڵەی ڤایرۆسی تاک زنجیرە (٢٠٢٥–٢٠٢٦ خ١ پ48)</text>
      <text x="422" y="106" text-anchor="middle" fill="#cbd5e1" font-size="9.5">زیندەوەر</text>
      <text x="512" y="106" text-anchor="middle" fill="#93c5fd" font-size="10">A%</text>
      <text x="584" y="106" text-anchor="middle" fill="#fca5a5" font-size="10">T%</text>
      <text x="656" y="106" text-anchor="middle" fill="#d8b4fe" font-size="10">G%</text>
      <text x="728" y="106" text-anchor="middle" fill="#86efac" font-size="10">C%</text>

      <text x="422" y="134" text-anchor="middle" fill="#e2e8f0" font-size="9.5">مرۆڤ (dsDNA)</text>
      <text x="512" y="134" text-anchor="middle" fill="#e2e8f0" font-size="10">30.9</text>
      <text x="584" y="134" text-anchor="middle" fill="#e2e8f0" font-size="10">29.4</text>
      <text x="656" y="134" text-anchor="middle" fill="#e2e8f0" font-size="10">19.9</text>
      <text x="728" y="134" text-anchor="middle" fill="#e2e8f0" font-size="10">19.8</text>

      <text x="422" y="166" text-anchor="middle" fill="#e2e8f0" font-size="9.5">گەنم (dsDNA)</text>
      <text x="512" y="166" text-anchor="middle" fill="#e2e8f0" font-size="10">27.3</text>
      <text x="584" y="166" text-anchor="middle" fill="#e2e8f0" font-size="10">27.1</text>
      <text x="656" y="166" text-anchor="middle" fill="#e2e8f0" font-size="10">22.7</text>
      <text x="728" y="166" text-anchor="middle" fill="#e2e8f0" font-size="10">22.8</text>

      <text x="422" y="198" text-anchor="middle" fill="#fda4af" font-size="9.5">ڤایرۆس X (ssDNA ★)</text>
      <text x="512" y="198" text-anchor="middle" fill="#fda4af" font-size="10">28%</text>
      <text x="584" y="198" text-anchor="middle" fill="#fda4af" font-size="10">18%</text>
      <text x="656" y="198" text-anchor="middle" fill="#fda4af" font-size="10">24%</text>
      <text x="728" y="198" text-anchor="middle" fill="#fda4af" font-size="10">30%</text>

      <text x="566" y="236" text-anchor="middle" fill="#7dd3fc" font-size="9.5">لە dsDNA: A=T، G=C، (A+G)=(T+C)=50% (ڕێژەی پیورین:پریمیدین = 1:1)</text>
      <text x="566" y="253" text-anchor="middle" fill="#fde047" font-size="9.2">لە گەمیتەخانە (n): بڕی DNA نیوەیە (2.2 ← 1.1 pg)، بەڵام ڕێژەی سەدی ناگۆڕێت!</text>

      <!-- Bottom-Right Semi-Conservative Labels -->
      <text x="566" y="304" text-anchor="middle" fill="#6ee7b7" font-size="10.5">دووهێندبوونی نیوەپارێزراو (ل 163 پ2 &amp; ٢٠٢٤–٢٠٢٥ خ١ پ44)</text>
      <text x="392" y="330" text-anchor="middle" fill="#fde047" font-size="9.5">بنەڕەت (١ گەرد)</text>
      <text x="502" y="330" text-anchor="middle" fill="#7dd3fc" font-size="9.5">دوای ١ جار (٢ گەرد)</text>
      <text x="671" y="330" text-anchor="middle" fill="#6ee7b7" font-size="9.5">دوای ٢ جار (٤ گەرد)</text>
      <text x="470" y="426" text-anchor="middle" fill="#fde047" font-size="9">B</text>
      <text x="486" y="426" text-anchor="middle" fill="#7dd3fc" font-size="9">A</text>
      <text x="518" y="426" text-anchor="middle" fill="#7dd3fc" font-size="9">C</text>
      <text x="534" y="426" text-anchor="middle" fill="#fde047" font-size="9">D</text>

      <text x="566" y="458" text-anchor="middle" fill="#fef08a" font-size="9.8">هەرچەند جارێک دووهێند ببێت: هەمیشە تەنها «٢ زنجیرەی بنەڕەتی (زەرد)» دەمێننەوە!</text>
      <text x="566" y="476" text-anchor="middle" fill="#a7f3d0" font-size="9.2">تەڵەی پ44: زنجیرەی نوێی A تەواوکەری Bـیە ← کەواتە A و D هەمان ڕیزبەندییان هەیە!</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 81, y: 200,
        labelKu: "پەیکەری شەکر – فۆسفاتی (هاوبەشە بەندی بەهێز)",
        labelEn: "Sugar–Phosphate Backbone (Strong Covalent Bonds)",
        desc: "بەندی هاوبەش لە نێوان شەکری ڕایبۆزی کەم ئۆکسجینی نیوکلیۆتایدێک و کۆمەڵەی فۆسفاتی نیوکلیۆتایدی بەدوایداهاتوودایە؛ لە دووهێندبووندا هەڵناوەشێتەوە.",
        wizariNote: "تەڵەی ٢٠٢٤–٢٠٢٥ خ٢ پ46: تفتە نایترۆجینییەکە بە «شەکر»ـەوە دەبەسترێت، نەک بە کۆمەڵەی فۆسفاتی!"
      },
      {
        num: 2, x: 200, y: 125,
        labelKu: "جووتە تفتی تەواوکار و بەندە هایدرۆجینییە لاوازەکان",
        labelEn: "Complementary Base Pairs (A=T 2 H-bonds, G≡C 3 H-bonds)",
        desc: "لە نێوان A و Tدا ٢ بەندی هایدرۆجینی، و لە نێوان G و Cدا ٣ بەندی هایدرۆجینی لاواز (هێڵی خاڵدار) هەن کە هەردوو زنجیرەکە پێکەوە دەلکێنن.",
        wizariNote: "یاسای ژماردنی بەندە هایدرۆجینییەکان = (2 × ژمارەی جووتی A-T) + (3 × ژمارەی جووتی C-G)!"
      },
      {
        num: 3, x: 184, y: 310,
        labelKu: "پانیی یەکسانی لوولپێچ (١ پیورین + ١ پریمیدین)",
        labelEn: "Uniform Helix Width (1 Double-Ring + 1 Single-Ring)",
        desc: "پانیی لوولپێچی هاوجووتی DNA لە هەموو شوێنێکدا هاوشێوەیە چونکە هەر پایەیەک لە یەک پیورینی دوو ئەڵقەیی (A یان G) و یەک پریمیدینی تاک ئەڵقەیی (T یان C) پێکدێت.",
        wizariNote: "لە شێوە 8-6دا تەنها ئەدینین (A) گەردیلەی ئۆکسجینی (O) تێدا نییە!"
      },
      {
        num: 4, x: 184, y: 454,
        labelKu: "٨ نیوکلیۆتایدی جیاواز و ٠ نیوکلیۆتایدی چوونیەک (DNA و RNA)",
        labelEn: "8 Distinct vs 0 Identical Nucleotides Between DNA & RNA",
        desc: "٤ نیوکلیۆتایدی DNA (شەکری ڕایبۆزی کەم ئۆکسجین: A,G,C,T) + ٤ نیوکلیۆتایدی RNA (شەکری ڕایبۆز: A,G,C,U) = ٨ نیوکلیۆتایدی جیاواز، و سفر دانە چوونیەکن!",
        wizariNote: "دووانەی زێڕینی ٢٠٢٤–٢٠٢٥ خ١ پ41 (٨ جیاواز) و ٢٠٢٥–٢٠٢٦ خ١ پ45 (سفر چوونیەک)!"
      },
      {
        num: 5, x: 566, y: 146,
        labelKu: "یاساکانی شارگاف (خشتەی ل 162 — مرۆڤ و گەنم)",
        labelEn: "Chargaff's Rules in Double-Stranded DNA (%A=%T, %G=%C)",
        desc: "لە لوولپێچی هاوجووتی DNAـی هەموو زیندەوەراندا %A = %T و %G = %C، و ڕێژەی پیورین بۆ پریمیدین نزیکەی 1:1 (50%:50%)ـە.",
        wizariNote: "کورتەڕێی شارگاف: ئەگەر T = 20% بێت ← G = 50% − 20% = 30%! لە گەمیتەخانەدا بڕی DNA نیوەیە بەڵام ڕێژەی سەدی ناگۆڕێت."
      },
      {
        num: 6, x: 566, y: 194,
        labelKu: "تەڵەی ڤایرۆس X: DNAـی تاک زنجیرە (ssDNA)",
        labelEn: "Single-Stranded DNA Virus Trap (25-26 X1 Q48)",
        desc: "کاتێک لە خشتەدا تفتی ثایمین (T) هەبێت (واتە DNAـیە نەک RNA) بەڵام A ≠ T و G ≠ C (وەک 28% vs 18%)، ئەوە نیشانەیە ناووکە ترشەکە DNAـی تاک زنجیرەیە!",
        wizariNote: "لە ٢٠٢٥–٢٠٢٦ خ١ پ48 ڕاستەوخۆ خشتەی مرۆڤ و گەنم و ڤایرۆس X هاتەوە!"
      },
      {
        num: 7, x: 502, y: 378,
        labelKu: "تەڵەی یەکسانیی زنجیرەکان لە دووهێندبووندا (A و D هاوشێوەن!)",
        labelEn: "Strand Identity & Complementarity Trap (24-25 X1 Q44)",
        desc: "ئەگەر B و D دوو زنجیرە تەواوکەرە بنەڕەتییەکە بن، ئەوا زنجیرە نوێیەکەی سەر B (واتە A) تەواوکەری Bـیە ← کەواتە A هەمان ڕیزبەندیی تفتەکانی زنجیرەی Dـی هەیە!",
        wizariNote: "بە هەمان شێوە C و B هاوشێوەن، و %پریمیدین لە B یەکسانە بە %پیورین لە D (٢٠٢٤–٢٠٢٥ خ٢ پ41)!"
      },
      {
        num: 8, x: 671, y: 378,
        labelKu: "دووهێندبوونی نیوەپارێزراو پاش ٢ یان ٣ نەوە (ل 163 پ2)",
        labelEn: "Semi-Conservative Replication Tracker (Always 2 Original Strands)",
        desc: "پاش ٢ دووهێندبوون (١ ← ٢ ← ٤ گەردی DNA) یان ٣ دووهێندبوون (٨ گەرد)، هەمیشە تەنها ٢ زنجیرە بنەڕەتییەکە لە ناو ٢ گەردی DNAـدا دەپارێزرێن!",
        wizariNote: "پرسیاری ٢ـی بیرکردنەوەی ڕەخنەگرانە ل 163: لە ٤ گەردەکەدا تەنها ٢ زنجیرەی بنەڕەتی لە ناو ٢ گەردی DNAـدا هەن."
      }
    ]
  },

  // =======================================================================
  // 14. diag-8-7 — Official 64-Codon mRNA Chart (Table 8-1) & Central Dogma (Fig 8-11)
  // =======================================================================
  {
    id: "diag-8-7",
    chapter: 8,
    figRef: "خشتەی 8-1 & شێوە 8-11 (ل 154، 157، 160)",
    title: "خشتەی فەرمیی ٦٤ کۆدۆنەکەی mRNA (خشتەی 8-1) و بەراوردی ناووک ڕاستەقینە vs سەرەتایی",
    subtitle: "Official 64-Codon mRNA Genetic Code Chart (Kurdish Standard), Fig 8-11 Central Dogma & Wizari Converter",
    priority: "P0",
    testedIn: "٢٠٢٣–٢٠٢٤ خ١ (پ48)، ٢٠٢٤–٢٠٢٥ خ١ (پ50) و خ٢ (پ48)، ٢٠٢٥–٢٠٢٦ خ٢ (پ47، پ48)",
    examTip: "گەورەترین کلیل بۆ ١٦ نمرەی بەندی ٨: (١) کۆی کۆدۆنەکان = ٦٤: ٦١ کۆدۆن (٦١ دژەکۆدۆن لە tRNA، ٢٠ جۆر ترشی ئەمینی) + ٣ وەستانە کۆدۆن (UAA, UAG, UGA — هیچ tRNAـیەکیان نییە!). (٢) تەنها ٢ ترش یەک کۆدۆنیان هەیە: مثیۆنین (AUG — دەستپێک) و تریبتۆفان (UGG)! (٣) تەڵە سێ-چینەکە: هەمیشە بپشکنە ئایا DNAـەکە «قاڵبە» یان «تەواوکەری قاڵب»، و ئایا خشتەکە «کۆدۆنی mRNA»ـیە یان «دژەکۆدۆنی tRNA»! (٤) لە ناووک سەرەتاییدا وەرگێڕان پێش کۆتایی لەبەرگرتنەوە دەستپێدەکات!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
      <linearGradient id="de87-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#111b33"/>
        <stop offset="100%" stop-color="#091020"/>
      </linearGradient>
      <radialGradient id="de87-nuc" cx="42%" cy="38%" r="60%">
        <stop offset="0%" stop-color="#6d28d9" stop-opacity="0.82"/>
        <stop offset="100%" stop-color="#2e1065" stop-opacity="0.95"/>
      </radialGradient>
      <marker id="de87-arrGold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#fde047"/>
      </marker>
      <marker id="de87-arrCyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1 L9,5 L1,9 Z" fill="#38bdf8"/>
      </marker>
    </defs>

    <!-- Main Container -->
    <rect x="12" y="12" width="776" height="496" rx="16" fill="url(#de87-bg)" stroke="#38bdf8" stroke-opacity="0.48" stroke-width="1.5"/>
    <rect x="12" y="12" width="776" height="32" rx="16" fill="#1e1b4b" opacity="0.82"/>
    <rect x="12" y="28" width="776" height="16" fill="#1e1b4b" opacity="0.82"/>

    <!-- ==================== TOP SECTION: 4×4 OFFICIAL 64-CODON mRNA MATRIX (y: 52..330) ==================== -->
    <!-- Matrix Geometry: 4 First-Base Rows (U, C, A, G) × 4 Second-Base Cols (U, C, A, G) -->
    <!-- Cols x: 52, 232, 412, 592 (width 176 each); Rows y: 74, 138, 202, 266 (height 60 each) -->
    <!-- Header Bar for Second Base -->
    <g fill="#0c2440" stroke="#38bdf8" stroke-width="1">
      <rect x="52" y="50" width="176" height="20" rx="5"/><rect x="232" y="50" width="176" height="20" rx="5"/>
      <rect x="412" y="50" width="176" height="20" rx="5"/><rect x="592" y="50" width="176" height="20" rx="5"/>
    </g>
    <!-- Left Column Badges for First Base (U, C, A, G) -->
    <g fill="#2e1065" stroke="#c084fc" stroke-width="1.1">
      <rect x="22" y="74" width="24" height="60" rx="5"/><rect x="22" y="138" width="24" height="60" rx="5"/>
      <rect x="22" y="202" width="24" height="60" rx="5"/><rect x="22" y="266" width="24" height="60" rx="5"/>
    </g>

    <!-- 16 Codon Blocks (4x4) with Special Highlights for AUG Start (Green), 3 Stops (Crimson), UGG Trp (Gold) -->
    <g stroke-width="1.1">
      <!-- Row 1 (U): UU, UC, UA (contains UAA/UAG Stop!), UG (contains UGA Stop + UGG Trp!) -->
      <rect x="52" y="74" width="176" height="60" rx="7" fill="#0f1c34" stroke="#334155"/>
      <rect x="232" y="74" width="176" height="60" rx="7" fill="#0f1c34" stroke="#334155"/>
      <rect x="412" y="74" width="176" height="60" rx="7" fill="#1e1328" stroke="#f43f5e"/>
      <rect x="416" y="105" width="168" height="26" rx="4" fill="#881337" opacity="0.65"/>
      <rect x="592" y="74" width="176" height="60" rx="7" fill="#1e1726" stroke="#f59e0b"/>
      <rect x="596" y="104" width="168" height="13" rx="3" fill="#881337" opacity="0.72"/>
      <rect x="596" y="119" width="168" height="13" rx="3" fill="#78350f" opacity="0.8"/>

      <!-- Row 2 (C): CU, CC, CA, CG -->
      <rect x="52" y="138" width="176" height="60" rx="7" fill="#0f1c34" stroke="#334155"/>
      <rect x="232" y="138" width="176" height="60" rx="7" fill="#0f1c34" stroke="#334155"/>
      <rect x="412" y="138" width="176" height="60" rx="7" fill="#0f1c34" stroke="#334155"/>
      <rect x="592" y="138" width="176" height="60" rx="7" fill="#0f1c34" stroke="#334155"/>

      <!-- Row 3 (A): AU (contains AUG Start/Met!), AC, AA, AG -->
      <rect x="52" y="202" width="176" height="60" rx="7" fill="#0c2424" stroke="#10b981"/>
      <rect x="56" y="242" width="168" height="17" rx="4" fill="#065f46" stroke="#34d399" stroke-width="1"/>
      <rect x="232" y="202" width="176" height="60" rx="7" fill="#0f1c34" stroke="#334155"/>
      <rect x="412" y="202" width="176" height="60" rx="7" fill="#0f1c34" stroke="#334155"/>
      <rect x="592" y="202" width="176" height="60" rx="7" fill="#0f1c34" stroke="#334155"/>

      <!-- Row 4 (G): GU, GC (GCU=Alanine textbook universal example!), GA, GG -->
      <rect x="52" y="266" width="176" height="60" rx="7" fill="#0f1c34" stroke="#334155"/>
      <rect x="232" y="266" width="176" height="60" rx="7" fill="#0e2238" stroke="#38bdf8"/>
      <rect x="412" y="266" width="176" height="60" rx="7" fill="#0f1c34" stroke="#334155"/>
      <rect x="592" y="266" width="176" height="60" rx="7" fill="#0f1c34" stroke="#334155"/>
    </g>

    <!-- ==================== BOTTOM-LEFT: FIG 8-11 EUKARYOTIC vs PROKARYOTIC CENTRAL DOGMA (y: 338..498) ==================== -->
    <rect x="22" y="338" width="388" height="158" rx="12" fill="#0d172c" stroke="#a855f7" stroke-width="1.4"/>
    <!-- Left Cell: Eukaryote (Nuclear Envelope Separates Transcription & Translation!) -->
    <rect x="32" y="366" width="180" height="120" rx="18" fill="#131c36" stroke="#c084fc" stroke-width="1.4"/>
    <ellipse cx="90" cy="426" rx="46" ry="42" fill="url(#de87-nuc)" stroke="#d8b4fe" stroke-width="2" stroke-dasharray="14,5"/>
    <!-- DNA -> mRNA exiting nuclear pore -> Ribosome -->
    <path d="M68,424 Q90,408 110,424" fill="none" stroke="#38bdf8" stroke-width="2.6"/>
    <path d="M114,426 L154,426" stroke="#fde047" stroke-width="2.4" marker-end="url(#de87-arrGold)"/>
    <ellipse cx="176" cy="426" rx="18" ry="13" fill="#fb923c" stroke="#fed7aa" stroke-width="1.3"/>

    <!-- Right Cell: Prokaryote (NO Nuclear Envelope -> Coupled Transcription + Translation!) -->
    <rect x="220" y="366" width="180" height="120" rx="28" fill="#0b232a" stroke="#34d399" stroke-width="1.4"/>
    <!-- Cytoplasmic DNA Loop + Simultaneous Ribosomes Translating Nascent mRNA! -->
    <ellipse cx="272" cy="424" rx="34" ry="26" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="5,2"/>
    <path d="M294,424 L366,424" stroke="#fde047" stroke-width="2.6"/>
    <circle cx="322" cy="424" r="10" fill="#fb923c" stroke="#fed7aa" stroke-width="1.2"/>
    <circle cx="352" cy="424" r="10" fill="#fb923c" stroke="#fed7aa" stroke-width="1.2"/>

    <!-- ==================== BOTTOM-RIGHT: WIZARI TRIPLE-TRAP SEQUENCE CONVERTER (y: 338..498) ==================== -->
    <rect x="422" y="338" width="354" height="158" rx="12" fill="#16142e" stroke="#fbbf24" stroke-width="1.5"/>
    <!-- 4 Sequence Alignment Strips (Coding DNA / Template DNA -> mRNA Codon -> tRNA Anticodon -> Amino Acids) -->
    <rect x="434" y="366" width="330" height="24" rx="5" fill="#1e293b" stroke="#94a3b8" stroke-width="1"/>
    <rect x="434" y="395" width="330" height="24" rx="5" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.2"/>
    <rect x="434" y="424" width="330" height="24" rx="5" fill="#064e3b" stroke="#34d399" stroke-width="1.2"/>
    <rect x="434" y="453" width="330" height="24" rx="5" fill="#451a03" stroke="#fbbf24" stroke-width="1.2"/>

    <!-- Static Labels Layer -->
    <g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700">
      <text x="400" y="33" text-anchor="middle" fill="#e0e7ff" font-size="11.8">خشتەی 8-1: ٦٤ کۆدۆنی mRNA (٢٠ ترش + ٣ وەستان) و بەراوردی ناووک ڕاستەقینە vs سەرەتایی</text>

      <!-- Second Base Headers -->
      <text x="140" y="64" text-anchor="middle" fill="#7dd3fc" font-size="10.5">تفتی دووەم: U</text>
      <text x="320" y="64" text-anchor="middle" fill="#7dd3fc" font-size="10.5">تفتی دووەم: C</text>
      <text x="500" y="64" text-anchor="middle" fill="#7dd3fc" font-size="10.5">تفتی دووەم: A</text>
      <text x="680" y="64" text-anchor="middle" fill="#7dd3fc" font-size="10.5">تفتی دووەم: G</text>
      <!-- First Base Column -->
      <text x="34" y="109" text-anchor="middle" fill="#f3e8ff" font-size="12">U</text>
      <text x="34" y="173" text-anchor="middle" fill="#f3e8ff" font-size="12">C</text>
      <text x="34" y="237" text-anchor="middle" fill="#f3e8ff" font-size="12">A</text>
      <text x="34" y="301" text-anchor="middle" fill="#f3e8ff" font-size="12">G</text>

      <!-- ROW U (y: 88, 102, 116, 129) -->
      <g font-size="8.6">
        <!-- UU -->
        <text x="140" y="96" text-anchor="middle" fill="#e2e8f0">UUU, UUC : فنیل ئەلانین</text>
        <text x="140" y="118" text-anchor="middle" fill="#bae6fd">UUA, UUG : لیوسین</text>
        <!-- UC -->
        <text x="320" y="107" text-anchor="middle" fill="#e2e8f0">UCU, UCC, UCA, UCG : سیرین</text>
        <!-- UA -->
        <text x="500" y="95" text-anchor="middle" fill="#e2e8f0">UAU, UAC : تایرۆسین</text>
        <text x="500" y="116" text-anchor="middle" fill="#ffe4e6">UAA : وەستان (Stop) ✕</text>
        <text x="500" y="128" text-anchor="middle" fill="#ffe4e6">UAG : وەستان (Stop) ✕</text>
        <!-- UG -->
        <text x="680" y="95" text-anchor="middle" fill="#e2e8f0">UGU, UGC : سستین</text>
        <text x="680" y="114" text-anchor="middle" fill="#ffe4e6">UGA : وەستان (Stop) ✕</text>
        <text x="680" y="129" text-anchor="middle" fill="#fde047">UGG : تریبتۆفان (١ کۆدۆن! ★)</text>

        <!-- ROW C -->
        <text x="140" y="171" text-anchor="middle" fill="#bae6fd">CUU, CUC, CUA, CUG : لیوسین</text>
        <text x="320" y="171" text-anchor="middle" fill="#e2e8f0">CCU, CCC, CCA, CCG : پرۆلین</text>
        <text x="500" y="160" text-anchor="middle" fill="#e2e8f0">CAU, CAC : هیستیدین</text>
        <text x="500" y="182" text-anchor="middle" fill="#bae6fd">CAA, CAG : گلۆتامین</text>
        <text x="680" y="171" text-anchor="middle" fill="#e2e8f0">CGU, CGC, CGA, CGG : ئەرگنین</text>

        <!-- ROW A -->
        <text x="140" y="224" text-anchor="middle" fill="#e2e8f0">AUU, AUC, AUA : ئایزۆلیسین</text>
        <text x="140" y="254" text-anchor="middle" fill="#a7f3d0">AUG : مثیۆنین (دەستپێک! ١ کۆدۆن ★)</text>
        <text x="320" y="235" text-anchor="middle" fill="#e2e8f0">ACU, ACC, ACA, ACG : سریۆنین</text>
        <text x="500" y="224" text-anchor="middle" fill="#e2e8f0">AAU, AAC : ئەسپەرجین</text>
        <text x="500" y="246" text-anchor="middle" fill="#bae6fd">AAA, AAG : لایسین</text>
        <text x="680" y="224" text-anchor="middle" fill="#e2e8f0">AGU, AGC : سیرین</text>
        <text x="680" y="246" text-anchor="middle" fill="#bae6fd">AGA, AGG : ئەرگنین</text>

        <!-- ROW G -->
        <text x="140" y="299" text-anchor="middle" fill="#e2e8f0">GUU, GUC, GUA, GUG : ڤالین</text>
        <text x="320" y="292" text-anchor="middle" fill="#7dd3fc">GCU, GCC, GCA, GCG : ئەلانین</text>
        <text x="320" y="311" text-anchor="middle" fill="#bae6fd">(GCU گەردوونییە لە زۆربەی زیندەوەران)</text>
        <text x="500" y="288" text-anchor="middle" fill="#e2e8f0">GAU, GAC : ترشی ئەسپارتیک</text>
        <text x="500" y="310" text-anchor="middle" fill="#bae6fd">GAA, GAG : ترشی گلۆتامیک</text>
        <text x="680" y="299" text-anchor="middle" fill="#e2e8f0">GGU, GGC, GGA, GGG : گلایسین</text>
      </g>

      <!-- Bottom-Left Central Dogma Labels (Fig 8-11 & p. 160) -->
      <text x="216" y="357" text-anchor="middle" fill="#e9d5ff" font-size="10.2">شێوە 8-11: ناووک ڕاستەقینە (جیاکراو) vs ناووک سەرەتایی (هاوکات!)</text>
      <text x="122" y="382" text-anchor="middle" fill="#d8b4fe" font-size="9.5">ناووک ڕاستەقینە (ناووکە بەرگ)</text>
      <text x="90" y="454" text-anchor="middle" fill="#f3e8ff" font-size="8.5">ناووک (لەبەرگرتنەوە)</text>
      <text x="176" y="456" text-anchor="middle" fill="#fed7aa" font-size="8.5">وەرگێڕان</text>
      <text x="122" y="478" text-anchor="middle" fill="#cbd5e1" font-size="8.4">وەرگێڕان تەنها دوای کۆتایی لەبەرگرتنەوە!</text>

      <text x="310" y="382" text-anchor="middle" fill="#6ee7b7" font-size="9.5">ناووک سەرەتایی (بێ ناووکە بەرگ)</text>
      <text x="310" y="460" text-anchor="middle" fill="#fde047" font-size="8.6">لە سایتۆپلازمدا هاوکاتن!</text>
      <text x="310" y="478" text-anchor="middle" fill="#a7f3d0" font-size="8.4">وەرگێڕان پێش کۆتایی لەبەرگرتنەوە دەستپێدەکات!</text>

      <!-- Bottom-Right Converter Strip Labels (p. 163 Q1) -->
      <text x="599" y="357" text-anchor="middle" fill="#fde047" font-size="10.2">کورتەڕێی گۆڕینی تفتەکان (ل 163 پ1 • تەڵەی قاڵب vs تەواوکەر!)</text>
      <text x="599" y="382" text-anchor="middle" fill="#cbd5e1" font-size="9.2">تەواوکەری قاڵب (DNA): ATG - CCA - GAG - TCG  (= mRNA بە T→U!)</text>
      <text x="599" y="411" text-anchor="middle" fill="#bfdbfe" font-size="9.2">زنجیرەی قاڵب (DNA): TAC - GGT - CTC - AGC  (= tRNA بە T→U!)</text>
      <text x="599" y="440" text-anchor="middle" fill="#a7f3d0" font-size="9.2">کۆدۆن (mRNA): AUG - CCA - GAG - UCG  (خشتەی 8-1 بۆ mRNAـیە!)</text>
      <text x="599" y="469" text-anchor="middle" fill="#fef08a" font-size="9.2">دژەکۆدۆن (tRNA): UAC - GGU - CUC - AGC ← مثیۆنین-پرۆلین-گلۆتامیک-سیرین</text>
      <text x="599" y="490" text-anchor="middle" fill="#fda4af" font-size="8.8">ئاگاداربە: 61 کۆدۆن/دژەکۆدۆن • 3 وەستان (0 tRNA) • پێپتیدە بەند = N − 1!</text>
    </g>`,
    hotspots: [
      {
        num: 1, x: 140, y: 250,
        labelKu: "کۆدۆنی دەستپێک AUG (مثیۆنین — دوو فرمان!)",
        labelEn: "Start Codon AUG (Methionine — Dual Role, 1 Codon Only)",
        desc: "کۆدۆنی AUG دوو فرمانی هەیە: (١) شوێنی دەستپێکی وەرگێڕان دیاری دەکات، (٢) ترشی ئەمینیی مثیۆنین دیاری دەکات. دژەکۆدۆنەکەی لە tRNAدا UACـە.",
        wizariNote: "کۆدۆنەکانی پێش AUG ناخوێنرێنەوە! یەکەم ترشی ئەمینی نزیکەی هەمیشە مثیۆنینە بەڵام لەوانەیە دواتر لاببرێت."
      },
      {
        num: 2, x: 500, y: 120,
        labelKu: "سێ وەستانە کۆدۆنەکە: UAA، UAG، UGA (٠ tRNA!)",
        labelEn: "Three Stop Codons (UAA, UAG, UGA — Zero tRNAs)",
        desc: "سێ وەستانە کۆدۆن هەن لە mRNAدا (لە DNA قاڵبدا ATT, ATC, ACT) کە هیچ ترشێکی ئەمینی دیاری ناکەن و هیچ tRNAـیەک دژەکۆدۆنی تەواوکەریان بۆ هەڵناگرێت!",
        wizariNote: "تەڵەی زۆر بەهێز: ئەگەر UAA لەسەر mRNA بێت وەستانە کۆدۆنە، بەڵام ئەگەر لەسەر «tRNA» بێت (دژەکۆدۆن) ئەوا بەرامبەر AUUـیە و ئایزۆلیسین هەڵدەگرێت!"
      },
      {
        num: 3, x: 680, y: 125,
        labelKu: "دوو ترشە ئەمینییە تاقانەکان: مثیۆنین (AUG) و تریبتۆفان (UGG)",
        labelEn: "Only Two Single-Codon Amino Acids (Met & Trp)",
        desc: "لە هەموو خشتەی 8-1دا تەنها ٢ ترشی ئەمینی (مثیۆنین AUG و تریبتۆفان UGG) هەریەکەیان تەنها ١ کۆدۆنیان هەیە؛ ئەوانی تر ٢ تا ٦ کۆدۆنیان هەیە!",
        wizariNote: "یاسای بێ لێڵی: ترشێکی ئەمینی دەکرێت زیاد لە کۆدۆنێکی هەبێت، بەڵام یەک کۆدۆن هەرگیز لە ١ ترشی ئەمینی زیاتر دیاری ناکات!"
      },
      {
        num: 4, x: 320, y: 298,
        labelKu: "گەردوونییەتی بۆماوە پەڕلە (نموونەی GCU ← ئەلانین)",
        labelEn: "Universal Genetic Code (GCU → Alanine)",
        desc: "وەرگێڕانی کۆدۆنەکان بە هەمان شێوە ڕوودەدات لە زۆربەی زیندەوەراندا (نموونەی کتێب ل 157: GCU هەمیشە ترشی ئەمینیی ئەلانین دیاری دەکات).",
        wizariNote: "کۆی کۆدۆنەکان = 64؛ کۆدۆنە دیاریکەرەکانی ترشی ئەمینی = 61 (= 61 دژەکۆدۆن لە tRNA)؛ جۆرەکانی ترشی ئەمینی = 20."
      },
      {
        num: 5, x: 112, y: 426,
        labelKu: "شێوە 8-11: خانەی ناووک ڕاستەقینە (جیاکردنەوە بە ناووکە بەرگ)",
        labelEn: "Fig 8-11: Eukaryotic Central Dogma (Separated by Nuclear Envelope)",
        desc: "لە خانە ناووک ڕاستەقینەکاندا لەبەرگرتنەوە لە ناووکدا ڕوودەدات و mRNA لە ناووکە کونەوە دەردەچێتە سایتۆسۆڵ — وەرگێڕان هەرگیز دەستپێناکات تا لەبەرگرتنەوە تەواو نەبێت!",
        wizariNote: "پرسیاری ٢٠٢٤–٢٠٢٥ خ٢ پ42: لەبەر بوونی ناووکە بەرگ، لەبەرگرتنەوە و وەرگێڕان لە ناووک ڕاستەقینەدا جیاوازن لە شوێن و کاتدا."
      },
      {
        num: 6, x: 312, y: 426,
        labelKu: "خانەی ناووک سەرەتایی: هاوکاتیی لەبەرگرتنەوە و وەرگێڕان",
        labelEn: "Prokaryotic Cell: Coupled Transcription & Translation (p. 160)",
        desc: "خانە ناووک سەرەتایییەکان ناووکە بەرگیان نییە DNA لە ڕایبۆسۆمی سایتۆسۆڵ جیابکاتەوە؛ بۆیە mRNA لە سایتۆپلازم دروستدەبێت و وەرگێڕان دەکرێت پێش کۆتایی لەبەرگرتنەوە دەستپێبکات!",
        wizariNote: "وزاری ٢٠٢٢ خ٢: mRNA لە هەموو خانەیەکدا لە ناووک دروست نابێت (لە ناووک سەرەتاییدا لە ناوچەی سایتۆپلازمە کە DNAـی تێدایە)!"
      },
      {
        num: 7, x: 599, y: 408,
        labelKu: "کورتەڕێی قاڵب vs تەواوکەری قاڵب و دژەکۆدۆن (ل 163 پ1)",
        labelEn: "Wizari Shortcut: Coding Strand = mRNA(T→U) & Template = tRNA(T→U)",
        desc: "زنجیرەی mRNA هەمان تفتەکانی تەواوکەری قاڵبە (تەنها T←U)؛ و دژەکۆدۆنی tRNA هەمان تفتەکانی زنجیرەی قاڵبی DNAـیە (تەنها T←U)!",
        wizariNote: "تەڵەی ٢٠٢٤–٢٠٢٥ خ١ پ50 و ٢٠٢٥–٢٠٢٦ خ٢ پ47/48: پێش هەڵبژاردنی ترش، سەیری سەردێڕی خشتەکە (کۆدۆن vs دژەکۆدۆن) و ئاراستەی تیرەکە بکە!"
      },
      {
        num: 8, x: 599, y: 468,
        labelKu: "یاساکانی ژمارەی ترش، پێپتیدە بەند و «جۆری جیاواز»",
        labelEn: "Polypeptide Math (Peptide Bonds = N−1; Distinct AA Types Trap)",
        desc: "بۆ زنجیرەیەکی N ترشی ئەمینی: ژمارەی پێپتیدە بەند = N−1؛ نیوکلیۆتایدەکانی mRNA (لەگەڵ وەستان) = 3×(N+1)؛ نیوکلیۆتایدەکانی هەردوو زنجیرەی DNA = دوو ئەوەندەی mRNA!",
        wizariNote: "تەڵەی ٢٠٢٥–٢٠٢٦ خ٢ پ47: ئەگەر پرسی «چەند جۆر ترشی ئەمینی» دروست دەبێت، ترشە دووبارەبووەکان تەنها یەک جار بژمێرە!"
      }
    ]
  }
);
