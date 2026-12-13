/* ============================================================================
   Bio12 Master Platform v2.0 — Extra Standalone HD Scientific SVG Diagrams
   Chapters 1–4 (23 Dedicated Anatomical, Micrograph & Graph Plates, 800×520)
   Kurdistan Region Grade 12 Scientific Biology (Chapters 1–8 Official Syllabus)
   Classic browser script (file:// compatible, zero ES modules, zero external URLs)
   ============================================================================ */

window.BIO12 = window.BIO12 || {};
window.BIO12.diagrams = window.BIO12.diagrams || [];

window.BIO12.diagrams.push(
  /* ==========================================================================
     DIAGRAM 1-5: Compact Bone 3D Osteon Cutaway & 380× Haversian Micrograph
     Figure: شێوە ١-٥ (أ، ب) — Compact Bone Internal Structure & LM (×380)
     ========================================================================== */
  {
    id: "diag-1-5",
    chapter: 1,
    figRef: "شێوە ١-٥ (أ، ب)",
    title: "پێکهاتەی ئێسکی پتەو و وردبینە وێنەی جۆگەی هاڤەرس (×380)",
    subtitle: "Compact Bone 3D Osteon Cutaway & 380× Haversian Canal Light Micrograph",
    priority: "P0",
    testedIn: "٢٠٢٠ خ٢، ٢٠٢٣ خ٢، ٢٠٢٥–٢٠٢٦ خ١ (وردبینە وێنە)",
    examTip: "وردبینە وێنەی (×380) جۆگەیەکی هاڤەرسە لە ناوەڕاستدا و دەورەدراوە بە پەڕە هاوچەقەکانی ئێسکی پتەو و ئێسکە خانەکان! هەردوو بەرگە ئێسک و جۆگەی هاڤەرس لوولەی خوێن و دەماریان تێدایە، بەڵام هیچکامێکیان ئێسکەخانەیان تێدا نییە (ئێسکەخانە لە کەلێنی نێوان پەڕەکانە)!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de15-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#14233d"/>
  </linearGradient>
  <linearGradient id="de15-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <linearGradient id="de15-bone-top" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#fef3c7"/>
    <stop offset="55%" stop-color="#e7cfa0"/>
    <stop offset="100%" stop-color="#b89866"/>
  </linearGradient>
  <linearGradient id="de15-bone-side" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#d4b483"/>
    <stop offset="50%" stop-color="#b6915c"/>
    <stop offset="100%" stop-color="#8a683a"/>
  </linearGradient>
  <linearGradient id="de15-periosteum" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#f8fafc"/>
    <stop offset="55%" stop-color="#cbd5e1"/>
    <stop offset="100%" stop-color="#94a3b8"/>
  </linearGradient>
  <linearGradient id="de15-spongy" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#9f1239"/>
    <stop offset="55%" stop-color="#881337"/>
    <stop offset="100%" stop-color="#4c0519"/>
  </linearGradient>
  <radialGradient id="de15-lm-bg" cx="50%" cy="50%" r="54%">
    <stop offset="0%" stop-color="#fde68a"/>
    <stop offset="38%" stop-color="#d9a857"/>
    <stop offset="72%" stop-color="#a87634"/>
    <stop offset="100%" stop-color="#5c3d15"/>
  </radialGradient>
  <radialGradient id="de15-canal-dark" cx="45%" cy="45%" r="55%">
    <stop offset="0%" stop-color="#1e1b18"/>
    <stop offset="75%" stop-color="#0f0d0b"/>
    <stop offset="100%" stop-color="#44331f"/>
  </radialGradient>
  <linearGradient id="de15-artery" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#ef4444"/>
    <stop offset="50%" stop-color="#fca5a5"/>
    <stop offset="100%" stop-color="#b91c1c"/>
  </linearGradient>
  <linearGradient id="de15-vein" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#2563eb"/>
    <stop offset="50%" stop-color="#93c5fd"/>
    <stop offset="100%" stop-color="#1e3a8a"/>
  </linearGradient>
  <filter id="de15-glow" x="-15%" y="-15%" width="130%" height="130%">
    <feGaussianBlur stdDeviation="3.5" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>

<!-- Outer Plate -->
<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de15-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- LEFT PANEL: 3D Compact Bone Wedge Cutaway (شێوە ١-٥ أ) -->
<g id="de15-wedge-panel">
  <rect x="18" y="50" width="424" height="450" rx="14" fill="url(#de15-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="18" y="50" width="424" height="4" rx="2" fill="#f59e0b"/>

  <!-- Inner Spongy Bone Backdrop on Right Wall of Wedge -->
  <path d="M312 162 L416 142 L416 426 L312 454 Z" fill="url(#de15-spongy)" stroke="#fbbf24" stroke-width="1.4"/>
  <!-- Spongy Trabeculae Porous Lattice -->
  <g fill="none" stroke="#f3d5a5" stroke-width="5" stroke-linecap="round" opacity="0.88">
    <path d="M320 184 Q358 172 408 188"/>
    <path d="M322 228 Q364 248 408 220"/>
    <path d="M322 284 Q366 266 408 292"/>
    <path d="M320 338 Q362 360 408 334"/>
    <path d="M320 392 Q364 378 408 402"/>
    <path d="M342 162 Q334 252 350 342 Q358 394 342 440"/>
    <path d="M382 152 Q396 244 374 338 Q366 388 386 432"/>
  </g>
  <g fill="#4c0519" opacity="0.72">
    <ellipse cx="364" cy="204" rx="13" ry="9"/><ellipse cx="336" cy="256" rx="10" ry="12"/>
    <ellipse cx="390" cy="260" rx="11" ry="11"/><ellipse cx="362" cy="312" rx="14" ry="10"/>
    <ellipse cx="338" cy="366" rx="11" ry="12"/><ellipse cx="388" cy="368" rx="12" ry="10"/>
    <ellipse cx="364" cy="416" rx="13" ry="8"/>
  </g>

  <!-- Main Compact Bone Block (Front & Top Cut Faces) -->
  <path d="M98 184 L312 162 L312 454 L98 426 Z" fill="url(#de15-bone-side)" stroke="#fef3c7" stroke-width="1.5"/>
  <path d="M98 184 L204 128 L416 142 L312 162 Z" fill="url(#de15-bone-top)" stroke="#fef3c7" stroke-width="1.5"/>

  <!-- Peeling Periosteum Membrane on Outer Left Side -->
  <path d="M98 184 L62 198 C44 258 42 356 62 418 L98 426 Z" fill="url(#de15-periosteum)" stroke="#e2e8f0" stroke-width="1.6"/>
  <path d="M98 184 C78 194 64 216 54 240 L34 230 C44 198 66 178 96 174 Z" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
  <!-- Sharpey's fibers & blood vessels entering from periosteum -->
  <g stroke="#e2e8f0" stroke-width="1.3" opacity="0.75">
    <line x1="76" y1="226" x2="104" y2="232"/><line x1="72" y1="274" x2="104" y2="278"/>
    <line x1="72" y1="334" x2="104" y2="336"/><line x1="78" y1="386" x2="104" y2="384"/>
  </g>

  <!-- Telescoped Elevated Osteon Cylinder (Center Hero) -->
  <g id="de15-osteon-tower">
    <!-- Outer lamella cylinder -->
    <path d="M180 144 L180 282 A44 16 0 0 0 268 282 L268 144 Z" fill="url(#de15-bone-side)" stroke="#fde68a" stroke-width="1.4"/>
    <ellipse cx="224" cy="144" rx="44" ry="16" fill="url(#de15-bone-top)" stroke="#fef3c7" stroke-width="1.4"/>
    <!-- Middle stepped lamella -->
    <path d="M194 118 L194 144 A30 11 0 0 0 254 144 L254 118 Z" fill="#d9bb88" stroke="#fef3c7" stroke-width="1.3"/>
    <ellipse cx="224" cy="118" rx="30" ry="11" fill="#f7e3b5" stroke="#fef3c7" stroke-width="1.3"/>
    <!-- Inner stepped lamella -->
    <path d="M208 94 L208 118 A16 6.5 0 0 0 240 118 L240 94 Z" fill="#c7a268" stroke="#fef3c7" stroke-width="1.2"/>
    <ellipse cx="224" cy="94" rx="16" ry="6.5" fill="#fef3c7" stroke="#b45309" stroke-width="1.1"/>
    <!-- Central Haversian Canal opening -->
    <ellipse cx="224" cy="94" rx="7" ry="3.2" fill="#1e293b"/>

    <!-- Concentric Lamellae Rings on Top Face -->
    <ellipse cx="224" cy="144" rx="36" ry="13" fill="none" stroke="#92400e" stroke-width="0.9" stroke-dasharray="3,2"/>
    <ellipse cx="224" cy="118" rx="22" ry="8" fill="none" stroke="#92400e" stroke-width="0.9" stroke-dasharray="3,2"/>
    <!-- Osteocytes embedded between lamellae -->
    <g fill="#451a03" stroke="#fef3c7" stroke-width="0.5">
      <ellipse cx="192" cy="142" rx="4" ry="2"/><ellipse cx="256" cy="143" rx="4" ry="2"/>
      <ellipse cx="204" cy="119" rx="3.5" ry="1.8"/><ellipse cx="244" cy="119" rx="3.5" ry="1.8"/>
      <ellipse cx="192" cy="212" rx="4.5" ry="2.2"/><ellipse cx="252" cy="236" rx="4.5" ry="2.2"/>
      <ellipse cx="196" cy="264" rx="4.5" ry="2.2"/>
    </g>
  </g>

  <!-- Adjacent Osteon Cross-Sections on Top Cut Surface -->
  <g stroke="#78350f" stroke-width="1">
    <ellipse cx="148" cy="168" rx="28" ry="10.5" fill="#e8cfa2"/>
    <ellipse cx="148" cy="168" rx="19" ry="7" fill="none" stroke-dasharray="2,2"/>
    <ellipse cx="148" cy="168" rx="10" ry="3.8" fill="none"/>
    <ellipse cx="148" cy="168" rx="4.5" ry="2" fill="#1e293b"/>

    <ellipse cx="298" cy="150" rx="24" ry="9" fill="#e8cfa2"/>
    <ellipse cx="298" cy="150" rx="15" ry="5.5" fill="none" stroke-dasharray="2,2"/>
    <ellipse cx="298" cy="150" rx="4" ry="1.8" fill="#1e293b"/>
  </g>

  <!-- Cutaway Vertical Haversian Canals & Transverse Perforating Canals with Artery/Vein/Nerve -->
  <g id="de15-vessels">
    <!-- Left vertical canal groove -->
    <rect x="142" y="170" width="12" height="250" fill="#291c11" opacity="0.88"/>
    <!-- Center vertical canal inside osteon -->
    <rect x="218" y="280" width="13" height="162" fill="#291c11" opacity="0.88"/>
    <!-- Horizontal connecting Volkmann canal -->
    <rect x="86" y="340" width="228" height="16" fill="#291c11" opacity="0.9"/>

    <!-- Red Artery Network -->
    <path d="M222 68 L222 96 M222 280 L222 438" stroke="url(#de15-artery)" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M146 170 L146 418" stroke="url(#de15-artery)" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M74 345 L312 345" stroke="url(#de15-artery)" stroke-width="3.8" stroke-linecap="round"/>
    <!-- Blue Vein Network -->
    <path d="M227 72 L227 96 M227 280 L227 438" stroke="url(#de15-vein)" stroke-width="4" stroke-linecap="round"/>
    <path d="M151 170 L151 418" stroke="url(#de15-vein)" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M74 352 L312 352" stroke="url(#de15-vein)" stroke-width="3.6" stroke-linecap="round"/>
    <!-- Yellow Nerve Fiber -->
    <path d="M219 74 L219 95 M74 340 L222 340" stroke="#fde047" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="3,2"/>
  </g>

  <!-- Front Face Osteocyte Lacunae Rows -->
  <g fill="#451a03" opacity="0.82">
    <ellipse cx="122" cy="224" rx="4" ry="2"/><ellipse cx="122" cy="268" rx="4" ry="2"/>
    <ellipse cx="122" cy="312" rx="4" ry="2"/><ellipse cx="174" cy="306" rx="4.5" ry="2"/>
    <ellipse cx="174" cy="388" rx="4.5" ry="2"/><ellipse cx="272" cy="226" rx="4.5" ry="2"/>
    <ellipse cx="272" cy="302" rx="4.5" ry="2"/><ellipse cx="272" cy="396" rx="4.5" ry="2"/>
  </g>
</g>

<!-- RIGHT PANEL: Circular 380× Light Micrograph Recreation (شێوە ١-٥ ب) -->
<g id="de15-lm-panel">
  <rect x="456" y="50" width="326" height="450" rx="14" fill="url(#de15-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="456" y="50" width="326" height="4" rx="2" fill="#38bdf8"/>

  <!-- Microscope Circular Viewport -->
  <circle cx="619" cy="264" r="142" fill="#0b1220" stroke="#fbbf24" stroke-width="3" filter="url(#de15-glow)"/>
  <clipPath id="de15-lm-clip">
    <circle cx="619" cy="264" r="136"/>
  </clipPath>

  <g clip-path="url(#de15-lm-clip)">
    <rect x="480" y="124" width="278" height="280" fill="url(#de15-lm-bg)"/>
    <!-- Neighboring partial osteons at corners for authentic LM look -->
    <g fill="none" stroke="#6b4719" stroke-width="1.4" opacity="0.45">
      <circle cx="505" cy="145" r="48"/><circle cx="505" cy="145" r="32"/><circle cx="505" cy="145" r="16"/>
      <circle cx="742" cy="158" r="54"/><circle cx="742" cy="158" r="36"/>
      <circle cx="732" cy="378" r="56"/><circle cx="732" cy="378" r="38"/>
      <circle cx="498" cy="374" r="52"/><circle cx="498" cy="374" r="34"/>
    </g>

    <!-- Primary Centered Osteon Concentric Lamellae -->
    <g fill="none" stroke="#6e4a18" opacity="0.72">
      <circle cx="619" cy="264" r="118" stroke-width="2.2"/>
      <circle cx="619" cy="264" r="98" stroke-width="1.7"/>
      <circle cx="619" cy="264" r="78" stroke-width="1.6"/>
      <circle cx="619" cy="264" r="58" stroke-width="1.5"/>
      <circle cx="619" cy="264" r="40" stroke-width="1.4"/>
    </g>
    <!-- Radiating microscopic canaliculi hairlines -->
    <g stroke="#4a2e0a" stroke-width="0.75" opacity="0.52">
      <line x1="619" y1="146" x2="619" y2="382"/><line x1="501" y1="264" x2="737" y2="264"/>
      <line x1="535" y1="180" x2="703" y2="348"/><line x1="703" y1="180" x2="535" y2="348"/>
      <line x1="562" y1="158" x2="676" y2="370"/><line x1="676" y1="158" x2="562" y2="370"/>
      <line x1="514" y1="208" x2="724" y2="320"/><line x1="724" y1="208" x2="514" y2="320"/>
    </g>
    <!-- Dark Spider-like Osteocytes in Concentric Rings of Lacunae -->
    <g fill="#231607" stroke="#3b250b" stroke-width="0.6">
      <!-- Ring r=48 -->
      <ellipse cx="619" cy="216" rx="7" ry="2.8"/><ellipse cx="662" cy="242" rx="7" ry="2.8" transform="rotate(60 662 242)"/>
      <ellipse cx="655" cy="296" rx="7" ry="2.8" transform="rotate(-50 655 296)"/><ellipse cx="619" cy="312" rx="7" ry="2.8"/>
      <ellipse cx="577" cy="288" rx="7" ry="2.8" transform="rotate(55 577 288)"/><ellipse cx="578" cy="236" rx="7" ry="2.8" transform="rotate(-55 578 236)"/>
      <!-- Ring r=76 -->
      <ellipse cx="619" cy="188" rx="8" ry="3"/><ellipse cx="674" cy="212" rx="8" ry="3" transform="rotate(42 674 212)"/>
      <ellipse cx="695" cy="264" rx="8" ry="3" transform="rotate(90 695 264)"/><ellipse cx="674" cy="318" rx="8" ry="3" transform="rotate(-42 674 318)"/>
      <ellipse cx="619" cy="340" rx="8" ry="3"/><ellipse cx="564" cy="318" rx="8" ry="3" transform="rotate(42 564 318)"/>
      <ellipse cx="543" cy="264" rx="8" ry="3" transform="rotate(90 543 264)"/><ellipse cx="564" cy="212" rx="8" ry="3" transform="rotate(-42 564 212)"/>
      <!-- Ring r=104 -->
      <ellipse cx="584" cy="166" rx="8.5" ry="3" transform="rotate(-20 584 166)"/><ellipse cx="656" cy="166" rx="8.5" ry="3" transform="rotate(20 656 166)"/>
      <ellipse cx="714" cy="222" rx="8.5" ry="3" transform="rotate(66 714 222)"/><ellipse cx="714" cy="306" rx="8.5" ry="3" transform="rotate(-66 714 306)"/>
      <ellipse cx="654" cy="362" rx="8.5" ry="3" transform="rotate(-20 654 362)"/><ellipse cx="584" cy="362" rx="8.5" ry="3" transform="rotate(20 584 362)"/>
      <ellipse cx="524" cy="306" rx="8.5" ry="3" transform="rotate(66 524 306)"/><ellipse cx="524" cy="222" rx="8.5" ry="3" transform="rotate(-66 524 222)"/>
    </g>
    <!-- Central Dark Haversian Canal (LM Iconic Core) -->
    <ellipse cx="619" cy="264" rx="23" ry="20" fill="url(#de15-canal-dark)" stroke="#3b250b" stroke-width="2.2"/>
    <ellipse cx="615" cy="261" rx="6" ry="4" fill="#3f3428" opacity="0.5"/>
  </g>

  <!-- Callout Box Under LM Viewport -->
  <rect x="476" y="424" width="286" height="60" rx="10" fill="#101d34" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.2"/>
</g>

<!-- Static Labels (Auto-hidden in Blind Quiz & Mirror Flip) -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="175" y="14" width="450" height="28" rx="14" fill="#0f172a" stroke="#f59e0b" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#fef3c7" font-size="13">پێکهاتەی ئێسکی پتەو (أ) و وردبینە وێنەی جۆگەی هاڤەرس ×380 (ب)</text>

  <text x="230" y="74" fill="#fcd34d" font-size="12">(أ) پانەبڕگەی سێ-ڕەهەندی ئێسکی پتەو</text>
  <text x="619" y="74" fill="#7dd3fc" font-size="12">(ب) وردبینە وێنەی ئێسکی پتەو (×380)</text>

  <text x="58" y="446" fill="#e2e8f0" font-size="10.5">بەرگە ئێسک</text>
  <text x="224" y="478" fill="#fde68a" font-size="11">ئەڵقە خوێیە کانزاییەکان (پەڕەکان) + ئێسکە خانەکان</text>
  <text x="366" y="478" fill="#fda4af" font-size="10.5">ئێسکی ئیسفەنجی</text>

  <text x="619" y="448" fill="#e0f2fe" font-size="11">چەقی تاریک = جۆگەی هاڤەرس (خوێنبەر + خوێنهێنەر + دەمار)</text>
  <text x="619" y="468" fill="#fde68a" font-size="10">ئەڵقە هاوچەقەکان = پەڕەکان | خاڵە تاریکەکان = ئێسکە خانەکان</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 64, y: 296,
        labelKu: "بەرگە ئێسک",
        labelEn: "Periosteum",
        desc: "پەردەیەکی بەهێزی دووتوێی سپییە هەموو ڕووی دەرەوەی ئێسک دادەپۆشێت (جگە لە ڕووی جومگەکان)؛ تۆڕی موولوولەی خوێن و دەماری تێدایە.",
        wizariNote: "مەرجی چاکبوونەوەی شکانی ئێسک مانەوەی بەرگە ئێسکە بە زیندوویی و بەردەوامیی سوڕی خوێن! ئێسکەخانەی تێدا نییە."
      },
      {
        num: 2, x: 224, y: 94,
        labelKu: "جۆگەی هاڤەرس (دەستپێکی لوولە)",
        labelEn: "Haversian Canal",
        desc: "جۆگەیەکی تەسکە لە ناوەڕاستی هەر لوولەیەکی ئێسکی پتەودا؛ خوێنبەر و خوێنهێنەر و دەمارەکان پێیدا درێژدەبنەوە بۆ خۆراکدان بە ئێسکە شانەی زیندوو.",
        wizariNote: "خاڵی لێکچوونی بەرگە ئێسک و جۆگەی هاڤەرس: هەردووکیان لوولەی خوێن و دەماریان تێدایە (وزاری ٢٠٢٣ خ٢)!"
      },
      {
        num: 3, x: 224, y: 144,
        labelKu: "پەڕەکان (ئەڵقەی خوێیە کانزاییەکان)",
        labelEn: "Concentric Lamellae",
        desc: "چینە بازنەییە هاوچەقەکانن لە کریستاڵی خوێی کالسیۆم و فۆسفۆر و ڕیشاڵە پرۆتینەکان؛ ڕەقی و بەرگەگرتنی ماندووبوون دەدەنە ئێسکی پتەو.",
        wizariNote: "لە ئێسکی پتەودا پەڕەکان بە شێوەی ئەڵقەی هاوچەق لە دەوری جۆگەی هاڤەرس ڕێکخراون."
      },
      {
        num: 4, x: 196, y: 244,
        labelKu: "ئێسکە خانەکان لە ناو کەلێنەکاندا",
        labelEn: "Osteocytes in Lacunae",
        desc: "خانە زیندووەکانی ئێسکن کە لە لێنە (کەلێنە) بچووکەکانی نێوان پەڕەکاندا جێگیرن و لە ڕێی جۆگەی هاڤەرسەوە خۆراک وەردەگرن.",
        wizariNote: "ئێسکە خانەکان لە بەرگە ئێسک و لە ناو جۆگەی هاڤەرسدا نین؛ بەڵکو لە کەلێنی نێوان پەڕەکانی ئێسکی پتەودان!"
      },
      {
        num: 5, x: 148, y: 348,
        labelKu: "خوێنبەر و خوێنهێنەری ناو جۆگەکان",
        labelEn: "Artery & Vein in Canals",
        desc: "لوولە خوێنەکانی ناو جۆگە ستوونی و ئاسۆییە بەیەکداچووەکان کە ئۆکسجین و خۆراک دەبەنە ناو قووڵایی ئێسکی پتەو و پاشەڕۆ دەردەکەن.",
        wizariNote: "لە پرسیاری پێداچوونەوەی بەندی ١: خڕۆکە سوورەکان لە ڕێی خوێن و جۆگەی هاڤەرسەوە دەگەنە ناو ئێسکەکان."
      },
      {
        num: 6, x: 366, y: 286,
        labelKu: "ئێسکی ئیسفەنجی",
        labelEn: "Spongy Bone",
        desc: "تۆڕێکە لە ژێر ئێسکی پتەودا لە کەلێنی فراوان و ئێسکە پەڕەی تەریب بە هێڵی پەستان پێکدێت؛ مۆخی سووری تێدایە و کێشی ئێسک کەم دەکاتەوە.",
        wizariNote: "ئێسکی ئیسفەنجی جۆگەی هاڤەرس و لوولەی تێدا نییە، بەڵام مۆخی سوور و ئێسکەپەڕەی تێدایە!"
      },
      {
        num: 7, x: 619, y: 264,
        labelKu: "جۆگەی هاڤەرس لە وردبینە وێنەی ×380",
        labelEn: "Haversian Canal (380× LM)",
        desc: "چەقە بازنە تاریکەکەی ناوەڕاستی وردبینە وێنەکەیە کە هەموو ئەڵقە هاوچەقەکانی ئێسکی پتەو لە دەوری دەسووڕێنەوە.",
        wizariNote: "ڕاستەوخۆ وەک وردبینە وێنەی بێ نیشانە لە وزاری ٢٠٢٥–٢٠٢٦ خ١ (پ٤) هاتووەتەوە: ناسینەوەی ئێسکی پتەو و جۆگەی هاڤەرس!"
      },
      {
        num: 8, x: 686, y: 214,
        labelKu: "پەڕە هاوچەقەکان و ئێسکە خانەکان (×380)",
        labelEn: "Lamellae & Osteocytes (LM)",
        desc: "ئەڵقە زەردە هاوچەقەکان (پەڕەکان) و خاڵە ڕەشە ڕیزکراوەکان (ئێسکە خانەکان) کە تایبەتمەندیی جیاکەرەوەی ئێسکی پتەون ژێر وردبین.",
        wizariNote: "هەر کاتێک بازنەی هاوچەق و چەقێکی ڕەشت ژێر وردبین بینی، ڕاستەوخۆ بیناسەوە: ئێسکی پتەو (Compact bone)!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 1-6: Epiphyseal Plate & Bone Elongation (Fig 1-6 a, b)
     ========================================================================== */
  {
    id: "diag-1-6",
    chapter: 1,
    figRef: "شێوە ١-٦ (أ، ب)",
    title: "پەڕەی جەمسەری ئێسک و گەشەی ئێسک بە باری درێژی",
    subtitle: "Epiphyseal Plate, Chondrocyte Columns & Longitudinal Bone Growth",
    priority: "P1",
    testedIn: "٢٠١٩ خ١ (پ٢١)، ٢٠٢٤ بەرایی (پ٩٠)، ٢٠٢٤ خ٢، ٢٠٢٥–٢٠٢٦ خ١",
    examTip: "تەڵەی زێڕینی شێوە ١-٦: لە پەڕەی جەمسەریدا کڕکڕاگە خانەکان دابەش دەبن و کۆڵەکە پێکدێنن و پاڵ بە خانە کۆنەکانەوە دەنێن بەرەو ناوەڕاستی تەوەرەی ئێسک (نەک بەرەو دەرەوەی جەمسەر)! دوای گەیشتن بە بەژنی تەواو، ئێسک بە تەواوی جێگەی کڕکڕاگەکە دەگرێتەوە؛ هەندێک ئێسکی کەللەی سەر هەرگیز پەڕەی جەمسەرییان نییە!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de16-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de16-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <linearGradient id="de16-bone" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#c9ab7a"/>
    <stop offset="45%" stop-color="#f5e6c4"/>
    <stop offset="100%" stop-color="#a88450"/>
  </linearGradient>
  <linearGradient id="de16-cartilage" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#7dd3fc"/>
    <stop offset="50%" stop-color="#38bdf8"/>
    <stop offset="100%" stop-color="#0284c7"/>
  </linearGradient>
  <linearGradient id="de16-newbone" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fbbf24"/>
    <stop offset="100%" stop-color="#b45309"/>
  </linearGradient>
  <linearGradient id="de16-marrow" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#e11d48"/>
    <stop offset="100%" stop-color="#881337"/>
  </linearGradient>
  <marker id="de16-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fb7185"/>
  </marker>
  <marker id="de16-arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#38bdf8"/>
  </marker>
  <filter id="de16-glow" x="-15%" y="-15%" width="130%" height="130%">
    <feGaussianBlur stdDeviation="3" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de16-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- LEFT PANEL: Immature Long Bone Epiphysis + Histology Zoom (شێوە ١-٦ أ) -->
<g id="de16-left">
  <rect x="18" y="50" width="438" height="450" rx="14" fill="url(#de16-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="18" y="50" width="438" height="4" rx="2" fill="#38bdf8"/>

  <!-- Immature Long Bone Cutaway (Left sub-column x=40..190) -->
  <!-- Outer Bone Silhouette -->
  <path d="M84 96 C60 96 48 118 54 148 C58 170 68 188 74 218 L76 444 L154 444 L156 218 C162 188 174 170 178 148 C184 118 170 96 146 96 C132 96 124 106 115 106 C106 106 98 96 84 96 Z"
        fill="url(#de16-bone)" stroke="#fef3c7" stroke-width="1.8"/>
  <!-- Articular Cartilage Cap on Epiphysis -->
  <path d="M84 96 C62 96 50 114 53 136 C68 122 92 118 115 120 C138 118 162 122 177 136 C180 114 168 96 146 96 C132 96 124 106 115 106 C106 106 98 96 84 96 Z"
        fill="url(#de16-cartilage)" fill-opacity="0.72" stroke="#bae6fd" stroke-width="1.2"/>
  <!-- Epiphyseal Spongy Bone -->
  <path d="M64 142 C72 132 158 132 166 142 C164 164 156 178 148 184 L82 184 C74 178 66 164 64 142 Z"
        fill="url(#de16-marrow)" fill-opacity="0.75" stroke="#fda4af" stroke-width="1"/>
  <g stroke="#f5e6c4" stroke-width="2" opacity="0.65">
    <path d="M74 150 L154 176"/><path d="M154 150 L76 176"/>
    <path d="M96 140 L114 182"/><path d="M136 140 L118 182"/>
  </g>

  <!-- GLOWING EPIPHYSEAL PLATE (پەڕەی جەمسەری ئێسک) -->
  <path d="M75 190 Q115 182 155 190 L153 212 Q115 204 77 212 Z"
        fill="url(#de16-cartilage)" stroke="#e0f2fe" stroke-width="1.8" filter="url(#de16-glow)"/>

  <!-- Newly Ossified Bone Zone below plate -->
  <path d="M78 214 Q115 206 152 214 L148 268 L82 268 Z" fill="url(#de16-newbone)" fill-opacity="0.88" stroke="#fef3c7" stroke-width="1.1"/>
  <!-- Hollow Diaphysis Cavity & Compact Wall -->
  <rect x="94" y="270" width="42" height="170" rx="14" fill="#92400e" fill-opacity="0.55" stroke="#fde68a" stroke-width="1.1"/>
  <!-- Central Shaft Axis Arrow showing push direction -->
  <line x1="115" y1="216" x2="115" y2="262" stroke="#fb7185" stroke-width="2.6" marker-end="url(#de16-arr-red)"/>

  <!-- Zoom Connector Trapezoid from Epiphyseal Plate to Histology Box -->
  <polygon points="154,190 226,108 226,436 152,258" fill="#38bdf8" fill-opacity="0.11" stroke="#38bdf8" stroke-width="1.1" stroke-dasharray="4,3"/>

  <!-- HISTOLOGY ZOOM BOX: Chondrocyte Columns → Dying Cells → New Bone (x=226..440) -->
  <rect x="226" y="108" width="214" height="328" rx="12" fill="#0d192b" stroke="#38bdf8" stroke-width="1.6"/>
  <!-- Zone 1: Epiphysis top spongy margin -->
  <rect x="232" y="114" width="202" height="44" rx="8" fill="#7c2d12" fill-opacity="0.45"/>
  <!-- Zone 2: Dividing Chondrocyte Columns (پەڕەی جەمسەری) -->
  <rect x="232" y="160" width="202" height="136" rx="6" fill="#0c4a6e" fill-opacity="0.52" stroke="#38bdf8" stroke-opacity="0.45"/>
  <!-- 5 Vertical Columns of Stacked Dividing Chondrocytes -->
  <g stroke="#bae6fd" stroke-width="1">
    <!-- Column 1 -->
    <ellipse cx="256" cy="176" rx="12" ry="6" fill="#38bdf8"/><ellipse cx="256" cy="192" rx="12" ry="6.5" fill="#38bdf8"/>
    <ellipse cx="256" cy="210" rx="13" ry="7.5" fill="#0ea5e9"/><ellipse cx="256" cy="232" rx="14" ry="9.5" fill="#0284c7"/>
    <ellipse cx="256" cy="260" rx="15" ry="12" fill="#0369a1" stroke-dasharray="3,2"/>
    <!-- Column 2 -->
    <ellipse cx="294" cy="176" rx="12" ry="6" fill="#38bdf8"/><ellipse cx="294" cy="192" rx="12" ry="6.5" fill="#38bdf8"/>
    <ellipse cx="294" cy="210" rx="13" ry="7.5" fill="#0ea5e9"/><ellipse cx="294" cy="232" rx="14" ry="9.5" fill="#0284c7"/>
    <ellipse cx="294" cy="260" rx="15" ry="12" fill="#0369a1" stroke-dasharray="3,2"/>
    <!-- Column 3 -->
    <ellipse cx="332" cy="176" rx="12" ry="6" fill="#38bdf8"/><ellipse cx="332" cy="192" rx="12" ry="6.5" fill="#38bdf8"/>
    <ellipse cx="332" cy="210" rx="13" ry="7.5" fill="#0ea5e9"/><ellipse cx="332" cy="232" rx="14" ry="9.5" fill="#0284c7"/>
    <ellipse cx="332" cy="260" rx="15" ry="12" fill="#0369a1" stroke-dasharray="3,2"/>
    <!-- Column 4 -->
    <ellipse cx="370" cy="176" rx="12" ry="6" fill="#38bdf8"/><ellipse cx="370" cy="192" rx="12" ry="6.5" fill="#38bdf8"/>
    <ellipse cx="370" cy="210" rx="13" ry="7.5" fill="#0ea5e9"/><ellipse cx="370" cy="232" rx="14" ry="9.5" fill="#0284c7"/>
    <ellipse cx="370" cy="260" rx="15" ry="12" fill="#0369a1" stroke-dasharray="3,2"/>
    <!-- Column 5 -->
    <ellipse cx="408" cy="176" rx="12" ry="6" fill="#38bdf8"/><ellipse cx="408" cy="192" rx="12" ry="6.5" fill="#38bdf8"/>
    <ellipse cx="408" cy="210" rx="13" ry="7.5" fill="#0ea5e9"/><ellipse cx="408" cy="232" rx="14" ry="9.5" fill="#0284c7"/>
    <ellipse cx="408" cy="260" rx="15" ry="12" fill="#0369a1" stroke-dasharray="3,2"/>
  </g>
  <!-- Nuclei inside chondrocytes -->
  <g fill="#082f49">
    <circle cx="256" cy="176" r="2.2"/><circle cx="294" cy="176" r="2.2"/><circle cx="332" cy="176" r="2.2"/><circle cx="370" cy="176" r="2.2"/><circle cx="408" cy="176" r="2.2"/>
    <circle cx="256" cy="210" r="2.6"/><circle cx="294" cy="210" r="2.6"/><circle cx="332" cy="210" r="2.6"/><circle cx="370" cy="210" r="2.6"/><circle cx="408" cy="210" r="2.6"/>
  </g>

  <!-- Zone 3: New Bone Deposition (ئێسکی نوێ) replacing dead cartilage -->
  <rect x="232" y="300" width="202" height="128" rx="8" fill="#78350f" fill-opacity="0.58" stroke="#fbbf24" stroke-opacity="0.6"/>
  <g fill="url(#de16-newbone)" stroke="#fef3c7" stroke-width="1">
    <path d="M244 306 L272 306 L268 418 L248 418 Z"/>
    <path d="M286 306 L316 306 L312 418 L290 418 Z"/>
    <path d="M332 306 L362 306 L358 418 L336 418 Z"/>
    <path d="M378 306 L412 306 L408 418 L382 418 Z"/>
  </g>
  <!-- Invading New Blood Capillaries between new bone trabeculae -->
  <g fill="none" stroke="#f43f5e" stroke-width="3" stroke-linecap="round">
    <path d="M279 426 L279 314"/><path d="M324 426 L324 314"/><path d="M370 426 L370 314"/>
  </g>
  <!-- Direction Arrows: Older cells pushed DOWN toward shaft center -->
  <line x1="426" y1="176" x2="426" y2="288" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#de16-arr-cyan)"/>
</g>

<!-- RIGHT PANEL: Bone Elongation Vectors & Adult Closure + Skull Exception (شێوە ١-٦ ب) -->
<g id="de16-right">
  <rect x="470" y="50" width="312" height="450" rx="14" fill="url(#de16-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="470" y="50" width="312" height="4" rx="2" fill="#f43f5e"/>

  <!-- Growing Bone Illustration with Length & Width Arrows -->
  <!-- Ghost outline of younger smaller bone -->
  <path d="M558 144 C544 144 538 158 544 176 L552 306 L604 306 L612 176 C618 158 612 144 598 144 Z"
        fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,3" opacity="0.65"/>
  <!-- Expanded Elongated Bone -->
  <path d="M542 114 C518 114 508 138 516 168 C524 196 534 218 538 250 L540 342 L616 342 L618 250 C622 218 632 196 640 168 C648 138 638 114 614 114 C598 114 588 126 578 126 C568 126 558 114 542 114 Z"
        fill="url(#de16-bone)" fill-opacity="0.92" stroke="#fef3c7" stroke-width="1.8"/>
  <!-- Epiphyseal Plate Line -->
  <path d="M532 194 Q578 186 624 194 L622 206 Q578 198 534 206 Z" fill="url(#de16-cartilage)" stroke="#e0f2fe" stroke-width="1.2"/>
  <!-- New Blood Vessels invading bone -->
  <path d="M578 340 L578 214 M578 258 L552 222 M578 258 L604 222 M578 180 L554 148 M578 180 L602 148"
        fill="none" stroke="#e11d48" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M582 340 L582 216" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>

  <!-- Red Growth Arrows (Lengthwise upward + Widthwise outward) -->
  <line x1="578" y1="110" x2="578" y2="76" stroke="#fb7185" stroke-width="3.2" marker-end="url(#de16-arr-red)"/>
  <line x1="528" y1="278" x2="494" y2="278" stroke="#fb7185" stroke-width="2.6" marker-end="url(#de16-arr-red)"/>
  <line x1="628" y1="278" x2="662" y2="278" stroke="#fb7185" stroke-width="2.6" marker-end="url(#de16-arr-red)"/>

  <!-- Adult Ossified Epiphysis Mini-Comparison Box -->
  <rect x="668" y="108" width="102" height="156" rx="10" fill="#101d34" stroke="#10b981" stroke-opacity="0.55" stroke-width="1.2"/>
  <path d="M698 134 C684 134 680 148 686 164 L692 246 L746 246 L752 164 C758 148 754 134 740 134 Z"
        fill="url(#de16-bone)" stroke="#fef3c7" stroke-width="1.3"/>
  <!-- Closed thin bone line (no cartilage!) -->
  <path d="M691 174 Q719 170 747 174" fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="3,2"/>

  <!-- Bottom Card: Skull Flat Bones Direct Ossification Exception -->
  <rect x="486" y="366" width="280" height="118" rx="12" fill="#1b142c" stroke="#c084fc" stroke-opacity="0.65" stroke-width="1.4"/>
  <!-- Stylized Skull Vault with Sutures -->
  <path d="M510 434 C510 398 544 384 574 396 C590 404 596 424 588 446 C578 462 544 468 524 456 C514 450 510 442 510 434 Z"
        fill="#e9d5ff" fill-opacity="0.22" stroke="#d8b4fe" stroke-width="1.8"/>
  <!-- Cranial Sutures (Fixed joints) -->
  <path d="M542 390 L538 400 L546 408 L540 418 L548 426 M544 410 L566 408 L576 418"
        fill="none" stroke="#f0abfc" stroke-width="1.6" stroke-linecap="round"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="172" y="14" width="456" height="28" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#e0f2fe" font-size="13">پەڕەی جەمسەری ئێسک و گەشەی ئێسک بە باری درێژی (شێوە ١-٦)</text>

  <text x="237" y="74" fill="#7dd3fc" font-size="12">(أ) پەڕەی جەمسەری ئێسک و کۆڵەکەی کڕکڕاگە خانەکان</text>
  <text x="626" y="74" fill="#fda4af" font-size="12">(ب) گەشە بە درێژی و پانی</text>

  <text x="115" y="468" fill="#fef3c7" font-size="10.5">درێژە ئێسکی پێنەگەیشتوو</text>
  <text x="332" y="140" fill="#fde68a" font-size="10.5">جەمسەری ئێسک (ئیسفەنجی)</text>
  <text x="332" y="290" fill="#bae6fd" font-size="10.5">پەڕەی جەمسەری (کڕکڕاگە خانە)</text>
  <text x="332" y="422" fill="#fef3c7" font-size="10.5">ئێسکی نوێ + لوولەی خوێن</text>
  <text x="332" y="468" fill="#7dd3fc" font-size="10">خانە کۆنەکان بەرەو ناوەڕاستی تەوەرە پاڵدەنرێن!</text>

  <text x="719" y="125" fill="#6ee7b7" font-size="9.5">پێگەیشتوو</text>
  <text x="719" y="258" fill="#cbd5e1" font-size="8.8">بێ کڕکڕاگە</text>
  <text x="676" y="394" fill="#e9d5ff" font-size="11">تەڵەی کەللەی سەر (ڕاستەوخۆ ڕەق)</text>
  <text x="676" y="416" fill="#cbd5e1" font-size="9.6">بێ قۆناغی کڕکڕاگە و بێ پەڕەی جەمسەری</text>
  <text x="676" y="436" fill="#cbd5e1" font-size="9.6">ئێسکە خانەکان هەڕەمەکی بڵاودەبنەوە</text>
  <text x="676" y="456" fill="#f0abfc" font-size="9.6">پاشان پەڕەی تەخت و درزی نەبزێو پێکدێنن</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 115, y: 198,
        labelKu: "پەڕەی جەمسەری ئێسک",
        labelEn: "Epiphyseal Plate",
        desc: "چینێکە لە کڕکڕاگە خانە لە ناوچەی جەمسەری درێژە ئێسکە پێنەگەیشتووەکاندا (وەک تەڵەزم و ڕان و بازوو)؛ بەرپرسە لە گەشەی ئێسک بە باری درێژیدا.",
        wizariNote: "لە کڕکڕاگە خانە پێکدێت نەک ئێسکەخانە (وزاری ٢٠٢٤ بەرایی پ٩٠)! تەنها لە منداڵی تا کۆتایی هەرزەکاری هەیە."
      },
      {
        num: 2, x: 332, y: 198,
        labelKu: "کۆڵەکەی کڕکڕاگە خانە دابەشبووەکان",
        labelEn: "Dividing Chondrocyte Columns",
        desc: "کڕکڕاگە خانەکان دابەش دەبن و گەورە دەبن و کۆڵەکە پێکدێنن، و پاڵ بە خانە کۆنەکانەوە دەنێن بەرەو ناوەڕاستی (تەوەرەی) ئێسک.",
        wizariNote: "تەڵەی ورد: پاڵنانی خانە کۆنەکان بەرەو ناوەڕاستی تەوەرەی ئێسکە، نەک بەرەو دەرەوەی جەمسەری ئێسک!"
      },
      {
        num: 3, x: 332, y: 262,
        labelKu: "ناوچەی پاشەکشە و مردنی کڕکڕاگە خانە کۆنەکان",
        labelEn: "Degenerating Chondrocytes",
        desc: "خانە کڕکڕاگەییە کۆنەکان کە بەرەو تەوەرە پاڵنراون پاشەکشە دەکەن و دەمرن، تا ئێسکە خانە نوێیەکان جێگەیان بگرنەوە.",
        wizariNote: "کڕکڕاگە خوێی کالسیۆمی تێدا نییە؛ ئێسکەخانەکان لە مانگی سێیەمی کۆرپەلەییەوە خوێیەکان دەردەدەن بۆ ئێسکبوون."
      },
      {
        num: 4, x: 348, y: 356,
        labelKu: "ئێسکی نوێ",
        labelEn: "New Bone Tissue",
        desc: "پاش مردنی کڕکڕاگە خانە کۆنەکان، ئێسکە خانە نوێیەکان جێگەیان دەگرنەوە و شانەی ئێسکی نوێ دروست دەکەن و ئێسکەکە درێژ دەبێتەوە.",
        wizariNote: "ئەم ناوچەیە ڕاستەوخۆ بە ژمارە لە وزاری ٢٠١٩ خ١ (پ٢١) داواکرابوو!"
      },
      {
        num: 5, x: 578, y: 92,
        labelKu: "گەشەی ئێسک بە باری درێژی و پانی",
        labelEn: "Longitudinal & Appositional Growth",
        desc: "بەهۆی کارکردنی پەڕەی جەمسەرییەوە ئێسک بە باری درێژی و پانی و ئەستووری زیاد دەکات و هەردوو جەمسەرەکەی لە یەکتری دووردەکەونەوە.",
        wizariNote: "ئێسکە درێژەکان تەنها لە پەلە پەیکەردان (باڵ و لاق) و هەردوو مۆخی سوور و زەردیان تێدایە."
      },
      {
        num: 6, x: 578, y: 256,
        labelKu: "لوولە خوێنی نوێ",
        labelEn: "New Blood Vessels",
        desc: "لوولە خوێنی نوێ دەچنە ناو شانە ئێسکییە نوێیەکە بۆ دابینکردنی خۆراک، ئۆکسجین، کالسیۆم و فۆسفۆر بۆ ئێسکە خانە چالاکەکان.",
        wizariNote: "شێوە ١-٦ (ب) بە تایبەت ئاماژە بە لوولە خوێنی نوێ و ئاراستەی گەشەی ئێسک دەکات."
      },
      {
        num: 7, x: 719, y: 184,
        labelKu: "داخرانی پەڕەی جەمسەری (پێگەیشتن)",
        labelEn: "Adult Epiphyseal Closure",
        desc: "کاتێک کەسەکە دەگاتە بەژنی تەواوی خۆی (کۆتایی هەرزەکاری)، ئێسک بە تەواوی جێگەی کڕکڕاگەی پەڕەی جەمسەری دەگرێتەوە و درێژبوون دەوەستێت.",
        wizariNote: "وزاری ٢٠٢٤ خ٢: دوای پێگەیشتن هیچ کڕکڕاگە خانەیەک لە ناو پەڕەی جەمسەری درێژە ئێسکدا نامێنێت!"
      },
      {
        num: 8, x: 552, y: 424,
        labelKu: "دروستبوونی ڕاستەوخۆی هەندێک ئێسکی کەللە",
        labelEn: "Direct Ossification (Skull Flat Bones)",
        desc: "هەندێک ئێسکی کەللەی سەر بە قۆناغی کڕکڕاگەییدا تێناپەڕن؛ ئێسکە خانەکان هەڕەمەکی بڵاودەبنەوە پاشان یەکدەگرن بۆ پەڕەی تەخت و درزە نەبزێوەکان.",
        wizariNote: "وزاری ٢٠٢٥–٢٠٢٦ خ١ (پ٥) و ٢٠٢٣ خ١: ئەم ئێسکانە جومگە نەبزێو پێکدێنن و پەڕەی جەمسەرییان نییە!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 1-7: Dedicated Knee Joint Cutaway & Arthritis Comparison (Fig 1-8)
     ========================================================================== */
  {
    id: "diag-1-7",
    chapter: 1,
    figRef: "شێوە ١-٨",
    title: "پێکهاتەی وردی جومگەی ئەژنۆ و بەراوردی دوو جۆری هەوکردنی جومگە",
    subtitle: "Synovial Knee Joint Anatomy (Fibula Trap!) & Rheumatoid vs Osteoarthritis",
    priority: "P1",
    testedIn: "٢٠٢١ خ٣ (پ٧١)، ٢٠٢٤ بەرایی (پ٨٨)",
    examTip: "تەڵەی گەورەی ژێرنووسی شێوە ١-٨: جومگەی ئەژنۆ تەنها لە سێ ئێسک پێکدێت (ئێسکی ڕان + قامیشە + کڵاوەی ئەژنۆ) — ئێسکی تەڵەزم (Fibula) لە تەنیشتی دەرکەوتووە بەڵام بەشداری لە پێکهێنانی جومگە ڕێزەییەکەی ئەژنۆدا ناکات! هەروەها هەوکردنی ڕۆماتیدی پەیوەندی بە تەمەنەوە نییە.",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de17-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de17-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <linearGradient id="de17-bone" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#c8a878"/>
    <stop offset="48%" stop-color="#f8ebd0"/>
    <stop offset="100%" stop-color="#a5814c"/>
  </linearGradient>
  <linearGradient id="de17-cart" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#bae6fd"/>
    <stop offset="55%" stop-color="#38bdf8"/>
    <stop offset="100%" stop-color="#0284c7"/>
  </linearGradient>
  <radialGradient id="de17-synovial" cx="50%" cy="50%" r="55%">
    <stop offset="0%" stop-color="#5eead4" stop-opacity="0.82"/>
    <stop offset="65%" stop-color="#14b8a6" stop-opacity="0.52"/>
    <stop offset="100%" stop-color="#0f766e" stop-opacity="0.25"/>
  </radialGradient>
  <linearGradient id="de17-lig" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#fde68a"/>
    <stop offset="50%" stop-color="#f59e0b"/>
    <stop offset="100%" stop-color="#b45309"/>
  </linearGradient>
  <filter id="de17-glow" x="-15%" y="-15%" width="130%" height="130%">
    <feGaussianBlur stdDeviation="3.2" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de17-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- LEFT HERO PANEL: Anatomical Cutaway of Knee Joint (شێوە ١-٨) -->
<g id="de17-knee-stage">
  <rect x="18" y="50" width="466" height="450" rx="14" fill="url(#de17-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="18" y="50" width="466" height="4" rx="2" fill="#14b8a6"/>

  <!-- Outer Synovial Capsule & Fluid Cavity -->
  <path d="M128 214 C104 236 102 296 122 332 C158 346 312 346 346 326 C362 294 360 238 338 214 Z"
        fill="url(#de17-synovial)" stroke="#5eead4" stroke-width="2" stroke-dasharray="6,3"/>

  <!-- 1. FEMUR (ئێسکی ڕان) — Upper Bone -->
  <path d="M188 68 L280 68 L286 176 C308 192 324 218 320 246 C314 268 286 276 264 268 C248 262 242 252 234 252 C226 252 218 262 204 268 C178 276 154 266 150 244 C146 216 164 190 184 176 Z"
        fill="url(#de17-bone)" stroke="#fef3c7" stroke-width="1.8"/>
  <!-- Femur Articular Cartilage Pad (کڕکڕاگە) -->
  <path d="M152 246 C158 272 184 280 208 272 C222 266 228 258 234 258 C240 258 248 266 262 272 C288 280 314 272 319 246 C312 260 288 267 264 260 C248 255 242 246 234 246 C226 246 218 255 204 260 C180 267 160 260 152 246 Z"
        fill="url(#de17-cart)" stroke="#e0f2fe" stroke-width="1.3" filter="url(#de17-glow)"/>

  <!-- 2. TIBIA (قامیشە) — Thick Medial Lower Bone -->
  <path d="M148 302 C176 292 288 292 318 304 C324 328 310 352 292 368 L286 486 L184 486 L178 368 C158 352 142 328 148 302 Z"
        fill="url(#de17-bone)" stroke="#fef3c7" stroke-width="1.8"/>
  <!-- Tibia Articular Cartilage + Menisci Pads -->
  <path d="M150 301 C182 288 286 288 316 301 C308 312 272 315 234 313 C196 315 160 312 150 301 Z"
        fill="url(#de17-cart)" stroke="#e0f2fe" stroke-width="1.3"/>

  <!-- 3. FIBULA (تەڵەزم) — Slender Lateral Bone (EXCLUDED FROM HINGE!) -->
  <path d="M350 332 C372 328 394 344 394 368 C394 384 386 396 382 414 L386 486 L348 486 L350 404 C346 386 338 370 342 350 C344 340 346 334 350 332 Z"
        fill="url(#de17-bone)" stroke="#fb7185" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Red Exclusion Ring / Badge on Fibula head -->
  <circle cx="368" cy="360" r="24" fill="none" stroke="#f43f5e" stroke-width="2" stroke-dasharray="4,3"/>

  <!-- 4. CRUCIATE & COLLATERAL LIGAMENTS (بەستەرەکان) -->
  <!-- Medial Collateral Ligament (Left band) -->
  <path d="M164 218 C134 246 130 304 156 356 L174 348 C154 302 156 252 180 226 Z"
        fill="url(#de17-lig)" stroke="#fef3c7" stroke-width="1.2"/>
  <!-- Lateral Collateral Ligament (Right band to Fibula) -->
  <path d="M306 218 C338 248 352 294 362 344 L344 348 C334 298 322 256 294 226 Z"
        fill="url(#de17-lig)" stroke="#fef3c7" stroke-width="1.2"/>
  <!-- Interior Cruciate Ligaments (X cross inside joint) -->
  <path d="M214 256 L256 300" stroke="#fbbf24" stroke-width="8" stroke-linecap="round" opacity="0.9"/>
  <path d="M258 256 L214 300" stroke="#f59e0b" stroke-width="8" stroke-linecap="round" opacity="0.95"/>

  <!-- 5. PATELLA (کڵاوەی ئەژنۆ) — Translucent Anterior Shield Overlay -->
  <path d="M72 212 C72 182 118 176 126 206 C132 232 118 264 98 268 C80 264 72 238 72 212 Z"
        fill="url(#de17-bone)" stroke="#fef3c7" stroke-width="2" filter="url(#de17-glow)"/>
  <!-- Patellar tendon / ligament connection dashed guide -->
  <path d="M98 178 C118 144 156 128 190 124 M98 268 C116 312 146 346 184 362"
        fill="none" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="4,3" opacity="0.72"/>
</g>

<!-- RIGHT PANEL: Rheumatoid Arthritis vs Osteoarthritis Comparison -->
<g id="de17-arthritis-panel">
  <rect x="498" y="50" width="284" height="450" rx="14" fill="url(#de17-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="498" y="50" width="284" height="4" rx="2" fill="#f43f5e"/>

  <!-- Top Card: Rheumatoid Arthritis (هەوکردنی جومگەی ڕۆماتیدی) -->
  <rect x="514" y="88" width="252" height="186" rx="12" fill="#1e1326" stroke="#f43f5e" stroke-opacity="0.7" stroke-width="1.4"/>
  <!-- Mini inflamed swollen joint diagram -->
  <g transform="translate(534, 118)">
    <!-- Red inflamed swollen synovium -->
    <ellipse cx="48" cy="54" rx="42" ry="34" fill="#e11d48" fill-opacity="0.34" stroke="#fb7185" stroke-width="2" stroke-dasharray="3,2"/>
    <!-- Upper & lower eroded bone ends -->
    <path d="M32 6 L64 6 L68 38 C64 46 32 46 28 38 Z" fill="#e7cfa0" stroke="#fef3c7" stroke-width="1.1"/>
    <path d="M28 70 C34 62 62 62 68 70 L64 102 L32 102 Z" fill="#e7cfa0" stroke="#fef3c7" stroke-width="1.1"/>
    <!-- Immune cells attacking synovium -->
    <circle cx="24" cy="54" r="5.5" fill="#c084fc" stroke="#f5d0fe" stroke-width="1"/>
    <circle cx="72" cy="54" r="5.5" fill="#c084fc" stroke="#f5d0fe" stroke-width="1"/>
    <circle cx="48" cy="54" r="5" fill="#fb7185"/>
  </g>

  <!-- Bottom Card: Osteoarthritis (هەوکردنی جومگەی ئێسک) -->
  <rect x="514" y="294" width="252" height="186" rx="12" fill="#1b1c26" stroke="#f59e0b" stroke-opacity="0.7" stroke-width="1.4"/>
  <!-- Mini worn-cartilage bone-on-bone joint diagram -->
  <g transform="translate(534, 326)">
    <!-- Narrowed joint space + frayed rough cartilage -->
    <path d="M32 8 L64 8 L68 48 C62 54 34 54 28 48 Z" fill="#e7cfa0" stroke="#fef3c7" stroke-width="1.1"/>
    <path d="M28 58 C34 52 62 52 68 58 L64 100 L32 100 Z" fill="#e7cfa0" stroke="#fef3c7" stroke-width="1.1"/>
    <!-- Jagged friction sparks & worn cartilage fragments -->
    <path d="M30 52 L38 56 L46 50 L54 57 L64 52" fill="none" stroke="#fbbf24" stroke-width="2.2"/>
    <circle cx="22" cy="53" r="3" fill="#38bdf8" opacity="0.7"/><circle cx="76" cy="53" r="3" fill="#38bdf8" opacity="0.7"/>
  </g>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="148" y="14" width="504" height="28" rx="14" fill="#0f172a" stroke="#14b8a6" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#ccfbf1" font-size="13">پێکهاتەی جومگەی ئەژنۆ (شێوە ١-٨) و بەراوردی دوو جۆرەکەی هەوکردنی جومگە</text>

  <text x="250" y="74" fill="#5eead4" font-size="12">بڕگەی جومگەی بزێوی ئەژنۆ (ڕێزەیی)</text>
  <text x="640" y="74" fill="#fda4af" font-size="12">تێکچوونەکانی جومگە (هەوکردن)</text>

  <text x="234" y="138" fill="#451a03" font-size="11.5">ئێسکی ڕان</text>
  <text x="234" y="428" fill="#451a03" font-size="11.5">قامیشە</text>
  <text x="98" y="168" fill="#fef3c7" font-size="10.5">کڵاوەی ئەژنۆ</text>
  <text x="414" y="346" fill="#fda4af" font-size="10.5">تەڵەزم</text>
  <text x="414" y="362" fill="#f43f5e" font-size="9">(بەشدار نییە!)</text>

  <!-- Arthritis Text Right -->
  <text x="640" y="110" fill="#fda4af" font-size="11.5">١. هەوکردنی جومگەی ڕۆماتیدی</text>
  <text x="698" y="146" fill="#e2e8f0" font-size="9.8">خۆییە بەرگرییە</text>
  <text x="698" y="166" fill="#cbd5e1" font-size="9.2">بەرگری پەلاماری</text>
  <text x="698" y="182" fill="#cbd5e1" font-size="9.2">جومگەکان دەدات</text>
  <text x="698" y="206" fill="#f0abfc" font-size="9.5">بێ پەیوەندی بە تەمەن!</text>
  <text x="640" y="254" fill="#fecdd3" font-size="9.5">هەڵئاوسان، ڕەقبوون، تێکچوون و شەلبوون</text>

  <text x="640" y="316" fill="#fcd34d" font-size="11.5">٢. هەوکردنی جومگەی ئێسک</text>
  <text x="698" y="352" fill="#e2e8f0" font-size="9.8">داخورانی کڕکڕاگە</text>
  <text x="698" y="372" fill="#cbd5e1" font-size="9.2">بەرگری پەیوەندی</text>
  <text x="698" y="388" fill="#cbd5e1" font-size="9.2">پێوە نییە</text>
  <text x="698" y="412" fill="#fde68a" font-size="9.5">پەیوەندی بە تەمەن هەیە!</text>
  <text x="640" y="460" fill="#fef3c7" font-size="9.5">تەنکبوون و زبربوونی کڕکڕاگە و لێکخشانی ئێسک</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 234, y: 162,
        labelKu: "ئێسکی ڕان (جەمسەری خوارەوە)",
        labelEn: "Femur (Distal Epiphysis)",
        desc: "درێژترین ئێسکی پەلە پەیکەرە؛ جەمسەری سەرەوەی جومگەی گۆیی (حەوز) و جەمسەری خوارەوەی جومگەی ڕێزەیی ئەژنۆ پێکدەهێنێت.",
        wizariNote: "ئێسکی ڕان و ئێسکی بازوو هەردووکیان لە جەمسەرێکیان جومگەی گۆیی و لە جەمسەرەکەی تریان جومگەی ڕێزەیی دروست دەکەن!"
      },
      {
        num: 2, x: 98, y: 224,
        labelKu: "کڵاوەی ئەژنۆ",
        labelEn: "Patella",
        desc: "ئێسکێکی پارێزەری پێشەوەی جومگەی ئەژنۆیە و سەر بە پەلە پەیکەرە؛ یەکێکە لە سێ ئێسکە بەشدارەکەی پێکهاتەی جومگەی ئەژنۆ.",
        wizariNote: "کڵاوەی ئەژنۆ مۆخی زەردی تێدا نییە چونکە درێژە ئێسک نییە!"
      },
      {
        num: 3, x: 234, y: 266,
        labelKu: "کڕکڕاگە (سەرینی کڕکڕاگەیی)",
        labelEn: "Articular Cartilage",
        desc: "بەستەرە شانەیەکی نەرم و بێ کالسیۆمە ڕووی ئەو ئێسکانە دادەپۆشێت کە لێکدەخشێن، بۆ پاراستنیان لە لێکخشان و کەمکردنەوەی بەرکەوتن.",
        wizariNote: "لە هەوکردنی جومگەی ئێسکدا (Osteoarthritis)، ئەم کڕکڕاگەیە دادەخورێت و تەنک و زبر دەبێت."
      },
      {
        num: 4, x: 288, y: 284,
        labelKu: "شلەی جومگەیی و پەردەی جومگە",
        labelEn: "Synovial Fluid & Membrane",
        desc: "شلەیەکی لینجی خلیسکێنەرە لەلایەن پەردەی ناوەوەی جومگەوە دەردەدرێت؛ لێکخشان کەم دەکاتەوە، خلیسکان ئاسان دەکات و خۆراک دەداتە شانەکانی ناوەوە.",
        wizariNote: "شلەی جومگەیی تەنها لە جومگە بزێوەکاندا هەیە! لە کاتی زیان گەیشتن بە ئەژنۆدا ئەم ناوچەیە هەڵدەئاوسێت."
      },
      {
        num: 5, x: 152, y: 288,
        labelKu: "بەستەر",
        labelEn: "Ligament",
        desc: "شریتی بەستەرە شانەی بەتینە (نێوانە ماددەی ڕیشاڵیی نیمچە ڕەق) کە ئێسک بە ئێسکەوە دەبەستێت بۆ جێگیرکردنی جومگە کاتی جووڵە.",
        wizariNote: "جیاوازی زێڕین: بەستەر = ئێسک بە ئێسک (بەشێکی جومگە)؛ ژێ = ماسولکە بە ئێسک (بەشێکی پەیکەرە ماسولکە)!"
      },
      {
        num: 6, x: 234, y: 382,
        labelKu: "ئێسکی قامیشە",
        labelEn: "Tibia",
        desc: "ئێسکە ئەستوورەکەی بەشی خوارەوەی لاقە کە لەگەڵ ئێسکی ڕان و کڵاوەی ئەژنۆدا جومگە ڕێزەییەکەی ئەژنۆ پێکدەهێنێت.",
        wizariNote: "قامیشە درێژە ئێسکە بۆیە هەردوو مۆخی سوور (لە جەمسەر) و مۆخی زەرد (لە کەلێنی تەوەرە)ی تێدایە."
      },
      {
        num: 7, x: 368, y: 360,
        labelKu: "ئێسکی تەڵەزم (تەڵەی وزاری!)",
        labelEn: "Fibula (NOT in Knee Hinge!)",
        desc: "ئێسکە باریکە لاوەکییەکەی تەنیشتی قامیشەیە؛ لە وێنەی ١-٨دا دیارە بەڵام بەشداری لە پێکهێنانی جومگە ڕێزەییەکەی ئەژنۆدا ناکات!",
        wizariNote: "تەڵەی کلاسیکی ژێرنووسی کتێب (وزاری ٢٠٢١ خ٣ و ٢٠٢٤ ب): پرسیار دەکات کام ئێسک بەشداری لە جومگەی ئەژنۆ ناکات؟ وەڵام: تەڵەزم!"
      },
      {
        num: 8, x: 582, y: 174,
        labelKu: "هەوکردنی جومگەی ڕۆماتیدی vs ئێسک",
        labelEn: "Rheumatoid vs Osteoarthritis",
        desc: "ڕۆماتیدی خۆییە بەرگرییە و پەیوەندی بە بەساڵاچوونەوە نییە؛ بەڵام هەوکردنی جومگەی ئێسک بەهۆی داخورانی کڕکڕاگەوەیە و پەیوەندی بە تەمەنەوە هەیە.",
        wizariNote: "پێداچوونەوەی کەرتی ١-٢ و بەندی ٣: تەنها ڕۆماتیدی سەر بە خۆییە بەرگرییە نەخۆشییەکانە!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 1-8: Major Human Muscles & 3 Muscle Tissue Micrographs (Fig 1-9, 1-10)
     ========================================================================== */
  {
    id: "diag-1-8",
    chapter: 1,
    figRef: "شێوە ١-٩ و ١-١٠",
    title: "ماسولکە سەرەکییەکانی لەش و وردبینە وێنەی سێ جۆرە ماسولکە شانە",
    subtitle: "Anterior/Posterior Skeletal Muscles & Light Micrographs (×430, ×400, ×270)",
    priority: "P0",
    testedIn: "٢٠٢٢–٢٠٢٣ خ٢ (شۆڕە ماسولکە)، ٢٠٢٣ خ١ (شێوە ١-١٠)",
    examTip: "سێ وێنە وردبینییەکەی شێوە ١-١٠ بە وردی بناسەوە: (أ) پەیکەرە ماسولکە (×430) = درێژی لوولەیی + میلدار + فرەناووک؛ (ب) لووسە ماسولکە (×400) = تەشیلەیی + بێ میل + تاک ناووک؛ (ج) دڵە ماسولکە (×270) = کورتی لقدار + میلدار + تاک ناووک! هەروەها شۆڕە ماسولکە (Deltoid) دەکەوێتە سەر شان.",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de18-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de18-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <linearGradient id="de18-muscle" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#fb7185"/>
    <stop offset="50%" stop-color="#e11d48"/>
    <stop offset="100%" stop-color="#881337"/>
  </linearGradient>
  <linearGradient id="de18-deltoid" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#fdba74"/>
    <stop offset="55%" stop-color="#f97316"/>
    <stop offset="100%" stop-color="#c2410c"/>
  </linearGradient>
  <linearGradient id="de18-tendon" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#f8fafc"/>
    <stop offset="100%" stop-color="#cbd5e1"/>
  </linearGradient>
  <radialGradient id="de18-lm1" cx="50%" cy="50%" r="55%">
    <stop offset="0%" stop-color="#3f1224"/>
    <stop offset="100%" stop-color="#1b0812"/>
  </radialGradient>
  <radialGradient id="de18-lm2" cx="50%" cy="50%" r="55%">
    <stop offset="0%" stop-color="#2e1437"/>
    <stop offset="100%" stop-color="#14091b"/>
  </radialGradient>
  <radialGradient id="de18-lm3" cx="50%" cy="50%" r="55%">
    <stop offset="0%" stop-color="#3c1518"/>
    <stop offset="100%" stop-color="#1a090c"/>
  </radialGradient>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de18-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- LEFT PANEL: Anterior & Posterior Major Skeletal Muscles (شێوە ١-٩) -->
<g id="de18-body-panel">
  <rect x="18" y="50" width="406" height="450" rx="14" fill="url(#de18-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="18" y="50" width="406" height="4" rx="2" fill="#f43f5e"/>

  <!-- ANTERIOR FIGURE (Right side of left panel, center x=318) -->
  <g id="de18-anterior">
    <!-- Head + Frontalis -->
    <ellipse cx="318" cy="112" rx="18" ry="22" fill="#334155" stroke="#94a3b8" stroke-width="1.3"/>
    <path d="M304 102 Q318 92 332 102 L330 112 Q318 108 306 112 Z" fill="url(#de18-muscle)"/>
    <!-- Neck -->
    <rect x="309" y="132" width="18" height="16" rx="5" fill="url(#de18-muscle)"/>
    <!-- Deltoids (شۆڕە ماسولکە) highlighted orange -->
    <path d="M276 148 C264 156 262 178 274 190 L288 172 Z" fill="url(#de18-deltoid)" stroke="#ffedd5" stroke-width="1.2"/>
    <path d="M360 148 C372 156 374 178 362 190 L348 172 Z" fill="url(#de18-deltoid)" stroke="#ffedd5" stroke-width="1.2"/>
    <!-- Pectoralis Major (سنگە ماسولکەی سەرەکی) -->
    <path d="M286 148 L317 154 L317 196 C298 198 284 188 284 170 Z" fill="url(#de18-muscle)" stroke="#fecdd3" stroke-width="1"/>
    <path d="M350 148 L319 154 L319 196 C338 198 352 188 352 170 Z" fill="url(#de18-muscle)" stroke="#fecdd3" stroke-width="1"/>
    <!-- Rectus Abdominis (سکە ماسولکەکان) -->
    <g fill="url(#de18-muscle)" stroke="#fda4af" stroke-width="0.9">
      <rect x="298" y="200" width="18" height="20" rx="5"/><rect x="320" y="200" width="18" height="20" rx="5"/>
      <rect x="298" y="222" width="18" height="20" rx="5"/><rect x="320" y="222" width="18" height="20" rx="5"/>
      <rect x="299" y="244" width="17" height="22" rx="5"/><rect x="320" y="244" width="17" height="22" rx="5"/>
    </g>
    <!-- Biceps & Forearms -->
    <path d="M270 188 C262 208 260 228 268 242 L282 238 C286 220 286 202 282 186 Z" fill="url(#de18-muscle)" stroke="#fecdd3" stroke-width="1"/>
    <path d="M366 188 C374 208 376 228 368 242 L354 238 C350 220 350 202 354 186 Z" fill="url(#de18-muscle)" stroke="#fecdd3" stroke-width="1"/>
    <path d="M266 244 L256 296 L270 298 L280 244 Z" fill="#be123c" stroke="#fda4af" stroke-width="0.8"/>
    <path d="M370 244 L380 296 L366 298 L356 244 Z" fill="#be123c" stroke="#fda4af" stroke-width="0.8"/>
    <!-- Quadriceps / Rectus Femoris & Sartorius -->
    <path d="M286 270 L315 276 L310 364 L286 362 C278 330 278 296 286 270 Z" fill="url(#de18-muscle)" stroke="#fecdd3" stroke-width="1"/>
    <path d="M350 270 L321 276 L326 364 L350 362 C358 330 358 296 350 270 Z" fill="url(#de18-muscle)" stroke="#fecdd3" stroke-width="1"/>
    <!-- Sartorius diagonal ribbon -->
    <path d="M286 274 L310 356" stroke="#fda4af" stroke-width="4" stroke-linecap="round"/>
    <path d="M350 274 L326 356" stroke="#fda4af" stroke-width="4" stroke-linecap="round"/>
    <!-- Lower Legs -->
    <path d="M288 370 L308 370 L304 456 L290 456 Z" fill="url(#de18-muscle)" stroke="#fda4af" stroke-width="0.9"/>
    <path d="M328 370 L348 370 L346 456 L332 456 Z" fill="url(#de18-muscle)" stroke="#fda4af" stroke-width="0.9"/>
    <ellipse cx="297" cy="368" rx="8" ry="6" fill="#e2e8f0"/><ellipse cx="339" cy="368" rx="8" ry="6" fill="#e2e8f0"/>
  </g>

  <!-- POSTERIOR FIGURE (Left side of left panel, center x=122) -->
  <g id="de18-posterior">
    <ellipse cx="122" cy="112" rx="18" ry="22" fill="#334155" stroke="#94a3b8" stroke-width="1.3"/>
    <!-- Trapezius (نیمچە لارە ماسولکە) -->
    <path d="M122 130 L88 152 L122 210 L156 152 Z" fill="url(#de18-muscle)" stroke="#fecdd3" stroke-width="1"/>
    <!-- Posterior Deltoids -->
    <path d="M84 150 C70 158 68 180 80 192 L94 174 Z" fill="url(#de18-deltoid)" stroke="#ffedd5" stroke-width="1.2"/>
    <path d="M160 150 C174 158 176 180 164 192 L150 174 Z" fill="url(#de18-deltoid)" stroke="#ffedd5" stroke-width="1.2"/>
    <!-- Latissimus Dorsi -->
    <path d="M90 184 L120 212 L116 254 L94 246 Z" fill="#be123c" stroke="#fda4af" stroke-width="0.9"/>
    <path d="M154 184 L124 212 L128 254 L150 246 Z" fill="#be123c" stroke="#fda4af" stroke-width="0.9"/>
    <!-- Triceps -->
    <path d="M74 190 C66 210 66 228 74 244 L88 238 L88 188 Z" fill="url(#de18-muscle)" stroke="#fecdd3" stroke-width="1"/>
    <path d="M170 190 C178 210 178 228 170 244 L156 238 L156 188 Z" fill="url(#de18-muscle)" stroke="#fecdd3" stroke-width="1"/>
    <path d="M72 246 L62 296 L76 298 L86 244 Z" fill="#9f1239"/>
    <path d="M172 246 L182 296 L168 298 L158 244 Z" fill="#9f1239"/>
    <!-- Gluteus Maximus -->
    <ellipse cx="106" cy="276" rx="18" ry="20" fill="url(#de18-muscle)" stroke="#fecdd3" stroke-width="1"/>
    <ellipse cx="138" cy="276" rx="18" ry="20" fill="url(#de18-muscle)" stroke="#fecdd3" stroke-width="1"/>
    <!-- Hamstrings -->
    <path d="M92 296 L118 296 L114 366 L94 366 Z" fill="url(#de18-muscle)" stroke="#fda4af" stroke-width="0.9"/>
    <path d="M126 296 L152 296 L150 366 L130 366 Z" fill="url(#de18-muscle)" stroke="#fda4af" stroke-width="0.9"/>
    <!-- Gastrocnemius (پوزە ماسولکە) & Achilles Tendon (پاژنەژێ) -->
    <path d="M92 372 C84 394 88 416 98 424 L112 424 C118 412 118 392 114 372 Z" fill="url(#de18-muscle)" stroke="#fecdd3" stroke-width="1"/>
    <path d="M130 372 C126 392 126 412 132 424 L146 424 C156 416 160 394 152 372 Z" fill="url(#de18-muscle)" stroke="#fecdd3" stroke-width="1"/>
    <!-- Bright White Achilles Tendons -->
    <rect x="99" y="424" width="9" height="36" rx="4" fill="url(#de18-tendon)" stroke="#38bdf8" stroke-width="1"/>
    <rect x="136" y="424" width="9" height="36" rx="4" fill="url(#de18-tendon)" stroke="#38bdf8" stroke-width="1"/>
  </g>
</g>

<!-- RIGHT PANEL: 3 Stained Light Micrographs (شێوە ١-١٠ أ، ب، ج) -->
<g id="de18-lm-panel">
  <rect x="438" y="50" width="344" height="450" rx="14" fill="url(#de18-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="438" y="50" width="344" height="4" rx="2" fill="#fbbf24"/>

  <!-- (أ) SKELETAL MUSCLE LM (×430) -->
  <rect x="454" y="86" width="312" height="122" rx="12" fill="#181224" stroke="#f43f5e" stroke-opacity="0.7" stroke-width="1.3"/>
  <circle cx="516" cy="147" r="48" fill="url(#de18-lm1)" stroke="#fb7185" stroke-width="2"/>
  <clipPath id="de18-c1"><circle cx="516" cy="147" r="45"/></clipPath>
  <g clip-path="url(#de18-c1)">
    <rect x="468" y="108" width="96" height="20" rx="6" fill="#e11d48"/>
    <rect x="468" y="136" width="96" height="22" rx="6" fill="#f43f5e"/>
    <rect x="468" y="166" width="96" height="20" rx="6" fill="#e11d48"/>
    <!-- Crisp Striations -->
    <g stroke="#ffe4e6" stroke-width="1.4" opacity="0.62">
      <line x1="482" y1="106" x2="482" y2="190"/><line x1="492" y1="106" x2="492" y2="190"/>
      <line x1="502" y1="106" x2="502" y2="190"/><line x1="512" y1="106" x2="512" y2="190"/>
      <line x1="522" y1="106" x2="522" y2="190"/><line x1="532" y1="106" x2="532" y2="190"/>
      <line x1="542" y1="106" x2="542" y2="190"/><line x1="552" y1="106" x2="552" y2="190"/>
    </g>
    <!-- Multiple peripheral dark purple nuclei -->
    <g fill="#3b0764" stroke="#e9d5ff" stroke-width="0.7">
      <ellipse cx="494" cy="112" rx="6" ry="2.5"/><ellipse cx="536" cy="124" rx="6" ry="2.5"/>
      <ellipse cx="514" cy="140" rx="6" ry="2.5"/><ellipse cx="486" cy="154" rx="6" ry="2.5"/>
      <ellipse cx="542" cy="170" rx="6" ry="2.5"/><ellipse cx="504" cy="182" rx="6" ry="2.5"/>
    </g>
  </g>

  <!-- (ب) SMOOTH MUSCLE LM (×400) -->
  <rect x="454" y="222" width="312" height="122" rx="12" fill="#181224" stroke="#c084fc" stroke-opacity="0.7" stroke-width="1.3"/>
  <circle cx="516" cy="283" r="48" fill="url(#de18-lm2)" stroke="#c084fc" stroke-width="2"/>
  <clipPath id="de18-c2"><circle cx="516" cy="283" r="45"/></clipPath>
  <g clip-path="url(#de18-c2)">
    <!-- Interlocking spindle-shaped non-striated sheets -->
    <g fill="#d946ef" fill-opacity="0.76" stroke="#f5d0fe" stroke-width="0.9">
      <path d="M466 254 Q506 240 546 256 Q506 270 466 254 Z"/>
      <path d="M490 272 Q530 258 568 274 Q530 288 490 272 Z"/>
      <path d="M464 288 Q504 274 544 290 Q504 304 464 288 Z"/>
      <path d="M488 306 Q528 292 566 308 Q528 322 488 306 Z"/>
    </g>
    <!-- Single central elongated nucleus per spindle -->
    <g fill="#4c1d95" stroke="#fae8ff" stroke-width="0.7">
      <ellipse cx="506" cy="255" rx="8" ry="3"/><ellipse cx="528" cy="273" rx="8" ry="3"/>
      <ellipse cx="504" cy="289" rx="8" ry="3"/><ellipse cx="526" cy="307" rx="8" ry="3"/>
    </g>
  </g>

  <!-- (ج) CARDIAC MUSCLE LM (×270) -->
  <rect x="454" y="358" width="312" height="126" rx="12" fill="#181224" stroke="#fbbf24" stroke-opacity="0.7" stroke-width="1.3"/>
  <circle cx="516" cy="421" r="48" fill="url(#de18-lm3)" stroke="#fbbf24" stroke-width="2"/>
  <clipPath id="de18-c3"><circle cx="516" cy="421" r="45"/></clipPath>
  <g clip-path="url(#de18-c3)">
    <!-- Branched anastomosing striated network -->
    <path d="M466 398 L566 398 M466 422 L566 422 M466 446 L566 446 M496 398 L516 422 M526 422 L546 446 M484 446 L502 422"
          fill="none" stroke="#f97316" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Striations & Dark Intercalated Discs -->
    <g stroke="#fed7aa" stroke-width="1.2" opacity="0.58">
      <line x1="484" y1="388" x2="484" y2="456"/><line x1="498" y1="388" x2="498" y2="456"/>
      <line x1="512" y1="388" x2="512" y2="456"/><line x1="526" y1="388" x2="526" y2="456"/>
      <line x1="540" y1="388" x2="540" y2="456"/>
    </g>
    <g stroke="#431407" stroke-width="2.6">
      <line x1="504" y1="391" x2="504" y2="405"/><line x1="532" y1="415" x2="532" y2="429"/>
      <line x1="492" y1="439" x2="492" y2="453"/>
    </g>
    <!-- Single central nucleus per cell -->
    <g fill="#451a03" stroke="#fef3c7" stroke-width="0.7">
      <ellipse cx="488" cy="398" rx="6" ry="3.2"/><ellipse cx="516" cy="422" rx="6" ry="3.2"/>
      <ellipse cx="536" cy="446" rx="6" ry="3.2"/>
    </g>
  </g>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="132" y="14" width="536" height="28" rx="14" fill="#0f172a" stroke="#fb7185" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#ffe4e6" font-size="13">ماسولکە سەرەکییەکانی لەش (شێوە ١-٩) و وردبینە وێنەی سێ جۆرە ماسولکە (شێوە ١-١٠)</text>

  <text x="122" y="76" fill="#fda4af" font-size="11.5">دیمەنی پشتەوە</text>
  <text x="318" y="76" fill="#fda4af" font-size="11.5">دیمەنی پێشەوە</text>
  <text x="610" y="74" fill="#fcd34d" font-size="11.5">شێوە ١-١٠: سێ جۆرەکەی ماسولکە شانە</text>

  <text x="220" y="168" fill="#fdba74" font-size="10.2">شۆڕە ماسولکە</text>
  <text x="220" y="218" fill="#fecdd3" font-size="9.6">سێ سەر / دووسەر</text>
  <text x="220" y="446" fill="#e0f2fe" font-size="10">پاژنەژێ</text>

  <!-- Micrograph Descriptions -->
  <text x="668" y="114" fill="#fda4af" font-size="11.5">(أ) پەیکەرە ماسولکە (×430)</text>
  <text x="668" y="138" fill="#e2e8f0" font-size="9.6">لوولەیی درێژ • میلدار • فرەناووک</text>
  <text x="668" y="158" fill="#cbd5e1" font-size="9.4">خۆویست • بەستەرەشانە ژێ پێکدێنێت</text>
  <text x="668" y="180" fill="#94a3b8" font-size="9">جووڵەی پەلەکان، قەد و ڕوو</text>

  <text x="668" y="250" fill="#f0abfc" font-size="11.5">(ب) لووسە ماسولکە (×400)</text>
  <text x="668" y="274" fill="#e2e8f0" font-size="9.6">تەشیلەیی • بێ میل • تاک ناووک</text>
  <text x="668" y="294" fill="#cbd5e1" font-size="9.4">خۆنەویست • پەڕە پێکدێنێت (بێ ژێ)</text>
  <text x="668" y="316" fill="#94a3b8" font-size="9">گەدە، ڕیخۆڵە، لوولە خوێن، منداڵدان</text>

  <text x="668" y="388" fill="#fcd34d" font-size="11.5">(ج) دڵە ماسولکە (×270)</text>
  <text x="668" y="412" fill="#e2e8f0" font-size="9.6">لوولەیی کورتی لقدار • میلدار • تاک ناووک</text>
  <text x="668" y="432" fill="#cbd5e1" font-size="9.4">خۆنەویست • تەنها لە دیواری دڵدا</text>
  <text x="668" y="454" fill="#94a3b8" font-size="9">تۆڕێک پێکدێنێت بۆ پاڵنانی خوێن</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 274, y: 168,
        labelKu: "شۆڕە ماسولکە (دێلتۆید)",
        labelEn: "Deltoid Muscle",
        desc: "پەیکەرە ماسولکە گەورە سێگۆشەییەکەی سەر شانە؛ بەرزکردنەوەی باڵ ئەنجام دەدات و نموونەی سەرەکی شێوەی ١-١١ی کتێبیشە.",
        wizariNote: "بە ژمارە لە وزاری ٢٠٢٢–٢٠٢٣ خ٢ (پ٤٤) داواکراوە: ناسینەوەی شۆڕە ماسولکە لەسەر شان!"
      },
      {
        num: 2, x: 318, y: 174,
        labelKu: "سنگە ماسولکەی سەرەکی",
        labelEn: "Pectoralis Major",
        desc: "ماسولکە گەورەکەی پێشەوەی سنگە، باڵەکان بەرەو پێشەوە و ناوەوە ڕادەکێشێت.",
        wizariNote: "ماسولکەکان سێیەکی (⅓) کێشی لەش پێکدێنن و تەنها بە ڕاکێشان ئێسک دەجووڵێنن."
      },
      {
        num: 3, x: 318, y: 232,
        labelKu: "سکە ماسولکەکان",
        labelEn: "Abdominal Muscles",
        desc: "پەیکەرە ماسولکەکانی دیواری پێشەوەی سکە کەلێنن؛ پارێزگاری لە ئەندامە ناوەکییەکان دەکەن کە ئێسک دەورەی نەداون.",
        wizariNote: "بەستنەوەی بە کەرتی ١-١: سکە کەلێن بێ ئێسکە بۆیە ماسولکەکان دیواری پێشەوەی پاڵپشتی دەکەن."
      },
      {
        num: 4, x: 338, y: 318,
        labelKu: "ڕێکە ماسولکەی ڕان و ماسولکەی دروین",
        labelEn: "Rectus Femoris & Sartorius",
        desc: "ماسولکە سەرەکییەکانی پێشەوەی ڕانن کە لە ڕاستکردنەوەی ئەژنۆ (وەک پەرچەکرداری ئەژنۆ لە بەندی ٤) ڕۆڵ دەبینن.",
        wizariNote: "لە پەرچەکرداری ئەژنۆدا ماسولکەی چوارسەری ڕان گرژدەبێت و ماسولکەی ناوەوەی ڕان خاودەبێتەوە!"
      },
      {
        num: 5, x: 122, y: 162,
        labelKu: "نیمچە لارە ماسولکە",
        labelEn: "Trapezius Muscle",
        desc: "ماسولکە پانەکەی بەشی سەرەوەی پشت و ملە، سەر و شانەکان پاڵپشتی دەکات و دەجووڵێنێت.",
        wizariNote: "لە دیمەنی پشتەوەی شێوە ١-٩دا دیارە لەگەڵ پشتەپانە ماسولکەی تەنیشتی و دووسەرەی ڕان."
      },
      {
        num: 6, x: 142, y: 440,
        labelKu: "پوزە ماسولکە و پاژنەژێ",
        labelEn: "Gastrocnemius & Achilles Tendon",
        desc: "پوزە ماسولکەی پشتەوەی لاق لە ڕێگەی پاژنەژێی بەهێزەوە بە ئێسکی پاژنە دەبەسترێتەوە.",
        wizariNote: "ژێ (Tendon) لە یەکگرتنی بەستەرەشانەکانی دەوری گورزە ماسولکەییەکان پەیدادەبێت و تەنها لە پەیکەرە ماسولکەدا هەیە!"
      },
      {
        num: 7, x: 516, y: 147,
        labelKu: "پەیکەرە ماسولکە شانە (×430)",
        labelEn: "Skeletal Muscle LM (×430)",
        desc: "خانەی درێژی لوولەیی میلدار و فرەناووکن، کۆنترۆڵیان خۆویستە و پارچە ماسولکەیان هەیە.",
        wizariNote: "تاکە جۆری ماسولکەیە کە فرەناووکە و بەستەرەشانەکانی یەکدەگرن بۆ پێکهێنانی ژێ!"
      },
      {
        num: 8, x: 516, y: 283,
        labelKu: "لووسە ماسولکە شانە (×400)",
        labelEn: "Smooth Muscle LM (×400)",
        desc: "خانەی تەشیلەیی بێ میل و تاک ناووکن، خۆنەویستن؛ لە لوولەی خوێندا ١ چینن (١ ئاراستە) و لە گەدە و ڕیخۆڵەدا ٢ چینن (بازنەیی و درێژ).",
        wizariNote: "تاکە ماسولکە شانەیە کە میلدار نییە! لە دڵ و لوولەی خوێندا پێکەوە لەگەڵ دڵەماسولکە هەن (وزاری ٢٠٢٢–٢٠٢٣ خ١)."
      },
      {
        num: 9, x: 516, y: 421,
        labelKu: "دڵە ماسولکە شانە (×270)",
        labelEn: "Cardiac Muscle LM (×270)",
        desc: "خانەی لوولەیی کورتی لقدار و میلدار و تاک ناووکن، خۆنەویستن و تەنها لە دیواری دڵدا هەن.",
        wizariNote: "لێکچوونی لەگەڵ پەیکەرە ماسولکە = میلدارێتی و بوونی پارچە ماسولکە؛ لێکچوونی لەگەڵ لووسە = خۆنەویستی و تاک ناووکی و نەبوونی ژێ!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 1-9: 3-Stage Sliding Filament Mechanism & ATP Cross-Bridge (Fig 1-12)
     ========================================================================== */
  {
    id: "diag-1-9",
    chapter: 1,
    figRef: "شێوە ١-١٢",
    title: "سێ قۆناغی خلیسکانی دەزووەکان و سووڕی پانەپرد بە وزەی ATP",
    subtitle: "Sliding Filament Contraction (Relaxed → Fully Contracted) & Cross-Bridge Cycle",
    priority: "P1",
    testedIn: "٢٠٢٠ خ٢، ٢٠٢١ خ٢ (پ٤٨)، ٢٠٢٣–٢٠٢٤ خ١، ٢٠٢٤–٢٠٢٥ خ١",
    examTip: "تەڵەی ساڵانەی پارچە ماسولکە: ١) لە کاتی گرژبووندا درێژیی ئەکتین و مایۆسین هەرگیز کورت نابێتەوە — تەنها پارچە ماسولکە کورت دەبێتەوە! ٢) تەنانەت لە باری خاوبوونەوەشدا ئەکتین و مایۆسین بەناویەکداچوون! ٣) نووکەکانی مایۆسین بەرەو ناوەوە دەچەمێنەوە و ATP بۆ جیابوونەوەی پانەپردەکان پێویستە (نەبوونی ATP = ڕەقبوونی مردوو)!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de19-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de19-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <linearGradient id="de19-myosin" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fde047"/>
    <stop offset="50%" stop-color="#f59e0b"/>
    <stop offset="100%" stop-color="#b45309"/>
  </linearGradient>
  <linearGradient id="de19-actin" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fda4af"/>
    <stop offset="50%" stop-color="#f43f5e"/>
    <stop offset="100%" stop-color="#9f1239"/>
  </linearGradient>
  <linearGradient id="de19-zline" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#38bdf8"/>
    <stop offset="50%" stop-color="#0284c7"/>
    <stop offset="100%" stop-color="#0369a1"/>
  </linearGradient>
  <marker id="de19-arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#38bdf8"/>
  </marker>
  <marker id="de19-arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fbbf24"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de19-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- LEFT MAIN PANEL: 3-Stage Sarcomere Contraction Progression (شێوە ١-١٢) -->
<g id="de19-stages-panel">
  <rect x="18" y="50" width="486" height="450" rx="14" fill="url(#de19-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="18" y="50" width="486" height="4" rx="2" fill="#f59e0b"/>

  <!-- Constant Myosin Reference Guide Lines (Vertical dashed) -->
  <line x1="166" y1="92" x2="166" y2="466" stroke="#fde047" stroke-width="1" stroke-dasharray="4,4" opacity="0.38"/>
  <line x1="356" y1="92" x2="356" y2="466" stroke="#fde047" stroke-width="1" stroke-dasharray="4,4" opacity="0.38"/>

  <!-- ===== STAGE 1: RELAXED SARCOMERE (y=98..200) ===== -->
  <g id="de19-s1">
    <rect x="34" y="96" width="454" height="106" rx="10" fill="#101d34" stroke="#334b73" stroke-width="1"/>
    <!-- Z-lines far apart (x=66 and x=456) -->
    <rect x="64" y="106" width="8" height="86" rx="3" fill="url(#de19-zline)"/>
    <rect x="450" y="106" width="8" height="86" rx="3" fill="url(#de19-zline)"/>
    <!-- Actin thin filaments attached to Z-lines (length = 148px each!) -->
    <g fill="url(#de19-actin)">
      <rect x="72" y="116" width="148" height="6" rx="3"/><rect x="72" y="146" width="148" height="6" rx="3"/><rect x="72" y="176" width="148" height="6" rx="3"/>
      <rect x="302" y="116" width="148" height="6" rx="3"/><rect x="302" y="146" width="148" height="6" rx="3"/><rect x="302" y="176" width="148" height="6" rx="3"/>
    </g>
    <!-- Central H-zone gap highlight (x=220..302) -->
    <rect x="220" y="108" width="82" height="82" fill="#38bdf8" fill-opacity="0.08" stroke="#38bdf8" stroke-opacity="0.3" stroke-dasharray="3,2"/>
    <!-- Myosin thick filaments centered (x=166..356, length = 190px constant!) -->
    <g fill="url(#de19-myosin)">
      <rect x="166" y="129" width="190" height="11" rx="5"/>
      <rect x="166" y="159" width="190" height="11" rx="5"/>
    </g>
    <!-- Myosin oval heads protruding toward actin -->
    <g fill="#fde047" stroke="#b45309" stroke-width="0.7">
      <ellipse cx="182" cy="126" rx="4" ry="2.6"/><ellipse cx="204" cy="126" rx="4" ry="2.6"/><ellipse cx="318" cy="126" rx="4" ry="2.6"/><ellipse cx="340" cy="126" rx="4" ry="2.6"/>
      <ellipse cx="182" cy="143" rx="4" ry="2.6"/><ellipse cx="204" cy="143" rx="4" ry="2.6"/><ellipse cx="318" cy="143" rx="4" ry="2.6"/><ellipse cx="340" cy="143" rx="4" ry="2.6"/>
      <ellipse cx="182" cy="156" rx="4" ry="2.6"/><ellipse cx="204" cy="156" rx="4" ry="2.6"/><ellipse cx="318" cy="156" rx="4" ry="2.6"/><ellipse cx="340" cy="156" rx="4" ry="2.6"/>
      <ellipse cx="182" cy="173" rx="4" ry="2.6"/><ellipse cx="204" cy="173" rx="4" ry="2.6"/><ellipse cx="318" cy="173" rx="4" ry="2.6"/><ellipse cx="340" cy="173" rx="4" ry="2.6"/>
    </g>
  </g>

  <!-- ===== STAGE 2: CONTRACTING SARCOMERE (y=222..328) ===== -->
  <g id="de19-s2">
    <rect x="34" y="222" width="454" height="106" rx="10" fill="#101d34" stroke="#f59e0b" stroke-opacity="0.5" stroke-width="1.2"/>
    <!-- Z-lines moved inward (x=96 and x=418) -->
    <rect x="94" y="232" width="8" height="86" rx="3" fill="url(#de19-zline)"/>
    <rect x="420" y="232" width="8" height="86" rx="3" fill="url(#de19-zline)"/>
    <!-- Inward pull arrows on Z-lines -->
    <line x1="60" y1="275" x2="88" y2="275" stroke="#38bdf8" stroke-width="2.6" marker-end="url(#de19-arr-cyan)"/>
    <line x1="462" y1="275" x2="434" y2="275" stroke="#38bdf8" stroke-width="2.6" marker-end="url(#de19-arr-cyan)"/>
    <!-- Actin filaments STILL EXACTLY 148px long! -->
    <g fill="url(#de19-actin)">
      <rect x="102" y="242" width="148" height="6" rx="3"/><rect x="102" y="272" width="148" height="6" rx="3"/><rect x="102" y="302" width="148" height="6" rx="3"/>
      <rect x="272" y="242" width="148" height="6" rx="3"/><rect x="272" y="272" width="148" height="6" rx="3"/><rect x="272" y="302" width="148" height="6" rx="3"/>
    </g>
    <!-- Narrowed H-zone (x=250..272) -->
    <rect x="250" y="234" width="22" height="82" fill="#fbbf24" fill-opacity="0.14"/>
    <!-- Myosin STILL EXACTLY 190px long! -->
    <g fill="url(#de19-myosin)">
      <rect x="166" y="255" width="190" height="11" rx="5"/>
      <rect x="166" y="285" width="190" height="11" rx="5"/>
    </g>
    <!-- Engaged cross-bridge heads bending inward -->
    <g fill="#fef08a" stroke="#92400e" stroke-width="0.8">
      <ellipse cx="188" cy="251" rx="4.5" ry="3" transform="rotate(24 188 251)"/><ellipse cx="218" cy="251" rx="4.5" ry="3" transform="rotate(24 218 251)"/>
      <ellipse cx="304" cy="251" rx="4.5" ry="3" transform="rotate(-24 304 251)"/><ellipse cx="334" cy="251" rx="4.5" ry="3" transform="rotate(-24 334 251)"/>
      <ellipse cx="188" cy="299" rx="4.5" ry="3" transform="rotate(-24 188 299)"/><ellipse cx="218" cy="299" rx="4.5" ry="3" transform="rotate(-24 218 299)"/>
      <ellipse cx="304" cy="299" rx="4.5" ry="3" transform="rotate(24 304 299)"/><ellipse cx="334" cy="299" rx="4.5" ry="3" transform="rotate(24 334 299)"/>
    </g>
  </g>

  <!-- ===== STAGE 3: FULLY CONTRACTED SARCOMERE (y=348..454) ===== -->
  <g id="de19-s3">
    <rect x="34" y="348" width="454" height="106" rx="10" fill="#181224" stroke="#f43f5e" stroke-opacity="0.7" stroke-width="1.4"/>
    <!-- Z-lines closest (x=114 and x=400) -->
    <rect x="114" y="358" width="8" height="86" rx="3" fill="url(#de19-zline)"/>
    <rect x="400" y="358" width="8" height="86" rx="3" fill="url(#de19-zline)"/>
    <!-- Actin filaments STILL 148px — now meeting/overlapping at center x=261 (H-zone VANISHED!) -->
    <g fill="url(#de19-actin)">
      <rect x="122" y="368" width="148" height="6" rx="3"/><rect x="122" y="398" width="148" height="6" rx="3"/><rect x="122" y="428" width="148" height="6" rx="3"/>
      <rect x="252" y="368" width="148" height="6" rx="3"/><rect x="252" y="398" width="148" height="6" rx="3"/><rect x="252" y="428" width="148" height="6" rx="3"/>
    </g>
    <!-- Myosin STILL 190px -->
    <g fill="url(#de19-myosin)">
      <rect x="166" y="381" width="190" height="11" rx="5"/>
      <rect x="166" y="411" width="190" height="11" rx="5"/>
    </g>
  </g>

  <!-- Bottom Measurement Bracket proving Myosin length constant -->
  <path d="M166 472 L166 480 L356 480 L356 472" fill="none" stroke="#fde047" stroke-width="1.8"/>
</g>

<!-- RIGHT PANEL: Molecular Zoom of Cross-Bridge & ATP Detachment Cycle -->
<g id="de19-atp-panel">
  <rect x="518" y="50" width="264" height="450" rx="14" fill="url(#de19-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="518" y="50" width="264" height="4" rx="2" fill="#10b981"/>

  <!-- Step A: Actin Twisted Beads + Myosin Oval Head Binding (Cross-Bridge) -->
  <rect x="534" y="86" width="232" height="132" rx="12" fill="#101d34" stroke="#f43f5e" stroke-opacity="0.55" stroke-width="1.2"/>
  <!-- Twisted actin beads strand -->
  <g fill="#f43f5e" stroke="#ffe4e6" stroke-width="0.9">
    <circle cx="556" cy="128" r="10"/><circle cx="576" cy="122" r="10"/><circle cx="596" cy="128" r="10"/>
    <circle cx="616" cy="122" r="10"/><circle cx="636" cy="128" r="10"/><circle cx="656" cy="122" r="10"/>
    <circle cx="676" cy="128" r="10"/><circle cx="696" cy="122" r="10"/><circle cx="716" cy="128" r="10"/><circle cx="736" cy="122" r="10"/>
  </g>
  <!-- Myosin thick shaft + oval head locked between actin beads (پانەپرد) -->
  <rect x="546" y="182" width="208" height="16" rx="8" fill="url(#de19-myosin)"/>
  <path d="M626 184 C630 162 638 150 644 136" fill="none" stroke="#f59e0b" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="646" cy="136" rx="12" ry="8" fill="#fde047" stroke="#92400e" stroke-width="1.4" transform="rotate(-22 646 136)"/>
  <!-- Inward power-stroke curved arrow -->
  <path d="M664 156 Q638 164 606 154" fill="none" stroke="#fbbf24" stroke-width="2.6" marker-end="url(#de19-arr-gold)"/>

  <!-- Step B: ATP Detaches Cross-Bridge -->
  <rect x="534" y="234" width="232" height="122" rx="12" fill="#0d232a" stroke="#10b981" stroke-opacity="0.65" stroke-width="1.3"/>
  <g fill="#f43f5e" stroke="#ffe4e6" stroke-width="0.8" opacity="0.82">
    <circle cx="566" cy="264" r="8.5"/><circle cx="584" cy="260" r="8.5"/><circle cx="602" cy="264" r="8.5"/>
    <circle cx="620" cy="260" r="8.5"/><circle cx="638" cy="264" r="8.5"/><circle cx="656" cy="260" r="8.5"/>
    <circle cx="674" cy="264" r="8.5"/><circle cx="692" cy="260" r="8.5"/><circle cx="710" cy="264" r="8.5"/>
  </g>
  <rect x="550" y="318" width="200" height="14" rx="7" fill="url(#de19-myosin)"/>
  <!-- Detached myosin head + glowing ATP starburst -->
  <path d="M636 320 C646 306 654 298 662 292" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="666" cy="290" rx="11" ry="7" fill="#fde047" stroke="#92400e" stroke-width="1.2"/>
  <!-- Glowing ATP Pill -->
  <ellipse cx="698" cy="292" rx="22" ry="13" fill="#10b981" stroke="#a7f3d0" stroke-width="1.6"/>

  <!-- Step C: Rigor Mortis / All-or-None Warning Card -->
  <rect x="534" y="372" width="232" height="114" rx="12" fill="#23121e" stroke="#fb7185" stroke-opacity="0.65" stroke-width="1.3"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="148" y="14" width="504" height="28" rx="14" fill="#0f172a" stroke="#f59e0b" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#fef3c7" font-size="13">میکانیزمی خلیسکانی دەزووەکان (شێوە ١-١٢) و سووڕی پانەپرد بە وزەی ATP</text>

  <text x="261" y="74" fill="#fcd34d" font-size="12">سێ باری پارچە ماسولکە (درێژیی ئەکتین و مایۆسین ناگۆڕێت!)</text>
  <text x="650" y="74" fill="#6ee7b7" font-size="11.5">دروستبوون و هەڵوەشاندنی پانەپرد</text>

  <text x="261" y="114" fill="#bae6fd" font-size="10.5">١. ماسولکەی خاوبووەوە (بەناویەکداچوون هەیە!)</text>
  <text x="261" y="240" fill="#fde68a" font-size="10.5">٢. ماسولکە گرژدەبێت (هێڵی Z بەرەو ناوەڕاست)</text>
  <text x="261" y="366" fill="#fda4af" font-size="10.5">٣. تەواو گرژبوو (بۆشایی ناوەڕاست ون دەبێت!)</text>
  <text x="261" y="494" fill="#fde047" font-size="10">درێژی دەزوولەی مایۆسین و ئەکتین لە هەر ٣ قۆناغدا جێگیرە</text>

  <text x="650" y="106" fill="#fda4af" font-size="10.5">نووکی مایۆسین لە نێوان مۆرووەکانی ئەکتین</text>
  <text x="650" y="210" fill="#fde68a" font-size="9.5">پانەپرد بەرەو ناوەوە دەچەمێتەوە</text>

  <text x="698" y="296" fill="#042f2e" font-size="10.5" font-weight="900">ATP</text>
  <text x="650" y="348" fill="#a7f3d0" font-size="9.8">وزەی ATP پانەپردەکان هەڵدەوەشێنێتەوە</text>

  <text x="650" y="396" fill="#fda4af" font-size="11">تەڵەی کەشەنگبوون و ڕەقبوونی مردوو</text>
  <text x="650" y="418" fill="#e2e8f0" font-size="9.4">نەمانی ATP ← مایۆسین لە ئەکتین جیانابێتەوە!</text>
  <text x="650" y="440" fill="#fde68a" font-size="9.6">یاسای گشت یان هیچ (بۆ ماسولکە ڕیشاڵ)</text>
  <text x="650" y="460" fill="#cbd5e1" font-size="9.2">هێزی گرژبوون = ژمارەی ڕیشاڵە ئاگادارکراوەکان</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 68, y: 150,
        labelKu: "هێڵی Z",
        labelEn: "Z Line",
        desc: "پێکهاتە ستوونییەکەی دوو جەمسەری پارچە ماسولکەیە کە تەنها دەزوولە باریکەکانی ئەکتین لەسەری ڕاگیردەبن؛ لە کاتی گرژبووندا بەرەو ناوەڕاست ڕادەکێشرێت.",
        wizariNote: "ئاگاداربە! تەنها ئەکتین بە هێڵی Zـەوە بەستراوە (مایۆسین ڕاستەوخۆ پێوەی نابەسترێت) و درێژی هێڵی Z کورت نابێتەوە!"
      },
      {
        num: 2, x: 138, y: 119,
        labelKu: "دەزوولەی ئەکتین (باریک)",
        labelEn: "Actin Thin Filament",
        desc: "دەزوولە پرۆتینییە باریکەکانن لە شێوەی مۆرووی لوولبوودان؛ لە کاتی گرژبووندا بە نێوان مایۆسیندا دەخلیسکن بەبێ ئەوەی درێژییان کورت ببێتەوە.",
        wizariNote: "تەڵەی وزاری ٢٠٢٣–٢٠٢٤ خ١: نووکە هێلکەییەکان لەسەر مایۆسینن نەک ئەکتین! ئەکتین مۆرووە لوولبووەکانە."
      },
      {
        num: 3, x: 206, y: 164,
        labelKu: "دەزوولەی مایۆسین (ئەستوور)",
        labelEn: "Myosin Thick Filament",
        desc: "دەزوولە پرۆتینییە ئەستوورەکانی ناوەڕاستی پارچە ماسولکەن کە نووکی هێلکەییان هەیە؛ لە کاتی گرژبووندا درێژییان ناگۆڕێت.",
        wizariNote: "درێژی مایۆسین لە هەر سێ قۆناغی خاوبوونەوە، گرژبوون و تەواو گرژبووندا هەمان درێژییە!"
      },
      {
        num: 4, x: 261, y: 138,
        labelKu: "بۆشایی ناوەڕاست لە باری خاوبوونەوەدا",
        labelEn: "Central Gap (Relaxed State)",
        desc: "لە باری خاوبوونەوەدا دەزوولەکانی ئەکتین و مایۆسین بەناویەکداچوون، بەڵام جەمسەرە ناوەکییەکانی ئەکتین ناگەنە سەر یەک و بۆشاییەک دەمێنێتەوە.",
        wizariNote: "تەڵەی باو: لە باری خاوبوونەوەشدا بەناویەکداچوون (Overlap) لە نێوان ئەکتین و مایۆسیندا هەیە!"
      },
      {
        num: 5, x: 100, y: 275,
        labelKu: "نزیکبوونەوەی هێڵەکانی Z لە کاتی گرژبووندا",
        labelEn: "Sarcomere Shortening",
        desc: "کاتێک نووکەکانی مایۆسین بەرەو ناوەوە دەچەمێنەوە، ئەکتین و هێڵەکانی Z بەرەو چەق ڕادەکێشن و مەودای پارچە ماسولکە کورت دەبێتەوە.",
        wizariNote: "تەنها پارچە ماسولکە و ماسولکە ڕیشاڵ کورت دەبنەوە، نەک ئەکتین و مایۆسین!"
      },
      {
        num: 6, x: 261, y: 400,
        labelKu: "ونبوونی بۆشایی ناوەڕاست (تەواو گرژبوو)",
        labelEn: "Fully Contracted Sarcomere",
        desc: "لە باری تەواو گرژبوودا، دەزوولەکانی ئەکتین لە هەردوو لاوە دەگەنە سەر یەک لە چەقدا و بۆشایی ناوەڕاست بە تەواوی ون دەبێت.",
        wizariNote: "وزاری ٢٠٢٠ خ٢ و ٢٠٢١ خ٢: لە قۆناغی تەواو گرژبوودا هێڵەکانی Z زۆر نزیکن و بۆشایی ناوەڕاست نامێنێت."
      },
      {
        num: 7, x: 646, y: 144,
        labelKu: "پانەپرد (Cross-bridge)",
        labelEn: "Myosin–Actin Cross-Bridge",
        desc: "بەستنەوەی نووکی هێلکەیی دەزوولەی مایۆسینە بە شوێنی نێوان مۆرووەکانی ئەکتینەوە پاش گەیشتنی دەمارەڕاگەیاندن، و چەمانەوەی بەرەو ناوەوە.",
        wizariNote: "تەڵەی ئاراستە: نووکەکانی مایۆسین بەرەو ناوەوە دەچەمێنەوە نەک بەرەو دەرەوە!"
      },
      {
        num: 8, x: 698, y: 292,
        labelKu: "ڕۆڵی وزەی ATP لە هەڵوەشاندنەوەی پانەپرددا",
        labelEn: "ATP Detachment & Rigor Mortis",
        desc: "وزەی ATP پێویستە بۆ هەڵوەشاندنی پانەپردەکان و جیاکردنەوەی مایۆسین لە ئەکتین تا ماسولکە خاوبێتەوە یان گرژبوونەکە دووبارە بێتەوە.",
        wizariNote: "بە نەبوونی ATP (دوای مردن)، پانەپردەکان بە بەستراوی دەمێننەوە و ڕەقبوونی مردوو (Rigor mortis) ڕوودەدات!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 1-10: Antagonistic Arm Muscles (Biceps & Triceps) (Fig 1-13)
     ========================================================================== */
  {
    id: "diag-1-10",
    chapter: 1,
    figRef: "شێوە ١-١٣",
    title: "جووتی هاودژی ماسولکەی دووسەر و سێ سەری باڵ و بنەچە و جێبەست",
    subtitle: "Antagonistic Arm Muscles (Biceps Flexor vs Triceps Extensor) & Energy Order",
    priority: "P1",
    testedIn: "٢٠٢١ خ١ (پ٣٠)، ٢٠٢٣ خ١، ٢٠٢٤ خ٢",
    examTip: "تەڵەی ساڵانە لە شێوە ١-١٣: هەردوو ماسولکەی دووسەر (گرژۆک) و سێ سەر (کشۆک) هەمان خاڵی بنەچەیان هەیە ئەویش ئێسکی دەفەی شانە! بەڵام خاڵی جێبەستیان جیاوازە: دووسەر = کەوەرە؛ سێ سەر = زەند! کاتێک سێ سەر گرژدەبێت باڵ ڕاست دەبێتەوە (ناچەمێتەوە)!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de110-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de110-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <linearGradient id="de110-bone" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#cbb084"/>
    <stop offset="50%" stop-color="#f8ebd0"/>
    <stop offset="100%" stop-color="#a88652"/>
  </linearGradient>
  <linearGradient id="de110-contract" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#fb7185"/>
    <stop offset="50%" stop-color="#e11d48"/>
    <stop offset="100%" stop-color="#881337"/>
  </linearGradient>
  <linearGradient id="de110-relax" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#fca5a5" stop-opacity="0.72"/>
    <stop offset="100%" stop-color="#9f1239" stop-opacity="0.58"/>
  </linearGradient>
  <marker id="de110-arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fbbf24"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de110-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- RIGHT PANEL (RTL First): (أ) FLEXION — Biceps Contracted, Triceps Relaxed -->
<g id="de110-flex">
  <rect x="410" y="50" width="372" height="354" rx="14" fill="url(#de110-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="410" y="50" width="372" height="4" rx="2" fill="#f43f5e"/>

  <!-- Scapula (ئێسکی دەفە — Shared Origin) -->
  <path d="M626 92 C664 88 708 112 712 152 C714 176 694 202 674 208 L644 150 Z"
        fill="url(#de110-bone)" stroke="#fef3c7" stroke-width="1.6"/>
  <!-- Humerus (بازوو) -->
  <path d="M628 124 C638 112 656 116 656 136 L650 296 C648 310 624 310 622 296 L624 136 Z"
        fill="url(#de110-bone)" stroke="#fef3c7" stroke-width="1.6"/>
  <!-- Flexed Forearm: Ulna (bottom/back) & Radius (top/front) angled up-left -->
  <path d="M636 306 L468 258 L466 244 L624 288 C638 292 646 300 636 306 Z"
        fill="url(#de110-bone)" stroke="#fef3c7" stroke-width="1.4"/>
  <path d="M618 282 L470 232 L474 218 L622 268 Z"
        fill="url(#de110-bone)" stroke="#fef3c7" stroke-width="1.5"/>

  <!-- CONTRACTED BICEPS (ماسولکەی دووسەر — Bulging Thick Anterior) -->
  <path d="M626 128 C606 144 584 174 584 212 C584 242 600 264 614 272 C626 262 630 232 630 202 C630 166 632 142 626 128 Z"
        fill="url(#de110-contract)" stroke="#ffe4e6" stroke-width="1.6"/>
  <!-- Biceps White Tendons (Origin at Scapula, Insertion at Radius!) -->
  <path d="M630 124 L646 114 M608 268 L580 260" stroke="#f8fafc" stroke-width="5.5" stroke-linecap="round"/>

  <!-- RELAXED TRICEPS (ماسولکەی سێ سەر — Elongated Thin Posterior) -->
  <path d="M658 134 C674 156 678 214 666 286 L650 286 C656 226 658 172 652 138 Z"
        fill="url(#de110-relax)" stroke="#fda4af" stroke-width="1.2"/>
  <path d="M656 134 L662 118 M658 286 L644 304" stroke="#e2e8f0" stroke-width="4.5" stroke-linecap="round"/>

  <!-- Upward Flexion Motion Arc -->
  <path d="M484 316 Q448 280 462 246" fill="none" stroke="#fbbf24" stroke-width="3" marker-end="url(#de110-arr-gold)"/>
</g>

<!-- LEFT PANEL: (ب) EXTENSION — Triceps Contracted, Biceps Relaxed -->
<g id="de110-extend">
  <rect x="18" y="50" width="376" height="354" rx="14" fill="url(#de110-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="18" y="50" width="376" height="4" rx="2" fill="#38bdf8"/>

  <!-- Scapula (ئێسکی دەفە — Shared Origin) -->
  <path d="M222 92 C260 88 304 112 308 152 C310 176 290 202 270 208 L240 150 Z"
        fill="url(#de110-bone)" stroke="#fef3c7" stroke-width="1.6"/>
  <!-- Humerus -->
  <path d="M224 124 C234 112 252 116 252 136 L248 288 C246 300 222 300 220 288 L220 136 Z"
        fill="url(#de110-bone)" stroke="#fef3c7" stroke-width="1.6"/>
  <!-- Extended Straight Forearm (Radius left/front, Ulna right/back) -->
  <path d="M222 292 L124 360 L114 348 L214 282 Z" fill="url(#de110-bone)" stroke="#fef3c7" stroke-width="1.5"/>
  <path d="M244 298 L142 374 L132 364 L234 288 C246 286 252 292 244 298 Z" fill="url(#de110-bone)" stroke="#fef3c7" stroke-width="1.5"/>

  <!-- RELAXED BICEPS (Anterior Thin) -->
  <path d="M222 130 C206 158 202 214 212 276 L224 274 C222 222 224 166 226 132 Z"
        fill="url(#de110-relax)" stroke="#fda4af" stroke-width="1.2"/>
  <path d="M224 128 L240 114 M214 274 L196 296" stroke="#e2e8f0" stroke-width="4.5" stroke-linecap="round"/>

  <!-- CONTRACTED TRICEPS (Posterior Bulging Thick!) -->
  <path d="M254 134 C284 156 292 214 272 284 L250 284 C256 226 258 170 250 138 Z"
        fill="url(#de110-contract)" stroke="#ffe4e6" stroke-width="1.6"/>
  <!-- Triceps White Tendons (Origin at Scapula, Insertion at Ulna olecranon!) -->
  <path d="M254 134 L258 118 M262 282 L248 296" stroke="#f8fafc" stroke-width="5.5" stroke-linecap="round"/>

  <!-- Downward Extension Motion Arc -->
  <path d="M104 290 Q96 324 114 348" fill="none" stroke="#fbbf24" stroke-width="3" marker-end="url(#de110-arr-gold)"/>
</g>

<!-- BOTTOM ENERGY & FATIGUE BAR (Glucose → Glycogen → Fat + Oxygen Debt) -->
<g id="de110-energy">
  <rect x="18" y="418" width="764" height="82" rx="12" fill="#101d34" stroke="#10b981" stroke-opacity="0.55" stroke-width="1.2"/>
  <!-- 3 Fuel Pills -->
  <rect x="614" y="434" width="146" height="50" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="1.3"/>
  <rect x="442" y="434" width="146" height="50" rx="10" fill="#1e3a5f" stroke="#38bdf8" stroke-width="1.3"/>
  <rect x="270" y="434" width="146" height="50" rx="10" fill="#451a03" stroke="#fbbf24" stroke-width="1.3"/>
  <!-- Oxygen Debt & Lactic Acid Box -->
  <rect x="34" y="434" width="212" height="50" rx="10" fill="#3b0d17" stroke="#fb7185" stroke-width="1.3"/>
  <!-- RTL Arrows between fuels -->
  <line x1="610" y1="459" x2="592" y2="459" stroke="#fbbf24" stroke-width="2.4" marker-end="url(#de110-arr-gold)"/>
  <line x1="438" y1="459" x2="420" y2="459" stroke="#fbbf24" stroke-width="2.4" marker-end="url(#de110-arr-gold)"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="140" y="14" width="520" height="28" rx="14" fill="#0f172a" stroke="#f43f5e" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#ffe4e6" font-size="13">جووتی هاودژی ماسولکەی دووسەر و سێ سەری باڵ (شێوە ١-١٣) و ڕیزبەندی وزەی ماسولکە</text>

  <text x="596" y="74" fill="#fda4af" font-size="12">(أ) چەماندنەوەی باڵ: دووسەر گرژ + سێ سەر خاو</text>
  <text x="206" y="74" fill="#7dd3fc" font-size="12">(ب) ڕاستکردنەوەی باڵ: سێ سەر گرژ + دووسەر خاو</text>

  <text x="722" y="138" fill="#fef3c7" font-size="10.5">دەفە (بنەچە)</text>
  <text x="546" y="196" fill="#fda4af" font-size="10.5">دووسەر (گرژۆک)</text>
  <text x="726" y="232" fill="#cbd5e1" font-size="10">سێ سەر (خاو)</text>
  <text x="530" y="218" fill="#fde68a" font-size="10">جێبەست: کەوەرە</text>
  <text x="542" y="318" fill="#cbd5e1" font-size="9.8">ئێسکی زەند</text>
  <text x="596" y="384" fill="#fde68a" font-size="10">تەنها بە ڕاکێشان ئێسک دەجووڵێت (پاڵنان نییە!)</text>

  <text x="320" y="138" fill="#fef3c7" font-size="10.5">دەفە (بنەچە)</text>
  <text x="326" y="224" fill="#fda4af" font-size="10.5">سێ سەر (کشۆک گرژ)</text>
  <text x="150" y="210" fill="#cbd5e1" font-size="10">دووسەر (خاو)</text>
  <text x="292" y="316" fill="#fde68a" font-size="10">جێبەست: زەند</text>
  <text x="190" y="386" fill="#7dd3fc" font-size="10">ئانیشک ڕاست دەبێتەوە</text>

  <!-- Energy Strip Labels -->
  <text x="687" y="454" fill="#a7f3d0" font-size="11">١. گلوکۆزی خوێن</text>
  <text x="687" y="472" fill="#cbd5e1" font-size="9.2">سەرچاوەی یەکەم</text>
  <text x="515" y="454" fill="#bae6fd" font-size="11">٢. گلایکۆجینی کۆکراوە</text>
  <text x="515" y="472" fill="#cbd5e1" font-size="9.2">کاتی نەمانی گلوکۆزی پێویست</text>
  <text x="343" y="454" fill="#fde68a" font-size="11">٣. گەردەکانی چەوری</text>
  <text x="343" y="472" fill="#cbd5e1" font-size="9.2">بەرزترین خەستی وزە</text>
  <text x="140" y="454" fill="#fda4af" font-size="10.8">کەمی ئۆکسجین و ماندووبوون</text>
  <text x="140" y="472" fill="#fecdd3" font-size="9.2">کەڵەکەبوونی ترشی ماست + ئازار</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 678, y: 146,
        labelKu: "ئێسکی دەفەی شان (خاڵی بنەچەی هاوبەش)",
        labelEn: "Scapula (Shared Origin)",
        desc: "ئێسکە جێگیرەکەیە کە خاڵی بنەچەی هەردوو ماسولکەی دووسەر و سێ سەری باڵە؛ لە کاتی گرژبووندا ناجووڵێت.",
        wizariNote: "خاڵی لێکچوونی دووسەر و سێ سەر: هەردووکیان خاڵی بنەچەیان ئێسکی دەفەی شانە (سەر بە پەلە پەیکەر)!"
      },
      {
        num: 2, x: 604, y: 204,
        labelKu: "ماسولکەی دووسەر (گرژۆکە ماسولکە)",
        labelEn: "Biceps (Flexor Muscle)",
        desc: "لە پێشەوەی بازووە؛ کاتێک گرژ دەبێت کەوەرە بەرەو سەرەوە ڕادەکێشێت و جومگەی ئانیشک دەچەمێتەوە (لەم کاتەدا سێ سەر خاودەبێتەوە).",
        wizariNote: "جیاوازی دووسەر لە سێ سەر: گرژۆکە و جێبەستەکەی ئێسکی کەوەرەیە!"
      },
      {
        num: 3, x: 582, y: 262,
        labelKu: "ژێ و خاڵی جێبەستی دووسەر (ئێسکی کەوەرە)",
        labelEn: "Tendon & Biceps Insertion (Radius)",
        desc: "پەتی ڕیشاڵیی بەستەرەشانەیە ماسولکەی دووسەر بە ئێسکە جووڵاوەکەی کەوەرە دەبەستێت؛ کاتی گرژبوون جێبەست لە بنەچە نزیک دەبێتەوە.",
        wizariNote: "ژێ بەستەرەشانەی ڕیشاڵیی نیمچە ڕەقە و ماسولکە بە بەرگە ئێسک دەبەستێت."
      },
      {
        num: 4, x: 274, y: 214,
        labelKu: "ماسولکەی سێ سەر (کشۆکە ماسولکە)",
        labelEn: "Triceps (Extensor Muscle)",
        desc: "لە پشتەوەی بازووە؛ کاتێک گرژ دەبێت ئێسکی زەند ڕادەکێشێت و ئانیشک و باڵ ڕاست دەبنەوە (لەم کاتەدا دووسەر خاودەبێتەوە).",
        wizariNote: "تەڵەی کلاسیک: گرژبوونی سێ سەر باڵ ڕاست دەکاتەوە نەک بیچەمێنێتەوە!"
      },
      {
        num: 5, x: 244, y: 294,
        labelKu: "خاڵی جێبەستی سێ سەر (ئێسکی زەند)",
        labelEn: "Triceps Insertion (Ulna)",
        desc: "خاڵی بەستنەوەی ژێی ماسولکەی سێ سەرە بە جەمسەری سەرەوەی ئێسکی زەندەوە بۆ ڕاستکردنەوەی باسک.",
        wizariNote: "بیرت بێت: دووسەر ← کەوەرە (Radius)؛ سێ سەر ← زەند (Ulna)!"
      },
      {
        num: 6, x: 638, y: 204,
        labelKu: "ئێسکی بازوو",
        labelEn: "Humerus",
        desc: "درێژە ئێسکی بەشی سەرەوەی باڵە کە دووسەر لە پێشییەوە و سێ سەر لە پشتییەوەیە و بە نێوانیاندا جومگەی شان و ئانیشک دەبەستێت.",
        wizariNote: "بازوو لە جەمسەری سەرەوەی جومگەی گۆیی (شان) و لە خوارەوەی جومگەی ڕێزەیی (ئانیشک) پێکدێنێت."
      },
      {
        num: 7, x: 515, y: 459,
        labelKu: "ڕیزبەندیی سەرچاوەکانی وزەی ماسولکە",
        labelEn: "Muscle Energy Hierarchy",
        desc: "ماسولکە سەرەتا گلوکۆزی خوێن بەکاردێنێت، پاشان گلایکۆجینی کۆکراوە، پاشان چەوری کە بەرزترین خەستی وزەی تێدایە.",
        wizariNote: "وزاری بەردەوام: ڕیزبەندی وزە = گلوکۆز ← گلایکۆجین ← چەوری! کاتێک ATP بەکارهاتوو > بەرهەمهاتوو، ماندووبوون ڕوودەدات."
      },
      {
        num: 8, x: 140, y: 459,
        labelKu: "کەمی ئۆکسجین و ترشی ماست",
        labelEn: "Oxygen Debt & Lactic Acid",
        desc: "لە وەرزشی قورسدا کەمی کاتیی ئۆکسجین دەبێتە هۆی کەڵەکەبوونی ترشی ماست، ئازاری ماسولکە، و هەناسەدانی خێرا و قووڵ دوای ڕاهێنان.",
        wizariNote: "تەنانەت ئەگەر دەمارەڕاگەیاندنیش بەردەوام بێت، کاتی نەمانی ATPی پێویست چالاکیی کۆنترۆڵکراوی ماسولکە دەوەستێت."
      }
    ]
  }
,
  /* ==========================================================================
     DIAGRAM 2-5: Artery, Vein & Single-File Capillary Cutaways (Fig 2-4, 2-5, 2-6)
     ========================================================================== */
  {
    id: "diag-2-5",
    chapter: 2,
    figRef: "شێوە ٢-٤، ٢-٥ (×1,200) و ٢-٦",
    title: "بەراوردی وردی خوێنبەر، خوێنهێنەر و وردبینە وێنەی موولوولەی خوێن (×1,200)",
    subtitle: "3-Layer Artery & Valved Vein Cutaways, Single-File Capillary LM & Flow Order",
    priority: "P0",
    testedIn: "٢٠٢٢–٢٠٢٣ خ٢ (پ١٥)، ٢٠٢٣–٢٠٢٤ خ٢ (پ٨)، ٢٠٢٤–٢٠٢٥ خ١ (پ٨)",
    examTip: "سێ تەڵەی زێڕین: ١) خوێنبەر و خوێنهێنەر هەمان ڕیزبەندی سێ چینییان هەیە لە ناوەوە بۆ دەرەوە (ڕووکەشە ← لووسە ماسولکە ← بەستەرە شانە)، بەڵام لووسە ماسولکەی خوێنبەر زۆر ئەستوورترە و زمانەی نییە! ٢) موولوولەی خوێن تەنها ١ چین خانەی تەختە و خڕۆکە سوورەکان بە یەک ڕیز تێیدا دەجووڵێن! ٣) ئاراستەی خوێن هەمیشە: خوێنبەر ← موولوولە ← خوێنهێنەر!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de25-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de25-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <linearGradient id="de25-art-outer" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#9f1239"/><stop offset="48%" stop-color="#fb7185"/><stop offset="100%" stop-color="#881337"/>
  </linearGradient>
  <linearGradient id="de25-art-musc" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#dc2626"/><stop offset="50%" stop-color="#f87171"/><stop offset="100%" stop-color="#991b1b"/>
  </linearGradient>
  <linearGradient id="de25-vein-outer" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#1e3a8a"/><stop offset="50%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#172554"/>
  </linearGradient>
  <linearGradient id="de25-vein-musc" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#2563eb"/><stop offset="50%" stop-color="#93c5fd"/><stop offset="100%" stop-color="#1d4ed8"/>
  </linearGradient>
  <radialGradient id="de25-rbc" cx="40%" cy="35%" r="60%">
    <stop offset="0%" stop-color="#fca5a5"/><stop offset="55%" stop-color="#ef4444"/><stop offset="100%" stop-color="#7f1d1d"/>
  </radialGradient>
  <marker id="de25-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fb7185"/>
  </marker>
  <marker id="de25-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#60a5fa"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de25-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- COLUMN 1 (RIGHT RTL): ARTERY 3D CUTAWAY (شێوە ٢-٤) -->
<g id="de25-artery">
  <rect x="536" y="50" width="246" height="340" rx="14" fill="url(#de25-panel)" stroke="#ef4444" stroke-opacity="0.55" stroke-width="1.3"/>
  <rect x="536" y="50" width="246" height="4" rx="2" fill="#ef4444"/>

  <!-- Telescoped 3D Artery Cylinder (Thick Smooth Muscle + Elastic Wall, Narrow Lumen) -->
  <!-- Outer Connective Tissue Sleeve -->
  <path d="M584 128 L584 316 A75 24 0 0 0 734 316 L734 128 Z" fill="url(#de25-art-outer)" stroke="#fecdd3" stroke-width="1.3"/>
  <ellipse cx="659" cy="128" rx="75" ry="24" fill="#be123c" stroke="#fecdd3" stroke-width="1.4"/>
  <!-- VERY THICK Middle Smooth Muscle + Elastic Ring -->
  <path d="M598 112 L598 128 A61 19 0 0 0 720 128 L720 112 Z" fill="url(#de25-art-musc)" stroke="#fca5a5" stroke-width="1.2"/>
  <ellipse cx="659" cy="112" rx="61" ry="19" fill="#ef4444" stroke="#ffe4e6" stroke-width="1.3"/>
  <!-- Elastic wavy band indicator -->
  <ellipse cx="659" cy="112" rx="46" ry="14" fill="none" stroke="#fde68a" stroke-width="2" stroke-dasharray="4,2"/>
  <!-- Inner Endothelium (1-cell lining) -->
  <path d="M626 98 L626 112 A33 10.5 0 0 0 692 112 L692 98 Z" fill="#fda4af" stroke="#fff1f2" stroke-width="1.1"/>
  <ellipse cx="659" cy="98" rx="33" ry="10.5" fill="#450a0a" stroke="#ffe4e6" stroke-width="1.3"/>

  <!-- Front Cutaway Window showing Thick Muscular Wall & High-Pressure Flow (NO VALVES!) -->
  <path d="M604 166 L714 166 L714 316 C694 328 624 328 604 316 Z" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.2"/>
  <rect x="604" y="166" width="22" height="150" fill="#ef4444" opacity="0.88"/>
  <rect x="692" y="166" width="22" height="150" fill="#ef4444" opacity="0.88"/>
  <!-- Narrow pulsing lumen -->
  <rect x="626" y="166" width="66" height="150" fill="#2b070e"/>
  <!-- High pressure arrow down (away from heart) -->
  <line x1="659" y1="184" x2="659" y2="296" stroke="#fb7185" stroke-width="4" marker-end="url(#de25-arr-red)"/>
  <ellipse cx="644" cy="224" rx="8" ry="5" fill="url(#de25-rbc)"/>
  <ellipse cx="674" cy="260" rx="8" ry="5" fill="url(#de25-rbc)"/>
</g>

<!-- COLUMN 2 (CENTER): VEIN 3D CUTAWAY WITH VALVE (شێوە ٢-٦) -->
<g id="de25-vein">
  <rect x="278" y="50" width="244" height="340" rx="14" fill="url(#de25-panel)" stroke="#3b82f6" stroke-opacity="0.55" stroke-width="1.3"/>
  <rect x="278" y="50" width="244" height="4" rx="2" fill="#3b82f6"/>

  <!-- Telescoped 3D Vein Cylinder (Thinner Muscle Wall, WIDE Lumen, One-Way Valve) -->
  <path d="M326 128 L326 316 A74 24 0 0 0 474 316 L474 128 Z" fill="url(#de25-vein-outer)" stroke="#bfdbfe" stroke-width="1.3"/>
  <ellipse cx="400" cy="128" rx="74" ry="24" fill="#1e40af" stroke="#bfdbfe" stroke-width="1.4"/>
  <!-- THINNER Smooth Muscle Ring -->
  <path d="M338 114 L338 128 A62 20 0 0 0 462 128 L462 114 Z" fill="url(#de25-vein-musc)" stroke="#93c5fd" stroke-width="1.2"/>
  <ellipse cx="400" cy="114" rx="62" ry="20" fill="#2563eb" stroke="#dbeafe" stroke-width="1.2"/>
  <!-- Inner Endothelium (Wide opening!) -->
  <path d="M348 100 L348 114 A52 16.5 0 0 0 452 114 L452 100 Z" fill="#93c5fd" stroke="#eff6ff" stroke-width="1.1"/>
  <ellipse cx="400" cy="100" rx="52" ry="16.5" fill="#0f172a" stroke="#dbeafe" stroke-width="1.3"/>

  <!-- Front Cutaway Window showing WIDE Lumen + One-Way Semilunar Pocket Valve -->
  <path d="M340 166 L460 166 L460 316 C438 328 362 328 340 316 Z" fill="#0c1938" stroke="#93c5fd" stroke-width="1.2"/>
  <rect x="340" y="166" width="10" height="150" fill="#3b82f6" opacity="0.88"/>
  <rect x="450" y="166" width="10" height="150" fill="#3b82f6" opacity="0.88"/>
  <!-- ONE-WAY VEIN VALVE (Flaps opening UPWARD toward heart!) -->
  <path d="M350 256 C366 254 382 236 392 212 C384 236 376 264 350 266 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4"/>
  <path d="M450 256 C434 254 418 236 408 212 C416 236 424 264 450 266 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4"/>
  <!-- Upward blood flow arrow back to heart -->
  <line x1="400" y1="304" x2="400" y2="184" stroke="#60a5fa" stroke-width="4" marker-end="url(#de25-arr-blue)"/>
  <ellipse cx="384" cy="284" rx="7.5" ry="4.5" fill="url(#de25-rbc)"/>
  <ellipse cx="416" cy="204" rx="7.5" ry="4.5" fill="url(#de25-rbc)"/>
</g>

<!-- COLUMN 3 (LEFT): CAPILLARY SINGLE-FILE LM ×1,200 (شێوە ٢-٥) -->
<g id="de25-capillary">
  <rect x="18" y="50" width="246" height="340" rx="14" fill="url(#de25-panel)" stroke="#10b981" stroke-opacity="0.55" stroke-width="1.3"/>
  <rect x="18" y="50" width="246" height="4" rx="2" fill="#10b981"/>

  <!-- Circular 1,200× LM Viewport -->
  <circle cx="141" cy="212" r="98" fill="#112432" stroke="#34d399" stroke-width="2.5"/>
  <clipPath id="de25-cap-clip"><circle cx="141" cy="212" r="94"/></clipPath>
  <g clip-path="url(#de25-cap-clip)">
    <!-- Surrounding body tissue cells -->
    <g fill="#1e3a4c" stroke="#38bdf8" stroke-opacity="0.35" stroke-width="1">
      <ellipse cx="78" cy="144" rx="26" ry="18"/><ellipse cx="148" cy="140" rx="28" ry="18"/><ellipse cx="212" cy="148" rx="26" ry="18"/>
      <ellipse cx="76" cy="278" rx="28" ry="18"/><ellipse cx="148" cy="282" rx="28" ry="18"/><ellipse cx="214" cy="276" rx="26" ry="18"/>
    </g>
    <!-- Single-Cell-Thick Endothelial Capillary Tube -->
    <path d="M40 184 Q141 174 242 184 L242 240 Q141 230 40 240 Z" fill="#450a0a" fill-opacity="0.72"/>
    <!-- Top & Bottom 1-cell flat endothelial walls with flat nuclei -->
    <path d="M40 184 Q141 174 242 184" fill="none" stroke="#6ee7b7" stroke-width="6"/>
    <path d="M40 240 Q141 230 242 240" fill="none" stroke="#6ee7b7" stroke-width="6"/>
    <ellipse cx="110" cy="180" rx="9" ry="3.2" fill="#064e3b" stroke="#a7f3d0" stroke-width="0.9"/>
    <ellipse cx="176" cy="236" rx="9" ry="3.2" fill="#064e3b" stroke="#a7f3d0" stroke-width="0.9"/>

    <!-- SINGLE-FILE RBCs squeezing through capillary! -->
    <g stroke="#fecdd3" stroke-width="1">
      <ellipse cx="72" cy="212" rx="15" ry="19" fill="url(#de25-rbc)"/>
      <ellipse cx="107" cy="209" rx="15" ry="19" fill="url(#de25-rbc)"/>
      <ellipse cx="142" cy="208" rx="15" ry="19" fill="url(#de25-rbc)"/>
      <ellipse cx="177" cy="209" rx="15" ry="19" fill="url(#de25-rbc)"/>
      <ellipse cx="212" cy="212" rx="15" ry="19" fill="url(#de25-rbc)"/>
    </g>
    <!-- Diffusion exchange arrows across 1-cell wall -->
    <line x1="142" y1="184" x2="142" y2="154" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3,2"/>
    <line x1="142" y1="240" x2="142" y2="268" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3,2"/>
  </g>
</g>

<!-- BOTTOM FULL-WIDTH STRIP: Vascular Flow Pathway (Artery → Capillary Bed → Vein) -->
<g id="de25-flow-bar">
  <rect x="18" y="404" width="764" height="96" rx="12" fill="#101d34" stroke="#334b73" stroke-width="1.2"/>
  <!-- Artery trunk (Right) -> Arteriole -> Capillary Mesh (Center) -> Venule -> Vein trunk (Left) -->
  <path d="M748 452 L572 452" stroke="#ef4444" stroke-width="14" stroke-linecap="round"/>
  <path d="M572 452 C530 452 508 424 468 424 L334 424 C294 424 272 452 230 452" fill="none" stroke="#f97316" stroke-width="4"/>
  <path d="M572 452 L230 452" stroke="#a855f7" stroke-width="4"/>
  <path d="M572 452 C530 452 508 480 468 480 L334 480 C294 480 272 452 230 452" fill="none" stroke="#c084fc" stroke-width="4"/>
  <path d="M460 424 L430 480 M402 424 L374 480 M344 424 L374 452" stroke="#d8b4fe" stroke-width="2.5" opacity="0.8"/>
  <path d="M230 452 L52 452" stroke="#3b82f6" stroke-width="14" stroke-linecap="round"/>
  <!-- Directional RTL Arrows -->
  <line x1="712" y1="452" x2="624" y2="452" stroke="#ffe4e6" stroke-width="2.6" marker-end="url(#de25-arr-red)"/>
  <line x1="184" y1="452" x2="96" y2="452" stroke="#dbeafe" stroke-width="2.6" marker-end="url(#de25-arr-blue)"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="132" y="14" width="536" height="28" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#e0f2fe" font-size="13">بەراوردی خوێنبەر (٢-٤)، خوێنهێنەر (٢-٦) و وردبینە وێنەی موولوولەی خوێن ×1,200 (٢-٥)</text>

  <text x="659" y="74" fill="#fda4af" font-size="12">خوێنبەر (شێوە ٢-٤)</text>
  <text x="659" y="352" fill="#fecdd3" font-size="10">٣ چین • لووسە ماسولکەی ئەستوور</text>
  <text x="659" y="370" fill="#fde68a" font-size="9.6">بێ زمانە • پەستانی بەرز • دوور لە دڵ</text>

  <text x="400" y="74" fill="#93c5fd" font-size="12">خوێنهێنەر (شێوە ٢-٦)</text>
  <text x="400" y="352" fill="#dbeafe" font-size="10">هەمان ٣ چین • دیواری تەنکتر</text>
  <text x="400" y="370" fill="#7dd3fc" font-size="9.6">زمانەی هەیە • پەستانی کەمتر • بۆ دڵ</text>

  <text x="141" y="74" fill="#6ee7b7" font-size="12">موولوولەی خوێن (×1,200)</text>
  <text x="141" y="352" fill="#a7f3d0" font-size="10">تەنها ١ چین ڕووکەشە خانەی تەخت</text>
  <text x="141" y="370" fill="#fde68a" font-size="9.6">خڕۆکە سوورەکان بە یەک ڕیز دەجووڵێن!</text>

  <text x="660" y="428" fill="#fca5a5" font-size="11">١. خوێنبەر ← خوێنبەرۆکە</text>
  <text x="400" y="418" fill="#e9d5ff" font-size="11">٢. تۆڕی موولوولەکانی خوێن (ئاڵوگۆڕ)</text>
  <text x="142" y="428" fill="#93c5fd" font-size="11">٣. خوێنهێنەرۆکە ← خوێنهێنەر</text>
  <text x="400" y="494" fill="#cbd5e1" font-size="9.6">ڕیزبەندی چینەکان لە ناوەوە بۆ دەرەوە: ڕووکەشە خانە ← لووسە ماسولکە ← بەستەرە شانە</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 659, y: 112,
        labelKu: "چینی ئەستووری لووسە ماسولکە و شانەی جیڕ (خوێنبەر)",
        labelEn: "Thick Smooth Muscle & Elastic Layer (Artery)",
        desc: "چینی ناوەڕاستی دیواری خوێنبەرە؛ زۆر ئەستوور و جیڕە تا بەرگەی پەستانی بەرزی خوێن بگرێت کاتی پاڵنانی لە سکۆڵەوە و ڕێگە لە تەقین بگرێت.",
        wizariNote: "لە وزاری ٢٠٢٤–٢٠٢٥ خ١ (پ٨): خوێنبەر و خوێنهێنەر هەمان ڕیزبەندی سێ چینییان هەیە، تەنها ئەستووری لووسە ماسولکەیان جیاوازە!"
      },
      {
        num: 2, x: 659, y: 242,
        labelKu: "بۆشایی تەسکی خوێنبەر (بێ زمانە)",
        labelEn: "Arterial Lumen (No Valves)",
        desc: "خوێن بە پەستانی بەرز و بە شەپۆلی ترپە دوور لە دڵ دەگوازێتەوە؛ پێویستی بە زمانە نییە (کاتی بڕینی، خوێن بە وروژمی پچڕپچڕ دێتە دەرەوە).",
        wizariNote: "هەموو خوێنبەرەکان تێر ئۆکسجینن جگە لە سییە خوێنبەر و ناوکە خوێنبەری کۆرپەلە!"
      },
      {
        num: 3, x: 588, y: 204,
        labelKu: "چینی دەرەوەی بەستەرە شانە",
        labelEn: "Outer Connective Tissue Layer",
        desc: "چینی دەرەوەی دیواری هەردوو خوێنبەر و خوێنهێنەرە کە بەهێزی و پاڵپشتی پێدەبەخشێت.",
        wizariNote: "تەڵەی بەندی ١ و ٢: چینی دەرەوەی لوولەی خوێن بەستەرە شانەیە، بەڵام ناوپۆشەکەی ڕووکەشە شانەیە!"
      },
      {
        num: 4, x: 400, y: 238,
        labelKu: "زمانەی خوێنهێنەر",
        labelEn: "One-Way Venous Valve",
        desc: "لۆچێکی تاک-ئاراستەیە لە ناو خوێنهێنەرەکاندا کە ڕێگە لە گەڕانەوەی خوێن دەگرێت بۆ دواوە چونکە پەستانی خوێن لە خوێنهێنەردا کەمترە.",
        wizariNote: "خوێنهێنەر و لیمفە لوولە لەوەدا لەیەکدەچن کە هەردووکیان زمانەیان تێدایە و شلە بە یەک ئاراستە بەرەو دڵ دەبەن!"
      },
      {
        num: 5, x: 400, y: 100,
        labelKu: "ڕووکەشە چینی ناوەوە و بۆشایی فراوانی خوێنهێنەر",
        labelEn: "Vein Endothelium & Wide Lumen",
        desc: "دیواری خوێنهێنەر هەمان ٣ چینەکەی خوێنبەری هەیە بەڵام لووسە ماسولکەی کەمترە و بۆشاییەکەی فراوانترە؛ خوێن بۆ دڵ دەگەڕێنێتەوە.",
        wizariNote: "سییە خوێنهێنەر خوێنی تێر ئۆکسجینی تێدایە بەڵام وەک خوێنهێنەرەکانی تر پەستانی کەمە!"
      },
      {
        num: 6, x: 141, y: 208,
        labelKu: "خڕۆکە سوورەکان بە یەک ڕیز لە موولوولەدا (×1,200)",
        labelEn: "Single-File RBCs in Capillary (1,200× LM)",
        desc: "تیرەی موولوولەی خوێن هێندە بچووکە کە خڕۆکە سوورەکان تەنها بە یەک ڕیز پێیدا دەجووڵێن، ئەمەش کات و ڕووبەری تەواو بۆ ئاڵوگۆڕی گاز دەدات.",
        wizariNote: "شێوە ٢-٥ ڕاستەوخۆ لە وزاری ٢٠٢٣–٢٠٢٤ خ٢ (پ٨) هاتووەتەوە بۆ ناسینەوەی موولوولەی خوێن!"
      },
      {
        num: 7, x: 112, y: 180,
        labelKu: "دیواری یەک-خانەیی موولوولەی خوێن",
        labelEn: "Single-Cell Endothelial Wall",
        desc: "موولوولە تەنها لە یەک چین ڕووکەشە خانەی تەخت پێکدێت (بێ لووسە ماسولکە و بێ بەستەرەشانە و بێ زمانە) تا گاز و خۆراک بە خێرایی بڵاوببنەوە.",
        wizariNote: "موولوولەکانی خوێن زۆرترین ژمارە و گەورەترین کۆی قەبارەیان هەیە لە نێو لوولە خوێنەکانی لەشدا!"
      },
      {
        num: 8, x: 400, y: 452,
        labelKu: "ڕێڕەوی خوێن لە لوولەکاندا (خوێنبەر ← موولوولە ← خوێنهێنەر)",
        labelEn: "Microcirculation Flow Sequence",
        desc: "زنجیرەی گواستنەوەی خوێن هەمیشە: خوێنبەر ← خوێنبەرۆکە ← موولوولەی خوێن ← خوێنهێنەرۆکە ← خوێنهێنەر.",
        wizariNote: "وزاری ٢٠٢٢–٢٠٢٣ خ٢ (پ١٥): پرسیاری ڕێزبەندیی تەواوی ڕۆیشتنی خوێن لە نێوان ٣ لوولەکەدا!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 2-6: Dedicated Pulmonary Circulation Circuit (Fig 2-8)
     ========================================================================== */
  {
    id: "diag-2-6",
    chapter: 2,
    figRef: "شێوە ٢-٨",
    title: "سییە سوڕ: گواستنەوەی خوێن لە نێوان دڵ و هەردوو سییەکەدا",
    subtitle: "Pulmonary Circulation Circuit (Right Ventricle → Lungs → Left Atrium)",
    priority: "P1",
    testedIn: "٢٠٢٠ خ١، ٢٠٢١ خ١، ٢٠٢٣ خ١ (پ٨٦)، ٢٠٢٥–٢٠٢٦ خ١ (پ١٠)",
    examTip: "لە شێوە ٢-٨دا ئاگاداری دوو خاڵی پێچەوانە بە: ١) سییە خوێنبەرەکان (شینن) خوێنی کەم ئۆکسجین لە سکۆڵەی ڕاستەوە بۆ هەردوو سی دەبەن! ٢) سییە خوێنهێنەرەکان (سوورن) خوێنی تێر ئۆکسجین لە هەردوو سییەوە بۆ گوێچکەڵەی چەپ دەگەڕێننەوە! هەروەها پەستانی سکۆڵەی ڕاست تەنها ٢٥ ملم جیوەیە.",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de26-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <radialGradient id="de26-lung" cx="45%" cy="42%" r="60%">
    <stop offset="0%" stop-color="#f472b6" stop-opacity="0.32"/>
    <stop offset="60%" stop-color="#be185d" stop-opacity="0.26"/>
    <stop offset="100%" stop-color="#500724" stop-opacity="0.45"/>
  </radialGradient>
  <linearGradient id="de26-blue-v" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#1d4ed8"/><stop offset="50%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#1e3a8a"/>
  </linearGradient>
  <linearGradient id="de26-red-v" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#b91c1c"/><stop offset="50%" stop-color="#f87171"/><stop offset="100%" stop-color="#7f1d1d"/>
  </linearGradient>
  <marker id="de26-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#93c5fd"/>
  </marker>
  <marker id="de26-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fca5a5"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de26-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- RIGHT LUNG (Viewer's LEFT — 3 Lobes) -->
<g id="de26-right-lung">
  <path d="M212 118 C148 118 82 178 66 266 C54 338 66 414 106 426 C158 438 228 416 244 374 C252 332 252 176 238 134 C232 122 222 118 212 118 Z"
        fill="url(#de26-lung)" stroke="#f472b6" stroke-width="1.8"/>
  <!-- 3 Lobe Fissure Curves -->
  <path d="M90 232 Q162 246 242 228 M76 322 Q156 346 242 318" fill="none" stroke="#fbcfe8" stroke-width="1.3" stroke-dasharray="4,3" opacity="0.65"/>
  <!-- Alveolar Gas-Exchange Capillary Mesh in Right Lung -->
  <g fill="none" stroke-linecap="round">
    <path d="M286 206 C244 202 204 196 154 184 M206 200 C178 226 146 250 118 266 M192 214 C168 272 152 324 134 366" stroke="#3b82f6" stroke-width="6.5"/>
    <path d="M154 184 C128 192 124 222 146 236 M118 266 C106 294 116 320 144 316 M134 366 C160 374 186 356 196 330" stroke="#a855f7" stroke-width="3.5" stroke-dasharray="3,2"/>
    <path d="M146 236 C188 258 232 268 286 268 M144 316 C192 312 240 290 286 286 M196 330 C230 318 260 302 286 296" stroke="#ef4444" stroke-width="6"/>
  </g>
</g>

<!-- LEFT LUNG (Viewer's RIGHT — 2 Lobes + Cardiac Notch) -->
<g id="de26-left-lung">
  <path d="M588 118 C652 118 718 178 734 266 C746 338 734 414 694 426 C642 438 576 416 562 374 C554 344 584 316 584 274 C584 224 552 174 562 134 C568 122 578 118 588 118 Z"
        fill="url(#de26-lung)" stroke="#f472b6" stroke-width="1.8"/>
  <!-- 2 Lobe Fissure Curve -->
  <path d="M578 268 Q652 292 732 276" fill="none" stroke="#fbcfe8" stroke-width="1.3" stroke-dasharray="4,3" opacity="0.65"/>
  <!-- Alveolar Gas-Exchange Capillary Mesh in Left Lung -->
  <g fill="none" stroke-linecap="round">
    <path d="M512 206 C556 202 596 196 646 184 M594 200 C622 226 654 250 682 266 M608 214 C632 272 648 324 666 366" stroke="#3b82f6" stroke-width="6.5"/>
    <path d="M646 184 C672 192 676 222 654 236 M682 266 C694 294 684 320 656 316 M666 366 C640 374 614 356 604 330" stroke="#a855f7" stroke-width="3.5" stroke-dasharray="3,2"/>
    <path d="M654 236 C612 258 568 268 514 268 M656 316 C608 312 560 290 514 286 M604 330 C570 318 540 302 514 296" stroke="#ef4444" stroke-width="6"/>
  </g>
</g>

<!-- CENTRAL HEART & GREAT VESSELS (شێوە ٢-٨) -->
<g id="de26-heart-center">
  <!-- Superior Vena Cava (From Head/Upper Body -> Right Atrium) -->
  <path d="M322 76 L322 214 L350 214 L350 76 Z" fill="url(#de26-blue-v)" stroke="#93c5fd" stroke-width="1.3"/>
  <!-- Inferior Vena Cava (From Lower Body -> Right Atrium) -->
  <path d="M322 362 L322 478 L350 478 L350 362 Z" fill="url(#de26-blue-v)" stroke="#93c5fd" stroke-width="1.3"/>
  <!-- Aortic Arch (From Left Ventricle -> Head & Body) -->
  <path d="M408 258 L408 136 C408 88 476 88 476 136 L476 478 L448 478 L448 144 C448 122 436 122 436 144 L436 258 Z"
        fill="url(#de26-red-v)" stroke="#fecdd3" stroke-width="1.4"/>
  <!-- 3 Superior Aortic Branches to Head/Arms -->
  <path d="M424 102 L424 68 M442 96 L442 68 M460 102 L460 68" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>

  <!-- Pulmonary Trunk Bifurcating Left & Right (BLUE - O2-poor!) -->
  <path d="M386 276 L386 196 C386 184 364 182 284 198 L284 218 C354 206 376 208 386 216 C396 208 446 206 516 218 L516 198 C446 182 414 184 414 196 L414 276 Z"
        fill="url(#de26-blue-v)" stroke="#bfdbfe" stroke-width="1.5"/>

  <!-- Pulmonary Veins entering Left Atrium from BOTH lungs (RED - O2-rich!) -->
  <path d="M284 260 L446 260 L446 286 L284 286 Z" fill="url(#de26-red-v)" opacity="0.9"/>
  <path d="M446 260 L518 260 L518 292 L446 292 Z" fill="url(#de26-red-v)" stroke="#fecdd3" stroke-width="1.3"/>

  <!-- Heart Outer Muscle Silhouette -->
  <path d="M312 224 C290 258 296 340 342 388 C374 422 426 436 456 414 C494 384 510 310 492 246 C480 214 442 204 402 214 C362 204 328 206 312 224 Z"
        fill="#2d0c18" stroke="#fda4af" stroke-width="2.2"/>

  <!-- 4 Chambers Color-Coded -->
  <!-- Right Atrium (Blue, Viewer Left Top) -->
  <path d="M318 234 C312 258 320 288 344 294 L388 290 L388 228 C362 220 330 220 318 234 Z" fill="#1e40af" stroke="#93c5fd" stroke-width="1.4"/>
  <!-- Right Ventricle (Blue, Viewer Left Bottom) -->
  <path d="M330 302 C332 344 358 384 394 402 L398 298 Z" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.4"/>
  <!-- Left Atrium (Red, Viewer Right Top) -->
  <path d="M412 228 L412 290 L466 294 C486 284 488 250 474 232 C458 220 432 220 412 228 Z" fill="#b91c1c" stroke="#fecdd3" stroke-width="1.4"/>
  <!-- Left Ventricle (Red, Viewer Right Bottom — THICKER WALL!) -->
  <path d="M406 298 L406 404 C444 402 474 366 476 304 Z" fill="#dc2626" stroke="#fecdd3" stroke-width="2.6"/>
  <!-- Interventricular Septum (بەربەستی دڵ) -->
  <rect x="395" y="232" width="12" height="174" rx="5" fill="#9f1239" stroke="#fda4af" stroke-width="1.1"/>

  <!-- Crisp Flow Arrows -->
  <line x1="336" y1="104" x2="336" y2="178" stroke="#bfdbfe" stroke-width="2.8" marker-end="url(#de26-arr-b)"/>
  <line x1="336" y1="454" x2="336" y2="392" stroke="#bfdbfe" stroke-width="2.8" marker-end="url(#de26-arr-b)"/>
  <line x1="376" y1="202" x2="294" y2="206" stroke="#dbeafe" stroke-width="2.8" marker-end="url(#de26-arr-b)"/>
  <line x1="424" y1="202" x2="506" y2="206" stroke="#dbeafe" stroke-width="2.8" marker-end="url(#de26-arr-b)"/>
  <line x1="564" y1="276" x2="492" y2="276" stroke="#ffe4e6" stroke-width="2.8" marker-end="url(#de26-arr-r)"/>
  <line x1="236" y1="274" x2="296" y2="274" stroke="#ffe4e6" stroke-width="2.8" marker-end="url(#de26-arr-r)"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="172" y="14" width="456" height="28" rx="14" fill="#0f172a" stroke="#60a5fa" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#dbeafe" font-size="13">سییە سوڕ (شێوە ٢-٨): گواستنەوەی خوێن لە نێوان دڵ و سییەکاندا</text>

  <text x="148" y="102" fill="#fbcfe8" font-size="12">سیی ڕاست (٣ پل)</text>
  <text x="652" y="102" fill="#fbcfe8" font-size="12">سیی چەپ (٢ پل)</text>

  <text x="278" y="100" fill="#93c5fd" font-size="10">کلۆرە خوێنهێنەری سەروو</text>
  <text x="262" y="458" fill="#93c5fd" font-size="10">کلۆرە خوێنهێنەری خواروو</text>
  <text x="530" y="100" fill="#fca5a5" font-size="10">شاخوێنبەر (بۆ سەر و لەش)</text>

  <text x="152" y="460" fill="#93c5fd" font-size="10.5">سییە خوێنبەر: کەم ئۆکسجین (دوور لە دڵ)</text>
  <text x="642" y="460" fill="#fca5a5" font-size="10.5">سییە خوێنهێنەر: تێر ئۆکسجین (بۆ گوێچکەڵەی چەپ)</text>
  <text x="400" y="498" fill="#fde68a" font-size="10">لە سییە سوڕدا: CO₂ دەردەچێتە دەرەوە و O₂ دەچێتە ناو خوێن (هەناسەدانی دەرەوە)</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 356, y: 260,
        labelKu: "گوێچکەڵەی ڕاست",
        labelEn: "Right Atrium",
        desc: "خوێنی کەم ئۆکسجین لە هەموو بەشەکانی لەشەوە لە ڕێگەی کلۆرە خوێنهێنەری سەروو و خوارووەوە وەردەگرێت.",
        wizariNote: "لەسەر وێنەکە لای چەپی تەماشاکەر دەکاتە لای ڕاستی دڵ! گوێچکەڵەی ڕاست گرێی گیرفانی گوێچکەڵە (SA)ی تێدایە."
      },
      {
        num: 2, x: 368, y: 344,
        labelKu: "سکۆڵەی ڕاست",
        labelEn: "Right Ventricle",
        desc: "خوێنی کەم ئۆکسجین بە سییە زمانەدا پاڵدەنێت بۆ سییە خوێنبەرەکان بەرەو هەردوو سی (گرژبوونە پەستانەکەی ٢٥ ملم جیوەیە).",
        wizariNote: "دەستپێکی سییە سوڕ لە سکۆڵەی ڕاستەوەیە و کۆتایی سییە سوڕ لە گوێچکەڵەی چەپدایە!"
      },
      {
        num: 3, x: 312, y: 204,
        labelKu: "سییە خوێنبەرەکان (تێر CO₂ / کەم O₂)",
        labelEn: "Pulmonary Arteries (Deoxygenated)",
        desc: "تاکە خوێنبەرە لە مرۆڤی پێگەیشتوودا کە خوێنی کەم ئۆکسجین دوور لە دڵ دەگوازێتەوە بۆ سییەکان؛ لق دەبێت بۆ سیی ڕاست و سیی چەپ.",
        wizariNote: "دیواری ٣ چینە وەک شاخوێنبەر و زمانەی نییە، بەڵام خوێنی کەم ئۆکسجین دەبات!"
      },
      {
        num: 4, x: 146, y: 274,
        labelKu: "موولوولەکانی خوێن لە سیی ڕاست (ئاڵوگۆڕی گاز)",
        labelEn: "Pulmonary Capillaries (Right Lung)",
        desc: "لە دەوری سیکڵدانۆچکەکانی هەوادا دوانۆکسیدی کاربۆن (CO₂) بڵاودەبێتەوە بۆ دەرەوە و ئۆکسجین (O₂) بڵاودەبێتەوە بۆ ناو خوێن.",
        wizariNote: "خاڵی لێکچوونی سییە سوڕ و کۆئەندامە سوڕ: لە هەردووکیاندا ئاڵوگۆڕی گازی ڕوودەدات (وزاری ٢٠٢٣ خ١)!"
      },
      {
        num: 5, x: 526, y: 276,
        labelKu: "سییە خوێنهێنەرەکان (تێر O₂)",
        labelEn: "Pulmonary Veins (Oxygenated)",
        desc: "خوێنی تێر ئۆکسجینی سووری کاڵ لە هەردوو سییەوە دەگەڕێننەوە بۆ گوێچکەڵەی چەپی دڵ.",
        wizariNote: "تەڵەی وزاری ٢٠٢٥–٢٠٢٦ خ١ (پ١٠): کلۆرە خوێنهێنەری سەروو + خواروو + سییە خوێنهێنەر هەموویان خوێنهێنەرن و دیواری ٣ چینییان هەیە، بەڵام سییە خوێنهێنەر تێر ئۆکسجینە!"
      },
      {
        num: 6, x: 448, y: 256,
        labelKu: "گوێچکەڵەی چەپ",
        labelEn: "Left Atrium",
        desc: "وێستگەی کۆتایی سییە سوڕە؛ خوێنی تێر ئۆکسجین لە سییە خوێنهێنەرەکانەوە وەردەگرێت و بە زمانەی دووپەڕەییدا پاڵی دەنێت بۆ سکۆڵەی چەپ.",
        wizariNote: "وزاری ٢٠٢٤–٢٠٢٥ خ٢ (پ١٥): خوێنی دەرچوو لە سیکڵدانۆچکەی هەواوە ڕاستەوخۆ دەگەڕێتەوە بۆ گوێچکەڵەی چەپ!"
      },
      {
        num: 7, x: 444, y: 344,
        labelKu: "سکۆڵەی چەپ و شاخوێنبەر",
        labelEn: "Left Ventricle & Aorta",
        desc: "دیواری ماسولکەیی سکۆڵەی چەپ ئەستوورترینە تا بە پەستانی ١٢٠ ملم جیوە (لە نێرە) خوێن بنێرێتە شاخوێنبەر بۆ کۆئەندامە سوڕ.",
        wizariNote: "ترپەی خوێنبەرەکان (Pulse) لە ئەنجامی گرژبوونی بەهێزی سکۆڵەی چەپەوە پەیدادەبێت!"
      },
      {
        num: 8, x: 336, y: 136,
        labelKu: "کلۆرە خوێنهێنەری سەروو و خواروو",
        labelEn: "Superior & Inferior Vena Cava",
        desc: "خوێنی کەم ئۆکسجینی بەشەکانی سەرەوە و خوارەوەی لەش دەگەڕێننەوە بۆ گوێچکەڵەی ڕاست تا سەرلەنوێ بچێتە سییە سوڕ.",
        wizariNote: "تەنها کلۆرە خوێنهێنەری سەروو شلەی لیمفیش دەگەڕێنێتەوە بۆ دڵ (خواروو بەشدار نییە)!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 2-7: Systemic Circulation Organ Sub-Loops & Salt-BP Graph (Fig 2-9)
     ========================================================================== */
  {
    id: "diag-2-7",
    chapter: 2,
    figRef: "شێوە ٢-٩ و گرافی ل ٤٤",
    title: "کۆئەندامە سوڕ، سوڕە لاوەکییەکان (کۆرۆنەری، جگەر، گورچیلە) و گرافی خوێ",
    subtitle: "Systemic Circulation Sub-Loops (Hepatic Portal & Coronary) + Salt-BP Graph",
    priority: "P1",
    testedIn: "٢٠٢٠ خ٢، ٢٠٢٣ خ١، پێداچوونەوەی بەند ل ٤٤ (پ٧)",
    examTip: "تەڵەی زۆر ورد لە شێوە ٢-٩: خوێنی گەڕاوە لە موولوولەکانی ڕیخۆڵەکانەوە ڕاستەوخۆ ناچێتە کلۆرە خوێنهێنەری خواروو، بەڵکو یەکەم جار بە موولوولەکانی خوێنی جگەردا (سوڕە خوێنی جگەر) تێپەڕ دەبێت! هەروەها داخرانی خوێنبەری کۆرۆنەری بە چەوری (کۆلیسترۆڵ) یان مەیوو دەبێتە هۆی نۆرەدڵێ!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de27-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de27-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <marker id="de27-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fca5a5"/>
  </marker>
  <marker id="de27-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#93c5fd"/>
  </marker>
  <marker id="de27-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#d8b4fe"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de27-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- LEFT HERO PANEL: Systemic Circulation Sub-Loops Schematic (شێوە ٢-٩) -->
<g id="de27-systemic-map">
  <rect x="18" y="50" width="466" height="450" rx="14" fill="url(#de27-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="18" y="50" width="466" height="4" rx="2" fill="#ef4444"/>

  <!-- Central Heart at Top (x=215..295, y=82..148) -->
  <path d="M222 92 C206 106 210 144 238 158 C256 168 278 164 290 148 C306 128 302 98 282 88 C268 82 256 92 252 96 C246 88 232 84 222 92 Z"
        fill="#7f1d1d" stroke="#fda4af" stroke-width="2"/>
  <path d="M224 94 C216 112 222 142 250 156 L252 96 Z" fill="#1d4ed8" opacity="0.88"/>
  <path d="M254 96 L254 158 C282 152 296 122 284 94 Z" fill="#dc2626" opacity="0.9"/>

  <!-- MAIN RIGHT TRUNK: AORTA (Red, x=418 going down) -->
  <path d="M274 96 C284 74 418 74 418 118 L418 456 C418 470 398 474 364 474" fill="none" stroke="#ef4444" stroke-width="12" stroke-linecap="round"/>
  <!-- MAIN LEFT TRUNK: INFERIOR VENA CAVA (Blue, x=88 going up) -->
  <path d="M142 474 C104 474 88 468 88 454 L88 122 C88 86 226 86 234 106" fill="none" stroke="#3b82f6" stroke-width="12" stroke-linecap="round"/>

  <!-- SUB-LOOP 1: CORONARY CIRCULATION (سوڕی کۆرۆنەری) hugging heart -->
  <path d="M294 114 C338 118 342 162 294 176 L216 176 C168 164 174 122 214 118" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-dasharray="5,2"/>
  <rect x="208" y="164" width="96" height="22" rx="8" fill="#451a03" stroke="#fbbf24" stroke-width="1.2"/>

  <!-- SUB-LOOP 2: LIVER + HEPATIC PORTAL SYSTEM (سوڕە خوێنی جگەر و ڕیخۆڵە) -->
  <!-- Hepatic Artery (Aorta -> Liver) -->
  <path d="M418 228 L334 228" stroke="#ef4444" stroke-width="6"/>
  <!-- Mesenteric Artery (Aorta -> Intestine) -->
  <path d="M418 302 L334 302" stroke="#ef4444" stroke-width="6"/>
  <!-- Liver Capillary Box -->
  <rect x="176" y="204" width="156" height="48" rx="12" fill="#581c2c" stroke="#fda4af" stroke-width="1.6"/>
  <path d="M192 228 Q224 214 254 228 T316 228 M192 236 Q224 246 254 234 T316 234" fill="none" stroke="#f472b6" stroke-width="2.4"/>
  <!-- Intestine Capillary Box -->
  <rect x="176" y="278" width="156" height="48" rx="12" fill="#2e1b38" stroke="#c084fc" stroke-width="1.6"/>
  <path d="M192 302 Q224 288 254 302 T316 302 M192 310 Q224 318 254 308 T316 308" fill="none" stroke="#d8b4fe" stroke-width="2.4"/>
  <!-- HEPATIC PORTAL VEIN (Intestine -> Liver BEFORE Vena Cava!) -->
  <path d="M254 278 L254 256" stroke="#c084fc" stroke-width="7.5" marker-end="url(#de27-arr-p)"/>
  <!-- Hepatic Vein (Liver -> Inferior Vena Cava) -->
  <path d="M176 228 L94 228" stroke="#3b82f6" stroke-width="7"/>

  <!-- SUB-LOOP 3: RENAL CIRCULATION (سوڕە خوێنی گورچیلە) -->
  <path d="M418 378 L334 378" stroke="#ef4444" stroke-width="6"/>
  <rect x="176" y="354" width="156" height="48" rx="12" fill="#1b2c44" stroke="#38bdf8" stroke-width="1.6"/>
  <path d="M192 378 Q224 364 254 378 T316 378" fill="none" stroke="#7dd3fc" stroke-width="2.4"/>
  <path d="M176 378 L94 378" stroke="#3b82f6" stroke-width="6.5"/>

  <!-- SUB-LOOP 4: LOWER LIMBS / LEGS CAPILLARIES (هەردوو لاق) -->
  <rect x="144" y="438" width="220" height="48" rx="12" fill="#182438" stroke="#94a3b8" stroke-width="1.5"/>
  <path d="M164 462 Q210 448 254 462 T344 462" fill="none" stroke="#a78bfa" stroke-width="2.4"/>

  <!-- Flow Arrows on Aorta & IVC -->
  <line x1="418" y1="146" x2="418" y2="196" stroke="#ffe4e6" stroke-width="2.5" marker-end="url(#de27-arr-r)"/>
  <line x1="418" y1="324" x2="418" y2="360" stroke="#ffe4e6" stroke-width="2.5" marker-end="url(#de27-arr-r)"/>
  <line x1="88" y1="354" x2="88" y2="310" stroke="#dbeafe" stroke-width="2.5" marker-end="url(#de27-arr-b)"/>
  <line x1="88" y1="194" x2="88" y2="152" stroke="#dbeafe" stroke-width="2.5" marker-end="url(#de27-arr-b)"/>
</g>

<!-- RIGHT PANEL: Top = Coronary Atherosclerosis Cutaway; Bottom = Textbook Salt vs BP Graph -->
<g id="de27-right-panel">
  <rect x="498" y="50" width="284" height="450" rx="14" fill="url(#de27-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="498" y="50" width="284" height="4" rx="2" fill="#fbbf24"/>

  <!-- Top Card: Atherosclerosis / Heart Attack Visual (ڕەقبوونی خوێنبەر) -->
  <rect x="514" y="84" width="252" height="156" rx="12" fill="#1e1320" stroke="#f59e0b" stroke-opacity="0.65" stroke-width="1.3"/>
  <!-- Coronary artery cutaway clogged by yellow cholesterol plaque + red clot -->
  <rect x="536" y="128" width="208" height="62" rx="12" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.6"/>
  <rect x="538" y="138" width="204" height="42" fill="#2b070e"/>
  <!-- Yellow Cholesterol Plaque mound narrowing lumen -->
  <path d="M582 180 Q636 144 694 180 Z" fill="#facc15" stroke="#fef08a" stroke-width="1.3"/>
  <path d="M598 138 Q640 156 682 138 Z" fill="#eab308" stroke="#fef08a" stroke-width="1.2"/>
  <!-- Trapped blood clot plug -->
  <ellipse cx="642" cy="158" rx="16" ry="9" fill="#e11d48" stroke="#ffe4e6" stroke-width="1.2"/>

  <!-- Bottom Card: Textbook Page 44 Graph — Salt Intake vs Systolic BP -->
  <rect x="514" y="256" width="252" height="228" rx="12" fill="#101d34" stroke="#38bdf8" stroke-opacity="0.6" stroke-width="1.3"/>
  <!-- Axes -->
  <line x1="564" y1="292" x2="564" y2="438" stroke="#94a3b8" stroke-width="1.8"/>
  <line x1="564" y1="438" x2="748" y2="438" stroke="#94a3b8" stroke-width="1.8"/>
  <!-- Gridlines -->
  <g stroke="#334155" stroke-width="0.8" stroke-dasharray="3,3">
    <line x1="564" y1="312" x2="748" y2="312"/><line x1="564" y1="354" x2="748" y2="354"/><line x1="564" y1="396" x2="748" y2="396"/>
  </g>
  <!-- Rising Positive-Correlation Curve (0g -> 115 mmHg ... 30g -> 168 mmHg) -->
  <path d="M570 426 L614 402 L658 374 L702 344 L742 308" fill="none" stroke="#fb7185" stroke-width="3.6" stroke-linecap="round"/>
  <g fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5">
    <circle cx="570" cy="426" r="4"/><circle cx="614" cy="402" r="4"/><circle cx="658" cy="374" r="4"/>
    <circle cx="702" cy="344" r="4"/><circle cx="742" cy="308" r="4.5"/>
  </g>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="132" y="14" width="536" height="28" rx="14" fill="#0f172a" stroke="#ef4444" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#ffe4e6" font-size="13">کۆئەندامە سوڕ و بەشە لاوەکییەکان (شێوە ٢-٩) + کاریگەری خوێ لە پەستانی خوێن</text>

  <text x="250" y="74" fill="#fca5a5" font-size="12">کۆئەندامە سوڕ (سکۆڵەی چەپ ← لەش ← گوێچکەڵەی ڕاست)</text>
  <text x="640" y="74" fill="#fde68a" font-size="11.5">ڕەقبوونی خوێنبەر و گرافی پەستان</text>

  <text x="454" y="274" fill="#fca5a5" font-size="10.2">شاخوێنبەر</text>
  <text x="52" y="274" fill="#93c5fd" font-size="10">کلۆرە خواروو</text>
  <text x="256" y="179" fill="#fde68a" font-size="9.6">سوڕی کۆرۆنەری</text>
  <text x="254" y="224" fill="#ffe4e6" font-size="10.5">موولوولەکانی جگەر</text>
  <text x="254" y="298" fill="#f3e8ff" font-size="10.5">موولوولەکانی ڕیخۆڵە</text>
  <text x="254" y="374" fill="#e0f2fe" font-size="10.5">موولوولەکانی گورچیلە</text>
  <text x="254" y="458" fill="#e2e8f0" font-size="10.5">موولوولەکانی هەردوو لاق</text>

  <text x="640" y="108" fill="#fde68a" font-size="11">ڕەقبوونی خوێنبەری کۆرۆنەری ← نۆرەدڵێ</text>
  <text x="640" y="214" fill="#fecdd3" font-size="9.4">کەڵەکەبوونی چەوری (کۆلیسترۆڵ) + خوێنمەیین</text>
  <text x="640" y="230" fill="#cbd5e1" font-size="9">کەمبوونی خوێن ← مردنی ماسولکە خانەکانی دڵ</text>

  <text x="640" y="278" fill="#7dd3fc" font-size="10.8">کاریگەری خوێ لە پەستانی گرژبوونی دڵ (ل ٤٤)</text>
  <text x="542" y="315" fill="#cbd5e1" font-size="9">170</text>
  <text x="542" y="357" fill="#cbd5e1" font-size="9">150</text>
  <text x="542" y="399" fill="#cbd5e1" font-size="9">130</text>
  <text x="542" y="438" fill="#cbd5e1" font-size="9">110</text>
  <text x="570" y="454" fill="#cbd5e1" font-size="9">0</text>
  <text x="658" y="454" fill="#cbd5e1" font-size="9">15g</text>
  <text x="742" y="454" fill="#cbd5e1" font-size="9">30g</text>
  <text x="654" y="474" fill="#fda4af" font-size="9.4">پەیوەندی ڕاستەوانە: خوێی زیاتر ← پەستانی بەرزتر!</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 418, y: 204,
        labelKu: "شاخوێنبەر (Aorta)",
        labelEn: "Aorta (Systemic Trunk)",
        desc: "گەورەترین خوێنبەری لەشە؛ خوێنی تێر ئۆکسجین لە سکۆڵەی چەپەوە بۆ سەرجەم ئەندامەکانی لەش (جگە لە سییەکان) دەبات.",
        wizariNote: "کۆئەندامە سوڕ لە سکۆڵەی چەپەوە بە شاخوێنبەر دەستپێدەکات و بە کلۆرە خوێنهێنەرەکان لە گوێچکەڵەی ڕاست کۆتایی دێت."
      },
      {
        num: 2, x: 256, y: 174,
        labelKu: "سوڕی کۆرۆنەری",
        labelEn: "Coronary Circulation",
        desc: "بەشێکی لاوەکی کۆئەندامە سوڕە کە لە ڕێگەی خوێنبەرەکانی کۆرۆنەرییەوە دڵ خوێن و ئۆکسجین بە ماسولکە خانەکانی خۆی دەبەخشێت.",
        wizariNote: "داخرانی خوێنبەری کۆرۆنەری بە مەیوو یان ڕەقبوونی خوێنبەر دەبێتە هۆی مردنی خانەکانی دڵ ← نۆرەدڵێ (Heart attack)!"
      },
      {
        num: 3, x: 254, y: 266,
        labelKu: "سوڕە خوێنی جگەر (ڕیخۆڵە ← جگەر)",
        labelEn: "Hepatic Portal Loop (Intestine → Liver)",
        desc: "خوێنی گەڕاوە لە موولوولەکانی ڕیخۆڵەوە (پڕ لە خۆراکە ماددەی مژراو) سەرەتا دەچێتە موولوولەکانی جگەر پێش ئەوەی بگاتە کلۆرە خوێنهێنەری خواروو!",
        wizariNote: "تەڵەی زێڕینی شێوە ٢-٩: خوێنی ڕیخۆڵە پێش گەیشتن بە کلۆرە خوێنهێنەری خواروو یەکەم جار بە موولوولەکانی جگەردا دەڕوات!"
      },
      {
        num: 4, x: 254, y: 228,
        labelKu: "موولوولەکانی خوێن لە جگەردا",
        labelEn: "Hepatic Capillaries",
        desc: "جگەر خوێنی هاتوو لە ڕیخۆڵە پاکدەکاتەوە و گلوکۆزی زیادە وەک گلایکۆجین کۆدەکاتەوە پێش ناردنی بۆ کلۆرە خوێنهێنەری خواروو.",
        wizariNote: "بەستنەوەی بە بەندی ٥: ئەنسۆلین هانی جگەر و ماسولکە دەدات گلوکۆز بکەنە گلایکۆجین!"
      },
      {
        num: 5, x: 254, y: 378,
        labelKu: "سوڕە خوێنی گورچیلە",
        labelEn: "Renal Circulation",
        desc: "بەشێکی لاوەکی کۆئەندامە سوڕە کە خوێن دەباتە موولوولەکانی گورچیلە بۆ پاڵاوتنی پاشەڕۆ و هاوسەنگی ئاو و خوێ.",
        wizariNote: "سێ سوڕە لاوەکییە سەرەکییەکەی کۆئەندامە سوڕ لە شێوە ٢-٩: کۆرۆنەری، جگەر، گورچیلە!"
      },
      {
        num: 6, x: 88, y: 282,
        labelKu: "کلۆرە خوێنهێنەری خواروو",
        labelEn: "Inferior Vena Cava",
        desc: "خوێنی کەم ئۆکسجینی هەردوو لاق، گورچیلەکان و جگەر کۆدەکاتەوە و دەیگەڕێنێتەوە بۆ گوێچکەڵەی ڕاست.",
        wizariNote: "جیاوازی لە کلۆرە سەروو: خواروو تەنها خوێنی کەم ئۆکسجین دەگێڕێتەوە و لیمف ناگوازێتەوە (وزاری ٢٠٢٣ خ٢ و ٢٠٢٤ خ٢)!"
      },
      {
        num: 7, x: 640, y: 162,
        labelKu: "ڕەقبوونی خوێنبەرەکان (کۆلیسترۆڵ)",
        labelEn: "Atherosclerosis & Coronary Blockage",
        desc: "کەڵەکەبوونی چەورییە ماددەکان (کۆلیسترۆڵ) لە دیواری ناوەوەی خوێنبەردا ڕێڕەوی خوێن تەسک دەکاتەوە و دەبێتە هۆی خوێنمەیین و نۆرەدڵێ.",
        wizariNote: "پەستانی بەرزی خوێن (Hypertension) هەلی تەقینی لوولەی خوێن زیاد دەکات و هۆکارێکی سەرەکی مردنە."
      },
      {
        num: 8, x: 658, y: 374,
        labelKu: "گرافی کاریگەری خوێ لە پەستانی خوێن (ل ٤٤)",
        labelEn: "Dietary Salt vs Systolic Blood Pressure Graph",
        desc: "لەگەڵ زیادبوونی بڕی خوێی خوراو لە ڕۆژێکدا (لە 0 تا 30 گرام)، پەستانی گرژبوونی دڵ بە ڕوونی بەرز دەبێتەوە (لە ~115 بۆ ~170 ملم جیوە).",
        wizariNote: "پرسیاری ٧ی پێداچوونەوەی بەندی ٢: پەیوەندییەکە ڕاستەوانەیە؛ پەستانی ئاسایی نێرە 120/80 و مێیە 110/70ـە."
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 2-8: Dedicated Lymphatic System & Superior Vena Cava Return (Fig 2-10)
     ========================================================================== */
  {
    id: "diag-2-8",
    chapter: 2,
    figRef: "شێوە ٢-١٠",
    title: "کۆئەندامی لیمف، پاڵاوتنی شلەی شانەیی و گەڕانەوەی بۆ کلۆرە خوێنهێنەری سەروو",
    subtitle: "Lymphatic System Map, One-Way Vessels & Subclavian/SVC Drainage",
    priority: "P1",
    testedIn: "٢٠٢٠ خ٢، ٢٠٢٢–٢٠٢٣ خ٢ (پ٤٩ — کلۆرە خوێنهێنەری سەروو!)، ٢٠٢٣–٢٠٢٤ خ١",
    examTip: "تەڵەی شاراوەی شێوە ٢-١٠ (وزاری ٢٠٢٢–٢٠٢٣ خ٢ پ٤٩): لیمف تەنها بە یەک ئاراستە (بەرەو دڵ) دەڕوات و تەنها لە ڕێگەی کلۆرە خوێنهێنەری سەرووەوە (نەک خواروو!) دەگەڕێتەوە بۆ خوێن! لیمفە کۆئەندام بەشێکە لە کۆئەندامی سوڕان، بەڵام بەشێک نییە لە دڵە لوولە کۆئەندام؛ و لیمف پرۆتین و خڕۆکە سووری تێدا نییە!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de28-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de28-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <linearGradient id="de28-body" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#273549"/>
    <stop offset="100%" stop-color="#141e30"/>
  </linearGradient>
  <radialGradient id="de28-node" cx="40%" cy="35%" r="60%">
    <stop offset="0%" stop-color="#bef264"/><stop offset="60%" stop-color="#22c55e"/><stop offset="100%" stop-color="#14532d"/>
  </radialGradient>
  <marker id="de28-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#4ade80"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de28-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- LEFT PANEL: Human Body Lymphatic Network & Organs (شێوە ٢-١٠) -->
<g id="de28-body-map">
  <rect x="18" y="50" width="388" height="450" rx="14" fill="url(#de28-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="18" y="50" width="388" height="4" rx="2" fill="#22c55e"/>

  <!-- Human Body Silhouette (Centered at x=212) -->
  <path d="M212 72 C232 72 246 88 244 114 C242 128 232 138 228 148 L266 164 C284 174 294 198 302 276 L282 280 L268 206 L262 322 L276 476 L246 476 L220 344 L204 344 L178 476 L148 476 L162 322 L156 206 L142 280 L122 276 C130 198 140 174 158 164 L196 148 C192 138 182 128 180 114 C178 88 192 72 212 72 Z"
        fill="url(#de28-body)" stroke="#475569" stroke-width="1.8"/>

  <!-- Blue Superior Vena Cava & Subclavian Junction highlighted at upper chest! -->
  <path d="M174 166 L202 180 L202 224 M250 166 L206 180" fill="none" stroke="#3b82f6" stroke-width="8" stroke-linecap="round"/>

  <!-- Green Lymphatic Vessel Tree -->
  <g fill="none" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round">
    <!-- Cervical & Thoracic duct draining INTO Subclavian/SVC -->
    <path d="M212 126 L212 314 M212 184 L196 176 M212 188 L228 176"/>
    <!-- Axillary (Armpit) branches -->
    <path d="M142 268 L164 196 L202 184"/>
    <path d="M282 268 L260 196 L222 184"/>
    <!-- Inguinal & Leg trunks -->
    <path d="M164 460 L182 328 L212 308"/>
    <path d="M260 460 L242 328 L212 308"/>
  </g>

  <!-- 1. TONSILS (ئاڵوەکان) -->
  <circle cx="204" cy="126" r="5" fill="#fb7185" stroke="#ffe4e6" stroke-width="1"/>
  <circle cx="220" cy="126" r="5" fill="#fb7185" stroke="#ffe4e6" stroke-width="1"/>

  <!-- 2. THYMUS GLAND (سایمۆسە ڕژێن) above heart -->
  <path d="M202 194 Q212 184 222 194 L220 216 Q212 222 204 216 Z" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.3"/>

  <!-- 3. SPLEEN (سپڵ) — Left upper abdomen (viewer right) -->
  <ellipse cx="248" cy="264" rx="13" ry="18" fill="#be123c" stroke="#fda4af" stroke-width="1.5" transform="rotate(-14 248 264)"/>

  <!-- 4. LYMPH NODE CLUSTERS (لیمفە گرێ) -->
  <g fill="url(#de28-node)" stroke="#dcfce7" stroke-width="0.9">
    <!-- Cervical -->
    <circle cx="196" cy="146" r="4.5"/><circle cx="228" cy="146" r="4.5"/>
    <!-- Axillary -->
    <circle cx="164" cy="196" r="5"/><circle cx="172" cy="208" r="4.5"/>
    <circle cx="260" cy="196" r="5"/><circle cx="252" cy="208" r="4.5"/>
    <!-- Inguinal -->
    <circle cx="184" cy="328" r="5"/><circle cx="192" cy="340" r="4.5"/>
    <circle cx="240" cy="328" r="5"/><circle cx="232" cy="340" r="4.5"/>
  </g>

  <!-- 5. FEMUR RED BONE MARROW (مۆخی ئێسک) -->
  <path d="M168 358 L178 358 L172 434 L162 434 Z" fill="#f5e6c4" stroke="#fef3c7" stroke-width="1.2"/>
  <path d="M169 368 L175 368 L171 424 L165 424 Z" fill="#e11d48"/>
</g>

<!-- RIGHT PANEL: Micro-Zoom of Tissue Fluid Filtration + One-Way Valved Lymph Vessel + SVC Return -->
<g id="de28-micro-panel">
  <rect x="420" y="50" width="362" height="450" rx="14" fill="url(#de28-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="420" y="50" width="362" height="4" rx="2" fill="#38bdf8"/>

  <!-- TOP CARD: Blood Capillary -> Interstitial Fluid -> Blind-Ended Lymph Capillary -->
  <rect x="436" y="84" width="330" height="196" rx="12" fill="#101d34" stroke="#34d399" stroke-opacity="0.6" stroke-width="1.3"/>
  <!-- Blood capillary loop (Red -> Blue) -->
  <path d="M454 134 L748 134" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
  <path d="M604 134 L748 134" stroke="#3b82f6" stroke-width="11" stroke-linecap="round"/>
  <!-- Body tissue cells -->
  <g fill="#1e293b" stroke="#64748b" stroke-width="1">
    <ellipse cx="496" cy="186" rx="22" ry="14"/><ellipse cx="562" cy="192" rx="22" ry="14"/>
    <ellipse cx="644" cy="192" rx="22" ry="14"/><ellipse cx="712" cy="186" rx="22" ry="14"/>
  </g>
  <!-- Water & dissolved solute filtration droplets (NO proteins, NO RBCs!) -->
  <g fill="#4ade80">
    <circle cx="526" cy="156" r="3"/><circle cx="546" cy="166" r="3"/><circle cx="584" cy="160" r="3"/>
    <circle cx="622" cy="164" r="3"/><circle cx="676" cy="158" r="3"/>
  </g>
  <!-- Blind-ended Green Lymph Capillary collecting fluid -->
  <path d="M518 240 C502 240 502 218 518 218 L746 218 L746 242 Z" fill="#14532d" stroke="#4ade80" stroke-width="2"/>
  <!-- One-way Lymph Valve inside vessel (like a vein!) -->
  <path d="M642 218 L664 228 L642 242 M648 218 L670 228 L648 242" fill="none" stroke="#bef264" stroke-width="2"/>
  <line x1="556" y1="230" x2="626" y2="230" stroke="#86efac" stroke-width="2.6" marker-end="url(#de28-arr-g)"/>
  <line x1="680" y1="230" x2="736" y2="230" stroke="#86efac" stroke-width="2.6" marker-end="url(#de28-arr-g)"/>

  <!-- BOTTOM CARD: Lymph Node Filtering + SVC Drainage Junction -->
  <rect x="436" y="296" width="330" height="188" rx="12" fill="#101d34" stroke="#60a5fa" stroke-opacity="0.6" stroke-width="1.3"/>
  <!-- Enlarged Kidney-shaped Lymph Node -->
  <ellipse cx="528" cy="392" rx="54" ry="38" fill="#14532d" stroke="#4ade80" stroke-width="2.2"/>
  <!-- Lymphocytes & Trapped Pathogens inside Node -->
  <g fill="#a855f7" stroke="#f3e8ff" stroke-width="0.9">
    <circle cx="508" cy="380" r="9"/><circle cx="534" cy="374" r="9"/><circle cx="552" cy="396" r="9"/>
    <circle cx="520" cy="408" r="9"/><circle cx="496" cy="398" r="7.5"/>
  </g>
  <g fill="#facc15">
    <circle cx="522" cy="388" r="3.5"/><circle cx="542" cy="384" r="3.5"/>
  </g>
  <!-- Efferent lymph duct draining straight into BLUE Superior Vena Cava -->
  <path d="M582 392 L658 392" stroke="#4ade80" stroke-width="7" marker-end="url(#de28-arr-g)"/>
  <!-- Superior Vena Cava vertical blue tube -->
  <rect x="676" y="330" width="44" height="128" rx="12" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2"/>
  <path d="M698 346 L698 442" stroke="#dbeafe" stroke-width="3" stroke-dasharray="5,3"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="130" y="14" width="540" height="28" rx="14" fill="#0f172a" stroke="#22c55e" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#dcfce7" font-size="13">کۆئەندامی لیمف (شێوە ٢-١٠)، پێکهاتنی لیمف و گەڕانەوەی بۆ کلۆرە خوێنهێنەری سەروو</text>

  <text x="212" y="74" fill="#86efac" font-size="12">ئەندام و لوولەکانی کۆئەندامی لیمف</text>
  <text x="601" y="74" fill="#7dd3fc" font-size="12">پاڵاوتنی لیمف، زمانەی تاک-ئاراستە و گەڕانەوە</text>

  <text x="114" y="128" fill="#fda4af" font-size="10">ئاڵوەکان</text>
  <text x="312" y="176" fill="#93c5fd" font-size="10">کلۆرە خوێنهێنەری سەروو</text>
  <text x="320" y="210" fill="#fde68a" font-size="10">سایمۆسە ڕژێن</text>
  <text x="322" y="266" fill="#fda4af" font-size="10.5">سپڵ</text>
  <text x="102" y="336" fill="#86efac" font-size="10">لیمفە گرێ</text>
  <text x="98" y="408" fill="#fef3c7" font-size="10">مۆخی ئێسک</text>

  <text x="601" y="108" fill="#a7f3d0" font-size="10.8">پاڵاوتنی ئاو و ماددە تواوەکان لە موولوولەوە (بێ پرۆتین و بێ RBC!)</text>
  <text x="601" y="264" fill="#bef264" font-size="10">لیمفە موولوولە ← لیمفە لوولە (زمانەی هەیە وەک خوێنهێنەر!)</text>

  <text x="528" y="328" fill="#86efac" font-size="10.8">لیمفە گرێ (پاڵاوتن و کۆکردنەوەی لیمفە خانە)</text>
  <text x="528" y="454" fill="#fde68a" font-size="9.2">کاتی نەخۆشی هەڵدەئاوسێت (زیادبوونی لیمفە خانە)</text>
  <text x="698" y="320" fill="#93c5fd" font-size="10">کلۆرە سەروو</text>
  <text x="698" y="472" fill="#bfdbfe" font-size="9.4">تەنها لێرەوە دەچێتە دڵ!</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 212, y: 126,
        labelKu: "دوو ئاڵوەکە",
        labelEn: "Tonsils",
        desc: "شانە لیمفییەکانی ناوچەی قوڕگن؛ یارمەتی گەشەی خڕۆکە سپییەکان و بەرگریکردن لە هۆکارە چووەناوەوەکانی دەم و لووت دەدەن.",
        wizariNote: "لە هەردوو بەندی ٢ (شێوە ٢-١٠) و بەندی ٣ (شێوە ٣-٥) وەک ئەندامە لیمفی و بەرگرییەکان باسکراون."
      },
      {
        num: 2, x: 212, y: 204,
        labelKu: "سایمۆسە ڕژێن (ثایمۆس)",
        labelEn: "Thymus Gland",
        desc: "دەکەوێتە پشت ئێسکی کۆڵە لە سەرووی دڵ؛ شوێنی تەواوکردنی گەشە و پێگەیشتنی خانەکانی Tیە.",
        wizariNote: "ئەندامی هاوبەشە لە نێوان کۆئەندامی سوڕان (لیمف)، بەرگری و کوێرە ڕژێنەکان (هۆرمۆنی سایمۆسین)!"
      },
      {
        num: 3, x: 248, y: 264,
        labelKu: "سپڵ",
        labelEn: "Spleen",
        desc: "گەورەترین لیمفە ئەندامە لە لای چەپی سک؛ خڕۆکە سوورە ساغەکان کۆدەکاتەوە، کۆنەکان هەڵدەوەشێنێتەوە و هۆکارەکانی نەخۆشی لە خوێن کۆدەکاتەوە.",
        wizariNote: "جیاوازی سپڵ و لیمفە گرێ: سپڵ هۆکاری نەخۆشی لە خوێن دەپاڵێوێت، بەڵام لیمفە گرێ لە لیمف!"
      },
      {
        num: 4, x: 186, y: 332,
        labelKu: "لیمفە گرێکان و لیمفە لوولەکان",
        labelEn: "Lymph Nodes & Lymphatic Vessels",
        desc: "بە درێژایی لیمفە لوولەکان بڵاوبوونەتەوە (مل، بنباڵ، حەوز)؛ وردیلە نامۆکان گلدەدەنەوە و کاتی نەخۆشی هەڵدەئاوسێن بەهۆی زیادبوونی لیمفە خانەکان.",
        wizariNote: "لیمفە کۆئەندام بەشێکە لە کۆئەندامی سوڕان، بەڵام بەشێک نییە لە دڵە لوولە کۆئەندام!"
      },
      {
        num: 5, x: 169, y: 396,
        labelKu: "مۆخی ئێسک",
        labelEn: "Red Bone Marrow",
        desc: "بەرهەمهێنەری سەرەکی هەموو خانەکانی خوێن و بلیۆنان لیمفە خانەی نوێیە (خانەکانی B هەر لێرە گەشە دەکەن).",
        wizariNote: "مۆخی ئێسک سەرچاوەی سەرەکیی خڕۆکە سپییەکانە پێش گواستنەوەی هەندێکیان بۆ سایمۆس و سپڵ و لیمفەگرێ."
      },
      {
        num: 6, x: 564, y: 158,
        labelKu: "پێکهاتنی شلەی لیمف لە موولوولەی خوێنەوە",
        labelEn: "Interstitial Fluid → Lymph Formation",
        desc: "لە ژێر پەستانی خوێندا ئاو و ماددە تواوەکان لە موولوولەوە دەپاڵێورێنە ناو شانە و دەچنە لیمفە موولوولە (بێ پرۆتین و بێ خڕۆکەی سوور).",
        wizariNote: "خاڵی هاوبەشی خوێن و لیمف: هەردووکیان خڕۆکەی سپییان تێدایە، بەڵام لیمف پرۆتین و خڕۆکە سووری تێدا نییە!"
      },
      {
        num: 7, x: 656, y: 230,
        labelKu: "زمانەی تاک-ئاراستەی لیمفە لوولە",
        labelEn: "One-Way Lymphatic Valve",
        desc: "لیمفە لوولەکان وەک خوێنهێنەرەکان زمانەیان تێدایە تا لیمف تەنها بە یەک ئاراستە لە شانەکانەوە بەرەو دڵ بگوازنەوە.",
        wizariNote: "وزاری ٢٠٢٣ خ٢: لیمفە لوولەکان لە پێکهاتەدا لە خوێنهێنەرەکان دەچن و تەنها بەرەو دڵ کاردەکەن!"
      },
      {
        num: 8, x: 698, y: 392,
        labelKu: "گەڕانەوەی لیمف بۆ کلۆرە خوێنهێنەری سەروو",
        labelEn: "Drainage into Superior Vena Cava",
        desc: "تەواوی شلەی لیمف تەنها لە ڕێگەی کلۆرە خوێنهێنەری سەرووەوە دەگەڕێتەوە ناو خوێن و دەبەسترێتەوە بە کۆئەندامە سوڕەوە.",
        wizariNote: "تەڵەی گەورەی وزاری ٢٠٢٢–٢٠٢٣ خ٢ (پ٤٩): تەنها کلۆرە خوێنهێنەری سەروو لیمف دەگێڕێتەوە بۆ دڵ، کلۆرە خواروو بەشدار نییە!"
      }
    ]
  }
,
  /* ==========================================================================
     DIAGRAM 2-9: Blood Cell SEMs, Activated Platelets & Clotting (Fig 2-11..14)
     ========================================================================== */
  {
    id: "diag-2-9",
    chapter: 2,
    figRef: "شێوە ٢-١١، ٢-١٢، ٢-١٣ و ٢-١٤",
    title: "ئەتڵەسی SEMی خانەکانی خوێن، پەڕەی چالاکبوو و هەنگاوەکانی خوێن مەیاندن",
    subtitle: "Colorized Blood Cell SEMs (RBC, WBC, Inactive vs Activated Platelet) & Clotting",
    priority: "P0",
    testedIn: "٢٠٢١ خ٣ (پ٤٠)، ٢٠٢٢ خ٢ (پ٤٣)، ٢٠٢٣ خ١ (پ٤٨)، ٢٠٢٥–٢٠٢٦ خ٢ (پ١٢)",
    examTip: "وێنەی SEMی پەڕەی خوێنی چالاکبوو بە پەلە دەرپەڕیوەکانییەوە (شێوە ٢-١٣ ب) ڕاستەوخۆ لە وزاری ٢٠٢٥–٢٠٢٦ خ٢ (پ١٢) هاتووەتەوە! لە باری ناچالاکدا پەڕەکان وەک دەفری بچووکی زەردن، بەڵام کاتی مەیین پەل دەکێشن و ئەنزیم دەردەدەن تا فایبرین دروست بێت (فایبرین لە باری ئاساییدا لە پلازمادا نییە!).",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de29-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de29-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <radialGradient id="de29-rbc" cx="42%" cy="38%" r="60%">
    <stop offset="0%" stop-color="#fca5a5"/><stop offset="40%" stop-color="#dc2626"/><stop offset="72%" stop-color="#991b1b"/><stop offset="100%" stop-color="#450a0a"/>
  </radialGradient>
  <radialGradient id="de29-rbc-dip" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#450a0a" stop-opacity="0.85"/><stop offset="100%" stop-color="#dc2626" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="de29-wbc" cx="38%" cy="35%" r="62%">
    <stop offset="0%" stop-color="#93c5fd"/><stop offset="55%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e1b4b"/>
  </radialGradient>
  <radialGradient id="de29-plt" cx="40%" cy="35%" r="60%">
    <stop offset="0%" stop-color="#fef08a"/><stop offset="55%" stop-color="#eab308"/><stop offset="100%" stop-color="#854d0e"/>
  </radialGradient>
  <marker id="de29-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fde047"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de29-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- TOP ROW: 4 MUSEUM-GRADE COLORIZED SEM VIEWPORTS -->
<g id="de29-sem-row">
  <!-- SEM 1 (Right RTL): Fig 2-11 Biconcave RBCs -->
  <rect x="598" y="50" width="184" height="236" rx="14" fill="url(#de29-panel)" stroke="#ef4444" stroke-opacity="0.6" stroke-width="1.3"/>
  <circle cx="690" cy="146" r="70" fill="#1a090d" stroke="#f87171" stroke-width="2.2"/>
  <g>
    <ellipse cx="662" cy="126" rx="28" ry="22" fill="url(#de29-rbc)" stroke="#fca5a5" stroke-width="1"/>
    <ellipse cx="662" cy="126" rx="14" ry="10" fill="url(#de29-rbc-dip)"/>
    <ellipse cx="718" cy="138" rx="26" ry="20" fill="url(#de29-rbc)" stroke="#fca5a5" stroke-width="1" transform="rotate(18 718 138)"/>
    <ellipse cx="718" cy="138" rx="12" ry="9" fill="url(#de29-rbc-dip)"/>
    <ellipse cx="682" cy="176" rx="28" ry="21" fill="url(#de29-rbc)" stroke="#fca5a5" stroke-width="1" transform="rotate(-14 682 176)"/>
    <ellipse cx="682" cy="176" rx="13" ry="9" fill="url(#de29-rbc-dip)"/>
  </g>

  <!-- SEM 2: Fig 2-12 Blue Phagocyte WBC Engulfing Yellow Microbe -->
  <rect x="404" y="50" width="184" height="236" rx="14" fill="url(#de29-panel)" stroke="#3b82f6" stroke-opacity="0.6" stroke-width="1.3"/>
  <circle cx="496" cy="146" r="70" fill="#0b132b" stroke="#60a5fa" stroke-width="2.2"/>
  <!-- Blue irregular phagocyte with textured pseudopods wrapping yellow microbe -->
  <path d="M454 148 C446 118 468 96 496 98 C518 100 532 114 544 128 C532 132 522 138 524 148 C528 158 544 162 548 172 C536 194 504 202 478 192 C458 184 456 168 454 148 Z"
        fill="url(#de29-wbc)" stroke="#bfdbfe" stroke-width="1.4"/>
  <!-- Cytoplasmic ripples -->
  <path d="M472 126 Q492 116 508 130 M468 156 Q488 170 508 158" fill="none" stroke="#93c5fd" stroke-width="1.4" opacity="0.55"/>
  <!-- Yellow pathogen being engulfed in cleft -->
  <circle cx="536" cy="148" r="14" fill="url(#de29-plt)" stroke="#fef08a" stroke-width="1.2"/>
  <circle cx="532" cy="144" r="3" fill="#ca8a04"/><circle cx="541" cy="152" r="2.5" fill="#ca8a04"/>

  <!-- SEM 3: Fig 2-13(أ) Inactive Disc Platelet between RBCs -->
  <rect x="210" y="50" width="184" height="236" rx="14" fill="url(#de29-panel)" stroke="#eab308" stroke-opacity="0.6" stroke-width="1.3"/>
  <circle cx="302" cy="146" r="70" fill="#171219" stroke="#fde047" stroke-width="2.2"/>
  <!-- Two framing RBCs -->
  <ellipse cx="264" cy="136" rx="22" ry="26" fill="url(#de29-rbc)" stroke="#fca5a5" stroke-width="1"/>
  <ellipse cx="340" cy="156" rx="22" ry="26" fill="url(#de29-rbc)" stroke="#fca5a5" stroke-width="1"/>
  <!-- Smooth saucer-shaped yellow inactive platelet in middle -->
  <ellipse cx="302" cy="146" rx="19" ry="12" fill="url(#de29-plt)" stroke="#fef9c3" stroke-width="1.6" transform="rotate(-15 302 146)"/>
  <ellipse cx="302" cy="146" rx="9" ry="5" fill="#ca8a04" opacity="0.5" transform="rotate(-15 302 146)"/>

  <!-- SEM 4 (Left): Fig 2-13(ب) ACTIVATED SPIKY PLATELET + FIBRIN MESH! (25-26 X2 Q12!) -->
  <rect x="18" y="50" width="184" height="236" rx="14" fill="url(#de29-panel)" stroke="#f59e0b" stroke-opacity="0.85" stroke-width="1.8"/>
  <circle cx="110" cy="146" r="70" fill="#1f0d14" stroke="#fbbf24" stroke-width="2.6"/>
  <!-- Trapped RBCs behind mesh -->
  <ellipse cx="78" cy="176" rx="20" ry="16" fill="url(#de29-rbc)" opacity="0.85"/>
  <ellipse cx="144" cy="122" rx="19" ry="15" fill="url(#de29-rbc)" opacity="0.85"/>
  <!-- Sticky Golden-White Fibrin Strands Net -->
  <g stroke="#fde68a" stroke-width="2.2" opacity="0.8" stroke-linecap="round">
    <path d="M52 128 Q110 142 168 122"/><path d="M48 164 Q112 148 172 174"/>
    <path d="M84 86 Q106 146 88 206"/><path d="M138 88 Q118 148 142 204"/>
  </g>
  <!-- Spiky Starburst ACTIVATED PLATELET extending long pseudopods! -->
  <path d="M110 112 L116 132 L138 118 L124 138 L152 146 L124 154 L142 178 L116 162 L108 188 L102 162 L76 176 L94 154 L66 144 L94 138 L78 116 L104 132 Z"
        fill="url(#de29-plt)" stroke="#fef9c3" stroke-width="1.5"/>
  <circle cx="110" cy="146" r="14" fill="#facc15"/>
</g>

<!-- BOTTOM PANEL: Fig 2-14 Blood Clotting Cascade + 55%/45% Blood Centrifuge Tube -->
<g id="de29-bottom-panel">
  <!-- Right 3/4: Fig 2-14 4-Step Clotting Cascade (RTL) -->
  <rect x="210" y="300" width="572" height="200" rx="14" fill="url(#de29-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="210" y="300" width="572" height="4" rx="2" fill="#f59e0b"/>

  <!-- 4 Sequential Boxes RTL -->
  <rect x="652" y="346" width="116" height="84" rx="12" fill="#064e3b" stroke="#34d399" stroke-width="1.6"/>
  <rect x="510" y="346" width="122" height="84" rx="12" fill="#1e3a5f" stroke="#38bdf8" stroke-width="1.4"/>
  <rect x="366" y="346" width="124" height="84" rx="12" fill="#3b1d54" stroke="#c084fc" stroke-width="1.4"/>
  <rect x="224" y="346" width="122" height="84" rx="12" fill="#4c0519" stroke="#fb7185" stroke-width="1.8"/>

  <!-- Arrows RTL -->
  <line x1="650" y1="388" x2="634" y2="388" stroke="#fde047" stroke-width="2.6" marker-end="url(#de29-arr-g)"/>
  <line x1="508" y1="388" x2="492" y2="388" stroke="#fde047" stroke-width="2.6" marker-end="url(#de29-arr-g)"/>
  <line x1="364" y1="388" x2="348" y2="388" stroke="#fde047" stroke-width="2.6" marker-end="url(#de29-arr-g)"/>

  <!-- Hemophilia & DSPA Note Banner -->
  <rect x="224" y="446" width="544" height="40" rx="9" fill="#101d34" stroke="#f59e0b" stroke-opacity="0.45"/>

  <!-- Left 1/4: Blood Composition Test Tube (55% Plasma / 45% Cells) -->
  <rect x="18" y="300" width="180" height="200" rx="14" fill="url(#de29-panel)" stroke="#38bdf8" stroke-opacity="0.5" stroke-width="1.2"/>
  <!-- Glass Tube -->
  <rect x="44" y="340" width="46" height="142" rx="22" fill="#0f172a" stroke="#94a3b8" stroke-width="1.8"/>
  <!-- 55% Yellow Plasma -->
  <path d="M46 358 L88 358 L88 424 L46 424 Z" fill="#facc15" fill-opacity="0.78"/>
  <!-- Thin Buffy Coat (WBC + Platelets) -->
  <rect x="46" y="424" width="42" height="7" fill="#e2e8f0"/>
  <!-- 45% Red Blood Cells -->
  <path d="M46 431 L88 431 L88 462 C88 478 46 478 46 462 Z" fill="#dc2626"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="130" y="14" width="540" height="28" rx="14" fill="#0f172a" stroke="#fbbf24" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#fef3c7" font-size="13">وردبینە وێنەی خانەکانی خوێن (٢-١١ تا ٢-١٣) و هەنگاوەکانی خوێن مەیاندن (٢-١٤)</text>

  <text x="690" y="236" fill="#fda4af" font-size="11">خڕۆکەی سوور (٢-١١)</text>
  <text x="690" y="254" fill="#cbd5e1" font-size="9.2">٤ ملیۆن/ملم³ • ١٢٠ ڕۆژ</text>
  <text x="690" y="270" fill="#94a3b8" font-size="9">بێ ناووک • دوولا قووپاو</text>

  <text x="496" y="236" fill="#93c5fd" font-size="11">خڕۆکەی سپی (٢-١٢)</text>
  <text x="496" y="254" fill="#cbd5e1" font-size="9.2">٧ هەزار/ملم³ • چەند ساڵێک</text>
  <text x="496" y="270" fill="#94a3b8" font-size="9">ناووکدار • هەڵلوشین و دژەتەن</text>

  <text x="302" y="236" fill="#fde047" font-size="11">پەڕەی ناچالاک (٢-١٣ أ)</text>
  <text x="302" y="254" fill="#cbd5e1" font-size="9.2">٥٠٠ هەزار/ملم³ • ٧–١٢ ڕۆژ</text>
  <text x="302" y="270" fill="#94a3b8" font-size="9">دەفری بچووکی ساف • بێ ناووک</text>

  <text x="110" y="236" fill="#fbbf24" font-size="11">پەڕەی چالاکبوو (٢-١٣ ب)</text>
  <text x="110" y="254" fill="#fef08a" font-size="9.2">پەلی دەرپەڕیو + تۆڕی فایبرین</text>
  <text x="110" y="270" fill="#fda4af" font-size="9">(وزاری ٢٠٢٥–٢٠٢٦ خ٢!)</text>

  <text x="496" y="328" fill="#fde68a" font-size="12">شێوە ٢-١٤: هەنگاوەکانی کرداری خوێن مەیاندن</text>
  <text x="710" y="376" fill="#a7f3d0" font-size="10.2">١. کارتێکەر:</text>
  <text x="710" y="396" fill="#e2e8f0" font-size="9.6">دڕانی لوولەی خوێن</text>
  <text x="710" y="414" fill="#cbd5e1" font-size="9">کەڵەکەبوونی پەڕەکان</text>

  <text x="571" y="376" fill="#bae6fd" font-size="10.2">٢. دەردانی ئەنزیم:</text>
  <text x="571" y="396" fill="#e2e8f0" font-size="9.5">پەڕەکان پرۆتینی مەیین</text>
  <text x="571" y="414" fill="#cbd5e1" font-size="9">(ئەنزیم) دەردەدەن</text>

  <text x="428" y="376" fill="#e9d5ff" font-size="10.2">٣. تۆڕی فایبرین:</text>
  <text x="428" y="396" fill="#e2e8f0" font-size="9.5">کارلێکی کیمیایی ←</text>
  <text x="428" y="414" fill="#cbd5e1" font-size="9">زنجیرەی لیقی فایبرین</text>

  <text x="285" y="376" fill="#fda4af" font-size="10.2">٤. ئەنجام: مەیوو</text>
  <text x="285" y="396" fill="#e2e8f0" font-size="9.5">گلدانی RBC و پەڕەکان</text>
  <text x="285" y="414" fill="#cbd5e1" font-size="9">وەستانی خوێنبەربوون</text>

  <text x="496" y="471" fill="#fde68a" font-size="9.8">هیمۆفیلیا = کەمی پرۆتینی مەیین | دراکولین / DSPA (لیکی شەمشەمەکوێرە) فایبرین هەڵدەوەشێنێت!</text>

  <text x="108" y="328" fill="#7dd3fc" font-size="10.8">پێکهاتەی خوێن (٤–٥ لیتر)</text>
  <text x="142" y="384" fill="#fef08a" font-size="10">پلازما ٥٥٪</text>
  <text x="142" y="400" fill="#cbd5e1" font-size="8.8">(٩٠٪ ئاو + ئەلبومین)</text>
  <text x="142" y="454" fill="#fda4af" font-size="10">خانەکان ٤٥٪</text>
  <text x="142" y="470" fill="#cbd5e1" font-size="8.8">(RBC + WBC + PLT)</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 690, y: 146,
        labelKu: "خڕۆکەی سووری خوێن (SEM — شێوە ٢-١١)",
        labelEn: "Red Blood Cells (Erythrocytes)",
        desc: "خەپڵەیی دوولا قووپاون، بێ ناووک و بێ ئەندامۆچکەن (ناتوانن دابەشببن)؛ نزیکەی ٤ ملیۆن لە ١ ملم³، ماوەی ژیانیان ١٢٠ ڕۆژە و هیمۆگلۆبینیان تێدایە.",
        wizariNote: "خڕۆکە سوورەکان تەنها گاز دەگوازنەوە (خۆراکە ماددە لە پلازمادایە نەک خڕۆکە سوور!)."
      },
      {
        num: 2, x: 496, y: 146,
        labelKu: "خڕۆکەی سپی هەڵلوشێنەر (SEM — شێوە ٢-١٢)",
        labelEn: "Phagocytic White Blood Cell (Leukocyte)",
        desc: "گەورەترین و کەمترین (٧ هەزار/ملم³) خانەی خوێنن، ناووکدارن و دەتوانن بە کونی موولوولەدا تێپەڕن؛ بە ڕەنگی شین لە وێنەکەدا وردبینە زیندەوەر قووت دەدات.",
        wizariNote: "وێنەی ٢-١٢ لە وزاری ٢٠٢٣ خ١ (پ٤٨) هاتووەتەوە بۆ دیاریکردنی فرمانی خانە شینەکە (قووتدان)!"
      },
      {
        num: 3, x: 302, y: 146,
        labelKu: "پەڕەی خوێنی ناچالاک (شێوە ٢-١٣ أ)",
        labelEn: "Inactive Platelet (Disc Shape)",
        desc: "بەشێکن لە خانە زۆر گەورەکانی مۆخی سووری ئێسک (بێ ناووک، بچووکترین، ٥٠٠ هەزار/ملم³، ژیان ٧–١٢ ڕۆژ)؛ کاتی ئاسایی وەک دەفری بچووکی سافن.",
        wizariNote: "لێکچوونی RBC و پەڕەکان: هەردووکیان بێ ناووکن، ١ جۆرن، لە مۆخی سوور دروستدەبن؛ جیاوازییان = ماوەی ژیان (١٢٠ ڕۆژ vs ٧–١٢ ڕۆژ)!"
      },
      {
        num: 4, x: 110, y: 146,
        labelKu: "پەڕەی خوێنی چالاکبوو و تۆڕی فایبرین (شێوە ٢-١٣ ب)",
        labelEn: "Activated Spiky Platelet & Fibrin Mesh",
        desc: "لە کاتی برینداربووندا پەڕەکان شێوەیان دەگۆڕن و پەلی درێژی نووکتیژ دەردەکەن، بەیەکەوە دەنووسێن و لەناو تۆڕی فایبریندا خڕۆکە سوورەکان گلدەدەنەوە.",
        wizariNote: "ڕاستەوخۆ وەک وێنەی SEM لە وزاری ٢٠٢٥–٢٠٢٦ خ٢ (پ١٢) هاتووەتەوە: ناسینەوەی پەڕەی چالاکبوو!"
      },
      {
        num: 5, x: 710, y: 388,
        labelKu: "هەنگاوی ١: دڕانی لوولەی خوێن و دەمەوانەی پەڕەکان",
        labelEn: "Step 1: Vessel Injury & Platelet Plug",
        desc: "دڕانی لوولەی خوێن کارتێکەرەکەیە؛ پەڕەکان کەڵەکە دەبن و دەمەوانەیەک دروستدەکەن و لوولەکە تەسک دەبێتەوە.",
        wizariNote: "پەڕەکانی خوێن بەشێکن لە بەرگری گشتیش چونکە ڕێ لە چوونەژوورەوەی هۆکاری نەخۆشی دەگرن."
      },
      {
        num: 6, x: 571, y: 388,
        labelKu: "هەنگاوی ٢: دەردانی پرۆتینی مەیین (ئەنزیم)",
        labelEn: "Step 2: Clotting Enzymes Released",
        desc: "پەڕەکان پرۆتینی مەیین (ئەنزیم) دەردەدەن کە زنجیرەیەک کارلێکی کیمیایی مەیین وریادەکاتەوە.",
        wizariNote: "لە نەخۆشی هیمۆفیلیادا پرۆتینێک یان زیاتری مەیین کەمە؛ چارەسەر پێدانی ئەو پرۆتینەیە."
      },
      {
        num: 7, x: 428, y: 388,
        labelKu: "هەنگاوی ٣: دروستبوونی تۆڕی فایبرین",
        labelEn: "Step 3: Fibrin Mesh Formation",
        desc: "لە کارلێکەکاندا پرۆتینی فایبرین وەک زنجیرەی درێژ و لیق پەیدادەبێت و تۆڕێک دروست دەکات بۆ گلدانی خڕۆکە سوور و پەڕەکان (نەک ئاوێتەی کیمیایی لەگەڵیان!).",
        wizariNote: "تەڵەی گەورە (٢٠٢٣ خ١): فایبرین لە باری ئاساییدا لە پلازمادا نییە! تەنها کاتی برین دروست دەبێت. DSPA فایبرین لەناودەبات."
      },
      {
        num: 8, x: 67, y: 388,
        labelKu: "پلازما (٥٥٪) و خانەکانی خوێن (٤٥٪)",
        labelEn: "Plasma (55%) vs Blood Cells (45%)",
        desc: "پلازما ٩٠٪ی ئاوە و ئەلبومین (ڕێکخەری دەڵاندنە پەستان)، دژەتەن، خۆراکە ماددە و هۆرمۆنی تێدایە؛ خوێن بەستەرە شانەی شلە (٤–٥ لیتر).",
        wizariNote: "لە کاتی ڕووداودا دەکرێت پلازما بەبێ زانینی کۆمەڵەی خوێن بگوازرێتەوە بۆ گەڕاندنەوەی قەبارە و پەستانی خوێن!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 2-10: ABO/Rh Agglutination Slides & Compatibility (Fig 2-15, Table 2-1)
     ========================================================================== */
  {
    id: "diag-2-10",
    chapter: 2,
    figRef: "شێوە ٢-١٥ و خشتەی ٢-١",
    title: "سلایدەکانی تۆپەڵبوونی خوێن و یاسای گواستنەوەی ٨ کۆمەڵە خوێنەکە (ABO / Rh)",
    subtitle: "Blood Agglutination Microscope Slides (Compatible vs Clumped) & Rh Factor",
    priority: "P0",
    testedIn: "٢٠٢٤–٢٠٢٥ خ١ (پ١١)، ٢٠٢٤–٢٠٢٥ خ٢ (پ١١ — سلایدەکان!)، ٢٠٢٥–٢٠٢٦ خ١ (پ١٢)",
    examTip: "یاسای زێڕینی گواستنەوەی خوێن (سلایدی شێوە ٢-١٥ لە وزاری ٢٠٢٤–٢٠٢٥ خ٢ پ١١!): هەمیشە سەیری دژەپەیداکەری بەخشەر و دژەتەنی وەرگر بکە! O- هیچ دژەپەیداکەرێکی نییە ← باشترین بەخشەری گشتییە! AB+ هیچ دژەتەنێکی نییە ← باشترین وەرگری گشتییە! Rh+ هەرگیز ناتوانێت بداتە Rh-!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de210-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de210-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <radialGradient id="de210-slide-ok" cx="50%" cy="50%" r="58%">
    <stop offset="0%" stop-color="#ef4444"/><stop offset="65%" stop-color="#dc2626"/><stop offset="100%" stop-color="#991b1b"/>
  </radialGradient>
  <radialGradient id="de210-rbc" cx="40%" cy="35%" r="60%">
    <stop offset="0%" stop-color="#fca5a5"/><stop offset="55%" stop-color="#dc2626"/><stop offset="100%" stop-color="#7f1d1d"/>
  </radialGradient>
  <marker id="de210-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#34d399"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de210-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- TOP-LEFT PANEL: Fig 2-15 TWO MICROSCOPE SLIDES (أ Uniform vs ب Clumped!) -->
<g id="de210-slides">
  <rect x="18" y="50" width="380" height="252" rx="14" fill="url(#de210-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="18" y="50" width="380" height="4" rx="2" fill="#10b981"/>

  <!-- Slide (أ) COMPATIBLE / UNIFORM (Right side of box) -->
  <rect x="218" y="88" width="162" height="148" rx="12" fill="url(#de210-slide-ok)" stroke="#34d399" stroke-width="2.4"/>
  <!-- Fine uniform non-clumped RBC stippling -->
  <g fill="#fca5a5" opacity="0.48">
    <circle cx="240" cy="108" r="3"/><circle cx="264" cy="112" r="3"/><circle cx="290" cy="106" r="3"/><circle cx="318" cy="114" r="3"/><circle cx="348" cy="108" r="3"/><circle cx="364" cy="126" r="3"/>
    <circle cx="236" cy="134" r="3"/><circle cx="258" cy="142" r="3"/><circle cx="284" cy="136" r="3"/><circle cx="312" cy="144" r="3"/><circle cx="338" cy="136" r="3"/><circle cx="360" cy="154" r="3"/>
    <circle cx="242" cy="166" r="3"/><circle cx="268" cy="172" r="3"/><circle cx="296" cy="166" r="3"/><circle cx="324" cy="174" r="3"/><circle cx="352" cy="168" r="3"/><circle cx="238" cy="198" r="3"/>
    <circle cx="266" cy="204" r="3"/><circle cx="294" cy="198" r="3"/><circle cx="322" cy="206" r="3"/><circle cx="354" cy="200" r="3"/><circle cx="252" cy="220" r="3"/><circle cx="310" cy="222" r="3"/>
  </g>
  <!-- Green checkmark badge -->
  <circle cx="364" cy="104" r="11" fill="#10b981" stroke="#ecfdf5" stroke-width="1.4"/>
  <path d="M359 104 L363 108 L370 100" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>

  <!-- Slide (ب) AGGLUTINATED / CLUMPED (Left side of box) -->
  <rect x="34" y="88" width="162" height="148" rx="12" fill="#f8fafc" stroke="#f43f5e" stroke-width="2.4"/>
  <!-- Dark Crimson Clumped RBC Islands separated by clear plasma gaps! -->
  <g fill="#991b1b" stroke="#450a0a" stroke-width="1.2">
    <path d="M54 114 C64 102 88 106 86 124 C84 138 62 142 52 130 Z"/>
    <path d="M118 104 C136 96 164 106 160 128 C154 142 126 140 116 124 Z"/>
    <path d="M46 168 C58 152 94 156 96 178 C98 198 68 210 50 194 Z"/>
    <path d="M116 156 C134 146 156 158 152 178 C146 192 122 188 114 174 Z"/>
    <path d="M148 196 C164 188 184 198 180 218 C174 228 150 226 144 212 Z"/>
    <path d="M88 206 C104 198 122 208 118 222 C112 230 92 228 86 218 Z"/>
  </g>
  <!-- Red X badge -->
  <circle cx="180" cy="104" r="11" fill="#e11d48" stroke="#fff1f2" stroke-width="1.4"/>
  <path d="M176 100 L184 108 M184 100 L176 108" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
</g>

<!-- TOP-RIGHT PANEL: 4 ABO BLOOD TYPES (RBC Antigens + Plasma Antibodies) -->
<g id="de210-abo-cards">
  <rect x="412" y="50" width="370" height="252" rx="14" fill="url(#de210-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="412" y="50" width="370" height="4" rx="2" fill="#f43f5e"/>

  <!-- 4 Mini Cards for Type A, B, AB, O -->
  <!-- Type A -->
  <rect x="692" y="88" width="80" height="198" rx="10" fill="#101d34" stroke="#38bdf8" stroke-opacity="0.55"/>
  <circle cx="732" cy="144" r="22" fill="url(#de210-rbc)"/>
  <!-- Triangle Antigen A spikes -->
  <g fill="#38bdf8">
    <polygon points="732,114 727,122 737,122"/><polygon points="732,174 727,166 737,166"/>
    <polygon points="702,144 710,139 710,149"/><polygon points="762,144 754,139 754,149"/>
  </g>
  <!-- Anti-B Y antibody below -->
  <path d="M732 214 L732 228 M732 214 L724 204 M732 214 L740 204" fill="none" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/>

  <!-- Type B -->
  <rect x="602" y="88" width="80" height="198" rx="10" fill="#101d34" stroke="#facc15" stroke-opacity="0.55"/>
  <circle cx="642" cy="144" r="22" fill="url(#de210-rbc)"/>
  <!-- Circle Antigen B knobs -->
  <g fill="#facc15">
    <circle cx="642" cy="118" r="4.5"/><circle cx="642" cy="170" r="4.5"/>
    <circle cx="616" cy="144" r="4.5"/><circle cx="668" cy="144" r="4.5"/>
  </g>
  <!-- Anti-A Y antibody below -->
  <path d="M642 214 L642 228 M642 214 L634 204 M642 214 L650 204" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>

  <!-- Type AB (Universal Recipient!) -->
  <rect x="512" y="88" width="80" height="198" rx="10" fill="#1b1430" stroke="#c084fc" stroke-width="1.5"/>
  <circle cx="552" cy="144" r="22" fill="url(#de210-rbc)"/>
  <g fill="#38bdf8"><polygon points="552,114 547,122 557,122"/><polygon points="552,174 547,166 557,166"/></g>
  <g fill="#facc15"><circle cx="526" cy="144" r="4.5"/><circle cx="578" cy="144" r="4.5"/></g>
  <!-- Zero Antibodies icon -->
  <circle cx="552" cy="216" r="11" fill="none" stroke="#a78bfa" stroke-width="1.8" stroke-dasharray="3,2"/>

  <!-- Type O (Universal Donor!) -->
  <rect x="422" y="88" width="80" height="198" rx="10" fill="#0d2326" stroke="#10b981" stroke-width="1.5"/>
  <circle cx="462" cy="144" r="22" fill="url(#de210-rbc)"/>
  <!-- Both Anti-A & Anti-B antibodies below -->
  <path d="M448 214 L448 228 M448 214 L441 205 M448 214 L455 205" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M476 214 L476 228 M476 214 L469 205 M476 214 L483 205" fill="none" stroke="#facc15" stroke-width="2.2" stroke-linecap="round"/>
</g>

<!-- BOTTOM FULL-WIDTH PANEL: 8-Type Transfusion Flow + Rh Erythroblastosis Fetalis -->
<g id="de210-bottom">
  <rect x="18" y="316" width="764" height="184" rx="14" fill="url(#de210-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="18" y="316" width="764" height="4" rx="2" fill="#a855f7"/>

  <!-- Right half: Universal Donor O- -> Middle Types -> Universal Recipient AB+ -->
  <rect x="652" y="366" width="112" height="58" rx="12" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
  <rect x="520" y="346" width="84" height="42" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="1.3"/>
  <rect x="520" y="398" width="84" height="42" rx="10" fill="#1e293b" stroke="#facc15" stroke-width="1.3"/>
  <rect x="382" y="366" width="106" height="58" rx="12" fill="#3b0764" stroke="#c084fc" stroke-width="2"/>
  <!-- Arrows showing safe donation direction -->
  <line x1="650" y1="384" x2="608" y2="368" stroke="#34d399" stroke-width="2.4" marker-end="url(#de210-arr-g)"/>
  <line x1="650" y1="406" x2="608" y2="420" stroke="#34d399" stroke-width="2.4" marker-end="url(#de210-arr-g)"/>
  <line x1="518" y1="368" x2="492" y2="384" stroke="#34d399" stroke-width="2.4" marker-end="url(#de210-arr-g)"/>
  <line x1="518" y1="420" x2="492" y2="406" stroke="#34d399" stroke-width="2.4" marker-end="url(#de210-arr-g)"/>
  <!-- Rh Rule Strip below arrows -->
  <rect x="382" y="452" width="382" height="34" rx="8" fill="#101d34" stroke="#38bdf8" stroke-opacity="0.45"/>

  <!-- Left half: Rh Factor & Erythroblastosis Fetalis Clinical Card -->
  <rect x="34" y="342" width="328" height="144" rx="12" fill="#23101d" stroke="#fb7185" stroke-opacity="0.7" stroke-width="1.4"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="148" y="14" width="504" height="28" rx="14" fill="#0f172a" stroke="#10b981" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#dcfce7" font-size="13">سلایدەکانی تۆپەڵبوونی خوێن (شێوە ٢-١٥) و سیستەمی ABO و هۆکاری Rh</text>

  <text x="208" y="74" fill="#6ee7b7" font-size="12">شێوە ٢-١٥: پشکنینی تۆپەڵبوون لە سلایددا</text>
  <text x="299" y="256" fill="#34d399" font-size="11">(أ) گونجاو — بێ تۆپەڵبوون</text>
  <text x="299" y="274" fill="#cbd5e1" font-size="9.4">نموونە: O- ← AB+ (هەمان کۆمەڵە یان گونجاو)</text>
  <text x="115" y="256" fill="#fda4af" font-size="11">(ب) نەگونجاو — تۆپەڵبوون!</text>
  <text x="115" y="274" fill="#fecdd3" font-size="9.4">کارلێکی دژەپەیداکەر لەگەڵ دژەتەنی پلازما</text>

  <text x="597" y="74" fill="#fda4af" font-size="12">خشتەی ٢-١: دژەپەیداکەر (سەر RBC) و دژەتەن (پلازما)</text>
  <text x="732" y="106" fill="#7dd3fc" font-size="12">کۆمەڵەی A</text>
  <text x="732" y="192" fill="#bae6fd" font-size="9.2">دژەپەیداکەر A</text>
  <text x="732" y="252" fill="#fde047" font-size="9.2">دژەتەنی B</text>

  <text x="642" y="106" fill="#fde047" font-size="12">کۆمەڵەی B</text>
  <text x="642" y="192" fill="#fef08a" font-size="9.2">دژەپەیداکەر B</text>
  <text x="642" y="252" fill="#7dd3fc" font-size="9.2">دژەتەنی A</text>

  <text x="552" y="106" fill="#e9d5ff" font-size="12">کۆمەڵەی AB</text>
  <text x="552" y="192" fill="#e2e8f0" font-size="9.2">A و B هەردووکی</text>
  <text x="552" y="252" fill="#c084fc" font-size="9.2">هیچ دژەتەن نییە</text>
  <text x="552" y="274" fill="#d8b4fe" font-size="8.6">وەرگری گشتی</text>

  <text x="462" y="106" fill="#6ee7b7" font-size="12">کۆمەڵەی O</text>
  <text x="462" y="192" fill="#a7f3d0" font-size="9.2">بێ دژەپەیداکەر</text>
  <text x="462" y="252" fill="#fde68a" font-size="9.2">دژەتەنی A و B</text>
  <text x="462" y="274" fill="#34d399" font-size="8.6">بەخشەری گشتی</text>

  <text x="574" y="336" fill="#e9d5ff" font-size="11">یاسای گواستنەوەی ٨ کۆمەڵە خوێنەکە (ABO + Rh)</text>
  <text x="708" y="390" fill="#a7f3d0" font-size="12.5">O-</text>
  <text x="708" y="410" fill="#dcfce7" font-size="9">باشترین بەخشەر</text>
  <text x="562" y="371" fill="#bae6fd" font-size="11">A- / A+</text>
  <text x="562" y="423" fill="#fef08a" font-size="11">B- / B+</text>
  <text x="435" y="390" fill="#f3e8ff" font-size="12.5">AB+</text>
  <text x="435" y="410" fill="#e9d5ff" font-size="9">باشترین وەرگر</text>
  <text x="573" y="473" fill="#7dd3fc" font-size="9.8">یاسای Rh: نێگەتیڤ (Rh-) دەداتە هەردووکی؛ پۆزەتیڤ (Rh+) تەنها دەداتە Rh+!</text>

  <text x="198" y="366" fill="#fda4af" font-size="11.2">شیبوونەوەی خڕۆکە سوورەکانی کۆرپەلەیی</text>
  <text x="198" y="388" fill="#e2e8f0" font-size="9.6">مەرج: دایک (Rh-) + باوک (Rh+) ← کۆرپەلە (Rh+)</text>
  <text x="198" y="410" fill="#fecdd3" font-size="9.4">منداڵبوونی ١: خوێنی کۆرپەلە دزە دەکات ← دایک دژەتەنی Rh دروستدەکات</text>
  <text x="198" y="432" fill="#fda4af" font-size="9.4">سکپڕی ٢ بە Rh+: دژەتەنەکانی دایک خڕۆکەی کۆرپەلە شیدەکەنەوە!</text>
  <text x="198" y="462" fill="#6ee7b7" font-size="9.8">چارەسەر: دەرزی دژەتەنی Rh بۆ دایکی Rh- دوای منداڵبوونی یەکەم</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 299, y: 162,
        labelKu: "سلایدی (أ): خوێنی گونجاو (بێ تۆپەڵبوون)",
        labelEn: "Slide (a): Compatible Blood (No Agglutination)",
        desc: "خڕۆکە سوورەکان بە شێوەیەکی یەکسان بڵاوبوونەتەوە چونکە دژەتەنەکانی پلازمای وەرگر دژی دژەپەیداکەری سەر خڕۆکەکانی بەخشەر کارلێک ناکەن.",
        wizariNote: "وزاری ٢٠٢٤–٢٠٢٥ خ٢ (پ١١): لە خشتەی لەگەڵ سلایدی (أ)دا تەنها O- ← AB+ بێ تۆپەڵبوونە!"
      },
      {
        num: 2, x: 115, y: 162,
        labelKu: "سلایدی (ب): تۆپەڵبوونی خڕۆکە سوورەکان",
        labelEn: "Slide (b): Incompatible Blood (Agglutination)",
        desc: "لە ئەنجامی کارلێکی دژەپەیداکەری بەخشەر لەگەڵ دژەتەنی پلازمای وەرگر، خڕۆکە سوورەکان تۆپەڵ دەبن و لوولەکانی خوێن دەگرن و کوژەرە.",
        wizariNote: "کارڵ لاندشتاینەر لە سەرەتای سەدەی بیستەمدا دیاردەی تۆپەڵبوونی کۆمەڵەکانی خوێنی دۆزییەوە."
      },
      {
        num: 3, x: 732, y: 144,
        labelKu: "کۆمەڵەی A و کۆمەڵەی B",
        labelEn: "Blood Types A & B",
        desc: "کۆمەڵەی A دژەپەیداکەری A لەسەر خڕۆکە و دژەتەنی B لە پلازمادایە؛ کۆمەڵەی B دژەپەیداکەری B و دژەتەنی Aی تێدایە.",
        wizariNote: "تاقە کۆمەڵەکان کە تەنها یەک دژەپەیداکەریان هەیە لە نێوان (A, B, Rh): بریتین لە A- و B- و O+!"
      },
      {
        num: 4, x: 552, y: 144,
        labelKu: "کۆمەڵەی AB (وەرگری گشتی)",
        labelEn: "Blood Type AB (Universal Recipient)",
        desc: "هەردوو دژەپەیداکەری A و B لەسەر خڕۆکە سوورەکانی هەیە بەڵام هیچ دژەتەنێکی A و B لە پلازمادا نییە، بۆیە لە هەموو کۆمەڵەکان وەردەگرێت.",
        wizariNote: "AB- تەنها دەتوانێت لە کۆمەڵە نێگەتیڤەکان (A-, B-, AB-, O-) وەربگرێت (وزاری ٢٠٢١ خ١)!"
      },
      {
        num: 5, x: 462, y: 144,
        labelKu: "کۆمەڵەی O (بەخشەری گشتی)",
        labelEn: "Blood Type O (Universal Donor)",
        desc: "هیچ دژەپەیداکەرێکی A یان B لەسەر خڕۆکە سوورەکانی نییە، بەڵام هەردوو دژەتەنی A و B لە پلازماکەیدا هەیە؛ تەنها لە O وەردەگرێت.",
        wizariNote: "لە وزاری ٢٠٢٥–٢٠٢٦ خ١ (پ١٢): بەخشینی AB+ بۆ O- هەموو سێ کارلێکی تۆپەڵبوونی A و B و Rh پێکەوە ڕوودەدات!"
      },
      {
        num: 6, x: 708, y: 394,
        labelKu: "باشترین بەخشەر: O-",
        labelEn: "True Universal Donor: O-",
        desc: "هیچ کام لە سێ دژەپەیداکەری (A, B, Rh)ی لەسەر نییە، بۆیە بە سەلامەتی دەتوانێت خوێن ببەخشێتە هەموو ٨ کۆمەڵە خوێنەکە.",
        wizariNote: "O- تەنها لە O- وەردەگرێت و بەخشینە بۆ هەموو ٨ کۆمەڵە!"
      },
      {
        num: 7, x: 435, y: 394,
        labelKu: "باشترین وەرگر: AB+",
        labelEn: "True Universal Recipient: AB+",
        desc: "هەر سێ دژەپەیداکەری (A, B, Rh)ی هەیە و هیچ دژەتەنێکی نییە؛ لە هەموو ٨ کۆمەڵەکە وەردەگرێت و تەنها دەبەخشێتە AB+.",
        wizariNote: "کەسی Rh+ توانای دروستکردنی دژەتەنی Rhی نییە، بەڵام کەسی Rh- دوای وەرگرتنی خوێنی Rh+ دژەتەن دروستدەکات!"
      },
      {
        num: 8, x: 198, y: 418,
        labelKu: "شیبوونەوەی خڕۆکە سوورەکانی کۆرپەلەیی (هۆکاری Rh)",
        labelEn: "Erythroblastosis Fetalis & Anti-Rh Shot",
        desc: "کاتێک دایک Rh- و کۆرپەلە Rh+ بێت، لە سکپڕی دووەمدا دژەتەنی Rhی دایک لە وێڵاشەوە خڕۆکەی کۆرپەلە شیدەکاتەوە؛ دەرزی دژەتەنی Rh بۆ دایکی Rh- ڕێگری لێدەکات.",
        wizariNote: "دەرزی دژەتەنی Rh دەدرێتە دایکی Rh- بۆ لەناوبردنی خانە Rh+ە دزەکردووەکانی کۆرپەلە پێش ئەوەی بەرگری دایک خۆی دژەتەن دروستبکات!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 2-11: Breathing Mechanics & Alveolar Gas Chemistry (Fig 2-17, 2-18)
     ========================================================================== */
  {
    id: "diag-2-11",
    chapter: 2,
    figRef: "شێوە ٢-١٨ و ٢-١٧",
    title: "میکانیزمی هەناسە وەرگرتن و دانەوە + هاوکێشە پێچەوانەکانی ئاڵوگۆڕی گاز",
    subtitle: "Inhalation vs Exhalation Pressure Mechanics & Alveolar O₂/CO₂/H₂CO₃ Chemistry",
    priority: "P1",
    testedIn: "٢٠١٩ خ٢، ٢٠٢١ خ١ و خ٢، ٢٠٢٣ خ١ (پ٤٧)، ٢٠٢٥–٢٠٢٦ خ١ (پ١٤)",
    examTip: "دوو تەڵەی ساڵانەی کەرتی ٢-٣: ١) جووڵەی هەوا بە جیاوازیی پەستانی هەوایە (هەناسە وەرگرتن = گرژبوونی ناوپەنچک بەرەو خوارەوە + پەستانی ناو سی کەمترە لە دەرەوە)؛ دەنگ تەنها لە هەناسەدانەوەدا دروست دەبێت! ٢) ئاڵوگۆڕی O₂ و CO₂ سەربەخۆ بە خەستەلێژی ڕوودەدات، و ترشی کاربۆنیک (H₂CO₃) لە هەردوو لای شانەکان و لای سییەکاندا دروستدەبێت و هەڵدەوەشێتەوە!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de211-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de211-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <radialGradient id="de211-lung" cx="48%" cy="45%" r="58%">
    <stop offset="0%" stop-color="#fb7185" stop-opacity="0.72"/>
    <stop offset="70%" stop-color="#be123c" stop-opacity="0.58"/>
    <stop offset="100%" stop-color="#4c0519" stop-opacity="0.75"/>
  </radialGradient>
  <linearGradient id="de211-diaph" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#ea580c"/><stop offset="50%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#ea580c"/>
  </linearGradient>
  <marker id="de211-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#38bdf8"/>
  </marker>
  <marker id="de211-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fb7185"/>
  </marker>
  <marker id="de211-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fbbf24"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de211-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- TOP-RIGHT (RTL First): (أ) INHALATION (هەناسە وەرگرتن) — Expanded Ribs + Flat Downward Diaphragm -->
<g id="de211-inhale">
  <rect x="506" y="50" width="276" height="270" rx="14" fill="url(#de211-panel)" stroke="#38bdf8" stroke-opacity="0.6" stroke-width="1.4"/>
  <rect x="506" y="50" width="276" height="4" rx="2" fill="#38bdf8"/>

  <!-- Trachea + Air Rushing IN Arrow -->
  <rect x="636" y="96" width="16" height="52" rx="4" fill="#cbd5e1" stroke="#38bdf8" stroke-width="1.2"/>
  <line x1="644" y1="84" x2="644" y2="134" stroke="#38bdf8" stroke-width="3.4" marker-end="url(#de211-arr-c)"/>

  <!-- Expanded Rib Cage Outline -->
  <path d="M604 128 C562 146 544 196 552 252 M684 128 C726 146 744 196 736 252" fill="none" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>
  <!-- Outward Rib Expansion Arrows -->
  <line x1="566" y1="184" x2="534" y2="176" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#de211-arr-c)"/>
  <line x1="722" y1="184" x2="754" y2="176" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#de211-arr-c)"/>

  <!-- Inflated Large Lungs -->
  <path d="M634 142 C598 142 568 176 566 238 C566 252 608 256 636 246 Z" fill="url(#de211-lung)" stroke="#fda4af" stroke-width="1.4"/>
  <path d="M654 142 C690 142 720 176 722 238 C722 252 680 256 652 246 Z" fill="url(#de211-lung)" stroke="#fda4af" stroke-width="1.4"/>

  <!-- CONTRACTED FLATTENED DIAPHRAGM (Pushed DOWN!) -->
  <path d="M554 260 Q644 252 734 260 Q734 270 726 271 Q644 263 562 271 Q554 270 554 260 Z"
        fill="url(#de211-diaph)" stroke="#fef3c7" stroke-width="1.4"/>
  <line x1="644" y1="264" x2="644" y2="292" stroke="#fbbf24" stroke-width="3" marker-end="url(#de211-arr-g)"/>
</g>

<!-- TOP-CENTER: (ب) EXHALATION (هەناسە دانەوە) — Shrunk Ribs + Domed Upward Diaphragm -->
<g id="de211-exhale">
  <rect x="218" y="50" width="276" height="270" rx="14" fill="url(#de211-panel)" stroke="#fb7185" stroke-opacity="0.6" stroke-width="1.4"/>
  <rect x="218" y="50" width="276" height="4" rx="2" fill="#fb7185"/>

  <!-- Trachea + Air Pushed OUT Arrow -->
  <rect x="348" y="96" width="16" height="52" rx="4" fill="#cbd5e1" stroke="#fb7185" stroke-width="1.2"/>
  <line x1="356" y1="138" x2="356" y2="86" stroke="#fb7185" stroke-width="3.4" marker-end="url(#de211-arr-r)"/>

  <!-- Contracted Narrower Rib Cage -->
  <path d="M322 134 C290 152 278 196 286 248 M390 134 C422 152 434 196 426 248" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
  <!-- Inward Rib Relaxation Arrows -->
  <line x1="252" y1="180" x2="282" y2="188" stroke="#fb7185" stroke-width="2.4" marker-end="url(#de211-arr-r)"/>
  <line x1="460" y1="180" x2="430" y2="188" stroke="#fb7185" stroke-width="2.4" marker-end="url(#de211-arr-r)"/>

  <!-- Smaller Deflated Lungs -->
  <path d="M346 146 C318 148 296 178 296 226 C298 236 328 234 348 224 Z" fill="url(#de211-lung)" stroke="#fda4af" stroke-width="1.3"/>
  <path d="M366 146 C394 148 416 178 416 226 C414 236 384 234 364 224 Z" fill="url(#de211-lung)" stroke="#fda4af" stroke-width="1.3"/>

  <!-- RELAXED DOMED DIAPHRAGM (Pushed UP!) -->
  <path d="M284 266 Q356 218 428 266 Q426 275 418 274 Q356 234 294 274 Q286 275 284 266 Z"
        fill="url(#de211-diaph)" stroke="#fef3c7" stroke-width="1.4"/>
  <line x1="356" y1="286" x2="356" y2="254" stroke="#fbbf24" stroke-width="3" marker-end="url(#de211-arr-g)"/>
</g>

<!-- TOP-LEFT: Brainstem CO2 Control Box -->
<g id="de211-control">
  <rect x="18" y="50" width="188" height="270" rx="14" fill="url(#de211-panel)" stroke="#c084fc" stroke-opacity="0.6" stroke-width="1.3"/>
  <rect x="18" y="50" width="188" height="4" rx="2" fill="#c084fc"/>
  <!-- Stylized Brainstem & Medulla Icon -->
  <path d="M84 114 C84 94 136 94 142 114 C146 130 132 142 126 154 L124 198 L100 198 L98 154 C92 142 84 130 84 114 Z"
        fill="#4c1d95" stroke="#d8b4fe" stroke-width="1.8"/>
  <circle cx="112" cy="170" r="10" fill="#a855f7" stroke="#f5d0fe" stroke-width="1.4"/>
  <path d="M112 198 L112 232" stroke="#f0abfc" stroke-width="2.4" stroke-dasharray="3,2"/>
</g>

<!-- BOTTOM FULL-WIDTH PANEL: Fig 2-17 Alveolar–Capillary Gas Diffusion + Reversible H2CO3 Chemistry -->
<g id="de211-gas-panel">
  <rect x="18" y="334" width="764" height="166" rx="14" fill="url(#de211-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="18" y="334" width="764" height="4" rx="2" fill="#10b981"/>

  <!-- RIGHT SUB-PANEL: Zoomed Alveolus Wall & Capillary Wall (شێوە ٢-١٧) -->
  <rect x="446" y="352" width="320" height="134" rx="12" fill="#0d1d2c" stroke="#38bdf8" stroke-opacity="0.55"/>
  <!-- Alveolus Air Chamber (Top half) -->
  <path d="M454 358 L758 358 L758 412 Q606 420 454 412 Z" fill="#16354d" stroke="#7dd3fc" stroke-width="1.4"/>
  <!-- Blood Capillary with single-file RBCs (Bottom half) -->
  <path d="M454 426 Q606 434 758 426 L758 478 L454 478 Z" fill="#4c0519" stroke="#fb7185" stroke-width="1.5"/>
  <!-- Two RBCs carrying HbO8 -->
  <ellipse cx="536" cy="454" rx="28" ry="16" fill="#dc2626" stroke="#fca5a5" stroke-width="1.3"/>
  <ellipse cx="684" cy="454" rx="28" ry="16" fill="#ef4444" stroke="#fca5a5" stroke-width="1.3"/>
  <!-- O2 diffusing DOWN into RBC (High O2 -> Low O2) -->
  <line x1="684" y1="382" x2="684" y2="438" stroke="#38bdf8" stroke-width="3.2" marker-end="url(#de211-arr-c)"/>
  <circle cx="678" cy="376" r="5" fill="#38bdf8"/><circle cx="690" cy="376" r="5" fill="#38bdf8"/>
  <!-- CO2 diffusing UP into Alveolus (High CO2 -> Low CO2) -->
  <line x1="536" y1="444" x2="536" y2="386" stroke="#fbbf24" stroke-width="3.2" marker-end="url(#de211-arr-g)"/>
  <circle cx="536" cy="378" r="5" fill="#475569" stroke="#fde047" stroke-width="1.2"/>

  <!-- LEFT SUB-PANEL: O2 & CO2 Transport Percentages + Bidirectional H2CO3 Equations -->
  <rect x="34" y="352" width="398" height="134" rx="12" fill="#101d34" stroke="#10b981" stroke-opacity="0.55"/>
  <rect x="46" y="364" width="180" height="52" rx="8" fill="#082f49" stroke="#38bdf8" stroke-opacity="0.6"/>
  <rect x="240" y="364" width="180" height="52" rx="8" fill="#3b1b0a" stroke="#fbbf24" stroke-opacity="0.6"/>
  <rect x="46" y="424" width="374" height="52" rx="8" fill="#0d2622" stroke="#34d399" stroke-opacity="0.65"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="134" y="14" width="532" height="28" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#e0f2fe" font-size="13">میکانیزمی هەناسەدان (شێوە ٢-١٨) و ئاڵوگۆڕی گازەکان و هاوکێشەی CO₂ (شێوە ٢-١٧)</text>

  <text x="644" y="74" fill="#7dd3fc" font-size="11.8">(أ) هەناسە وەرگرتن (Inspiration)</text>
  <text x="644" y="308" fill="#bae6fd" font-size="9.5">ناوپەنچک و پەراسوو گرژ • قەبارە ↑ • پەستان ↓</text>

  <text x="356" y="74" fill="#fda4af" font-size="11.8">(ب) هەناسە دانەوە (Expiration)</text>
  <text x="356" y="308" fill="#fecdd3" font-size="9.5">ناوپەنچک و پەراسوو خاو • قەبارە ↓ • پەستان ↑</text>

  <text x="112" y="74" fill="#e9d5ff" font-size="11">کۆنترۆڵی تێکڕای هەناسە</text>
  <text x="112" y="252" fill="#f3e8ff" font-size="10">قەدی دەماخ (لاکێشەمۆخ)</text>
  <text x="112" y="272" fill="#fde68a" font-size="9.5">چاودێری خەستی CO₂ لە خوێندا</text>
  <text x="112" y="290" fill="#cbd5e1" font-size="9">(نەک ئۆکسجین و نەک لە سیدا!)</text>
  <text x="112" y="308" fill="#fda4af" font-size="8.8">دەنگ تەنها کاتی هەناسەدانەوە!</text>

  <text x="606" y="376" fill="#bae6fd" font-size="10.5">سیکڵدانۆچکەی هەوا (O₂ بەرز • CO₂ نزم)</text>
  <text x="606" y="472" fill="#fecdd3" font-size="10">موولوولەی خوێن (دیواری ١ خانە • خەستەلێژی سەربەخۆ)</text>
  <text x="724" y="408" fill="#7dd3fc" font-size="10.5">O₂ ↓</text>
  <text x="494" y="408" fill="#fde047" font-size="10.5">CO₂ ↑</text>

  <text x="136" y="384" fill="#7dd3fc" font-size="10.2">گواستنەوەی O₂</text>
  <text x="136" y="404" fill="#e2e8f0" font-size="9.2">٩٥–٩٨٪ بە هیمۆگلۆبین (HbO₈) | ٢–٥٪ پلازما</text>
  <text x="330" y="384" fill="#fde047" font-size="10.2">گواستنەوەی CO₂</text>
  <text x="330" y="404" fill="#e2e8f0" font-size="9.2">٧٠٪ HCO₃⁻ | ٢٣٪ هیمۆگلۆبین | ٧٪ پلازما</text>
  <text x="233" y="446" fill="#6ee7b7" font-size="10.5">هاوکێشەی دوو-ئاراستە لە شانە و سییەکاندا (H₂CO₃ لە هەردووکیان دروستدەبێت!):</text>
  <text x="233" y="466" fill="#fef3c7" font-size="10.5">H₂O + CO₂  ⇌  H₂CO₃ (ترشی کاربۆنیک)  ⇌  HCO₃⁻ + H⁺</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 644, y: 118,
        labelKu: "هاتنەناوەوەی هەوا (هەناسە وەرگرتن)",
        labelEn: "Air Inflow (Inspiration)",
        desc: "کاتێک پەستانی هەوای ناو سییەکان کەمتر دەبێت لە پەستانی زەپۆش، هەوا گۆڕ دەکاتە ناو سییەکان بەهۆی جیاوازی پەستانەوە.",
        wizariNote: "جووڵەی هەوا بۆ سییەکان بە جیاوازیی پەستانی هەوایە نەک خەستەلێژی! لە هەناسە وەرگرتندا دەنگ دروست نابێت."
      },
      {
        num: 2, x: 644, y: 266,
        labelKu: "گرژبوون و تەختبوونی ناوپەنچک (بۆ خوارەوە)",
        labelEn: "Contracted Flat Diaphragm",
        desc: "لە هەناسە وەرگرتندا ناوپەنچک و ماسولکەی پەراسووەکان گرژدەبن ← ناوپەنچک بەرەو خوارەوە پاڵدەنرێت و قەفەزەی سنگ فراوان دەبێت ← قەبارە زیاد دەکات و پەستان کەم دەکات.",
        wizariNote: "وزاری ٢٠٢٥–٢٠٢٦ خ١ (پ١٤): هەموو ڕووداوەکانی هەناسە وەرگرتن بەیەکەوە ببەستەرەوە!"
      },
      {
        num: 3, x: 356, y: 118,
        labelKu: "دەرچوونی هەوا و لەرزینی دەنگەژێ (هەناسە دانەوە)",
        labelEn: "Air Outflow & Vocal Cord Vibration",
        desc: "لە هەناسەدانەوەدا پەستانی ناو سییەکان بەرزتر دەبێت لە دەرەوە و هەوا پاڵدەنرێتە دەرەوە؛ لە قوڕگدا دەنگەژێیەکان دەلەرنەوە و دەنگ دەردەکەن.",
        wizariNote: "ڕێبازی هەوای هەناسەدانەوە تەواو پێچەوانەی هەناسە وەرگرتنە: سیکڵدانۆچکە ← بۆڕیچکە ← لقە بۆڕی ← بۆڕی هەوا ← قوڕگ ← گەروو ← لووت!"
      },
      {
        num: 4, x: 356, y: 248,
        labelKu: "خاوبوونەوە و قۆقزبوونی ناوپەنچک (بۆ سەرەوە)",
        labelEn: "Relaxed Domed Diaphragm",
        desc: "لە هەناسەدانەوەدا ناوپەنچک و ماسولکەی پەراسوو خاودەبنەوە ← ناوپەنچک بەرەو سەرەوە بەرزدەبێتەوە ← قەبارەی سنگە کەلێن کەم دەکات و پەستان بەرزدەبێتەوە.",
        wizariNote: "تەڵە: ناوپەنچک پەیکەرە ماسولکەیە کە هەم خۆویست و هەم خۆنەویست کاردەکات!"
      },
      {
        num: 5, x: 112, y: 168,
        labelKu: "کۆنترۆڵی قەدی دەماخ بە خەستیی CO₂ لە خوێندا",
        labelEn: "Brainstem CO₂ Blood Sensor",
        desc: "دەماخ و قەدی دەماخ تێکڕای هەناسەدان کۆنترۆڵ دەکەن لە ڕێی چاودێریکردنی خەستیی دوانۆکسیدی کاربۆن (CO₂) لە خوێندا، نەک O₂!",
        wizariNote: "ئەگەر کەسێک هەناسەی ڕابگرێت تا بێهۆش ببێت، قەدی دەماخ دەستبەجێ هەناسەدانی خۆنەویست دەگێڕێتەوە!"
      },
      {
        num: 6, x: 684, y: 412,
        labelKu: "بڵاوبوونەوەی O₂ بە خەستەلێژیی سەربەخۆ",
        labelEn: "O₂ Diffusion & Hemoglobin Binding",
        desc: "ئۆکسجین بە خەستەلێژیی خۆی لە سیکڵدانۆچکەوە دەچێتە موولوولەی خوێن؛ ٩٥–٩٨٪ بە هیمۆگلۆبین دەبەسترێت (١ گەردی Hb = ٤ گەردی O₂) و ٢–٥٪ لە پلازما دەتوێتەوە.",
        wizariNote: "وزاری ٢٠٢٤ خ١: ٤ گەرد هیمۆگلۆبین توانای گواستنەوەی ١٦ گەرد ئۆکسجینی هەیە!"
      },
      {
        num: 7, x: 536, y: 412,
        labelKu: "بڵاوبوونەوەی CO₂ لە خوێنەوە بۆ سیکڵدانۆچکە",
        labelEn: "CO₂ Diffusion to Alveolus",
        desc: "دوانۆکسیدی کاربۆن سەربەخۆ لە خەستیی O₂ بڵاودەبێتەوە لە خوێنەوە (خەستی بەرز) بۆ سیکڵدانۆچکە (خەستی نزم).",
        wizariNote: "وزاری ٢٠٢١ خ١ و ٢٠٢٣ بەرایی: بڵاوبوونەوەی CO₂ بەند نییە لەسەر خەستیی O₂!"
      },
      {
        num: 8, x: 233, y: 452,
        labelKu: "هاوکێشە پێچەوانەکەی ترشی کاربۆنیک (H₂CO₃)",
        labelEn: "Reversible Carbonic Acid Equation",
        desc: "لای شانەکان: H₂O + CO₂ → H₂CO₃ → HCO₃⁻ + H⁺ (٧٠٪ی CO₂ وەک بیکاربۆناتە). لای سییەکان پێچەوانە دەبێتەوە: HCO₃⁻ + H⁺ → H₂CO₃ → H₂O + CO₂.",
        wizariNote: "خاڵی زێڕینی وزاری (٢٠٢٣ خ١ پ٤٧): ترشی کاربۆنیک (H₂CO₃) لە هەردوو شانەکان و سییەکاندا دروستدەبێت و هەڵدەوەشێتەوە!"
      }
    ]
  }
,
  /* ==========================================================================
     DIAGRAM 3-5: Colorized SEM Atlas of Nonspecific Defenses (Fig 3-2, 3-4, Cover)
     ========================================================================== */
  {
    id: "diag-3-5",
    chapter: 3,
    figRef: "شێوە ٣-٢، ٣-٤ (×17,400) و بەرگی بەند (×14,900)",
    title: "ئەتڵەسی SEMی بەرگری گشتی: کوڵکە خانە، هەڵلوشێنەری گەورە و کوژەرە خانەی سروشتی",
    subtitle: "Colorized SEM Atlas: Ciliated Airway, Macrophage Phagocytosis & NK Cell Attack",
    priority: "P0",
    testedIn: "٢٠٢٢–٢٠٢٣ خ١ (پ١٢ — هەڵلوشێنەر)، ٢٠٢٥–٢٠٢٦ خ٢ (پ١٦ — کوڵکەی هەناسە!)",
    examTip: "هەردوو وێنەی SEMی کوڵکە خانەکانی هەناسە (٢٠٢٥–٢٠٢٦ خ٢ پ١٦) و هەڵلوشێنەری گەورە (٢٠٢٢–٢٠٢٣ خ١ پ١٢) ڕاستەوخۆ بێ نیشانە لە وزاری هاتوونەتەوە! جیاوازیی گەورە: هەڵلوشێنەری گەورە و هاوتاکان قووت دەدەن، بەڵام کوژەرە خانەی سروشتی هەرگیز قووت نادات بەڵکو پەردەی خانە تووشبوو یان شێرپەنجەیی کون دەکات!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de35-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de35-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <radialGradient id="de35-blue-path" cx="35%" cy="30%" r="65%">
    <stop offset="0%" stop-color="#bae6fd"/><stop offset="55%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/>
  </radialGradient>
  <radialGradient id="de35-macro" cx="40%" cy="35%" r="65%">
    <stop offset="0%" stop-color="#fef08a"/><stop offset="55%" stop-color="#eab308"/><stop offset="100%" stop-color="#854d0e"/>
  </radialGradient>
  <radialGradient id="de35-tumor" cx="42%" cy="38%" r="60%">
    <stop offset="0%" stop-color="#fb7185"/><stop offset="55%" stop-color="#be123c"/><stop offset="100%" stop-color="#4c0519"/>
  </radialGradient>
  <radialGradient id="de35-nk" cx="40%" cy="35%" r="60%">
    <stop offset="0%" stop-color="#fed7aa"/><stop offset="55%" stop-color="#f97316"/><stop offset="100%" stop-color="#9a3412"/>
  </radialGradient>
  <marker id="de35-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#38bdf8"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de35-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- TOP ROW: 3 LARGE COLORIZED SEM VIEWPORTS -->
<!-- SEM 1 (Right RTL): Fig 3-2 Purple Cilia & Blue Pathogens in Airway (25-26 X2 Q16!) -->
<g id="de35-sem-cilia">
  <rect x="536" y="50" width="246" height="316" rx="14" fill="url(#de35-panel)" stroke="#c084fc" stroke-opacity="0.7" stroke-width="1.4"/>
  <rect x="536" y="50" width="246" height="4" rx="2" fill="#c084fc"/>
  <circle cx="659" cy="186" r="98" fill="#170d26" stroke="#c084fc" stroke-width="2.6"/>
  <clipPath id="de35-c1"><circle cx="659" cy="186" r="94"/></clipPath>
  <g clip-path="url(#de35-c1)">
    <!-- Dense forest of purple-orange respiratory cilia tufts -->
    <g fill="none" stroke-linecap="round">
      <path d="M566 276 Q580 220 572 174 M576 278 Q592 222 584 170 M586 280 Q602 224 596 168 M598 282 Q614 226 608 172" stroke="#a855f7" stroke-width="3.6"/>
      <path d="M610 282 Q624 226 618 174 M622 282 Q636 226 630 172 M634 282 Q648 226 642 170 M646 282 Q660 226 654 174" stroke="#c084fc" stroke-width="3.6"/>
      <path d="M658 282 Q672 226 666 172 M670 282 Q684 226 678 170 M682 282 Q696 226 690 174 M694 282 Q708 226 702 172" stroke="#a855f7" stroke-width="3.6"/>
      <path d="M706 280 Q720 224 714 174 M718 278 Q732 222 726 176 M730 274 Q744 220 738 178" stroke="#e879f9" stroke-width="3.4"/>
      <path d="M582 260 Q600 214 592 186 M642 262 Q658 216 652 188 M700 262 Q716 216 710 188" stroke="#fb923c" stroke-width="2.4" opacity="0.72"/>
    </g>
    <!-- Translucent Sticky Mucus Blanket trapping blue spherical pathogens -->
    <path d="M562 170 Q610 150 662 166 T756 158 L756 196 Q702 184 652 198 T562 192 Z" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="1"/>
    <g stroke="#bae6fd" stroke-width="1">
      <circle cx="606" cy="168" r="12" fill="url(#de35-blue-path)"/>
      <circle cx="648" cy="158" r="14" fill="url(#de35-blue-path)"/>
      <circle cx="696" cy="166" r="12.5" fill="url(#de35-blue-path)"/>
      <circle cx="672" cy="182" r="9.5" fill="url(#de35-blue-path)"/>
      <circle cx="626" cy="184" r="9" fill="url(#de35-blue-path)"/>
    </g>
    <!-- Sweeping upward arrow toward pharynx -->
    <path d="M724 128 Q660 112 598 130" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-dasharray="4,3" marker-end="url(#de35-arr-c)"/>
  </g>
</g>

<!-- SEM 2 (Center): Fig 3-4 Yellow Macrophage Pseudopods Trapping Purple Bacteria (×17,400) -->
<g id="de35-sem-macro">
  <rect x="278" y="50" width="244" height="316" rx="14" fill="url(#de35-panel)" stroke="#eab308" stroke-opacity="0.7" stroke-width="1.4"/>
  <rect x="278" y="50" width="244" height="4" rx="2" fill="#eab308"/>
  <circle cx="400" cy="186" r="98" fill="#100e14" stroke="#facc15" stroke-width="2.6"/>
  <clipPath id="de35-c2"><circle cx="400" cy="186" r="94"/></clipPath>
  <g clip-path="url(#de35-c2)">
    <!-- Large Glowing Yellow Macrophage Body + Two Long Cytoplasmic Pseudopod Arms -->
    <path d="M312 224 C308 176 340 144 378 152 C402 156 414 142 438 134 C450 130 460 142 444 152 C424 164 416 176 420 188 C426 200 452 204 468 202 C476 202 478 214 464 218 C438 224 414 222 396 244 C368 266 316 264 312 224 Z"
          fill="url(#de35-macro)" stroke="#fef08a" stroke-width="1.6"/>
    <!-- Surface folds on macrophage -->
    <path d="M338 192 Q364 176 388 196 M332 222 Q362 238 386 218" fill="none" stroke="#fef9c3" stroke-width="1.5" opacity="0.55"/>
    <!-- Purple Rod-Shaped Bacteria being captured by pseudopods! -->
    <g fill="#9333ea" stroke="#f3e8ff" stroke-width="1.1">
      <rect x="442" y="152" width="32" height="10" rx="5" transform="rotate(-18 458 157)"/>
      <rect x="434" y="176" width="30" height="10" rx="5" transform="rotate(24 449 181)"/>
      <rect x="454" y="186" width="28" height="9.5" rx="4.5" transform="rotate(-8 468 190)"/>
    </g>
  </g>
</g>

<!-- SEM 3 (Left): Ch 3 Cover — Two NK Cells Perforating Red Cancer Cell (×14,900) -->
<g id="de35-sem-nk">
  <rect x="18" y="50" width="246" height="316" rx="14" fill="url(#de35-panel)" stroke="#f97316" stroke-opacity="0.7" stroke-width="1.4"/>
  <rect x="18" y="50" width="246" height="4" rx="2" fill="#f97316"/>
  <circle cx="141" cy="186" r="98" fill="#091326" stroke="#fb923c" stroke-width="2.6"/>
  <clipPath id="de35-c3"><circle cx="141" cy="186" r="94"/></clipPath>
  <g clip-path="url(#de35-c3)">
    <!-- Central Dark Red Cancer/Infected Target Cell being lysed -->
    <circle cx="142" cy="198" r="46" fill="url(#de35-tumor)" stroke="#fda4af" stroke-width="1.8"/>
    <!-- Pores punched into target cell membrane (water rushes in -> bursts!) -->
    <g fill="#091326" stroke="#38bdf8" stroke-width="1.5">
      <circle cx="116" cy="176" r="5"/><circle cx="164" cy="172" r="5"/><circle cx="144" cy="160" r="4.5"/>
    </g>
    <!-- Two Golden-Orange NK Cells attaching from top-left and top-right -->
    <path d="M72 146 C64 124 88 106 108 118 C122 128 124 152 110 166 C94 172 78 164 72 146 Z" fill="url(#de35-nk)" stroke="#ffedd5" stroke-width="1.4"/>
    <path d="M168 158 C160 134 178 112 200 120 C218 128 220 154 204 168 C190 176 174 170 168 158 Z" fill="url(#de35-nk)" stroke="#ffedd5" stroke-width="1.4"/>
    <!-- Surface microvilli filaments on NK cells -->
    <g stroke="#fed7aa" stroke-width="1.5" stroke-linecap="round">
      <line x1="78" y1="118" x2="66" y2="108"/><line x1="100" y1="112" x2="104" y2="98"/>
      <line x1="204" y1="120" x2="216" y2="108"/><line x1="184" y1="114" x2="180" y2="100"/>
    </g>
  </g>
</g>

<!-- BOTTOM FULL-WIDTH STRIP: Nonspecific Proteins & Fever Comparison -->
<g id="de35-bottom">
  <rect x="18" y="380" width="764" height="120" rx="14" fill="url(#de35-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <!-- 4 Cards across bottom -->
  <rect x="602" y="394" width="166" height="92" rx="10" fill="#101d34" stroke="#38bdf8" stroke-opacity="0.6"/>
  <rect x="414" y="394" width="174" height="92" rx="10" fill="#101d34" stroke="#a855f7" stroke-opacity="0.6"/>
  <rect x="226" y="394" width="174" height="92" rx="10" fill="#101d34" stroke="#10b981" stroke-opacity="0.6"/>
  <rect x="34" y="394" width="178" height="92" rx="10" fill="#23121b" stroke="#fb7185" stroke-opacity="0.65"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="116" y="14" width="568" height="28" rx="14" fill="#0f172a" stroke="#c084fc" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#f3e8ff" font-size="13">ئەتڵەسی SEMی بەرگری گشتی: کوڵکە خانە (٣-٢)، هەڵلوشێنەر (٣-٤) و کوژەرەی سروشتی</text>

  <text x="659" y="74" fill="#e9d5ff" font-size="11.5">شێوە ٣-٢: کوڵکە و لینجە (هێڵی ١)</text>
  <text x="659" y="310" fill="#bae6fd" font-size="10.2">ڕیشووە ئەرخەوانی = کوڵکەی هەناسە</text>
  <text x="659" y="328" fill="#cbd5e1" font-size="9.2">بازنە شینەکان = هۆکاری نەخۆشی گیربوو</text>
  <text x="659" y="346" fill="#fda4af" font-size="9">(وزاری ٢٠٢٥–٢٠٢٦ خ٢ پ١٦!)</text>

  <text x="400" y="74" fill="#fef08a" font-size="11.5">شێوە ٣-٤: هەڵلوشێنەری گەورە (×17,400)</text>
  <text x="400" y="310" fill="#fde68a" font-size="10.2">خانەی زەرد = هەڵلوشێنەری گەورە</text>
  <text x="400" y="328" fill="#cbd5e1" font-size="9.2">پەلی سایتۆپلازمی بۆ قووتدانی بەکتریا</text>
  <text x="400" y="346" fill="#a7f3d0" font-size="9">(وزاری ٢٠٢٢–٢٠٢٣ خ١ پ١٢!)</text>

  <text x="141" y="74" fill="#fdba74" font-size="11.5">بەرگی بەند: کوژەرەی سروشتی (×14,900)</text>
  <text x="141" y="310" fill="#fed7aa" font-size="10.2">٢ کوژەرە خانەی سروشتی ← شێرپەنجە</text>
  <text x="141" y="328" fill="#cbd5e1" font-size="9.2">قووت نادات! پەردەی خانە کون دەکات</text>
  <text x="141" y="346" fill="#fda4af" font-size="9">ئاو دەچێتە ناوی و خانەکە دەتەقێت</text>

  <!-- Bottom 4 Cards Labels -->
  <text x="685" y="416" fill="#7dd3fc" font-size="10.8">پێست و لایسۆزیم</text>
  <text x="685" y="438" fill="#e2e8f0" font-size="9.3">هێڵی یەکەم: ئارەقە (لایسۆزیم)،</text>
  <text x="685" y="456" fill="#cbd5e1" font-size="9.3">چەوری و مێو + ترشەکانی گەدە</text>
  <text x="685" y="474" fill="#94a3b8" font-size="8.8">خڕۆکە سپییە هاوتاکان = زۆرترین هەڵلوشێنەر</text>

  <text x="501" y="416" fill="#d8b4fe" font-size="10.8">سیستەمی تەواوکار (~٢٠ پرۆتین)</text>
  <text x="501" y="438" fill="#e2e8f0" font-size="9.3">پێکهاتووی شێوە ئەڵقەیی دروستدەکات</text>
  <text x="501" y="456" fill="#cbd5e1" font-size="9.3">پەردەی خانە کون دەکات و دەیتەقێنێت</text>
  <text x="501" y="474" fill="#fde68a" font-size="8.8">(لە بەرگری گشتی و دەردانیشدا چالاکە!)</text>

  <text x="313" y="416" fill="#6ee7b7" font-size="10.8">ئینتەرفیرۆن (Interferon)</text>
  <text x="313" y="438" fill="#e2e8f0" font-size="9.3">خانەی تووشبوو بە ڤایرۆس دەریدەدات</text>
  <text x="313" y="456" fill="#cbd5e1" font-size="9.3">خانە ساغە هاوسێکان دەپارێزێت!</text>
  <text x="313" y="474" fill="#fca5a5" font-size="8.8">(سەر بە تەواوکار نییە و کون ناکات!)</text>

  <text x="123" y="416" fill="#fda4af" font-size="10.8">وەڵامدانەوەی گەرمی (تالێهاتن)</text>
  <text x="123" y="438" fill="#a7f3d0" font-size="9.3">ژێر 39°C: سوودبەخش (هاندەری WBC)</text>
  <text x="123" y="456" fill="#fde047" font-size="9.3">سەرووی 39°C: ئەنزیمەکان تێکدەشکێنێت</text>
  <text x="123" y="474" fill="#fb7185" font-size="9.3">سەرووی 41°C: لەوانەیە ببێتە هۆی مردن!</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 659, y: 224,
        labelKu: "کوڵکە ترپنەکانی جۆگەکانی هەناسە (شێوە ٣-٢)",
        labelEn: "Respiratory Cilia (SEM)",
        desc: "ڕیشووە ئەرخەوانییەکانی ناوپۆشی جۆگەکانی هەناسەن (بەرگری گشتی هێڵی یەکەم)؛ لینجە ماددە و هۆکارە گیربووەکان بەرەو گەروو پاڵ دەنێن.",
        wizariNote: "وزاری ٢٠٢٥–٢٠٢٦ خ٢ (پ١٦): وێنەی کوڵکە ئەرخەوانییەکان + بازنە شینەکان = ناوپۆشی ڕێڕەوەکانی هەناسە! (قەترانی جگەرە ئیفلیجیان دەکات)."
      },
      {
        num: 2, x: 648, y: 158,
        labelKu: "لینجە ماددە و هۆکارە گیربووەکان",
        labelEn: "Mucus Layer & Trapped Pathogens",
        desc: "لینجە پەردەکان شلەی لیقی لینجە ماددە دەردەدەن بۆ گرتن و گلدانەوەی هۆکارەکانی نەخۆشی (پاشان کوڵکەکان پاڵیان دەنێن).",
        wizariNote: "جیاوازیی وزاری: لینجە ماددە دەیگرێت و گلی دەداتەوە، کوڵکەکان بۆ دەرەوە پاڵی دەنێن!"
      },
      {
        num: 3, x: 372, y: 204,
        labelKu: "هەڵلوشێنەری گەورە (شێوە ٣-٤ — ×17,400)",
        labelEn: "Macrophage (SEM ×17,400)",
        desc: "دەرپەڕیوە سایتۆپلازمییەکانی درێژ دەکات بۆ گرتن و قووتدانی بەکتریا؛ هەروەها یەکەم خانەی دەستپێکی بەرگری تایبەتیشە (دژەپەیداکەر دەردەخات و IL-1 دەردەدات).",
        wizariNote: "وزاری ٢٠٢٢–٢٠٢٣ خ١ (پ١٢): ناسینەوەی هەڵلوشێنەری گەورە و فرمانی قووتدان! هەروەها یەکەم خانەیە HIV تووشی دەبێت بێ ئەوەی بیکوژێت!"
      },
      {
        num: 4, x: 454, y: 170,
        labelKu: "بەکتریا چیلکەییە گیراوەکان",
        labelEn: "Captured Rod Bacteria",
        desc: "وردبینە زیندەوەرەکان لەلایەن هەردوو هەڵلوشێنەری گەورە و خڕۆکە سپییە هاوتاکان (زۆرترین جۆری هەڵلوشێنەر) قووت دەدرێن و تێکدەشکێنرێن.",
        wizariNote: "خڕۆکە سپییە هاوتاکان (Neutrophils) زۆرترین جۆری خانە هەڵلوشێنەرەکانن لە لەشدا."
      },
      {
        num: 5, x: 102, y: 144,
        labelKu: "کوژەرە خانە سروشتییەکان (NK — ×14,900)",
        labelEn: "Natural Killer (NK) Cells",
        desc: "خڕۆکە سپییە گەورەکانی بەرگری گشتین؛ هەڵلوشێنەر نین بەڵکو پەردەی خانە تووشبووەکان بە ڤایرۆس و خانە شێرپەنجەییەکان کون دەکەن تا بتەقن.",
        wizariNote: "لێکچوونی NK لەگەڵ T ژەهراوی: هەردووکیان خانەی شێرپەنجەیی و خانەی تووشبوو کون دەکەن و دەکوژن (بەڵام NK بەرگری گشتییە)!"
      },
      {
        num: 6, x: 501, y: 440,
        labelKu: "سیستەمی تەواوکار (Complement System)",
        labelEn: "Complement System (~20 Proteins)",
        desc: "نزیکەی ٢٠ پرۆتینی جیاوازن لە خوێندا؛ کاتی چالاکبوون پێکهاتووی شێوە ئەڵقەیی پێکدێنن و پەردەی خانە تووشبوو یان هۆکاری نەخۆشی کون دەکەن.",
        wizariNote: "وزاری ٢٠٢٣–٢٠٢٤ خ١ (پ١٦): بەستنەوەی دژەتەن بە دژەپەیداکەرەوە سیستەمی تەواوکار چالاک دەکات!"
      },
      {
        num: 7, x: 313, y: 440,
        labelKu: "ئینتەرفیرۆن (Interferon)",
        labelEn: "Interferon (Antiviral Protein)",
        desc: "پرۆتینی بەرگری گشتییە خانە تووشبووەکان بە ڤایرۆس دەریدەدەن تا خانە ساغە هاوسێکان بپارێزێت لە دووهێندبوونی ڤایرۆس (بۆ چارەسەری هەندێک شێرپەنجەش لێکۆڵینەوەی لێدەکرێت).",
        wizariNote: "تەڵەی ساڵانە: ئینتەرفیرۆن سەر بە سیستەمی تەواوکار نییە، ئەڵقە دروست ناکات و پەردە کون ناکات!"
      },
      {
        num: 8, x: 123, y: 440,
        labelKu: "پلەکانی تالێهاتن (37°C / 39°C / 41°C)",
        labelEn: "Fever Thresholds",
        desc: "سووکە تا (ژێر 39°C) سوودبەخشە و هانی خڕۆکە سپییەکان دەدات؛ سەرووی 39°C ئەنزیم و پرۆتینی خانە تێکدەشکێنێت؛ سەرووی 41°C مەترسی مردنی هەیە.",
        wizariNote: "ماددە کیمیاییەکانی دەردراوی هەڵلوشێنەرە گەورەکان و هەندێک هۆکاری نەخۆشی هانی تالێهاتن دەدەن."
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 3-6: Standalone 3D Antigen–Receptor Complementarity (Fig 3-6 a,b,c)
     ========================================================================== */
  {
    id: "diag-3-6",
    chapter: 3,
    figRef: "شێوە ٣-٦ (أ، ب، ج)",
    title: "تەواوکاری سێ دووری نێوان دژەپەیداکەر و وەرگرە پرۆتین + پێکهاتەی دژەتەن",
    subtitle: "3D Antigen–Receptor Specificity, Non-Binding Proof & Y-Shaped Antibody Modes",
    priority: "P0",
    testedIn: "٢٠١٥ خ١، ٢٠٢٠ خ٢ (W/X/Y/Z)، ٢٠٢٤–٢٠٢٥ خ١ (پ١٥!)",
    examTip: "یاسای زێڕینی شێوە ٣-٦ (ڕاستەوخۆ هاتووەتەوە لە وزاری ٢٠٢٤–٢٠٢٥ خ١ پ١٥!): هەموو وەرگرە پرۆتینەکانی سەر یەک لیمفە خانە هەمان شێوەن، بۆیە هەر لیمفە خانەیەک تەنها بە یەک جۆر دژەپەیداکەری شێوە تەواوکەرەوە دەبەسترێت! ئەگەر لیمفە خانەیەک نەبەسترا، هۆکارەکەی نەبوونی دژەپەیداکەری تەواوکەرە! بەڵام یەک بەکتریا دەتوانێت چەند جۆر دژەپەیداکەری لەسەر بێت.",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de36-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de36-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <radialGradient id="de36-lymph" cx="38%" cy="35%" r="62%">
    <stop offset="0%" stop-color="#c4b5fd"/><stop offset="55%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#3b0764"/>
  </radialGradient>
  <radialGradient id="de36-path1" cx="40%" cy="35%" r="60%">
    <stop offset="0%" stop-color="#94a3b8"/><stop offset="60%" stop-color="#334155"/><stop offset="100%" stop-color="#0f172a"/>
  </radialGradient>
  <linearGradient id="de36-path2" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#f472b6"/><stop offset="55%" stop-color="#db2777"/><stop offset="100%" stop-color="#831843"/>
  </linearGradient>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de36-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- COLUMN (أ) RIGHT RTL: PATHOGENS CARRYING MULTIPLE ANTIGENS -->
<g id="de36-col-a">
  <rect x="572" y="50" width="210" height="328" rx="14" fill="url(#de36-panel)" stroke="#fb7185" stroke-opacity="0.6" stroke-width="1.3"/>
  <rect x="572" y="50" width="210" height="4" rx="2" fill="#fb7185"/>

  <!-- Pathogen 1: Spherical Virus with TRIANGLE & SEMICIRCLE Antigens -->
  <circle cx="677" cy="154" r="38" fill="url(#de36-path1)" stroke="#cbd5e1" stroke-width="1.6"/>
  <!-- Triangle Antigens (Yellow) -->
  <g fill="#facc15" stroke="#fef08a" stroke-width="1">
    <polygon points="677,100 666,118 688,118"/><polygon points="622,154 640,143 640,165"/>
    <polygon points="732,154 714,143 714,165"/><polygon points="677,208 666,190 688,190"/>
  </g>
  <!-- Semicircle Antigens (Cyan) on SAME pathogen (proving 1 microbe can have >1 antigen!) -->
  <g fill="#38bdf8" stroke="#bae6fd" stroke-width="1">
    <circle cx="646" cy="124" r="8"/><circle cx="708" cy="184" r="8"/>
  </g>

  <!-- Pathogen 2: Rod-Shaped Bacterium with SQUARE Antigens (Green) -->
  <rect x="626" y="264" width="102" height="44" rx="22" fill="url(#de36-path2)" stroke="#fbcfe8" stroke-width="1.6"/>
  <g fill="#34d399" stroke="#a7f3d0" stroke-width="1">
    <rect x="646" y="250" width="14" height="14" rx="2"/><rect x="692" y="250" width="14" height="14" rx="2"/>
    <rect x="646" y="308" width="14" height="14" rx="2"/><rect x="692" y="308" width="14" height="14" rx="2"/>
    <rect x="612" y="279" width="14" height="14" rx="2"/><rect x="728" y="279" width="14" height="14" rx="2"/>
  </g>
</g>

<!-- COLUMN (ب) CENTER: 3 DISTINCT LYMPHOCYTES (Each has ONE unique receptor shape!) -->
<g id="de36-col-b">
  <rect x="330" y="50" width="228" height="328" rx="14" fill="url(#de36-panel)" stroke="#a855f7" stroke-opacity="0.6" stroke-width="1.3"/>
  <rect x="330" y="50" width="228" height="4" rx="2" fill="#a855f7"/>

  <!-- Lymphocyte 1: V-Notch Receptors (Matches Yellow Triangle!) -->
  <circle cx="444" cy="134" r="30" fill="url(#de36-lymph)" stroke="#ddd6fe" stroke-width="1.5"/>
  <circle cx="444" cy="134" r="14" fill="#3b0764"/>
  <!-- V-shaped receptors all identical -->
  <g fill="none" stroke="#facc15" stroke-width="3.2" stroke-linecap="round">
    <path d="M444 104 L444 96 M436 86 L444 96 L452 86"/>
    <path d="M474 134 L482 134 M492 126 L482 134 L492 142"/>
    <path d="M414 134 L406 134 M396 126 L406 134 L396 142"/>
  </g>

  <!-- Lymphocyte 2: Square-U Receptors (Matches Green Square!) -->
  <circle cx="444" cy="228" r="30" fill="url(#de36-lymph)" stroke="#ddd6fe" stroke-width="1.5"/>
  <circle cx="444" cy="228" r="14" fill="#3b0764"/>
  <g fill="none" stroke="#34d399" stroke-width="3.2" stroke-linecap="round">
    <path d="M474 228 L482 228 M492 220 L482 220 L482 236 L492 236"/>
    <path d="M414 228 L406 228 M396 220 L406 220 L406 236 L396 236"/>
  </g>

  <!-- Lymphocyte 3: Curved-Cup Receptors (NO MATCH on these pathogens — 24-25 X1 Q15!) -->
  <circle cx="444" cy="322" r="30" fill="url(#de36-lymph)" stroke="#fda4af" stroke-width="1.5"/>
  <circle cx="444" cy="322" r="14" fill="#3b0764"/>
  <g fill="none" stroke="#fb7185" stroke-width="3.2" stroke-linecap="round">
    <path d="M474 322 L482 322 M492 312 A10 10 0 0 0 492 332"/>
    <path d="M414 322 L406 322 M396 312 A10 10 0 0 1 396 332"/>
  </g>
</g>

<!-- COLUMN (ج) LEFT: BINDING OUTCOMES (NO BINDING vs EXACT COMPLEMENTARY MATCH) -->
<g id="de36-col-c">
  <rect x="18" y="50" width="298" height="328" rx="14" fill="url(#de36-panel)" stroke="#10b981" stroke-opacity="0.6" stroke-width="1.3"/>
  <rect x="18" y="50" width="298" height="4" rx="2" fill="#10b981"/>

  <!-- TOP SUB-BOX: NO BINDING (Square antigen clashes with V-notch receptor!) -->
  <rect x="34" y="88" width="266" height="124" rx="12" fill="#23101a" stroke="#f43f5e" stroke-width="1.5"/>
  <!-- Pathogen edge + Green Square Antigen -->
  <rect x="196" y="128" width="84" height="42" rx="18" fill="url(#de36-path2)" stroke="#fbcfe8" stroke-width="1.3"/>
  <rect x="180" y="142" width="16" height="16" rx="2" fill="#34d399" stroke="#a7f3d0" stroke-width="1.1"/>
  <!-- Lymphocyte with Curved-Cup Receptor (MISMATCH!) -->
  <circle cx="96" cy="150" r="32" fill="url(#de36-lymph)" stroke="#fda4af" stroke-width="1.4"/>
  <path d="M128 150 L140 150 M152 138 A12 12 0 0 0 152 162" fill="none" stroke="#fb7185" stroke-width="3.6" stroke-linecap="round"/>
  <!-- Red Clash X between them -->
  <path d="M158 142 L172 158 M172 142 L158 158" stroke="#f43f5e" stroke-width="3.4" stroke-linecap="round"/>

  <!-- BOTTOM SUB-BOX: EXACT 3D COMPLEMENTARY BINDING! -->
  <rect x="34" y="232" width="266" height="130" rx="12" fill="#0d2622" stroke="#10b981" stroke-width="1.8"/>
  <!-- Pathogen + Yellow Triangle Antigen locked seamlessly into V-Notch! -->
  <circle cx="236" cy="298" r="34" fill="url(#de36-path1)" stroke="#cbd5e1" stroke-width="1.4"/>
  <polygon points="184,298 204,284 204,312" fill="#facc15" stroke="#fef08a" stroke-width="1.4"/>
  <!-- Lymphocyte 1 V-Notch Receptor embracing the Triangle! -->
  <circle cx="118" cy="298" r="34" fill="url(#de36-lymph)" stroke="#6ee7b7" stroke-width="1.8"/>
  <path d="M152 298 L178 298 M200 282 L178 298 L200 314" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
  <!-- Green Lock Glow Ring -->
  <circle cx="190" cy="298" r="22" fill="#10b981" fill-opacity="0.18" stroke="#34d399" stroke-width="1.5" stroke-dasharray="3,2"/>
</g>

<!-- BOTTOM PANEL: Y-Shaped Antibody Structure & 3 Indirect Destruction Mechanisms -->
<g id="de36-antibody-bar">
  <rect x="18" y="392" width="764" height="108" rx="14" fill="url(#de36-panel)" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="1.2"/>
  <!-- Crisp Y-shaped Antibody drawing on Right -->
  <g transform="translate(696, 404)">
    <path d="M24 84 L24 44 M24 44 L4 18 M24 44 L44 18" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/>
    <path d="M14 34 L2 18 M34 34 L46 18" fill="none" stroke="#facc15" stroke-width="3.5" stroke-linecap="round"/>
    <!-- Two identical antigen-binding sites at tips of Y arms -->
    <polygon points="4,18 -4,6 12,10" fill="#fb7185"/>
    <polygon points="44,18 52,6 36,10" fill="#fb7185"/>
  </g>
  <!-- 3 Indirect Mode Pills -->
  <rect x="448" y="408" width="210" height="76" rx="10" fill="#101d34" stroke="#38bdf8" stroke-opacity="0.5"/>
  <rect x="234" y="408" width="202" height="76" rx="10" fill="#101d34" stroke="#facc15" stroke-opacity="0.5"/>
  <rect x="34" y="408" width="188" height="76" rx="10" fill="#101d34" stroke="#a855f7" stroke-opacity="0.55"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="132" y="14" width="536" height="28" rx="14" fill="#0f172a" stroke="#a855f7" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#f3e8ff" font-size="13">تەواوکاری سێ دووری دژەپەیداکەر و وەرگرە پرۆتین (شێوە ٣-٦) + دژەتەنی شێوە Y</text>

  <text x="677" y="74" fill="#fda4af" font-size="11.5">(أ) هۆکارەکانی نەخۆشی و دژەپەیداکەر</text>
  <text x="677" y="232" fill="#fde047" font-size="9.6">یەک هۆکار دەشێت چەند دژەپەیداکەری هەبێت</text>
  <text x="677" y="352" fill="#a7f3d0" font-size="9.6">دژەپەیداکەری شێوە جیاواز (چوارگۆشە)</text>

  <text x="444" y="74" fill="#e9d5ff" font-size="11.5">(ب) لیمفە خانەکان (١ جۆر وەرگر/خانە)</text>
  <text x="444" y="178" fill="#fde047" font-size="9.4">لیمفە خانە ١ (تەواوکەری سێگۆشە)</text>
  <text x="444" y="272" fill="#6ee7b7" font-size="9.4">لیمفە خانە ٢ (تەواوکەری چوارگۆشە)</text>
  <text x="444" y="366" fill="#fda4af" font-size="9.4">لیمفە خانە ٣ (نابەسترێت — بێ تەواوکەر!)</text>

  <text x="167" y="74" fill="#6ee7b7" font-size="11.5">(ج) بەستنەوەی وەرگر و دژەپەیداکەر</text>
  <text x="167" y="108" fill="#fda4af" font-size="10.8">بەستنەوەی نییە (شێوە نەگونجاو)</text>
  <text x="167" y="200" fill="#fecdd3" font-size="9.2">تایبەتمەندیی سێ دووری ڕێگرە لە لکان</text>
  <text x="167" y="252" fill="#34d399" font-size="10.8">بەستنەوەی شێوە تەواوکەرەکان!</text>
  <text x="167" y="350" fill="#a7f3d0" font-size="9.2">چالاکبوونی وەڵامدانەوەی بەرگریی تایبەت</text>

  <text x="553" y="432" fill="#7dd3fc" font-size="10.5">١. ڕێگرتن لە چوونەناو خانە</text>
  <text x="553" y="454" fill="#cbd5e1" font-size="9.2">لکان بە پرۆتینی ڤایرۆس ←</text>
  <text x="553" y="470" fill="#cbd5e1" font-size="9.2">قەدەغەی چوونەناو و زۆربوون</text>

  <text x="335" y="432" fill="#fde047" font-size="10.5">٢. تۆپەڵکردنی هۆکارەکان</text>
  <text x="335" y="454" fill="#cbd5e1" font-size="9.2">ئاسانکاری بۆ هەڵلوشێنەرە</text>
  <text x="335" y="470" fill="#cbd5e1" font-size="9.2">گەورەکان تا قووتیان بدەن</text>

  <text x="128" y="432" fill="#e9d5ff" font-size="10.5">٣. چالاککردنی تەواوکار</text>
  <text x="128" y="454" fill="#cbd5e1" font-size="9.2">کونکردن و تەقاندنی پەردەی</text>
  <text x="128" y="470" fill="#cbd5e1" font-size="9.2">خانەی هۆکاری نەخۆشی!</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 677, y: 154,
        labelKu: "دژەپەیداکەرە جیاوازەکانی سەر هۆکاری نەخۆشی",
        labelEn: "Pathogen Surface Antigens",
        desc: "ماددەی نامۆیە لەسەر ڕووی هۆکاری نەخۆشی؛ یەک خانەی بەکتریا یان ڤایرۆس دەکرێت چەند جۆر دژەپەیداکەری جیاوازی لەسەر بێت.",
        wizariNote: "بەهۆی بوونی چەند دژەپەیداکەرێک لەسەر یەک هۆکار، دەکرێت چەند جۆر لیمفە خانە پێکەوە کارلێکی لەگەڵدا بکەن!"
      },
      {
        num: 2, x: 444, y: 134,
        labelKu: "لیمفە خانە و وەرگرە پرۆتینە بێهاوتاکان",
        labelEn: "Lymphocyte with Uniform 3D Receptors",
        desc: "هەموو وەرگرەکانی سەر ڕووی یەک لیمفە خانە هەمان شێوەی سێ دوورییان هەیە، بۆیە هەر لیمفە خانەیەک تەنها بە یەک جۆر دژەپەیداکەر دەبەسترێت.",
        wizariNote: "وزاری ٢٠٢٠ خ٢ (شێوەی W, X, Y, Z): تایبەتمەندیی بەرگری لە تایبەتمەندیی وەرگرەکانی سەر لیمفە خانەوە دێت!"
      },
      {
        num: 3, x: 444, y: 322,
        labelKu: "لیمفە خانەی بێ تەواوکەر (بۆچی نەبەسترا؟)",
        labelEn: "Non-Matching Lymphocyte (Exam Trap)",
        desc: "ئەم لیمفە خانەیە ناتوانێت بە هیچ کام لەو دوو هۆکارە نەخۆشییەوە ببەسترێت چونکە شێوەی وەرگرەکەی تەواوکەری هیچ دژەپەیداکەرێکیان نییە.",
        wizariNote: "ڕاستەوخۆ لە وزاری ٢٠٢٤–٢٠٢٥ خ١ (پ١٥) پرسیارکرا: بۆچی لیمفە خانەی ٣ نەبەسترا؟ چونکە دژەپەیداکەری شێوە تەواوکەری نییە!"
      },
      {
        num: 4, x: 164, y: 150,
        labelKu: "نەگونجان (بەستنەوەی نییە)",
        labelEn: "Incompatible Shapes (No Binding)",
        desc: "ئەو لیمفە خانانەی وەرگری تەواوکەری ڤایرۆسی هەڵامەتیان هەیە ناتوانن ببەسترێن و وەڵامی ڤایرۆسی ئەنفلۆنزا بدەنەوە.",
        wizariNote: "ئەمە هۆکاری ئەوەیە چاکبوونەوە لە هەڵامەت بەرگری دژی ئەنفلۆنزا نادات (پێداچوونەوەی کەرتی ٣-٢ پ٦)!"
      },
      {
        num: 5, x: 190, y: 298,
        labelKu: "بەستنەوەی شێوە تەواوکەرە سێ دوورییەکان",
        labelEn: "Complementary 3D Lock-and-Key Binding",
        desc: "تەنها کاتێک دژەپەیداکەر و وەرگرە پرۆتین شێوەی تەواوکەری یەکتریان هەیە پێکەوە دەلکێن و وەڵامدانەوەی بەرگری چالاک دەکەن.",
        wizariNote: "مۆخی ئێسک ڕۆژانە بلیۆنان لیمفە خانەی جیاواز بە وەرگری بێهاوتاوە دروست دەکات!"
      },
      {
        num: 6, x: 720, y: 448,
        labelKu: "دژەتەن (Antibody — شێوەی پیتی Y)",
        labelEn: "Y-Shaped Antibody (30,000/sec)",
        desc: "بەرگرییە پرۆتینێکە پلازمە خانەکان دروستی دەکەن (٣٠,٠٠٠ گەرد/چرکە)؛ هەردوو باڵی پیتی Y وەک یەکن و بە یەک جۆر دژەپەیداکەر دەبەسترێن.",
        wizariNote: "پلازمە خانە وەرگری سەر ڕووی نییە! دژەتەنەکان بە ڕێگەی ناڕاستەوخۆ هۆکارەکان لەناودەبەن."
      },
      {
        num: 7, x: 335, y: 446,
        labelKu: "تۆپەڵکردن بۆ هەڵلوشێنەرە گەورەکان",
        labelEn: "Agglutination for Macrophages",
        desc: "هەر دژەتەنێک دەتوانێت دوو هۆکاری نەخۆشی پێکەوە ببەستێت و تۆپەڵیان بکات تا هەڵلوشێنەرە گەورەکان بە ئاسانی قووتیان بدەن.",
        wizariNote: "دژەتەنەکان پەیوەندی نێوان بەرگری تایبەت و بەرگری گشتی (هەڵلوشێنەر و تەواوکار) دروست دەکەن."
      },
      {
        num: 8, x: 128, y: 446,
        labelKu: "چالاککردنی سیستەمی تەواوکار بە دژەتەن",
        labelEn: "Complement Activation by Antigen–Antibody",
        desc: "بەستنەوەی دژەپەیداکەر بە دژەتەنەوە سیستەمی تەواوکار چالاک دەکات تا پەردەی خانەی هۆکاری نەخۆشی کون بکات و بتەقێت.",
        wizariNote: "وزاری ٢٠٢٣–٢٠٢٤ خ١ (پ١٦) و ٢٠٢٣ خ٢: تەنها تەواوکار لە بەرگری دەردانیدا پەردەی خانەی هۆکاری نەخۆشی کون دەکات!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 3-7: Primary vs Secondary Curve & Asthma Bronchiole (Fig 3-8, 3-9)
     ========================================================================== */
  {
    id: "diag-3-7",
    chapter: 3,
    figRef: "شێوە ٣-٨ و ٣-٩",
    title: "گرافی وەڵامدانەوەی سەرەتایی و دووەمی + بۆڕیچکەی هەوا لە نۆرە هەناسەتەنگیدا",
    subtitle: "Primary vs Secondary Antibody Response Curve & Healthy vs Asthmatic Bronchiole",
    priority: "P1",
    testedIn: "٢٠١٦ خ٢، ٢٠١٧ خ٢ (ماوەکانی ١، ٢، ٣)، ٢٠١٧ ب",
    examTip: "دوو شێوەی گرنگی نەپرسیارکراو لە ٢٠٢٣–٢٠٢٦! ١) لە گرافی ٣-٨دا بیرخەرەوە خانەکان لە وەڵامدانەوەی سەرەتاییدا دروست دەبن بەڵام تەنها لە تووشبوونی دووەمدا بە هەمان هۆکار چالاک دەبن — ئەگەر هۆکارێکی نوێی جیاواز بێت تەنها لوتکەیەکی نزمی سەرەتایی دەدات! ٢) لە نۆرە هەناسەتەنگیدا: گرژبوونی لووسە ماسولکە + هەڵئاوسانی دیوار + زۆری لینجە ماددە بۆڕیچکە تەسک دەکاتەوە!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de37-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de37-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <linearGradient id="de37-curve-fill" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45"/>
    <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.02"/>
  </linearGradient>
  <radialGradient id="de37-bronch-ok" cx="50%" cy="50%" r="55%">
    <stop offset="0%" stop-color="#082f49"/><stop offset="62%" stop-color="#0e4a6d"/><stop offset="100%" stop-color="#f472b6"/>
  </radialGradient>
  <marker id="de37-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fde047"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de37-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- LEFT PANEL: Fig 3-8 Primary vs Secondary Antibody Concentration Graph -->
<g id="de37-graph-panel">
  <rect x="18" y="50" width="412" height="346" rx="14" fill="url(#de37-panel)" stroke="#38bdf8" stroke-opacity="0.6" stroke-width="1.3"/>
  <rect x="18" y="50" width="412" height="4" rx="2" fill="#38bdf8"/>

  <!-- Axes -->
  <line x1="68" y1="92" x2="68" y2="338" stroke="#cbd5e1" stroke-width="2"/>
  <line x1="68" y1="338" x2="408" y2="338" stroke="#cbd5e1" stroke-width="2"/>
  <!-- Subtle horizontal log grid -->
  <g stroke="#334155" stroke-width="0.9" stroke-dasharray="3,3">
    <line x1="68" y1="128" x2="408" y2="128"/><line x1="68" y1="184" x2="408" y2="184"/>
    <line x1="68" y1="240" x2="408" y2="240"/><line x1="68" y1="290" x2="408" y2="290"/>
  </g>
  <!-- Time Break Slashes on X-axis -->
  <path d="M222 332 L228 344 M230 332 L236 344" stroke="#fbbf24" stroke-width="2"/>

  <!-- Shaded area under curve -->
  <path d="M74 338 L94 338 C110 336 122 254 142 248 C164 242 184 302 222 316 L242 316 C256 312 266 112 288 104 C314 96 334 198 400 228 L400 338 Z"
        fill="url(#de37-curve-fill)"/>
  <!-- Main Primary + Secondary Curve (Same Pathogen A) -->
  <path d="M74 336 L94 336 C110 334 122 254 142 248 C164 242 184 302 222 316 M238 316 C256 312 266 112 288 104 C314 96 334 198 400 228"
        fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
  <!-- Dashed Contrast Curve: NEW DIFFERENT Pathogen B at 2nd exposure -> Low Primary peak! -->
  <path d="M244 336 L268 336 C284 334 298 264 318 258 C340 252 362 308 398 322"
        fill="none" stroke="#fb7185" stroke-width="2.6" stroke-dasharray="6,4" stroke-linecap="round"/>

  <!-- Exposure Event Markers -->
  <line x1="80" y1="364" x2="80" y2="342" stroke="#fde047" stroke-width="2.4" marker-end="url(#de37-arr-g)"/>
  <line x1="250" y1="364" x2="250" y2="342" stroke="#fde047" stroke-width="2.4" marker-end="url(#de37-arr-g)"/>

  <!-- Highlight Peak Dots -->
  <circle cx="142" cy="248" r="6" fill="#fde047" stroke="#0f172a" stroke-width="2"/>
  <circle cx="288" cy="104" r="7" fill="#34d399" stroke="#0f172a" stroke-width="2"/>
</g>

<!-- RIGHT PANEL: Fig 3-9 Healthy vs Asthmatic Bronchiole Cross-Sections -->
<g id="de37-asthma-panel">
  <rect x="444" y="50" width="338" height="346" rx="14" fill="url(#de37-panel)" stroke="#fb7185" stroke-opacity="0.65" stroke-width="1.3"/>
  <rect x="444" y="50" width="338" height="4" rx="2" fill="#fb7185"/>

  <!-- TOP BRONCHIOLE: Healthy Open Airway (ساغ) -->
  <g transform="translate(534, 158)">
    <!-- Relaxed Smooth Muscle Ring -->
    <circle cx="0" cy="0" r="62" fill="#be123c" stroke="#fda4af" stroke-width="3" stroke-dasharray="14,6"/>
    <!-- Thin Epithelial Wall -->
    <circle cx="0" cy="0" r="48" fill="#f472b6" stroke="#fbcfe8" stroke-width="1.5"/>
    <!-- Wide Clear Open Lumen -->
    <circle cx="0" cy="0" r="36" fill="#082f49" stroke="#7dd3fc" stroke-width="2"/>
    <!-- Thin normal mucus rim -->
    <circle cx="0" cy="0" r="33" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="3,2"/>
  </g>

  <!-- BOTTOM BRONCHIOLE: Asthmatic Attack Constricted Airway (نۆرە هەناسەتەنگی) -->
  <g transform="translate(534, 310)">
    <!-- Tightly Constricted Thick Smooth Muscle Bands -->
    <circle cx="0" cy="0" r="62" fill="#9f1239" stroke="#fb7185" stroke-width="7"/>
    <!-- Swollen Inflamed Folded Epithelium -->
    <path d="M-44 -14 Q-36 -46 0 -46 Q36 -46 44 -14 Q50 18 28 40 Q0 52 -28 40 Q-50 18 -44 -14 Z"
          fill="#e11d48" stroke="#fda4af" stroke-width="2"/>
    <!-- Thick Yellow-Green Excess Mucus Plugs Choking Narrow Lumen! -->
    <path d="M-24 -8 Q-12 -28 8 -20 Q28 -14 20 10 Q14 28 -12 22 Q-28 16 -24 -8 Z"
          fill="#eab308" fill-opacity="0.88" stroke="#fef08a" stroke-width="1.5"/>
    <!-- Tiny Constricted Slit Lumen -->
    <ellipse cx="0" cy="0" rx="8" ry="6" fill="#082f49" stroke="#38bdf8" stroke-width="1.2"/>
  </g>
</g>

<!-- BOTTOM BAR: Allergy Histamine & 5 Autoimmune Diseases Quick Reference -->
<g id="de37-disorders-bar">
  <rect x="18" y="410" width="764" height="90" rx="14" fill="#101d34" stroke="#a855f7" stroke-opacity="0.55" stroke-width="1.2"/>
  <rect x="524" y="422" width="244" height="66" rx="10" fill="#1b142c" stroke="#fbbf24" stroke-opacity="0.55"/>
  <rect x="34" y="422" width="476" height="66" rx="10" fill="#23121e" stroke="#fb7185" stroke-opacity="0.55"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="128" y="14" width="544" height="28" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#e0f2fe" font-size="13">گرافی بەرگری سەرەتایی و دووەمی (شێوە ٣-٨) و بۆڕیچکەی هەناسەتەنگی (شێوە ٣-٩)</text>

  <text x="224" y="74" fill="#7dd3fc" font-size="12">شێوە ٣-٨: خەستی دژەتەن لە خوێندا بەرامبەر کات</text>
  <text x="142" y="232" fill="#fde047" font-size="10.2">وەڵامدانەوەی سەرەتایی</text>
  <text x="142" y="218" fill="#cbd5e1" font-size="8.8">(بیرخەرەوە لێرە دروستدەبێت)</text>
  <text x="330" y="114" fill="#6ee7b7" font-size="10.5">وەڵامدانەوەی دووەمی!</text>
  <text x="338" y="130" fill="#a7f3d0" font-size="9">خێراتر + بەهێزتر (هەمان هۆکار)</text>
  <text x="340" y="246" fill="#fda4af" font-size="9">هۆکارێکی نوێی جیاواز ← نزم!</text>
  <text x="86" y="382" fill="#fde047" font-size="9.5">تووشبوونی ١ / کوتاو</text>
  <text x="262" y="382" fill="#fde047" font-size="9.5">تووشبوونی دواتر</text>

  <text x="613" y="74" fill="#fda4af" font-size="11.5">شێوە ٣-٩: بۆڕیچکەی هەوای ساغ بەرامبەر ئەسثما</text>
  <text x="692" y="138" fill="#6ee7b7" font-size="11">بۆڕیچکەی ساغ</text>
  <text x="692" y="158" fill="#cbd5e1" font-size="9.3">لووسە ماسولکەی خاو</text>
  <text x="692" y="176" fill="#7dd3fc" font-size="9.3">ڕێڕەوی هەوای فراوان</text>
  <text x="692" y="194" fill="#94a3b8" font-size="9">لینجە ماددەی کەم</text>

  <text x="692" y="286" fill="#fda4af" font-size="11">نۆرە هەناسەتەنگی</text>
  <text x="692" y="306" fill="#fecdd3" font-size="9.3">١. گرژبوونی لووسە ماسولکە</text>
  <text x="692" y="324" fill="#fda4af" font-size="9.3">٢. هەڵئاوسان و هەوکردن</text>
  <text x="692" y="342" fill="#fde047" font-size="9.3">٣. زۆری لینجە ماددە ← تەسک!</text>

  <text x="646" y="446" fill="#fde047" font-size="10.8">هەستیاری (Allergy)</text>
  <text x="646" y="468" fill="#e2e8f0" font-size="9.2">دژەپەیداکەری بێزیان ← هیستامین | دەرمانی دژە هیستامین</text>

  <text x="272" y="444" fill="#fda4af" font-size="10.8">خۆییە بەرگرییە نەخۆشییەکان (خشتەی ٣-٢ — بەرگری پەلاماری خانەی خۆی دەدات!)</text>
  <text x="272" y="468" fill="#e2e8f0" font-size="9.3">شەکرەی ١ (پەنکریاس) • گورگە سوورە (بەستەرەشانە) • ڕۆماتیدی (جومگە) • بەقاوغبوون (پێست) • فرەڕەقبوون (مایلین بە T)</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 142, y: 248,
        labelKu: "لوتکەی وەڵامدانەوەی سەرەتایی",
        labelEn: "Primary Immune Response Peak",
        desc: "لە یەکەم تووشبوون (یان وەرگرتنی کوتاو)دا ڕوودەدات؛ هێواشترە و خەستی دژەتەن کەمترە، و بیرخەرەوە خانەکان لێرەدا بۆ یەکەم جار دروست دەبن.",
        wizariNote: "تەڵەی وزاری: بیرخەرەوە خانەکان لە وەڵامدانەوەی سەرەتاییدا دروستدەبن بەڵام لە یەکەم تووشبووندا وەڵام نادەنەوە!"
      },
      {
        num: 2, x: 288, y: 104,
        labelKu: "لوتکەی وەڵامدانەوەی دووەمی (زۆر خێرا و بەرز)",
        labelEn: "Secondary Immune Response Peak",
        desc: "لە تووشبوونی دواتر بە هەمان هۆکاری نەخۆشی، بیرخەرەوە خانەکان خێرا دابەش دەبن و بڕێکی زۆرتر دژەتەن بە کاتێکی کەمتر بەرهەمدێنن بێ دەرکەوتنی نیشانە.",
        wizariNote: "وزاری ٢٠١٧ خ٢: لە ماوەی بەرزبوونەوەی خێرادا خانەکانی Bی بیرخەرەوە بە خێرایی دابەش دەبن!"
      },
      {
        num: 3, x: 318, y: 258,
        labelKu: "تەڵەی هۆکاری نەخۆشیی نوێی جیاواز",
        labelEn: "Different Pathogen = Slow Primary Only",
        desc: "ئەگەر لە تووشبوونی دووەمدا هۆکارێکی نەخۆشیی نوێی جیاواز بێتە لەش، وەڵامدانەوەکە نزم و سەرەتایی دەبێت چونکە بیرخەرەوە خانەکان تەنها دژی دژەپەیداکەری پێشوون.",
        wizariNote: "بۆیە ڤایرۆسی هەڵامەت و ئەنفلۆنزا کە زۆر بازدان دەکەن هەر جارە وەڵامدانەوەی سەرەتایی نوێ دروست دەکەن!"
      },
      {
        num: 4, x: 80, y: 344,
        labelKu: "کوتان و کوتاو (Vaccination)",
        labelEn: "Vaccination & Booster Shots",
        desc: "کوتاو هۆکاری نەخۆشی مردوو یان بێهێزکراو یان پارچەیەکیەتی کە دژەپەیداکەرەکەی پاراستووە؛ وەڵامدانەوەی سەرەتایی و بیرخەرەوە خانە دروستدەکات.",
        wizariNote: "ژەمی چالاککەر (Booster) بەتایبەت بۆ دەردەکۆپان و ئیفلیجی منداڵ بەکاردێت. کوتاو سوودی نییە بۆ خۆییە بەرگرییە نەخۆشییەکان!"
      },
      {
        num: 5, x: 534, y: 158,
        labelKu: "بۆڕیچکەی هەوای ساغ (شێوە ٣-٩)",
        labelEn: "Healthy Open Bronchiole",
        desc: "لووسە ماسولکەی دەوری بۆڕیچکەکە خاوە، ناوپۆشی ڕووکەشە شانەکەی تەنکە و ڕێڕەوی هەوا فراوانە (بیرت بێت بۆڕیچکە کڕکڕاگەی تێدا نییە!).",
        wizariNote: "پەیوەندیی بەندی ٢ و ٣: بۆڕیچکەی هەوا لووسە ماسولکە و کوڵک و لینجەی هەیە بەڵام کڕکڕاگەی نییە."
      },
      {
        num: 6, x: 534, y: 310,
        labelKu: "بۆڕیچکەی هەوا لە کاتی نۆرە هەناسەتەنگیدا (Asthma)",
        labelEn: "Constricted Asthmatic Bronchiole",
        desc: "سێ گۆڕان هاوکات بۆڕیچکە تەسک دەکەنەوە: ١) گرژبوونی لووسە ماسولکەکانی داپۆشەری، ٢) هەڵئاوسان و هەوکردنی ناوپۆش، ٣) زۆری لینجە ماددە.",
        wizariNote: "نیشانەکانی نۆرە هەناسەتەنگی: هەناسەتەنگی، خیزەی هەناسە و کۆکە؛ دووکەڵی جگەرە و ماددەی هەستیار هانی دەدەن."
      },
      {
        num: 7, x: 646, y: 454,
        labelKu: "هەستیاری و هیستامین",
        labelEn: "Allergy & Antihistamines",
        desc: "وەڵامدانەوەی بەرگرییە دژ بە دژەپەیداکەری بێزیانی ژینگەیی (هەڵاڵە، تۆز، خۆراک)؛ نیشانەکانی بەهۆی هیستامینەوەن کە دژە هیستامین لایاندەبات.",
        wizariNote: "لە هەستیاریدا ئەو خانانەی پێشتر تووشی دژەپەیداکەرەکە بوون هیستامین دەردەدەن."
      },
      {
        num: 8, x: 272, y: 454,
        labelKu: "خۆییە بەرگرییە نەخۆشییەکان (خشتەی ٣-٢)",
        labelEn: "Autoimmune Diseases (Table 3-2)",
        desc: "کاتێک ئەو لیمفە خانانەی پەلاماری خانەی لەشی خۆیان دەدەن پێش کارابوونیان لانابرێن؛ وەک فرەڕەقبوون (خانەکانی T مایلین تێکدەشکێنن) و شەکرەی جۆری ١.",
        wizariNote: "وزاری ٢٠٢٥–٢٠٢٦ خ٢ (پ٣١): فرەڕەقبوون خۆییە بەرگرییە تووشی دەمارە کۆئەندام (دەماخ، درکەپەتک، دەماری چاو) دەبێت!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 3-8: HIV Dual-Axis Graph & CD4/CCR5 Infection Shift (Fig 3-10, 3-11)
     ========================================================================== */
  {
    id: "diag-3-8",
    chapter: 3,
    figRef: "شێوە ٣-١٠ (×5,600) و ٣-١١",
    title: "گرافی دوو-تەوەری پەرەسەندنی HIV، وەرگری CD4/CCR5 و سێ قۆناغەکەی ئایدز",
    subtitle: "Dual-Axis HIV Progression Graph (Stages 1–3) & Macrophage→Helper-T Receptor Shift",
    priority: "P0",
    testedIn: "٢٠١٨ خ١، ٢٠٢٠ خ١، ٢٠٢١ خ١، ٢٠٢٢–٢٠٢٣ خ١ (پ١٨ — ماوەی پەنجەرە!)، ٢٠٢٣ خ١",
    examTip: "سێ تەڵەی ساڵانەی HIV: ١) یەکەم خانە تووشی HIV دەبێت هەڵلوشێنەری گەورەیە (چونکە هەردوو CD4 و هاوەڵی CCR5ی هەیە) و HIV نایکوژێت بەڵکو تێیدا بازدان دەکات تا بچێتە ناو T یارمەتیدەر و بیکوژێت! ٢) لە سەرەتای قۆناغی یەکەمدا دەکرێت پشکنینی دژەتەنی HIV نەرێنی بێت (پ١٨ی ٢٠٢٢–٢٠٢٣ خ١)! ٣) دەستنیشانکردنی ئایدز (قۆناغی ٣) = خانەی T یارمەتیدەر < 200 خانە/ملم³!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de38-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de38-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <radialGradient id="de38-hiv" cx="35%" cy="35%" r="65%">
    <stop offset="0%" stop-color="#fca5a5"/><stop offset="55%" stop-color="#e11d48"/><stop offset="100%" stop-color="#881337"/>
  </radialGradient>
  <marker id="de38-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fb7185"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de38-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- LEFT MAIN PANEL: Fig 3-11 Dual-Axis Clinical HIV Progression Graph -->
<g id="de38-graph">
  <rect x="18" y="50" width="504" height="450" rx="14" fill="url(#de38-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="18" y="50" width="504" height="4" rx="2" fill="#e11d48"/>

  <!-- 3 Shaded Stage Bands across plot area (x=76..458, y=104..404) -->
  <!-- Stage 1: Asymptomatic (Weeks 0..12 + Years 1..6) -->
  <rect x="76" y="104" width="212" height="300" fill="#10b981" fill-opacity="0.09"/>
  <!-- Stage 2: Symptoms appear (Years 6..9) -->
  <rect x="288" y="104" width="84" height="300" fill="#f59e0b" fill-opacity="0.11"/>
  <!-- Stage 3: AIDS (<200 Helper T!) -->
  <rect x="372" y="104" width="86" height="300" fill="#e11d48" fill-opacity="0.15"/>

  <!-- Critical Horizontal Threshold Line: 200 Helper T cells/mL (y=354) -->
  <line x1="76" y1="354" x2="458" y2="354" stroke="#fb7185" stroke-width="1.8" stroke-dasharray="6,4"/>

  <!-- Axes: Left Y1 (Helper T 0..1200), Right Y2 (HIV RNA 10^2..10^8), Bottom X (Weeks // Years) -->
  <line x1="76" y1="104" x2="76" y2="404" stroke="#34d399" stroke-width="2.2"/>
  <line x1="458" y1="104" x2="458" y2="404" stroke="#fb7185" stroke-width="2.2"/>
  <line x1="76" y1="404" x2="458" y2="404" stroke="#cbd5e1" stroke-width="2"/>
  <!-- Break between Weeks & Years at x=180 -->
  <path d="M174 398 L180 410 M182 398 L188 410" stroke="#fde047" stroke-width="2"/>

  <!-- GREEN CURVE: Helper T Cell Count (Starts 1000 -> dips 500 wk6 -> rebounds 800 wk12 -> declines -> drops <200 in Stage 3!) -->
  <path d="M78 154 C96 156 112 276 126 278 C142 280 158 206 176 206 M186 208 C236 226 286 266 332 308 C356 332 370 352 384 366 C408 386 432 396 454 398"
        fill="none" stroke="#34d399" stroke-width="4" stroke-linecap="round"/>

  <!-- RED CURVE: HIV Viral RNA Copies/mL (Spikes 10^7 at wk6 -> controlled 10^4 -> explodes >10^7 in Stage 3!) -->
  <path d="M78 394 C94 374 112 138 126 134 C140 130 154 276 176 284 M186 282 C236 278 286 264 334 244 C366 224 390 176 418 142 C434 124 446 116 454 114"
        fill="none" stroke="#f43f5e" stroke-width="4" stroke-linecap="round"/>

  <!-- Window Period Circle Marker (Point 1 — Early weeks before antibodies rise!) -->
  <circle cx="100" cy="240" r="14" fill="#fde047" fill-opacity="0.22" stroke="#fde047" stroke-width="2" stroke-dasharray="3,2"/>
  <!-- AIDS Crossing Point Dot (<200 T cells) -->
  <circle cx="372" cy="354" r="6.5" fill="#fb7185" stroke="#fff" stroke-width="2"/>
</g>

<!-- RIGHT PANEL: CD4 + CCR5 Receptor Shift (Macrophage -> Helper T Cell SEM 3-10) -->
<g id="de38-cells">
  <rect x="536" y="50" width="246" height="450" rx="14" fill="url(#de38-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="536" y="50" width="246" height="4" rx="2" fill="#f59e0b"/>

  <!-- STEP A: HIV enters MACROPHAGE via CD4 + CCR5 (Survives & Mutates!) -->
  <rect x="550" y="84" width="218" height="172" rx="12" fill="#1b1a14" stroke="#facc15" stroke-opacity="0.65" stroke-width="1.3"/>
  <!-- Macrophage curved membrane bottom -->
  <path d="M562 216 Q659 178 756 216 L756 246 L562 246 Z" fill="#854d0e" stroke="#fde047" stroke-width="1.6"/>
  <!-- CD4 Receptor (Cyan) + CCR5 Co-receptor (Green) -->
  <path d="M626 196 L626 176 M618 176 L634 176" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
  <path d="M686 196 L686 178 Q696 170 704 178 L704 196" fill="none" stroke="#34d399" stroke-width="3.6"/>
  <!-- HIV Virion binding BOTH CD4 & CCR5 -->
  <circle cx="658" cy="154" r="19" fill="url(#de38-hiv)" stroke="#fecdd3" stroke-width="1.4"/>
  <!-- RNA spiral inside HIV -->
  <path d="M650 150 Q658 142 666 150 Q658 158 650 162" fill="none" stroke="#fef08a" stroke-width="1.8"/>

  <!-- Mutation Arrow from Macrophage to Helper T -->
  <line x1="659" y1="258" x2="659" y2="288" stroke="#fb7185" stroke-width="3" marker-end="url(#de38-arr-r)"/>

  <!-- STEP B: Fig 3-10 SEM — Mutated HIV Destroys HELPER T CELL (×5,600) -->
  <rect x="550" y="294" width="218" height="192" rx="12" fill="#21101b" stroke="#e11d48" stroke-opacity="0.75" stroke-width="1.4"/>
  <!-- Gray-White Helper T Cell Sphere covered with budding red HIV dots (Fig 3-10!) -->
  <circle cx="659" cy="374" r="46" fill="#64748b" stroke="#cbd5e1" stroke-width="1.8"/>
  <circle cx="659" cy="374" r="34" fill="#475569" opacity="0.6"/>
  <!-- Hundreds of red HIV virions budding off dying Helper T cell -->
  <g fill="#f43f5e" stroke="#ffe4e6" stroke-width="0.7">
    <circle cx="622" cy="350" r="5"/><circle cx="640" cy="332" r="5"/><circle cx="668" cy="328" r="5"/><circle cx="692" cy="342" r="5"/>
    <circle cx="704" cy="368" r="5"/><circle cx="696" cy="396" r="5"/><circle cx="672" cy="416" r="5"/><circle cx="640" cy="414" r="5"/>
    <circle cx="616" cy="394" r="5"/><circle cx="614" cy="368" r="5"/><circle cx="656" cy="356" r="4.5"/><circle cx="676" cy="382" r="4.5"/>
    <circle cx="642" cy="384" r="4.5"/><circle cx="604" cy="336" r="4"/><circle cx="714" cy="344" r="4"/><circle cx="712" cy="408" r="4"/>
  </g>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="136" y="14" width="528" height="28" rx="14" fill="#0f172a" stroke="#e11d48" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#ffe4e6" font-size="13">پەرەسەندنی تووشبوون بە ڤایرۆسی HIV (شێوە ٣-١١) و تووشبوونی T یارمەتیدەر (شێوە ٣-١٠)</text>

  <text x="270" y="74" fill="#fda4af" font-size="11.8">شێوە ٣-١١: ژمارەی خانەی T یارمەتیدەر (سەوز) vs ڤایرۆسی HIV (سوور)</text>
  <text x="176" y="96" fill="#6ee7b7" font-size="10.2">قۆناغی ١ (بێ نیشانە — تا ١٠+ ساڵ)</text>
  <text x="330" y="96" fill="#fde047" font-size="10.2">قۆناغی ٢</text>
  <text x="415" y="96" fill="#fda4af" font-size="10.2">قۆناغی ٣: ئایدز</text>

  <!-- Left Y1 ticks (Helper T) -->
  <text x="50" y="158" fill="#6ee7b7" font-size="9">1000</text>
  <text x="50" y="256" fill="#6ee7b7" font-size="9">600</text>
  <text x="50" y="357" fill="#fb7185" font-size="9.5">200</text>
  <text x="50" y="406" fill="#6ee7b7" font-size="9">0</text>
  <!-- Right Y2 ticks (HIV RNA) -->
  <text x="488" y="138" fill="#fda4af" font-size="9">10⁷ RNA</text>
  <text x="488" y="286" fill="#fda4af" font-size="9">10⁴ RNA</text>
  <text x="488" y="406" fill="#fda4af" font-size="9">10²</text>
  <!-- X-axis Labels -->
  <text x="128" y="424" fill="#cbd5e1" font-size="9.5">هەفتە (0 – 12)</text>
  <text x="320" y="424" fill="#cbd5e1" font-size="9.5">ساڵ (2 – 12)</text>

  <text x="148" y="346" fill="#fde047" font-size="9.2">سەرەتای تووشبوون (پشکنینی دژەتەن نەرێنی!)</text>
  <text x="270" y="370" fill="#fda4af" font-size="9.5">سنووری ئایدز: کەمتر لە 200 خانەی T یارمەتیدەر/ملم³</text>
  <text x="270" y="454" fill="#e2e8f0" font-size="9.6">قۆناغی ٢: هەڵئاوسانی لیمفەگرێ + بەردەوامی بەرهەمهێنانی دژەتەن لە خانەی B</text>
  <text x="270" y="476" fill="#fecdd3" font-size="9.6">قۆناغی ٣ (ئایدز): دابەزینی دژەتەن + تووشبوونە هەلپەرستەکان (سیل، سییە هەوکردن، شێرپەنجە)</text>

  <text x="659" y="74" fill="#fde047" font-size="11.2">گۆڕانی وەرگر و کوشتنی T یارمەتیدەر</text>
  <text x="659" y="106" fill="#fef08a" font-size="10.2">١. هەڵلوشێنەری گەورە (یەکەم خانە!)</text>
  <text x="659" y="124" fill="#cbd5e1" font-size="9">CD4 + CCR5 هەیە • HIV نایکوژێت!</text>
  <text x="659" y="236" fill="#fef3c7" font-size="9.2">لێرە دووهێند دەبێت و بازدان دەکات</text>

  <text x="659" y="316" fill="#fda4af" font-size="10.2">٢. خانەی T یارمەتیدەر (شێوە ٣-١٠)</text>
  <text x="659" y="446" fill="#fecdd3" font-size="9.2">پاش بازدان دەچێتە ناوی و دەیکوژێت!</text>
  <text x="659" y="466" fill="#fde68a" font-size="9">باشترین ڕێگە = خۆپاراستن | دەرمانی سیانی</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 100, y: 240,
        labelKu: "سەرەتای تووشبوون (ماوەی پەنجەرەی دژەتەن)",
        labelEn: "Early Infection Window Period",
        desc: "لە چەند هەفتەی یەکەمی تووشبووندا هێشتا بڕی دژەتەنی دژی HIV بە تەواوی بەرزنەبووەتەوە، بۆیە دەکرێت پشکنینی خوێن ئەنجامی نەرێنی بدات!",
        wizariNote: "وزاری ٢٠٢٢–٢٠٢٣ خ١ (پ١٨): لە خاڵی ١دا تاقیکردنەوەی دژەتەنی HIV مەرج نییە پۆزەتیڤ بێت!"
      },
      {
        num: 2, x: 126, y: 136,
        labelKu: "لوتکەی سەرەتایی ڤایرۆسی HIV (هەفتەی ٦)",
        labelEn: "Acute Primary HIV Viral Spike",
        desc: "پاش تووشبوون ڤایرۆسەکە بە خێرایی دووهێند دەبێت و ژمارەی خانەی T کەمێک دادەبەزێت؛ پاشان بەرگرییە کۆئەندام (دژەتەنەکان) زۆربەی لەناودەبات و دادەبەزێتەوە.",
        wizariNote: "گرافی پێداچوونەوەی بەند (خاڵەکانی أ، ب، ج، د، هـ): خاڵی أ = بەرزبوونەوەی ڤایرۆس پێش دەستبەکاربوونی بەرگری!"
      },
      {
        num: 3, x: 224, y: 224,
        labelKu: "قۆناغی یەکەم (بێ نیشانەیی — تا ١٠+ ساڵ)",
        labelEn: "Stage 1: Asymptomatic Phase",
        desc: "کەسەکە هەست دەکات تەندروستی باشە بەڵام دەتوانێت نەخۆشییەکە بگوازێتەوە! لەوانەیە ١٠ ساڵ یان زیاتر بخایەنێت و ڤایرۆس بە هێواشی دووهێند دەبێت.",
        wizariNote: "ئاگاداربە: ڤایرۆسی HIV لە هەموو سێ قۆناغەکەدا دووهێند دەبێت!"
      },
      {
        num: 4, x: 330, y: 268,
        labelKu: "قۆناغی دووەم (دەرکەوتنی نیشانەکان)",
        labelEn: "Stage 2: Symptomatic Phase",
        desc: "هەڵئاوسانی لیمفە گرێکان، ماندووبوون، دابەزینی کێش، تا، سکچوونی توند و لەبیرچوونەوە؛ لەم قۆناغەدا خانەکانی B هێشتا بڕێکی زۆر دژەتەن بەرهەم دەهێنن!",
        wizariNote: "تەڵەی وزاری: لە قۆناغی دووەمدا دژەتەنەکانی خانەی B هێشتا بەردەوام بە بڕی زۆر دروستدەکرێن!"
      },
      {
        num: 5, x: 372, y: 354,
        labelKu: "سنووری دەستنیشانکردنی ئایدز (< 200 T یارمەتیدەر)",
        labelEn: "Stage 3 AIDS Threshold (<200 Helper T/mL)",
        desc: "قۆناغی سێیەم (ئایدز) دەستنیشان دەکرێت کاتێک خانەکانی T یارمەتیدەر دەبنە کەمتر لە 200 خانە لە یەک میلیلیتر خوێن (لە باری ئاساییدا 600–700 خانەیە).",
        wizariNote: "لێرەدا ڤایرۆس لەناکاو زیاد دەکات و دژەتەنەکان کەم دەبنەوە و تووشبوونە هەلپەرستەکان (سیل، سییە هەوکردن، شێرپەنجە) دەردەکەون!"
      },
      {
        num: 6, x: 658, y: 162,
        labelKu: "وەرگری CD4 و هاوەڵە وەرگری CCR5 لەسەر هەڵلوشێنەری گەورە",
        labelEn: "CD4 & CCR5 Receptors on Macrophage",
        desc: "هەڵلوشێنەری گەورە یەکەم خانەیە تووشی HIV دەبێت چونکە هەردوو CD4 و CCR5ی هەیە؛ HIV لە ناویدا دووهێند دەبێت و بازدان دەکات بێ ئەوەی بیکوژێت.",
        wizariNote: "T یارمەتیدەر سەرەتا هاوەڵە وەرگری CCR5ی نییە، بۆیە HIV دەبێت سەرەتا لە ناو هەڵلوشێنەری گەورەدا بازدان بکات!"
      },
      {
        num: 7, x: 659, y: 374,
        labelKu: "کوشتنی خانەی T یارمەتیدەر (شێوە ٣-١٠ — ×5,600)",
        labelEn: "Helper T Cell Budding & Death (SEM)",
        desc: "پاش بازدان، HIV دەچێتە ناو خانەکانی T یارمەتیدەر و سەدان ڤایرۆسی نوێ بەرەڵا دەکات و دەیانکوژێت، بەمەش هەردوو بەرگری خانەیی و دەردانی لەکاردەخات.",
        wizariNote: "هۆکاری نەبوونی کوتاوی کارای HIV = خێرایی زۆری بازدانی بۆهێڵی پرۆتینەکانی سەر ڕووی ڤایرۆسەکە!"
      },
      {
        num: 8, x: 432, y: 146,
        labelKu: "گواستنەوە و چارەسەری دەرمانی سیانی",
        labelEn: "Transmission & Triple-Drug Therapy",
        desc: "باوترین ڕێگە پەیوەندی سێکسییە پاشان دەرزی پیسبوو و دایک بۆ کۆرپەلە (بە تەوقە، هەوا و مێروو ناگوازرێتەوە)؛ چارەسەری سیانی پەرەسەندن بۆ ئایدز ڕادەگرێت.",
        wizariNote: "بۆچی سێ دەرمان بەیەکەوە؟ چونکە ئەگەری بازدانێکی هاوکات بۆ بەرگری دژی هەرسێ دەرمانەکە زۆر کەمە!"
      }
    ]
  }
,
  /* ==========================================================================
     DIAGRAM 4-5: Resting vs Action Potential Channels, Axon Polarity & Graph (4-3)
     ========================================================================== */
  {
    id: "diag-4-5",
    chapter: 4,
    figRef: "شێوە ٤-٣ و گرافی ل ٨٨",
    title: "ئەرکی حەسانەوە (-70mV)، ئەرکی کار (+40mV)، جۆگە ئایۆنییەکان و بڵاوبوونەوەی بە تەوەرەدا",
    subtitle: "Membrane Ion Channels, Axon Polarity Wave (+++/---) & Action Potential Curve",
    priority: "P0",
    testedIn: "٢٠٢٢–٢٠٢٣ خ١ (پ٢٠)، ٢٠٢٣–٢٠٢٤ خ١ (پ٢٠)، خ٢ (پ١٨)، ٢٠٢٤–٢٠٢٥ خ٢ (پ١٩)، ٢٠٢٥–٢٠٢٦ خ١ (پ٢٩)",
    examTip: "پڕ-پرسیارترین شێوەی بەندی ٤ لە ٢٠٢٢–٢٠٢٦ (٥ جار لە ٨ تاقیکردنەوەدا!): ١) جۆگەکانی Na⁺ تەنها لە قۆناغی بەرزبوونەوەی ئەرکی کاردا دەکرێنەوە (Na⁺ بۆ ناوەوە ← +40mV)! ٢) لە گەڕانەوەی جەمسەرگریدا Na⁺ دادەخرێت و K⁺ بۆ دەرەوە دەچێت! ٣) لە ماوەی نەویستندا پاڵنەری Na⁺/K⁺ بە گواستنەوەی چالاک و وزەی ATP، Na⁺ دەباتە دەرەوە و K⁺ دەباتە ناوەوە!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de45-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de45-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <linearGradient id="de45-lipid" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fde68a"/><stop offset="50%" stop-color="#92400e"/><stop offset="100%" stop-color="#fde68a"/>
  </linearGradient>
  <marker id="de45-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fb7185"/>
  </marker>
  <marker id="de45-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#34d399"/>
  </marker>
  <marker id="de45-arr-y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fde047"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de45-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- TOP ROW: 3 PHOSPHOLIPID BILAYER CHANNEL STATES (شێوە ٤-٣) -->
<g id="de45-membranes">
  <!-- PANEL 1 (Right RTL): RESTING POTENTIAL (-70 mV) -->
  <rect x="536" y="50" width="246" height="206" rx="14" fill="url(#de45-panel)" stroke="#38bdf8" stroke-opacity="0.6" stroke-width="1.3"/>
  <rect x="536" y="50" width="246" height="4" rx="2" fill="#38bdf8"/>
  <!-- Bilayer bar -->
  <rect x="550" y="136" width="218" height="28" rx="6" fill="url(#de45-lipid)" stroke="#fef3c7" stroke-width="1.2"/>
  <!-- CLOSED Na+ Channel (Red blocked gate) -->
  <rect x="582" y="124" width="38" height="52" rx="8" fill="#991b1b" stroke="#fca5a5" stroke-width="1.6"/>
  <line x1="586" y1="150" x2="616" y2="150" stroke="#fef08a" stroke-width="3.5"/>
  <!-- PARTIALLY OPEN K+ Channel (Green open pore) -->
  <rect x="688" y="124" width="16" height="52" rx="5" fill="#059669" stroke="#a7f3d0" stroke-width="1.3"/>
  <rect x="714" y="124" width="16" height="52" rx="5" fill="#059669" stroke="#a7f3d0" stroke-width="1.3"/>
  <line x1="709" y1="186" x2="709" y2="112" stroke="#34d399" stroke-width="2.6" marker-end="url(#de45-arr-g)"/>
  <!-- High Na+ outside dots, Large Neg Proteins inside -->
  <g fill="#fb7185"><circle cx="578" cy="108" r="5"/><circle cx="604" cy="102" r="5"/><circle cx="634" cy="112" r="5"/></g>
  <g fill="#c084fc"><ellipse cx="606" cy="204" rx="14" ry="8"/><ellipse cx="648" cy="208" rx="14" ry="8"/></g>

  <!-- PANEL 2 (Center): ACTION POTENTIAL / DEPOLARIZATION (+40 mV) -->
  <rect x="278" y="50" width="244" height="206" rx="14" fill="url(#de45-panel)" stroke="#fb7185" stroke-opacity="0.75" stroke-width="1.5"/>
  <rect x="278" y="50" width="244" height="4" rx="2" fill="#fb7185"/>
  <rect x="292" y="136" width="216" height="28" rx="6" fill="url(#de45-lipid)" stroke="#fef3c7" stroke-width="1.2"/>
  <!-- WIDE OPEN Na+ Channel -> Na+ RUSHING IN! -->
  <rect x="322" y="124" width="16" height="52" rx="5" fill="#dc2626" stroke="#fecdd3" stroke-width="1.5"/>
  <rect x="354" y="124" width="16" height="52" rx="5" fill="#dc2626" stroke="#fecdd3" stroke-width="1.5"/>
  <line x1="346" y1="106" x2="346" y2="196" stroke="#fb7185" stroke-width="4" marker-end="url(#de45-arr-r)"/>
  <g fill="#fb7185"><circle cx="346" cy="100" r="5"/><circle cx="346" cy="148" r="5"/><circle cx="346" cy="204" r="5"/></g>
  <!-- Closed K+ channel -->
  <rect x="434" y="124" width="38" height="52" rx="8" fill="#065f46" stroke="#6ee7b7" stroke-width="1.4"/>
  <line x1="438" y1="150" x2="468" y2="150" stroke="#fef08a" stroke-width="3"/>

  <!-- PANEL 3 (Left): REPOLARIZATION & REFRACTORY ATP PUMP -->
  <rect x="18" y="50" width="246" height="206" rx="14" fill="url(#de45-panel)" stroke="#10b981" stroke-opacity="0.65" stroke-width="1.3"/>
  <rect x="18" y="50" width="246" height="4" rx="2" fill="#10b981"/>
  <rect x="32" y="136" width="218" height="28" rx="6" fill="url(#de45-lipid)" stroke="#fef3c7" stroke-width="1.2"/>
  <!-- K+ Channel WIDE OPEN (K+ rushing OUT -> repolarization) -->
  <rect x="58" y="124" width="15" height="52" rx="5" fill="#10b981" stroke="#a7f3d0" stroke-width="1.4"/>
  <rect x="86" y="124" width="15" height="52" rx="5" fill="#10b981" stroke="#a7f3d0" stroke-width="1.4"/>
  <line x1="80" y1="196" x2="80" y2="106" stroke="#34d399" stroke-width="3.6" marker-end="url(#de45-arr-g)"/>
  <!-- Na+/K+ ATP Pump (Purple Oval Active Transport!) -->
  <ellipse cx="186" cy="150" rx="34" ry="26" fill="#581c87" stroke="#e9d5ff" stroke-width="2"/>
  <line x1="176" y1="186" x2="176" y2="108" stroke="#fb7185" stroke-width="2.6" marker-end="url(#de45-arr-r)"/>
  <line x1="196" y1="108" x2="196" y2="186" stroke="#34d399" stroke-width="2.6" marker-end="url(#de45-arr-g)"/>
  <!-- ATP glow pill -->
  <rect x="164" y="196" width="44" height="20" rx="10" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.2"/>
</g>

<!-- BOTTOM-LEFT: AXON POLARITY PROPAGATION (Pos/Neg/Pos Wave — Tested 3×!) -->
<g id="de45-axon">
  <rect x="18" y="270" width="438" height="230" rx="14" fill="url(#de45-panel)" stroke="#fde047" stroke-opacity="0.6" stroke-width="1.3"/>
  <rect x="18" y="270" width="438" height="4" rx="2" fill="#fde047"/>

  <!-- Direction of Impulse Propagation Arrow (Left to Right) -->
  <line x1="94" y1="308" x2="380" y2="308" stroke="#fde047" stroke-width="3.2" marker-end="url(#de45-arr-y)"/>

  <!-- Axon Tube with 3 Distinct Charge Zones -->
  <!-- Zone 1 Left (Repolarizing/Refractory): positive out / negative in -->
  <rect x="44" y="346" width="128" height="84" rx="12" fill="#0d2622" stroke="#34d399" stroke-width="2"/>
  <!-- Zone 2 Center (ACTIVE ACTION POTENTIAL +40mV!): negative out / positive in -->
  <rect x="172" y="346" width="130" height="84" fill="#4c0519" stroke="#fb7185" stroke-width="2.8"/>
  <!-- Zone 3 Right (Resting Ahead -70mV): positive out / negative in -->
  <rect x="302" y="346" width="128" height="84" rx="12" fill="#0e223d" stroke="#38bdf8" stroke-width="2"/>

  <!-- Ion Movement Arrows directly across Axon Walls (Matches 24-25 X2 Q19!) -->
  <!-- K+ moving OUT of Zone 1 (trailing repolarization) -->
  <line x1="108" y1="364" x2="108" y2="328" stroke="#34d399" stroke-width="3" marker-end="url(#de45-arr-g)"/>
  <line x1="108" y1="412" x2="108" y2="448" stroke="#34d399" stroke-width="3" marker-end="url(#de45-arr-g)"/>
  <!-- Na+ rushing IN to Zone 2 (active depolarization!) -->
  <line x1="237" y1="324" x2="237" y2="362" stroke="#fb7185" stroke-width="3.6" marker-end="url(#de45-arr-r)"/>
  <line x1="237" y1="452" x2="237" y2="414" stroke="#fb7185" stroke-width="3.6" marker-end="url(#de45-arr-r)"/>
</g>

<!-- BOTTOM-RIGHT: VOLTAGE-TIME GRAPH (mV vs ms, Page 88 — Tested 23-24 X1 & 25-26 X1!) -->
<g id="de45-graph">
  <rect x="470" y="270" width="312" height="230" rx="14" fill="url(#de45-panel)" stroke="#fb7185" stroke-opacity="0.6" stroke-width="1.3"/>
  <rect x="470" y="270" width="312" height="4" rx="2" fill="#fb7185"/>

  <!-- Axes -->
  <line x1="526" y1="306" x2="526" y2="460" stroke="#cbd5e1" stroke-width="1.8"/>
  <line x1="526" y1="460" x2="764" y2="460" stroke="#cbd5e1" stroke-width="1.8"/>
  <!-- 0 mV & -70 mV Reference Dashed Lines -->
  <line x1="526" y1="366" x2="764" y2="366" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="526" y1="436" x2="764" y2="436" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="4,3"/>

  <!-- ACTION POTENTIAL SPIKE CURVE (-70 -> +40 -> -80 -> -70 mV over 1.5 ms) -->
  <!-- Resting baseline -->
  <path d="M532 436 L572 436" fill="none" stroke="#38bdf8" stroke-width="3.8"/>
  <!-- Phase 1: RISING DEPOLARIZATION (Na+ channels OPEN ONLY HERE!) -->
  <path d="M572 436 C590 432 604 328 622 322" fill="none" stroke="#fb7185" stroke-width="4.4" stroke-linecap="round"/>
  <!-- Phase 2: FALLING REPOLARIZATION (Na+ closed, K+ OPEN!) -->
  <path d="M622 322 C642 328 656 444 676 448" fill="none" stroke="#34d399" stroke-width="4.4" stroke-linecap="round"/>
  <!-- Phase 3: REFRACTORY RECOVERY (Na+/K+ ATP Pump!) -->
  <path d="M676 448 C694 450 712 436 756 436" fill="none" stroke="#c084fc" stroke-width="3.8" stroke-linecap="round"/>

  <!-- Peak Marker Dot at +40 mV -->
  <circle cx="622" cy="322" r="5.5" fill="#fde047" stroke="#0f172a" stroke-width="1.8"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="132" y="14" width="536" height="28" rx="14" fill="#0f172a" stroke="#fb7185" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#ffe4e6" font-size="13">ئەرکی حەسانەوە، ئەرکی کار (شێوە ٤-٣)، بارگەکانی تەوەرە و گرافی ملی ڤۆڵت (ل ٨٨)</text>

  <text x="659" y="74" fill="#7dd3fc" font-size="11.2">١. ئەرکی حەسانەوە (-70 mV)</text>
  <text x="659" y="92" fill="#cbd5e1" font-size="9">Na⁺ داخراو • هەندێک K⁺ کراوە</text>
  <text x="659" y="242" fill="#e9d5ff" font-size="9.2">دەرەوە (+) Na⁺ زۆر | ناوەوە (-) پرۆتین و K⁺</text>

  <text x="400" y="74" fill="#fda4af" font-size="11.2">٢. ئەرکی کار (+40 mV)</text>
  <text x="400" y="92" fill="#fecdd3" font-size="9">جۆگەی Na⁺ دەکرێتەوە ← Na⁺ بۆ ناوەوە!</text>
  <text x="400" y="242" fill="#fde68a" font-size="9.2">پێچەوانەبوونەوەی جەمسەرگری (ناوەوە +)</text>

  <text x="141" y="74" fill="#6ee7b7" font-size="11.2">٣. گەڕانەوە و ماوەی نەویستن</text>
  <text x="141" y="92" fill="#a7f3d0" font-size="9">K⁺ بۆ دەرەوە • پاڵنەری Na⁺/K⁺ بە ATP</text>
  <text x="186" y="210" fill="#1c1002" font-size="10" font-weight="900">ATP</text>
  <text x="141" y="242" fill="#cbd5e1" font-size="9">گواستنەوەی چالاک: Na⁺ دەرەوە، K⁺ ناوەوە</text>

  <!-- Axon Polarity Charge Symbols (Inside static-labels so Mirror Flip hides cleanly!) -->
  <text x="237" y="294" fill="#fde047" font-size="11">ئاراستەی بڵاوبوونەوەی ئەرکی کار بە یەک ئاراستە ←</text>
  <text x="108" y="340" fill="#6ee7b7" font-size="12">+ + + +</text>
  <text x="108" y="392" fill="#6ee7b7" font-size="12">- - - -</text>
  <text x="108" y="468" fill="#6ee7b7" font-size="10">K⁺ بۆ دەرەوە</text>

  <text x="237" y="340" fill="#fda4af" font-size="12">- - - -</text>
  <text x="237" y="392" fill="#fde047" font-size="12">+ + + +</text>
  <text x="237" y="472" fill="#fda4af" font-size="10.2">Na⁺ بۆ ناوەوە (+40 mV)</text>

  <text x="366" y="340" fill="#7dd3fc" font-size="12">+ + + +</text>
  <text x="366" y="392" fill="#7dd3fc" font-size="12">- - - -</text>
  <text x="366" y="468" fill="#7dd3fc" font-size="10">ئەرکی حەسانەوە (-70 mV)</text>

  <!-- Graph Labels -->
  <text x="626" y="294" fill="#fda4af" font-size="11.2">گرافی ئەرکی کار (1.5 ms — ل ٨٨)</text>
  <text x="502" y="326" fill="#fde047" font-size="9.2">+40</text>
  <text x="506" y="369" fill="#94a3b8" font-size="9">0</text>
  <text x="502" y="439" fill="#7dd3fc" font-size="9.2">-70</text>
  <text x="502" y="458" fill="#c084fc" font-size="8.8">-80</text>
  <text x="580" y="368" fill="#fb7185" font-size="9.5">١: کرانەوەی Na⁺</text>
  <text x="688" y="368" fill="#34d399" font-size="9.5">٢: کرانەوەی K⁺</text>
  <text x="720" y="424" fill="#e9d5ff" font-size="9">٣: ماوەی نەویستن</text>
  <text x="646" y="484" fill="#cbd5e1" font-size="9.5">کات (ملی چرکە ms) — تەواوی ئەرکی کار ≈ 1.5 ms</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 601, y: 150,
        labelKu: "ئەرکی حەسانەوە (-70 mV — جۆگەی Na⁺ داخراوە)",
        labelEn: "Resting Potential (-70 mV)",
        desc: "دەمارەخانە ڕاگەیاندن وەرناگرێت؛ دەرەوە پۆزەتیڤ (Na⁺ زۆر) و ناوەوە نێگەتیڤ (پرۆتینی نێگەتیڤی گەورە و K⁺ زۆر)ە؛ جۆگەکانی Na⁺ داخراون و هەندێک K⁺ کراوەن.",
        wizariNote: "ئەرکی حەسانەوە هەمیشە نێگەتیڤە (-70 mV)؛ پرۆتینە نێگەتیڤە گەورەکانی ناوەوە ناتوانن بچنە دەرەوە!"
      },
      {
        num: 2, x: 346, y: 150,
        labelKu: "ئەرکی کار (+40 mV — کرانەوەی جۆگەی Na⁺)",
        labelEn: "Depolarization (Na⁺ Influx)",
        desc: "پاش وریابوونەوە، جۆگەکانی سۆدیۆم کتوپڕ دەکرێنەوە و Na⁺ وروژم دەکاتە ناو تەوەرە ← جەمسەرگری پێچەوانە دەبێتەوە (ناوەوە + و دەرەوە -) تا +40 mV.",
        wizariNote: "ئەرکی کار لە خاڵی بەیەکگەیشتنی لەشەخانە و سەرەتای تەوەرە دەستپێدەکات و تەنها بەرەو دەمارە کۆتاییەکان دەچێت!"
      },
      {
        num: 3, x: 80, y: 150,
        labelKu: "گەڕانەوەی جەمسەرگری (کرانەوەی جۆگەی K⁺)",
        labelEn: "Repolarization (K⁺ Efflux)",
        desc: "جۆگەکانی Na⁺ دادەخرێن و جۆگەکانی K⁺ دەکرێنەوە ← پۆتاسیۆم وروژم دەکاتە دەرەوە تا دەرەوە ببێتەوە + و ناوەوە - (ئاماژەی کۆتایی ئەرکی کار).",
        wizariNote: "دوای گەڕانەوەی بارگەش، هێشتا خەستیی Na⁺ لە ناوەوە بەرز و K⁺ نزمە تا پاڵنەری Na⁺/K⁺ دەیانگێڕێتەوە!"
      },
      {
        num: 4, x: 186, y: 150,
        labelKu: "ماوەی نەویستن و پاڵنەری سۆدیۆم–پۆتاسیۆم (ATP)",
        labelEn: "Refractory Period & Na⁺/K⁺ ATP Pump",
        desc: "بە گواستنەوەی چالاک و بەکارهێنانی وزەی ATP، پاڵنەرەکە Na⁺ دەباتە دەرەوە و K⁺ دەباتە ناوەوە؛ لەم ماوەیەدا دەمارەخانە ناتوانێت ئەرکی کارێکی نوێ بکات.",
        wizariNote: "بۆیە دەمارە کۆئەندام بڕێکی زۆر وزە (ATP) بەکاردێنێت (پێداچوونەوەی کەرتی ٤-١ پ٥)!"
      },
      {
        num: 5, x: 237, y: 388,
        labelKu: "ناوچەی چالاکی تەوەرە (--- دەرەوە / +++ ناوەوە)",
        labelEn: "Active Axon Zone (+40 mV)",
        desc: "لە شوێنی تێپەڕبوونی ئەرکی کاردا دەرەوەی تەوەرە نێگەتیڤ و ناوەوەی پۆزەتیڤە، Na⁺ دەچێتە ناوەوە و ئەرکی پەردە دەگاتە +40 mV.",
        wizariNote: "ڕاستەوخۆ لە وزاری ٢٠٢٣–٢٠٢٤ خ٢ (پ١٨) و ٢٠٢٤–٢٠٢٥ خ٢ (پ١٩) تاقیکراوەتەوە!"
      },
      {
        num: 6, x: 108, y: 388,
        labelKu: "ناوچەی پشت ئەرکی کار (دەرچوونی K⁺)",
        labelEn: "Trailing Repolarization Zone",
        desc: "لە پشتی شەپۆلەکەوە K⁺ دەردەچێت و ناوچەکە لە ماوەی نەویستندایە، ئەمەش ڕێگری دەکات لە گەڕانەوەی ئەرکی کار بۆ دواوە.",
        wizariNote: "وزاری ٢٠٢٢–٢٠٢٣ خ١ (پ٢٠): ئاگاداری ئاراستەی تیری ئەرکی کار بە بۆ ناسینەوەی شوێنی Na⁺ (پێشەوە) و K⁺ (پشتەوە)!"
      },
      {
        num: 7, x: 598, y: 380,
        labelKu: "هێڵی بەرزبوونەوەی گرافی ئەرکی کار (١)",
        labelEn: "Rising Phase (Na⁺ Channels Open ONLY)",
        desc: "قۆناغی بەرزبوونەوە لە -70 mV بۆ +40 mV؛ تاکە بەشی گرافەکەیە کە تێیدا جۆگەکانی سۆدیۆم کراوەن!",
        wizariNote: "دووبارەبووەتەوە لە هەردوو وزاری ٢٠٢٣–٢٠٢٤ خ١ (پ٢٠) و ٢٠٢٥–٢٠٢٦ خ١ (پ٢٩): جۆگەی Na⁺ تەنها لە بەشی ١ کراوەیە!"
      },
      {
        num: 8, x: 650, y: 382,
        labelKu: "هێڵی دابەزین (٢) و ماوەی تەواوی ئەرکی کار (1.5 ms)",
        labelEn: "Falling Phase (K⁺ Open) & 1.5 ms Duration",
        desc: "لە +40 mVـەوە دادەبەزێت بۆ -80 mV پاشان -70 mV بە کرانەوەی جۆگەکانی پۆتاسیۆم؛ تەواوی ماوەی ئەرکی کار نزیکەی 1.5 ملی چرکەیە.",
        wizariNote: "بەراوردی کاتەکان: دڵە سوڕ = 0.8 چرکە؛ ئەرکی کار = 1.5 ملی چرکە!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 4-6: Dedicated Chemical Synapse & CNS/PNS Autonomic Map (Fig 4-4, 4-5)
     ========================================================================== */
  {
    id: "diag-4-6",
    chapter: 4,
    figRef: "شێوە ٤-٤، ٤-٥ و خشتەی ٤-١",
    title: "گەیێنکەی دەماری (گواستنەوەی تاک-ئاراستە) و ڕێکخستنی CNS/PNS و خۆییە کۆئەندام",
    subtitle: "Chemical Synapse (EPSP vs IPSP, Reuptake) & Sympathetic vs Parasympathetic",
    priority: "P1",
    testedIn: "٢٠١٨ خ١، ٢٠٢٣–٢٠٢٤ خ٢ (پ٢٠)، ٢٠٢٤–٢٠٢٥ خ١ (پ١٤) و خ٢ (پ٢٠)",
    examTip: "سێ تەڵەی گرنگ: ١) گواستنەوە لە گەیێنکە دەماردا تەنها بە یەک ئاراستەیە (بەڵام لە درکە دەماردا بە دوو ئاراستەی پێچەوانەیە)! ٢) گەیێنکە چیکڵدانە بە پەردەی پێش گەیێنکەدا دەلکێت و دەتەقێت، و وەرگرە پرۆتینەکان لەسەر پەردەی پاش گەیێنکەن! ٣) ئەگەر دەمارە گوێزەرەوەکان بە دووبارە مژینەوە یان ئەنزیم لانەبرێن، خانەی پاش گەیێنکە بەردەوام ئەرکی کار دروست دەکات!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de46-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de46-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <linearGradient id="de46-pre" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35"/>
    <stop offset="100%" stop-color="#0284c7" stop-opacity="0.62"/>
  </linearGradient>
  <linearGradient id="de46-post" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.58"/>
    <stop offset="100%" stop-color="#3b0764" stop-opacity="0.72"/>
  </linearGradient>
  <marker id="de46-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fb7185"/>
  </marker>
  <marker id="de46-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#38bdf8"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de46-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- LEFT HERO PANEL: Chemical Synapse High-Detail Zoom (شێوە ٤-٤) -->
<g id="de46-synapse">
  <rect x="18" y="50" width="466" height="450" rx="14" fill="url(#de46-panel)" stroke="#38bdf8" stroke-opacity="0.6" stroke-width="1.3"/>
  <rect x="18" y="50" width="466" height="4" rx="2" fill="#38bdf8"/>

  <!-- Presynaptic Axon Terminal Bulb (Top) -->
  <path d="M188 76 L316 76 L326 146 C378 168 416 210 412 254 C408 274 374 282 252 282 C130 282 96 274 92 254 C88 210 126 168 178 146 Z"
        fill="url(#de46-pre)" stroke="#7dd3fc" stroke-width="2.2"/>
  <!-- Red One-Way Action Potential Arrow Descending -->
  <line x1="252" y1="90" x2="252" y2="176" stroke="#fb7185" stroke-width="4.5" marker-end="url(#de46-arr-r)"/>

  <!-- Synaptic Vesicles Filled with Neurotransmitter Dots -->
  <g stroke="#fde047" stroke-width="1.6" fill="#1e3a5f">
    <circle cx="192" cy="196" r="22"/><circle cx="310" cy="194" r="22"/>
    <circle cx="252" cy="236" r="21"/>
  </g>
  <!-- Fusing/Bursting Vesicle at Presynaptic Membrane! -->
  <path d="M174 282 C174 260 206 260 206 282" fill="#0f172a" stroke="#fde047" stroke-width="2"/>
  <path d="M294 282 C294 260 326 260 326 282" fill="#0f172a" stroke="#fde047" stroke-width="2"/>
  <!-- Neurotransmitter Red Spheres inside vesicles & diffusing across CLEFT -->
  <g fill="#fb7185" stroke="#ffe4e6" stroke-width="0.6">
    <circle cx="186" cy="192" r="4.2"/><circle cx="198" cy="200" r="4.2"/><circle cx="190" cy="204" r="4"/>
    <circle cx="304" cy="190" r="4.2"/><circle cx="316" cy="198" r="4.2"/><circle cx="248" cy="232" r="4.2"/><circle cx="258" cy="240" r="4"/>
    <!-- Releasing into Synaptic Cleft (y=284..342) -->
    <circle cx="186" cy="296" r="4.8"/><circle cx="198" cy="310" r="4.8"/><circle cx="176" cy="322" r="4.8"/>
    <circle cx="304" cy="298" r="4.8"/><circle cx="316" cy="312" r="4.8"/><circle cx="252" cy="306" r="4.8"/>
  </g>

  <!-- Reuptake Pump (Right edge) & Degrading Enzyme Pacman (Left edge) -->
  <rect x="358" y="266" width="24" height="28" rx="6" fill="#10b981" stroke="#a7f3d0" stroke-width="1.4"/>
  <path d="M370 318 L370 250" stroke="#34d399" stroke-width="2.6" marker-end="url(#de46-arr-c)"/>
  <!-- Degrading Enzyme breaking down neurotransmitter -->
  <path d="M126 312 L138 304 A14 14 0 1 0 138 320 Z" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.2"/>

  <!-- Postsynaptic Cell Membrane (Bottom) with Receptor-Gated Ion Channels -->
  <path d="M68 354 C146 338 358 338 436 354 L436 476 L68 476 Z" fill="url(#de46-post)" stroke="#c084fc" stroke-width="2.2"/>

  <!-- LEFT CHANNEL: EXCITATORY EPSP (Na+ rushes IN -> Action Potential!) -->
  <rect x="148" y="330" width="16" height="44" rx="5" fill="#e11d48" stroke="#fecdd3" stroke-width="1.4"/>
  <rect x="178" y="330" width="16" height="44" rx="5" fill="#e11d48" stroke="#fecdd3" stroke-width="1.4"/>
  <!-- Bound neurotransmitter on receptor pocket -->
  <circle cx="156" cy="328" r="5.5" fill="#fb7185" stroke="#fef08a" stroke-width="1.2"/>
  <line x1="171" y1="316" x2="171" y2="412" stroke="#fb7185" stroke-width="3.6" marker-end="url(#de46-arr-r)"/>

  <!-- RIGHT CHANNEL: INHIBITORY IPSP (Negative ions rush IN -> More negative, NO AP!) -->
  <rect x="306" y="330" width="16" height="44" rx="5" fill="#0284c7" stroke="#bae6fd" stroke-width="1.4"/>
  <rect x="336" y="330" width="16" height="44" rx="5" fill="#0284c7" stroke="#bae6fd" stroke-width="1.4"/>
  <circle cx="314" cy="328" r="5.5" fill="#fb7185" stroke="#fef08a" stroke-width="1.2"/>
  <line x1="329" y1="316" x2="329" y2="412" stroke="#38bdf8" stroke-width="3.6" marker-end="url(#de46-arr-c)"/>
</g>

<!-- RIGHT PANEL: CNS vs PNS (Fig 4-5) + Sympathetic vs Parasympathetic (Table 4-1) -->
<g id="de46-divisions">
  <rect x="498" y="50" width="284" height="450" rx="14" fill="url(#de46-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="498" y="50" width="284" height="4" rx="2" fill="#f97316"/>

  <!-- Top Mini-Box: CNS (Orange Brain + Spinal Cord) vs PNS (Purple 43 Nerve Pairs) -->
  <rect x="514" y="84" width="252" height="162" rx="12" fill="#101d34" stroke="#f97316" stroke-opacity="0.6" stroke-width="1.3"/>
  <!-- Stylized Nervous Figure -->
  <g transform="translate(534, 96)">
    <!-- Brain & Spinal Cord (CNS Orange) -->
    <ellipse cx="44" cy="24" rx="20" ry="15" fill="#f97316" stroke="#ffedd5" stroke-width="1.5"/>
    <rect x="40" y="38" width="8" height="82" rx="4" fill="#f97316" stroke="#ffedd5" stroke-width="1.2"/>
    <!-- PNS Purple Nerves branching out -->
    <g fill="none" stroke="#c084fc" stroke-width="2" stroke-linecap="round">
      <path d="M40 48 L12 68 L6 106 M48 48 L76 68 L82 106"/>
      <path d="M40 72 L18 82 M48 72 L70 82"/>
      <path d="M40 96 L22 114 L18 140 M48 96 L66 114 L70 140"/>
    </g>
  </g>

  <!-- Bottom Box: Autonomic Sympathetic vs Parasympathetic Visual Comparison (خشتەی ٤-١) -->
  <rect x="514" y="260" width="252" height="226" rx="12" fill="#101d34" stroke="#c084fc" stroke-opacity="0.6" stroke-width="1.3"/>
  <!-- Sympathetic Column (Right) -->
  <rect x="644" y="294" width="112" height="180" rx="9" fill="#2b121b" stroke="#fb7185" stroke-opacity="0.6"/>
  <!-- Parasympathetic Column (Left) -->
  <rect x="524" y="294" width="112" height="180" rx="9" fill="#0d2624" stroke="#34d399" stroke-opacity="0.6"/>
  <!-- Dilated vs Constricted Pupil Icons -->
  <circle cx="700" cy="336" r="14" fill="#e2e8f0"/><circle cx="700" cy="336" r="10" fill="#0f172a"/>
  <circle cx="580" cy="336" r="14" fill="#e2e8f0"/><circle cx="580" cy="336" r="4.5" fill="#0f172a"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="130" y="14" width="540" height="28" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#e0f2fe" font-size="13">گەیێنکەی دەماری (شێوە ٤-٤) و دابەشبوونی CNS/PNS و خۆییە کۆئەندام (شێوە ٤-٥)</text>

  <text x="252" y="74" fill="#7dd3fc" font-size="12">شێوە ٤-٤: گواستنەوەی کیمیایی تاک-ئاراستە لە گەیێنکەدا</text>
  <text x="252" y="128" fill="#ffe4e6" font-size="10">ئاراستەی ئەرکی کار ↓</text>
  <text x="150" y="170" fill="#fde047" font-size="9.8">گەیێنکە چیکڵدانە</text>
  <text x="424" y="248" fill="#a7f3d0" font-size="9.5">دووبارە مژینەوە</text>
  <text x="72" y="314" fill="#fde68a" font-size="9.4">ئەنزیمی هەڵوەشێنەر</text>
  <text x="252" y="324" fill="#f8fafc" font-size="10">گەیێنکە قڵیش</text>

  <text x="171" y="438" fill="#fda4af" font-size="10.2">کاریگەر (EPSP): Na⁺ ↑</text>
  <text x="171" y="456" fill="#fecdd3" font-size="9">دروستبوونی ئەرکی کار</text>
  <text x="329" y="438" fill="#7dd3fc" font-size="10.2">وەستێنەر (IPSP): ئایۆنی (-)</text>
  <text x="329" y="456" fill="#bae6fd" font-size="9">ناوەوە زیاتر (-) ← بێ ئەرکی کار!</text>

  <text x="640" y="74" fill="#fdba74" font-size="11.5">دەمارە کۆئەندام (٤-٥) و خۆییە (خشتەی ٤-١)</text>
  <text x="692" y="120" fill="#fdba74" font-size="10.5">ناوەندە (CNS)</text>
  <text x="692" y="140" fill="#e2e8f0" font-size="9.2">دەماخ + درکەپەتک</text>
  <text x="692" y="166" fill="#d8b4fe" font-size="10.5">چێوە (PNS)</text>
  <text x="692" y="186" fill="#e2e8f0" font-size="9.2">١٢ جووت کاسەدەمار</text>
  <text x="692" y="204" fill="#e2e8f0" font-size="9.2">+ ٣١ جووت درکەدەمار</text>
  <text x="692" y="224" fill="#fde68a" font-size="9">(کۆی گشتی ٤٣ جووت!)</text>

  <text x="640" y="282" fill="#e9d5ff" font-size="10.8">خۆییە کۆئەندامی دەمار (خشتەی ٤-١)</text>
  <text x="700" y="312" fill="#fda4af" font-size="10.2">سمپاثاوی (ناکاو)</text>
  <text x="700" y="368" fill="#fecdd3" font-size="9">فراوانبوونی بیلبیلە</text>
  <text x="700" y="390" fill="#fecdd3" font-size="9">زیادبوونی لێدانی دڵ</text>
  <text x="700" y="412" fill="#fecdd3" font-size="9">فراوانبوونی لوولەی ماسولکە</text>
  <text x="700" y="434" fill="#fecdd3" font-size="9">دەردانی ئەدریناڵ ↑</text>
  <text x="700" y="456" fill="#fecdd3" font-size="9">دەردراوی گەدە ↓</text>

  <text x="580" y="312" fill="#6ee7b7" font-size="10.2">پاراسمپاثاوی (ئاسایی)</text>
  <text x="580" y="368" fill="#a7f3d0" font-size="9">تەسکبوونەوەی بیلبیلە</text>
  <text x="580" y="390" fill="#a7f3d0" font-size="9">کەمبوونەوەی لێدانی دڵ</text>
  <text x="580" y="412" fill="#a7f3d0" font-size="9">کاریگەری کەم لەسەر لوولە</text>
  <text x="580" y="434" fill="#a7f3d0" font-size="9">وەستاندنی ئەدریناڵ</text>
  <text x="580" y="456" fill="#a7f3d0" font-size="9">دەردراوی گەدە ↑</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 252, y: 150,
        labelKu: "خانەی پێش گەیێنکە و دەمارە کۆتایی",
        labelEn: "Presynaptic Axon Terminal",
        desc: "کاتێک ئەرکی کار دەگاتە دەمارە کۆتاییەکان، هانی گەیێنکە چیکڵدانەکان دەدات بەرەو پەردەی پێش گەیێنکە بجووڵێن.",
        wizariNote: "دەمارە کۆئەندام بە دوو ڕێگە کاردەکات: کارەبایی لە ناو دەمارەخانەدا و کیمیایی لە نێوان دەمارەخانەکاندا!"
      },
      {
        num: 2, x: 192, y: 266,
        labelKu: "لکان و تەقینی گەیێنکە چیکڵدانەکان",
        labelEn: "Synaptic Vesicle Fusion",
        desc: "گەیێنکە چیکڵدانەکان کە دەمارە گوێزەرەوەکانیان تێدا کۆکراوەتەوە بە پەردەی خانەی پێش گەیێنکەوە دەلکێن و دەتەقن و گوێزەرەوەکان بەرەڵا دەکەن.",
        wizariNote: "وزاری ٢٠٢٤–٢٠٢٥ خ٢ (پ٢٠): چیکڵدانەکان بە پەردەی پێش گەیێنکە دەلکێن (نەک پاش گەیێنکە)!"
      },
      {
        num: 3, x: 252, y: 306,
        labelKu: "گەیێنکە قڵیش و دەمارە گوێزەرەوەکان",
        labelEn: "Synaptic Cleft & Neurotransmitters",
        desc: "بۆشاییە دابڕە بچووکەکەی نێوان دوو خانەکەیە (دوو خانەکە بەریەک ناکەون!)؛ دەمارە گوێزەرەوەکان بە خێرایی پێیدا بڵاودەبنەوە.",
        wizariNote: "وزاری ٢٠٢٣–٢٠٢٤ خ٢ (پ٢٠): گواستنەوە لە گەیێنکە دەماردا تەنها بە یەک ئاراستەیە (پێش گەیێنکە ← پاش گەیێنکە)!"
      },
      {
        num: 4, x: 171, y: 356,
        labelKu: "ئەرکی دوای گەیێنکەی کاریگەر (EPSP — Na⁺)",
        labelEn: "Excitatory Postsynaptic Potential (Na⁺)",
        desc: "بەستنەوەی دەمارە گوێزەرەوە بە وەرگرە پرۆتینەکانی پەردەی پاش گەیێنکە جۆگەکانی Na⁺ دەکاتەوە ← چوونەژوورەوەی Na⁺ ← پەیدابوونی ئەرکی کار.",
        wizariNote: "خانەی پاش گەیێنکە دەکرێت دەمارەخانەیەکی تر، یان ماسولکە خانە، یان ڕژێنە خانە بێت!"
      },
      {
        num: 5, x: 329, y: 356,
        labelKu: "ئەرکی دوای گەیێنکەی وەستێنەر (IPSP — ئایۆنی نێگەتیڤ)",
        labelEn: "Inhibitory Postsynaptic Potential",
        desc: "کردنەوەی جۆگەی ئایۆنە نێگەتیڤەکان وا دەکات ناوەوەی خانەی پاش گەیێنکە بە پلەیەکی گەورەتر نێگەتیڤ ببێت ← هیچ ئەرکی کارێک پەیدا نابێت.",
        wizariNote: "نموونەی کرداری: نێوانە دەمارە خانەی وەستێنەر لە پەرچەکرداری ئەژنۆدا ماسولکەی ناوەوەی ڕان دەوەستێنێت!"
      },
      {
        num: 6, x: 370, y: 282,
        labelKu: "لابردنی دەمارە گوێزەرەوە (دووبارە مژینەوە و ئەنزیم)",
        labelEn: "Reuptake & Enzymatic Breakdown",
        desc: "پاش ماوەیەکی کورت دەمارە گوێزەرەوەکان یان دووبارە دەمژرێنەوە لەلایەن خانەی پێش گەیێنکە یان بە ئەنزیم لە قڵیشەکەدا هەڵدەوەشێنرێن.",
        wizariNote: "ئەگەر لانەبرێن (وەک کاتی کۆکایین!) خانەی پاش گەیێنکە بەردەوام ئەرکی کار دروست دەکات!"
      },
      {
        num: 7, x: 578, y: 150,
        labelKu: "ناوەندە (CNS) و چێوە کۆئەندامی دەمار (PNS — شێوە ٤-٥)",
        labelEn: "CNS (Brain/Spinal Cord) & PNS (43 Pairs)",
        desc: "CNS = دەماخ و درکەپەتک (پرتەقاڵی)؛ PNS = ١٢ جووت کاسەدەمار + ٣١ جووت درکەدەمار (کۆی ٤٣ جووت) دابەش دەبێت بۆ هەستەبەش و جووڵەبەش.",
        wizariNote: "وزاری ٢٠٢٤–٢٠٢٥ خ١ (پ١٤): جووڵەبەشی PNS لووسە ماسولکەی لوولەکانی خوێنیش کۆنترۆڵ دەکات (خۆییە کۆئەندام)!"
      },
      {
        num: 8, x: 640, y: 386,
        labelKu: "بەشی سمپاثاوی vs پاراسمپاثاوی (خشتەی ٤-١)",
        labelEn: "Sympathetic vs Parasympathetic Divisions",
        desc: "سمپاثاوی لە باری ناکاودا بیلبیلە فراوان، دڵ خێرا، ئەدریناڵ چالاک و هەرس کەم دەکات؛ پاراسمپاثاوی لە باری ئاساییدا پێچەوانە کاردەکات.",
        wizariNote: "تەڵەی بەندی ٤ و ٥ (وزاری ٢٠٢٤–٢٠٢٥ خ١ پ٢٧): فراوانبوونی بیلبیلە لە تاریکی + چالاکی سمپاثاوی/کرۆکی ئەدریناڵ پێکەوە ڕوودەدات!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 4-7: Dedicated Human Ear, Organ of Corti & Balance Canals (Fig 4-10)
     ========================================================================== */
  {
    id: "diag-4-7",
    chapter: 4,
    figRef: "شێوە ٤-١٠",
    title: "پێکهاتەی وردی گوێی مرۆڤ، ئەندامی کۆڕتی و سێ کەوانە جۆگەکان",
    subtitle: "Outer, Middle & Inner Ear Cutaway, Cochlear Organ of Corti & CaCO₃ Balance Grains",
    priority: "P1",
    testedIn: "٢٠١٩ ب، ٢٠٢٢ خ٢ (١–٤)، ٢٠٢٣–٢٠٢٤ خ٢ (پ٢٢)، ٢٠٢٥–٢٠٢٦ خ٢ (پ٢١!)",
    examTip: "چوار تەڵەی زێڕینی شێوە ٤-١٠: ١) ڕیزبەندی سێ ئێسکەکە لە دەرەوە بۆ ناوەوە: چەکوش ← دەزگا ← ئاوزەنگ (پ٢١ی ٢٠٢٥–٢٠٢٦ خ٢!)؛ لە ناوەوە بۆ دەرەوە پێچەوانەیە! ٢) جۆگەی ئۆستاکی لە گوێی ناوەڕاستە، نەک ناوەوە، و لە ڕێبازی بیستندا نییە! ٣) ئەندامی کۆڕتی لەسەر پەردەی خوارەوەی جۆگەی ناوەڕاستی لوولپێچە! ٤) سێ کەوانە جۆگەکان دەنکۆڵەی کاربۆناتی کالسیۆمیان (CaCO₃) لەسەر مووە خانەکانە!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de47-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de47-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <linearGradient id="de47-skin" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#f5c6a5"/><stop offset="60%" stop-color="#d99166"/><stop offset="100%" stop-color="#9a5534"/>
  </linearGradient>
  <linearGradient id="de47-cochlea" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#c4b5fd"/><stop offset="55%" stop-color="#8b5cf6"/><stop offset="100%" stop-color="#4c1d95"/>
  </linearGradient>
  <linearGradient id="de47-bone" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#fef3c7"/><stop offset="100%" stop-color="#d4b483"/>
  </linearGradient>
  <marker id="de47-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#38bdf8"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de47-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- TOP MAIN PANEL: FULL-WIDTH OUTER → MIDDLE → INNER EAR CUTAWAY (شێوە ٤-١٠) -->
<g id="de47-ear-main">
  <rect x="18" y="50" width="764" height="296" rx="14" fill="url(#de47-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="18" y="50" width="764" height="4" rx="2" fill="#8b5cf6"/>

  <!-- Subtle 3-Region Divider Dashed Lines (Outer | Middle | Inner) -->
  <line x1="306" y1="84" x2="306" y2="334" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,4"/>
  <line x1="482" y1="84" x2="482" y2="334" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,4"/>

  <!-- 1. OUTER EAR: Pinna (پەڕەی گوێ) + Auditory Canal (بیستنە جۆگە) -->
  <path d="M98 112 C54 114 40 166 56 226 C64 256 76 286 102 288 C126 290 138 262 132 232 L298 228 L298 188 L134 184 C144 148 128 110 98 112 Z"
        fill="url(#de47-skin)" stroke="#fde68a" stroke-width="1.8"/>
  <!-- Inner ear canal hollow tunnel -->
  <path d="M112 192 L298 194 L298 222 L114 220 C100 216 98 196 112 192 Z" fill="#2a151c" stroke="#fda4af" stroke-width="1.3"/>
  <!-- Incoming Sound Waves -->
  <g fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round">
    <path d="M46 196 Q54 208 46 220"/><path d="M62 192 Q72 208 62 224"/><path d="M78 188 Q90 208 78 228"/>
  </g>
  <line x1="136" y1="208" x2="274" y2="208" stroke="#38bdf8" stroke-width="2.6" stroke-dasharray="5,3" marker-end="url(#de47-arr-c)"/>

  <!-- 2. TYMPANIC MEMBRANE (تەپڵە پەردە) -->
  <ellipse cx="304" cy="208" rx="8" ry="26" fill="#38bdf8" fill-opacity="0.72" stroke="#e0f2fe" stroke-width="2.2" transform="rotate(-12 304 208)"/>

  <!-- 3. MIDDLE EAR CAVITY + 3 OSSICLES (چەکوش ← دەزگا ← ئاوزەنگ) + EUSTACHIAN TUBE -->
  <path d="M312 154 C358 142 444 146 478 168 L478 268 C454 274 434 276 418 286 L364 334 L344 334 L394 272 C354 266 322 254 312 238 Z"
        fill="#24132b" stroke="#94a3b8" stroke-width="1.5"/>
  <!-- Malleus / Hammer (چەکوش) touching eardrum -->
  <path d="M308 206 L346 184 C354 178 364 182 362 194 L350 200 L312 214 Z" fill="url(#de47-bone)" stroke="#fde68a" stroke-width="1.4"/>
  <!-- Incus / Anvil (دەزگا) middle bone -->
  <path d="M360 184 C382 174 406 184 406 206 L396 224 L384 220 L388 204 L362 196 Z" fill="url(#de47-bone)" stroke="#fde68a" stroke-width="1.4"/>
  <!-- Stapes / Stirrup (ئاوزەنگ) pressing against Oval Window -->
  <path d="M402 214 L448 202 L474 200 L474 224 L448 222 L402 214 Z M424 214 L456 208 L456 218 Z"
        fill="url(#de47-bone)" stroke="#fde68a" stroke-width="1.4" fill-rule="evenodd"/>
  <!-- Eustachian Tube (جۆگەی ئۆستاکی -> pharynx, NOT in sound pathway!) -->
  <path d="M412 276 L354 334" stroke="#fb7185" stroke-width="10" stroke-linecap="round" opacity="0.72"/>

  <!-- 4. INNER EAR: OVAL WINDOW + 3 SEMICIRCULAR CANALS + COCHLEA + AUDITORY NERVE -->
  <!-- Oval Window (کونی هێلکەیی) -->
  <ellipse cx="480" cy="212" rx="7" ry="15" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.8"/>

  <!-- Vestibule & 3 Semicircular Canals (سێ کەوانە جۆگەکان — Balance!) -->
  <g fill="none" stroke="url(#de47-cochlea)" stroke-width="11" stroke-linecap="round">
    <path d="M510 176 C492 114 552 94 568 158"/>
    <path d="M528 176 C546 112 612 124 592 182"/>
    <path d="M514 186 C552 162 606 178 584 206"/>
  </g>
  <ellipse cx="536" cy="204" rx="34" ry="26" fill="url(#de47-cochlea)" stroke="#ddd6fe" stroke-width="1.6"/>

  <!-- Snail-Shell COCHLEA (لوولپێچ — Hearing!) -->
  <path d="M566 206 C618 188 672 224 662 274 C652 314 596 320 578 286 C566 260 584 232 612 238 C632 242 636 266 618 276 C606 280 598 268 606 258"
        fill="none" stroke="url(#de47-cochlea)" stroke-width="20" stroke-linecap="round"/>
  <path d="M566 206 C618 188 672 224 662 274 C652 314 596 320 578 286 C566 260 584 232 612 238 C632 242 636 266 618 276"
        fill="none" stroke="#e9d5ff" stroke-width="2" stroke-linecap="round" opacity="0.72"/>

  <!-- Auditory Nerve (بیستنە دەمار) exiting right to Brainstem -> Thalamus -> Temporal Lobe -->
  <path d="M640 212 L758 194 M658 242 L758 224 M596 172 L758 172" fill="none" stroke="#fde047" stroke-width="9" stroke-linecap="round"/>
  <path d="M660 208 L754 196" stroke="#b45309" stroke-width="2" stroke-dasharray="4,3"/>
</g>

<!-- BOTTOM LEFT INSET: COCHLEA CROSS-SECTION (3 Fluid Canals + Organ of Corti on LOWER membrane of middle canal!) -->
<g id="de47-corti">
  <rect x="18" y="360" width="414" height="140" rx="14" fill="url(#de47-panel)" stroke="#38bdf8" stroke-opacity="0.6" stroke-width="1.3"/>
  <!-- 3 Stacked Fluid Canals of Cochlea -->
  <rect x="34" y="394" width="170" height="24" rx="6" fill="#0e3a5c" stroke="#7dd3fc" stroke-width="1.2"/>
  <rect x="34" y="422" width="170" height="36" rx="6" fill="#1e2d5a" stroke="#c084fc" stroke-width="1.6"/>
  <rect x="34" y="462" width="170" height="24" rx="6" fill="#0e3a5c" stroke="#7dd3fc" stroke-width="1.2"/>
  <!-- Organ of Corti sitting on LOWER MEMBRANE of Middle Canal! -->
  <g fill="#fde047" stroke="#b45309" stroke-width="1">
    <rect x="74" y="442" width="12" height="14" rx="2"/><rect x="92" y="442" width="12" height="14" rx="2"/>
    <rect x="110" y="442" width="12" height="14" rx="2"/><rect x="128" y="442" width="12" height="14" rx="2"/>
  </g>
  <!-- Bending Hair Cells touching covering tectorial membrane -->
  <path d="M70 434 Q108 430 148 438" fill="none" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
  <g stroke="#fef08a" stroke-width="1.6">
    <line x1="80" y1="442" x2="82" y2="435"/><line x1="98" y1="442" x2="100" y2="434"/>
    <line x1="116" y1="442" x2="118" y2="435"/><line x1="134" y1="442" x2="136" y2="436"/>
  </g>
</g>

<!-- BOTTOM RIGHT INSET: SEMICIRCULAR CANALS HAIR CELLS + CaCO3 GRAINS (Balance!) -->
<g id="de47-balance">
  <rect x="446" y="360" width="336" height="140" rx="14" fill="url(#de47-panel)" stroke="#10b981" stroke-opacity="0.6" stroke-width="1.3"/>
  <!-- Hair Cell Row + Gel Layer + White/Gold CaCO3 Granules -->
  <rect x="466" y="454" width="116" height="28" rx="6" fill="#4c1d95" stroke="#c084fc" stroke-width="1.2"/>
  <g stroke="#fde047" stroke-width="2.2" stroke-linecap="round">
    <path d="M484 454 Q490 436 496 426"/><path d="M504 454 Q510 436 516 426"/>
    <path d="M524 454 Q530 436 536 426"/><path d="M544 454 Q550 436 556 426"/>
    <path d="M564 454 Q570 436 576 426"/>
  </g>
  <!-- CaCO3 Calcium Carbonate Granules resting on hair tips -->
  <g fill="#f8fafc" stroke="#38bdf8" stroke-width="1.2">
    <polygon points="484,418 494,414 498,424 486,426"/>
    <polygon points="508,414 522,412 524,424 510,424"/>
    <polygon points="534,416 546,412 550,422 536,424"/>
    <polygon points="558,418 572,416 574,426 560,426"/>
  </g>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="136" y="14" width="528" height="28" rx="14" fill="#0f172a" stroke="#8b5cf6" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#ede9fe" font-size="13">پێکهاتەی گوێ (شێوە ٤-١٠)، ئەندامی کۆڕتی و سێ کەوانە جۆگەکان (بیستن و هاوسەنگی)</text>

  <text x="168" y="74" fill="#fde68a" font-size="12">گوێی دەرەوە</text>
  <text x="394" y="74" fill="#7dd3fc" font-size="12">گوێی ناوەڕاست</text>
  <text x="632" y="74" fill="#d8b4fe" font-size="12">گوێی ناوەوە (پڕ لە شلە)</text>

  <text x="196" y="176" fill="#bae6fd" font-size="10">بیستنە جۆگە</text>
  <text x="278" y="256" fill="#7dd3fc" font-size="10">تەپڵە پەردە</text>
  <text x="386" y="138" fill="#fef3c7" font-size="10.2">چەکوش ← دەزگا ← ئاوزەنگ</text>
  <text x="328" y="324" fill="#fda4af" font-size="9.6">جۆگەی ئۆستاکی (لە ڕێبازی دەنگ نییە!)</text>
  <text x="556" y="100" fill="#e9d5ff" font-size="10">سێ کەوانە جۆگە (هاوسەنگی)</text>
  <text x="616" y="332" fill="#e9d5ff" font-size="10.5">لوولپێچ (بیستن)</text>
  <text x="724" y="156" fill="#fde047" font-size="10">بیستنە دەمار</text>
  <text x="716" y="256" fill="#cbd5e1" font-size="9">(قەد ← لانک ← لاجانگە پل)</text>

  <!-- Bottom Insets Labels -->
  <text x="225" y="382" fill="#7dd3fc" font-size="11">لوولپێچ (٣ جۆگەی پڕ لە شلە) و ئەندامی کۆڕتی</text>
  <text x="318" y="416" fill="#e2e8f0" font-size="9.6">ئەندامی کۆڕتی لەسەر</text>
  <text x="318" y="436" fill="#fde047" font-size="9.8">پەردەی خوارەوەی جۆگەی ناوەڕاست!</text>
  <text x="318" y="458" fill="#cbd5e1" font-size="9.2">مووە خانەکان دەچەمێنەوە ←</text>
  <text x="318" y="476" fill="#6ee7b7" font-size="9.2">دەمارە گوێزەرەوە دەردەدەن ← بیستنە دەمار</text>

  <text x="614" y="382" fill="#6ee7b7" font-size="11">پاراستنی هاوسەنگی (سێ کەوانە جۆگە)</text>
  <text x="684" y="418" fill="#f8fafc" font-size="9.8">دەنکۆڵەی کاربۆناتی کالسیۆم</text>
  <text x="684" y="438" fill="#fde047" font-size="9.6">(CaCO₃) لەسەر مووە خانەکان</text>
  <text x="684" y="460" fill="#cbd5e1" font-size="9.2">کاتی جووڵەی سەر (کێشی زەوی)</text>
  <text x="684" y="478" fill="#a7f3d0" font-size="9.2">مووە خانەکان دەچەمێنەوە ← دەماخ</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 96, y: 204,
        labelKu: "پەڕەی گوێ و بیستنە جۆگە (گوێی دەرەوە)",
        labelEn: "Pinna & Auditory Canal (Outer Ear)",
        desc: "پەڕەی گوێ شەپۆلە دەنگییەکان کۆدەکاتەوە و بە بیستنە جۆگەدا ئاراستەی تەپڵە پەردەیان دەکات.",
        wizariNote: "یەکەم ڕووداو لە ناسینەوەی دەنگدا = لەرینەوەی تەپڵە پەردەی گوێ!"
      },
      {
        num: 2, x: 304, y: 208,
        labelKu: "تەپڵە پەردە",
        labelEn: "Tympanic Membrane (Eardrum)",
        desc: "پەردەی سنووری نێوان گوێی دەرەوە و گوێی ناوەڕاستە؛ بە بەرکەوتنی شەپۆلە دەنگییەکان دەلەرێتەوە و چەکوش دەلەرێنێتەوە.",
        wizariNote: "جۆگەی ئۆستاکی پەستانی هەوا لە هەردوو لای تەپڵە پەردە هاوسەنگ دەکات (کاتی فڕۆکە)."
      },
      {
        num: 3, x: 382, y: 198,
        labelKu: "سێ ئێسکەکەی گوێی ناوەڕاست (چەکوش، دەزگا، ئاوزەنگ)",
        labelEn: "Middle Ear Ossicles (Malleus, Incus, Stapes)",
        desc: "لەرینەوەکانی تەپڵە پەردە گەورە دەکەن و بە ڕیزبەندی لە دەرەوە بۆ ناوەوە (چەکوش ← دەزگا ← ئاوزەنگ) دەیگوازنەوە بۆ کونی هێلکەیی.",
        wizariNote: "وزاری ٢٠٢٥–٢٠٢٦ خ٢ (پ٢١): لە دەرەوە بۆ ناوەوە = چەکوش، دەزگا، ئاوزەنگ؛ وزاری ٢٠١٩ ب: لە ناوەوە بۆ دەرەوە = ئاوزەنگ، دەزگا، چەکوش!"
      },
      {
        num: 4, x: 384, y: 304,
        labelKu: "جۆگەی ئۆستاکی (تەڵەی وزاری!)",
        labelEn: "Eustachian Tube (Middle Ear — Not in Sound Path!)",
        desc: "گوێی ناوەڕاست بە گەروو دەگەیەنێت بۆ هاوسەنگکردنی پەستانی هەوا لە هەردوو لای تەپڵە پەردە.",
        wizariNote: "دوو تەڵە لە وزاری (٢٠٢٢–٢٠٢٣ خ١ و ٢٠٢٣–٢٠٢٤ خ٢): جۆگەی ئۆستاکی بەشێک نییە لە گوێی ناوەوە و بەشێک نییە لە ڕێبازی دەنگ!"
      },
      {
        num: 5, x: 480, y: 212,
        labelKu: "کونی هێلکەیی",
        labelEn: "Oval Window",
        desc: "پەردەی جیاکەرەوەی نێوان گوێی ناوەڕاست و گوێی ناوەوەیە؛ ئاوزەنگ لەرینەوەکان دەگوازێتەوە بۆی تا شلەی ناو لوولپێچ بلەرێتەوە.",
        wizariNote: "پێش کونی هێلکەیی لەرینەوە لە هەوا/ئێسکدایە، پاش کونی هێلکەیی لەرینەوە لە شلەی گوێی ناوەوەدایە!"
      },
      {
        num: 6, x: 616, y: 266,
        labelKu: "لوولپێچ (ئەندامی بیستن)",
        labelEn: "Cochlea (3 Fluid-Filled Canals)",
        desc: "بۆڕییەکی لوولپێچی پڕ لە شلەیە (٣ جۆگە)؛ ئەندامی کۆڕتی و مووە خانەکان (میکانیکە وەرگر)ی بیستنی تێدایە.",
        wizariNote: "ڕێبازی بیستن بۆ دەماخ: بیستنە دەمار ← ناوەڕاستە دەماخ (قەدی دەماخ) ← لانک ← لاجانگە پلی مێشک!"
      },
      {
        num: 7, x: 548, y: 146,
        labelKu: "سێ کەوانە جۆگەکان (پاراستنی هاوسەنگی)",
        labelEn: "Semicircular Canals (Equilibrium)",
        desc: "پڕن لە شلە و ناوپۆشکراون بە مووە خانە (میکانیکە وەرگر) کە دەنکۆڵەی کاربۆناتی کالسیۆم (CaCO₃)یان لەسەرە بۆ هەستکردن بە جووڵەی سەر.",
        wizariNote: "وزاری ٢٠٢٢ خ٢: هەردوو لوولپێچ و کەوانە جۆگەکان میکانیکە وەرگر (مووە خانە) و شلەیان تێدایە! تێکچوونیان دەبێتە هۆی گێژبوون."
      },
      {
        num: 8, x: 112, y: 444,
        labelKu: "ئەندامی کۆڕتی (پەردەی خوارەوەی جۆگەی ناوەڕاست)",
        labelEn: "Organ of Corti & Hair Cells",
        desc: "لەسەر پەردەی خوارەوەی جۆگەی ناوەڕاستی لوولپێچ ڕاگیرکراوە؛ چەمانەوەی مووە خانەکان جۆگە ئایۆنییەکان دەکاتەوە و دەمارە گوێزەرەوە دەردەدەن.",
        wizariNote: "تەڵەی ورد: لەسەر پەردەی خوارەوەی جۆگەی ناوەڕاستە (نەک پەردەی سەرەوە) و مووە خانەکان دەمارە گوێزەرەوە دەردەدەن!"
      },
      {
        num: 9, x: 526, y: 422,
        labelKu: "دەنکۆڵەکانی کاربۆناتی کالسیۆم (CaCO₃)",
        labelEn: "Calcium Carbonate (CaCO₃) Otoliths",
        desc: "لەسەر مووە خانەکانی کەوانە جۆگەکانن؛ لە کاتی جووڵەی سەردا بە هۆی کێشی زەوییەوە پەستان دەخەنە سەر مووە خانەکان و ئاراستە دیاریدەکەن.",
        wizariNote: "خاڵی وردی دەقی کتێب: ناوی ماددە کیمیاییەکەی هاوسەنگی = کاربۆناتی کالسیۆم (CaCO₃)!"
      }
    ]
  }
,
  /* ==========================================================================
     DIAGRAM 4-8: Dedicated Human Eye Anatomy & Rods vs Cones (Fig 4-11)
     ========================================================================== */
  {
    id: "diag-4-8",
    chapter: 4,
    figRef: "شێوە ٤-١١",
    title: "پێکهاتەی وردی چاوی مرۆڤ، ڕێبازی ڕۆشنایی و خانەکانی تۆڕە (چیلکەیی و قوچەکی)",
    subtitle: "Human Eye Cutaway (Iris Trap!), Light Refraction & Deepest-Layer Photoreceptors",
    priority: "P1",
    testedIn: "٢٠١٩ خ١، ٢٠٢٠ ب، ٢٠٢١ خ٢ (خشتەی ٤ پرسیار)، ٢٠٢٣ خ١، ٢٠٢٤–٢٠٢٥ خ١ (پ٢٧)",
    examTip: "سێ تەڵەی گەورەی شێوە ٤-١١: ١) ڕێبازی ڕۆشنایی: کۆرنییە ← بیلبیلە ← هاوێنە ← تۆڕە — ڕەنگینە (Iris) لە ڕێبازی ڕۆشناییدا نییە (تەنها قەبارەی بیلبیلە کۆنترۆڵ دەکات)! ٢) ڕۆشنە وەرگرەکان لە قووڵترین چینی تۆڕەدان نەک ڕووی تۆڕە! ٣) بۆیەی ڕۆدۆپسین تەنها لە خانە چیلکەییەکاندا هەیە (قوچەکییەکان سێ جۆرن و ڕۆدۆپسینیان تێدا نییە؛ نەبوونیان = ڕەنگ کوێری)!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de48-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de48-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <radialGradient id="de48-vitreous" cx="55%" cy="50%" r="55%">
    <stop offset="0%" stop-color="#1e3a5f" stop-opacity="0.78"/>
    <stop offset="70%" stop-color="#0f2340" stop-opacity="0.92"/>
    <stop offset="100%" stop-color="#081326"/>
  </radialGradient>
  <linearGradient id="de48-lens" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.95"/>
    <stop offset="55%" stop-color="#7dd3fc" stop-opacity="0.72"/>
    <stop offset="100%" stop-color="#0284c7" stop-opacity="0.85"/>
  </linearGradient>
  <linearGradient id="de48-cornea" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.22"/>
    <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.75"/>
  </linearGradient>
  <marker id="de48-arr-y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#fde047"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de48-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- LEFT HERO PANEL: HORIZONTAL CUTAWAY OF THE HUMAN EYE (شێوە ٤-١١) -->
<g id="de48-eye-main">
  <rect x="18" y="50" width="474" height="450" rx="14" fill="url(#de48-panel)" stroke="#2c446b" stroke-width="1.2"/>
  <rect x="18" y="50" width="474" height="4" rx="2" fill="#38bdf8"/>

  <!-- Optic Nerve Stalk Exiting Posterior (Left side of eyeball) -->
  <path d="M46 270 L118 262 L118 310 L46 318 Z" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>
  <line x1="54" y1="286" x2="112" y2="282" stroke="#92400e" stroke-width="2" stroke-dasharray="5,3"/>
  <line x1="54" y1="300" x2="112" y2="296" stroke="#92400e" stroke-width="2" stroke-dasharray="5,3"/>

  <!-- 1. OUTER LAYER: SCLERA (ڕەقە — White Tough Coat) -->
  <circle cx="246" cy="272" r="144" fill="#e2e8f0" stroke="#f8fafc" stroke-width="3"/>
  <!-- 2. MIDDLE LAYER: CHOROID (کۆرۆید — Dark Vascular Coat) -->
  <circle cx="246" cy="272" r="133" fill="#7f1d1d" stroke="#f87171" stroke-width="2"/>
  <!-- 3. INNER LAYER: RETINA (تۆڕە — Golden Photoreceptor Layer) -->
  <circle cx="246" cy="272" r="124" fill="#eab308" stroke="#fef08a" stroke-width="2"/>
  <!-- Vitreous Fluid Chamber inside Retina -->
  <circle cx="246" cy="272" r="115" fill="url(#de48-vitreous)"/>

  <!-- Anterior Window Opening on Right Side of Eyeball (x=340..428) -->
  <!-- Clear Bulging CORNEA (کۆرنییە) -->
  <path d="M366 184 C424 202 428 342 366 360 L348 346 L348 198 Z" fill="url(#de48-cornea)" stroke="#bae6fd" stroke-width="3"/>
  <!-- Anterior Aqueous Chamber Fill -->
  <path d="M358 194 C408 212 412 332 358 350 L342 336 L342 208 Z" fill="#0c4a6e" fill-opacity="0.45"/>

  <!-- Colored IRIS Flaps (ڕەنگینە — Top & Bottom, leaving PUPIL opening in center!) -->
  <path d="M364 196 L354 244 L366 246 L378 202 Z" fill="#10b981" stroke="#a7f3d0" stroke-width="1.6"/>
  <path d="M364 348 L354 300 L366 298 L378 342 Z" fill="#10b981" stroke="#a7f3d0" stroke-width="1.6"/>
  <!-- Ciliary Muscles holding Lens -->
  <path d="M338 192 L348 218 M338 352 L348 326" stroke="#fda4af" stroke-width="5" stroke-linecap="round"/>

  <!-- Biconvex Crystalline LENS (هاوێنە) -->
  <ellipse cx="338" cy="272" rx="18" ry="52" fill="url(#de48-lens)" stroke="#f0f9ff" stroke-width="2"/>

  <!-- Converging Golden Light Rays: Cornea -> Pupil -> Lens -> Focused on Retina! -->
  <g fill="none" stroke="#fde047" stroke-width="2.2" stroke-dasharray="5,3">
    <path d="M466 244 L372 254 L338 254 L132 272" marker-end="url(#de48-arr-y)"/>
    <path d="M466 272 L134 272" marker-end="url(#de48-arr-y)"/>
    <path d="M466 300 L372 290 L338 290 L132 272" marker-end="url(#de48-arr-y)"/>
  </g>
  <!-- Focal Point Glow on Retina -->
  <circle cx="132" cy="272" r="8" fill="#fde047" fill-opacity="0.72" stroke="#fff" stroke-width="1.5"/>
</g>

<!-- RIGHT PANEL: ZOOMED RETINA LAYERS + RODS vs CONES COMPARISON -->
<g id="de48-retina-panel">
  <rect x="506" y="50" width="276" height="450" rx="14" fill="url(#de48-panel)" stroke="#eab308" stroke-opacity="0.6" stroke-width="1.3"/>
  <rect x="506" y="50" width="276" height="4" rx="2" fill="#eab308"/>

  <!-- Retina Micro-Architecture Box (Light enters from TOP -> reaches DEEPEST layer at bottom!) -->
  <rect x="520" y="84" width="248" height="206" rx="12" fill="#101d34" stroke="#facc15" stroke-opacity="0.55" stroke-width="1.3"/>
  <!-- Surface Nerve Cells (Top layer — Light passes through first!) -->
  <g fill="#38bdf8" stroke="#bae6fd" stroke-width="1.1">
    <circle cx="562" cy="128" r="11"/><circle cx="626" cy="128" r="11"/><circle cx="690" cy="128" r="11"/><circle cx="738" cy="128" r="11"/>
  </g>
  <g stroke="#7dd3fc" stroke-width="2">
    <line x1="562" y1="139" x2="562" y2="178"/><line x1="626" y1="139" x2="626" y2="178"/>
    <line x1="690" y1="139" x2="690" y2="178"/><line x1="738" y1="139" x2="738" y2="178"/>
  </g>
  <!-- Incoming Light Direction Arrow down to deepest layer -->
  <line x1="538" y1="98" x2="538" y2="218" stroke="#fde047" stroke-width="2.4" marker-end="url(#de48-arr-y)"/>

  <!-- DEEPEST LAYER OF RETINA: Rods (Cylindrical Silver-Blue) & 3 Cone Types (Red/Green/Blue Conical!) -->
  <rect x="528" y="182" width="232" height="72" rx="8" fill="#1e1b2e" stroke="#fde047" stroke-opacity="0.4"/>
  <!-- 3 Cylindrical RODS (خانە چیلکەییەکان — Rhodopsin) -->
  <g fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.3">
    <rect x="554" y="192" width="14" height="48" rx="6"/>
    <rect x="578" y="192" width="14" height="48" rx="6"/>
    <rect x="602" y="192" width="14" height="48" rx="6"/>
  </g>
  <!-- 3 Colored Conical CONES (خانە قوچەکییەکان — Red, Green, Blue pigments!) -->
  <polygon points="654,242 642,192 666,192" fill="#ef4444" stroke="#fecdd3" stroke-width="1.2"/>
  <polygon points="692,242 680,192 704,192" fill="#22c55e" stroke="#bbf7d0" stroke-width="1.2"/>
  <polygon points="730,242 718,192 742,192" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1.2"/>

  <!-- Bottom Comparison Cards: Rods vs Cones -->
  <rect x="520" y="304" width="248" height="86" rx="10" fill="#162133" stroke="#94a3b8" stroke-width="1.2"/>
  <rect x="520" y="402" width="248" height="84" rx="10" fill="#1e1429" stroke="#f472b6" stroke-width="1.2"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="136" y="14" width="528" height="28" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#e0f2fe" font-size="13">پێکهاتەی چاوی مرۆڤ (شێوە ٤-١١)، ڕێبازی ڕۆشنایی و خانەکانی تۆڕە</text>

  <text x="255" y="74" fill="#7dd3fc" font-size="12">شێوە ٤-١١: بڕگەی ئاسۆیی تۆپی چاو (٣ چین + ڕێبازی تیشک)</text>
  <text x="246" y="114" fill="#f8fafc" font-size="10.5">ڕەقە (دەرەوە) • کۆرۆید (ناوەڕاست) • تۆڕە (ناوەوە)</text>
  <text x="434" y="218" fill="#bae6fd" font-size="10.5">کۆرنییە</text>
  <text x="434" y="276" fill="#fde047" font-size="10">تیشک ← بیلبیلە</text>
  <text x="432" y="346" fill="#6ee7b7" font-size="10">ڕەنگینە</text>
  <text x="432" y="362" fill="#fda4af" font-size="8.8">(لە ڕێبازی تیشک نییە!)</text>
  <text x="338" y="428" fill="#7dd3fc" font-size="10.5">هاوێنەی دووڕوو قۆقز</text>
  <text x="86" y="342" fill="#fde047" font-size="10">بینینە دەمار</text>
  <text x="246" y="472" fill="#fde68a" font-size="10">ڕێباز: کۆرنییە ← بیلبیلە ← هاوێنە ← تۆڕە ← بینینە دەمار ← لانک ← پشتە پل</text>

  <text x="644" y="74" fill="#fde047" font-size="11.5">قووڵترین چینی تۆڕە: چیلکەیی vs قوچەکی</text>
  <text x="648" y="106" fill="#7dd3fc" font-size="9.5">ڕووی تۆڕە (دەمارەخانەکان)</text>
  <text x="648" y="274" fill="#fde047" font-size="9.8">قووڵترین چینی تۆڕە (شوێنی ڕۆشنە وەرگرەکان!)</text>

  <text x="644" y="326" fill="#e2e8f0" font-size="11">خانە چیلکەییەکان (Rods)</text>
  <text x="644" y="348" fill="#cbd5e1" font-size="9.4">تەنها بۆیەی ڕۆدۆپسین (Rhodopsin)یان تێدایە</text>
  <text x="644" y="368" fill="#94a3b8" font-size="9.2">ڕۆشنایی کز و تاریکی (بینینی بێ ڕەنگ)</text>

  <text x="644" y="424" fill="#f472b6" font-size="11">خانە قوچەکییەکان (Cones — ٣ جۆر)</text>
  <text x="644" y="446" fill="#e2e8f0" font-size="9.4">٣ بۆیەی جیاواز (ڕۆدۆپسینیان تێدا نییە!)</text>
  <text x="644" y="466" fill="#fda4af" font-size="9.2">ڕۆشنایی درەوشاوە، ڕەنگ و وێنەی ورد (کەمی = ڕەنگ کوێری)</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 398, y: 244,
        labelKu: "کۆرنییە",
        labelEn: "Cornea",
        desc: "چینێکی پارێزەری ڕوونی پێشەوەی چاوە؛ یەکەم پێکهاتەیە کە تیشکی ڕۆشنایی پێیدا دەچێتە ناو چاو.",
        wizariNote: "کۆرنییە سەرەتای ڕێبازی ڕۆشناییە (کۆرنییە ← بیلبیلە ← هاوێنە ← تۆڕە)!"
      },
      {
        num: 2, x: 364, y: 218,
        labelKu: "ڕەنگینە (تەڵەی وزاری!)",
        labelEn: "Iris (NOT in Light Pathway!)",
        desc: "بەشە ڕەنگدارەکەی دەوری بیلبیلەیە؛ ماسولکەکانی بە شێوەی خۆنەویست بیلبیلە فراوان (لە تاریکی/سمپاثاوی) یان تەسک (لە ڕۆشنایی بەهێز/پاراسمپاثاوی) دەکەن.",
        wizariNote: "تەڵەی زێڕین: تیشکی ڕۆشنایی بە ڕەنگینەدا تێپەڕ نابێت! تەنها بە دەرچەی بیلبیلەدا دەڕوات."
      },
      {
        num: 3, x: 366, y: 272,
        labelKu: "بیلبیلە",
        labelEn: "Pupil",
        desc: "دەرچەی نێوان ڕەنگینەیە کە بڕی ڕۆشنایی چووەناو چاو ڕێکدەخات (لە تاریکیدا فراوان و لە ڕۆشنایی بەهێزدا تەسک دەبێتەوە).",
        wizariNote: "وزاری ٢٠٢٤–٢٠٢٥ خ١ (پ٢٧): فراوانبوونی بیلبیلە بەهۆی ڕۆشنایی کەم + بەشی سمپاثاوی و کرۆکی ئەدریناڵەوە ڕوودەدات!"
      },
      {
        num: 4, x: 338, y: 304,
        labelKu: "هاوێنە و ماسولکەکانی هاوێنە",
        labelEn: "Crystalline Biconvex Lens",
        desc: "پێکهاتەیەکی کریستاڵیی دووڕوو قۆقزە؛ ماسولکە پەیوەستەکانی شێوەکەی دەگۆڕن تا تیشکی ڕۆشنایی بشکێتەوە و وێنەکە بە وردی بخاتە سەر تۆڕە.",
        wizariNote: "پێکەوە کۆرنییە و هاوێنە تیشک دەشکێننەوە بەرەو تۆڕەی چاو."
      },
      {
        num: 5, x: 246, y: 132,
        labelKu: "سێ چینەکەی دیواری چاو (ڕەقە، کۆرۆید، تۆڕە)",
        labelEn: "Three Wall Layers: Sclera, Choroid, Retina",
        desc: "لە دەرەوە بۆ ناوەوە: ڕەقە (سپی و پارێزەر) ← کۆرۆید (ناوەڕاست، خوێندار و تاریک) ← تۆڕە (ناوەوە، شوێنی ڕۆشنە وەرگرەکان).",
        wizariNote: "وزاری ٢٠٢١ خ٢: ناسینەوەی چینەکانی ڕەقە و کۆرۆید و تۆڕە لە خشتەی ژمارەداردا!"
      },
      {
        num: 6, x: 132, y: 272,
        labelKu: "تۆڕە (شوێنی وێنە و ڕۆشنە وەرگرەکان)",
        labelEn: "Retina",
        desc: "چینی ناوەوەی چاوە و سەر بە دەمارە شانەیە؛ ملیۆنان ڕۆشنە وەرگر (چیلکەیی و قوچەکی) لە قووڵترین چینیدا هەن.",
        wizariNote: "ئەگەر چاو مستی بەرکەوێت ئەستێرە دەبینێت! چونکە ڕاگەیاندنەکە دەچێتە پشتەپلی مێشک کە ناوەندی بینینە!"
      },
      {
        num: 7, x: 84, y: 290,
        labelKu: "بینینە دەمار (دەمارە خانەی هاتوو)",
        labelEn: "Optic Nerve (Afferent)",
        desc: "ملیۆنان تەوەرەی دەمارەخانەی هاتوون کە ئەرکی کار لە تۆڕەوە دەگوازنەوە بۆ ناوەڕاستە دەماخ ← لانک ← پشتەپلی توێکڵی مێشک.",
        wizariNote: "لە نەخۆشیی خۆییەبەرگری فرەڕەقبووندا، خانەکانی T پەلاماری مایلینی بینینە دەمار دەدەن و لەوانەیە کوێربوون پەیداببێت!"
      },
      {
        num: 8, x: 584, y: 216,
        labelKu: "خانە چیلکەییەکان (ڕۆدۆپسین — ڕۆشنایی کز)",
        labelEn: "Rod Cells (Rhodopsin, Dim Light)",
        desc: "دەکەونە قووڵترین چینی تۆڕە؛ یەک جۆر بۆیەیان هەیە بە ناوی ڕۆدۆپسین، وەڵامی ڕۆشنایی کز دەدەنەوە و ڕەنگ جیاناکەنەوە.",
        wizariNote: "خاڵی جیاکەرەوە: تەنها چیلکەییەکان ڕۆدۆپسینیان تێدایە و نابنە هۆی ڕەنگ کوێری!"
      },
      {
        num: 9, x: 692, y: 216,
        labelKu: "خانە قوچەکییەکان (٣ بۆیە — ڕەنگ و وێنەی ورد)",
        labelEn: "Cone Cells (3 Pigments, Color & Detail)",
        desc: "سێ جۆرن لە قووڵترین چینی تۆڕەدا؛ وەڵامی ڕۆشنایی درەوشاوە و ڕەنگەکان و وێنەی ورد دەدەنەوە؛ تێکچوون یان نەبوونی جۆرێکیان دەبێتە هۆی ڕەنگ کوێری.",
        wizariNote: "خاڵی هاوبەشی چیلکەیی و قوچەکی: هەردووکیان ڕۆشنە وەرگرن و دەکەونە قووڵترین چینی تۆڕە!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 4-9: Smell & Taste Pathways + Cutaneous Skin Receptors (Fig 4-12)
     ========================================================================== */
  {
    id: "diag-4-9",
    chapter: 4,
    figRef: "شێوە ٤-١٢ و وەرگرەکانی پێست",
    title: "ڕێبازی بۆنکردن و چەشتن (دوو کیمیکە هەستەکە) و هەستە وەرگرەکانی پێست",
    subtitle: "Olfactory (Bypasses Thalamus!) & Gustatory Pathways + Skin Receptors",
    priority: "P1",
    testedIn: "٢٠٢٠ خ١ و خ٣، ٢٠٢٢ خ١، ٢٠٢٤ ب (بۆنکردن ١–٤)، ٢٠٢٥–٢٠٢٦ خ١ (پ٢٢!)",
    examTip: "گەورەترین تەڵەی هەستەکان (وزاری ٢٠٢٥–٢٠٢٦ خ١ پ٢٢!): بۆنکردن تاکە هەستە کە بە لانک (Thalamus)دا تێپەڕ نابێت! بەڵکو ڕاستەوخۆ دەچێتە سەلکی بۆنکردن ← ئەمیکداڵا (لێوارە کۆئەندام) و ناوچەوانە پل! بەڵام چەشتن بە قەدی دەماخ و لانکدا دەچێتە دیوارە پل! هەروەها گۆچکەکانی چەشتن (Papillae) تەنها لەسەر زمانن (نەک بنمیچی دەم و گەروو)!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de49-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de49-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <linearGradient id="de49-brain" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#fda4af" stop-opacity="0.72"/>
    <stop offset="60%" stop-color="#be185d" stop-opacity="0.58"/>
    <stop offset="100%" stop-color="#4c0519" stop-opacity="0.78"/>
  </linearGradient>
  <marker id="de49-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#34d399"/>
  </marker>
  <marker id="de49-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#38bdf8"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de49-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- TOP-RIGHT (RTL First): TASTE PATHWAY (ڕێبازی چەشتن — Via Brainstem & THALAMUS -> Parietal Lobe!) -->
<g id="de49-taste">
  <rect x="410" y="50" width="372" height="296" rx="14" fill="url(#de49-panel)" stroke="#38bdf8" stroke-opacity="0.6" stroke-width="1.3"/>
  <rect x="410" y="50" width="372" height="4" rx="2" fill="#38bdf8"/>

  <!-- Sagittal Head Profile (Facing Right) -->
  <path d="M510 104 C584 82 678 106 694 176 L712 214 L694 224 L698 256 L686 276 C680 296 648 310 612 308 L596 336 L478 336 L486 272 C464 234 456 146 510 104 Z"
        fill="#1e293b" stroke="#64748b" stroke-width="1.6"/>
  <!-- Brain & Brainstem inside head -->
  <path d="M514 114 C578 96 654 120 658 178 C660 202 634 218 600 218 L576 232 L570 302 L542 302 L546 236 C508 232 480 200 486 158 C490 134 500 120 514 114 Z"
        fill="url(#de49-brain)" stroke="#fbcfe8" stroke-width="1.4"/>
  <!-- Parietal Lobe Taste Cortex Highlight (Top center) -->
  <ellipse cx="556" cy="128" rx="28" ry="14" fill="#38bdf8" fill-opacity="0.72" stroke="#e0f2fe" stroke-width="1.5"/>
  <!-- Thalamus (لانک) -->
  <ellipse cx="574" cy="186" rx="20" ry="12" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5"/>
  <!-- Brainstem Taste Center -->
  <circle cx="560" cy="256" r="11" fill="#f472b6" stroke="#fbcfe8" stroke-width="1.4"/>
  <!-- Tongue with Papillae & Taste Buds -->
  <path d="M604 268 Q646 254 682 268 Q666 286 614 286 Z" fill="#e11d48" stroke="#fda4af" stroke-width="1.4"/>
  <g fill="#fde047"><circle cx="628" cy="264" r="3"/><circle cx="646" cy="260" r="3"/><circle cx="664" cy="264" r="3"/></g>

  <!-- Glowing Dashed Taste Pathway: Tongue -> Brainstem -> THALAMUS -> Parietal Lobe! -->
  <path d="M648 264 Q608 272 568 258" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="5,3" marker-end="url(#de49-arr-c)"/>
  <path d="M560 244 L570 200" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="5,3" marker-end="url(#de49-arr-c)"/>
  <path d="M572 174 L560 144" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="5,3" marker-end="url(#de49-arr-c)"/>
</g>

<!-- TOP-LEFT: SMELL PATHWAY (ڕێبازی بۆنکردن — BYPASSES THALAMUS! -> Olfactory Bulb -> Amygdala + Frontal Lobe!) -->
<g id="de49-smell">
  <rect x="18" y="50" width="378" height="296" rx="14" fill="url(#de49-panel)" stroke="#10b981" stroke-opacity="0.7" stroke-width="1.4"/>
  <rect x="18" y="50" width="378" height="4" rx="2" fill="#10b981"/>

  <!-- Sagittal Head Profile (Facing Left) -->
  <path d="M294 104 C220 82 126 106 110 176 L92 214 L110 224 L106 256 L118 276 C124 296 156 310 192 308 L208 336 L326 336 L318 272 C340 234 348 146 294 104 Z"
        fill="#1e293b" stroke="#64748b" stroke-width="1.6"/>
  <!-- Brain Silhouette -->
  <path d="M290 114 C226 96 150 120 146 178 C144 202 170 218 204 218 L228 232 L234 302 L262 302 L258 236 C296 232 324 200 318 158 C314 134 304 120 290 114 Z"
        fill="url(#de49-brain)" stroke="#fbcfe8" stroke-width="1.4"/>

  <!-- Thalamus grayed-out with RED X (BYPASSED!!) -->
  <ellipse cx="232" cy="186" rx="19" ry="11" fill="#334155" stroke="#fb7185" stroke-width="1.6" stroke-dasharray="3,2"/>
  <path d="M225 180 L239 192 M239 180 L225 192" stroke="#f43f5e" stroke-width="2.6"/>

  <!-- Olfactory Epithelium (Roof of Nasal Cavity) -->
  <path d="M126 218 Q144 208 164 214" fill="none" stroke="#34d399" stroke-width="5" stroke-linecap="round"/>
  <!-- Olfactory Bulb (سەلکی بۆنکردن — Limbic) -->
  <ellipse cx="164" cy="196" rx="16" ry="8" fill="#10b981" stroke="#a7f3d0" stroke-width="1.6" transform="rotate(-14 164 196)"/>
  <!-- Amygdala (ئەمیکداڵا — Almond-shaped Limbic Structure!) -->
  <ellipse cx="212" cy="212" rx="11" ry="8" fill="#a855f7" stroke="#f3e8ff" stroke-width="1.5"/>
  <!-- Frontal Lobe Smell Cortex (ناوچەوانە پل!) -->
  <ellipse cx="184" cy="138" rx="26" ry="14" fill="#10b981" fill-opacity="0.72" stroke="#a7f3d0" stroke-width="1.5"/>

  <!-- Glowing Green Smell Pathways (Bypassing Thalamus completely!) -->
  <path d="M148 212 L158 202" fill="none" stroke="#34d399" stroke-width="3" marker-end="url(#de49-arr-g)"/>
  <path d="M174 190 Q176 168 182 154" fill="none" stroke="#34d399" stroke-width="3" stroke-dasharray="4,2" marker-end="url(#de49-arr-g)"/>
  <path d="M178 198 Q192 206 200 210" fill="none" stroke="#34d399" stroke-width="3" stroke-dasharray="4,2" marker-end="url(#de49-arr-g)"/>
</g>

<!-- BOTTOM WIDE PANEL: SKIN CUTANEOUS RECEPTORS (Mechano, Cold <20°C, Warm 30-45°C, Pain!) -->
<g id="de49-skin-panel">
  <rect x="18" y="360" width="764" height="140" rx="14" fill="url(#de49-panel)" stroke="#f59e0b" stroke-opacity="0.6" stroke-width="1.3"/>
  <!-- Epidermis & Dermis layers on Right -->
  <rect x="524" y="394" width="242" height="22" rx="4" fill="#d99166" stroke="#fde68a" stroke-width="1"/>
  <rect x="524" y="416" width="242" height="72" rx="6" fill="#7c2d3b" stroke="#fda4af" stroke-width="1"/>
  <!-- Hair shaft + follicle with mechanoreceptor nerve coil at base -->
  <path d="M582 372 L572 462" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/>
  <path d="M564 446 Q574 456 582 446 Q574 466 566 458" fill="none" stroke="#fde047" stroke-width="2.4"/>
  <!-- Pain free nerve endings at base of epidermis -->
  <path d="M636 472 L636 420 M636 432 L624 416 M636 432 L648 416" fill="none" stroke="#fb7185" stroke-width="2.4" stroke-linecap="round"/>
  <!-- Cold (<20°C) & Warm (30-45°C) Thermoreceptors -->
  <circle cx="690" cy="442" r="9" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.4"/>
  <circle cx="734" cy="446" r="9" fill="#f97316" stroke="#ffedd5" stroke-width="1.4"/>

  <!-- 3 Summary Info Boxes on Left half of skin strip -->
  <rect x="364" y="394" width="146" height="94" rx="10" fill="#101d34" stroke="#fde047" stroke-opacity="0.55"/>
  <rect x="202" y="394" width="150" height="94" rx="10" fill="#101d34" stroke="#38bdf8" stroke-opacity="0.55"/>
  <rect x="34" y="394" width="156" height="94" rx="10" fill="#101d34" stroke="#fb7185" stroke-opacity="0.55"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="132" y="14" width="536" height="28" rx="14" fill="#0f172a" stroke="#10b981" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#dcfce7" font-size="13">ڕێبازی بۆنکردن و چەشتن (شێوە ٤-١٢) و وەرگرەکانی پێست (بەرکەوتن، گەرمی، ئازار)</text>

  <text x="596" y="74" fill="#7dd3fc" font-size="12">ڕێبازی چەشتن (بە لانکدا تێپەڕ دەبێت!)</text>
  <text x="556" y="110" fill="#bae6fd" font-size="9.6">دیوارە پل (چەشتن)</text>
  <text x="614" y="182" fill="#fde047" font-size="9.5">لانک</text>
  <text x="514" y="264" fill="#fbcfe8" font-size="9.2">قەدی دەماخ</text>
  <text x="720" y="286" fill="#fda4af" font-size="9.4">چەژە گۆپکە (~10,000)</text>
  <text x="596" y="328" fill="#7dd3fc" font-size="9.5">زمان ← قەدی دەماخ ← لانک ← دیوارە پل</text>

  <text x="207" y="74" fill="#6ee7b7" font-size="12">ڕێبازی بۆنکردن (بێ لانک — تاکە هەست!)</text>
  <text x="184" y="116" fill="#a7f3d0" font-size="9.6">ناوچەوانە پل (بۆنکردن)</text>
  <text x="272" y="184" fill="#fda4af" font-size="9">بێ لانک!</text>
  <text x="260" y="220" fill="#e9d5ff" font-size="9.4">ئەمیکداڵا</text>
  <text x="86" y="184" fill="#6ee7b7" font-size="9.2">سەلکی بۆنکردن</text>
  <text x="207" y="328" fill="#6ee7b7" font-size="9.5">بنمیچی لووت ← سەلکی بۆنکردن ← ئەمیکداڵا + ناوچەوانە پل</text>

  <text x="400" y="382" fill="#fde68a" font-size="11.2">سێ جۆر وەرگرەکەی پێست (ڕێباز: پێست ← درکەپەتک ← قەدی دەماخ ← لانک ← دیوارە پل)</text>
  <text x="437" y="418" fill="#fde047" font-size="10.2">میکانیکە وەرگر</text>
  <text x="437" y="438" fill="#cbd5e1" font-size="9">بەرکەوتن، پەستان، توندکردن</text>
  <text x="437" y="456" fill="#e2e8f0" font-size="9">بنکی سەلکی موو • ڕوو و زمان</text>
  <text x="437" y="474" fill="#a7f3d0" font-size="8.8">و سەری پەنجەکان چڕە</text>

  <text x="277" y="418" fill="#7dd3fc" font-size="10.2">گەرمییە وەرگر</text>
  <text x="277" y="440" fill="#bae6fd" font-size="9.4">ساردە وەرگر: ژێر 20°C</text>
  <text x="277" y="460" fill="#fdba74" font-size="9.4">گەرمی وەرگر: 30°C تا 45°C</text>

  <text x="112" y="418" fill="#fda4af" font-size="10.2">ئازار وەرگر</text>
  <text x="112" y="438" fill="#cbd5e1" font-size="9">بنکی توێژ و هەموو ناو لەش</text>
  <text x="112" y="456" fill="#fecdd3" font-size="9">چڕ لە دەم و هەردوو دەست</text>
  <text x="112" y="474" fill="#fde68a" font-size="8.8">میکانیک، گەرمی، کارەبا، کیمیا</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 134, y: 218,
        labelKu: "ڕووکەشە چینی بۆنکردن (بنمیچی لووت)",
        labelEn: "Olfactory Epithelium",
        desc: "کیمیکە وەرگرەکانی بۆنکردن لە لینجە ڕووکەشە پەردەی بنمیچی لووتە کەلێندان و ماددە کیمیاییەکانی ناو هەوا دەناسنەوە.",
        wizariNote: "وزاری ٢٠٢٤ ب (بۆنکردن ١–٤): سەرەتای ڕێبازی بۆنکردن ڕووکەشە چینی بۆنکردنە."
      },
      {
        num: 2, x: 174, y: 198,
        labelKu: "سەلکی بۆنکردن و ئەمیکداڵا (لێوارە کۆئەندام)",
        labelEn: "Olfactory Bulb & Amygdala (Limbic System)",
        desc: "سەلکی بۆنکردن و ئەمیکداڵای شێوە ئالوویی هەردووکیان بەشێکن لە لێوارە کۆئەندام (سۆز و یادەوەری) و ڕاستەوخۆ ڕاگەیاندنی بۆن وەردەگرن.",
        wizariNote: "بۆیە بۆنێک دەستبەجێ یادەوەری و هەستێکی کۆن دەجووڵێنێت (چونکە بە لێوارە کۆئەندامەوە بەستراوە)!"
      },
      {
        num: 3, x: 184, y: 138,
        labelKu: "ناوچەوانە پل (هەستە توێکڵی بۆنکردن — بێ لانک!)",
        labelEn: "Frontal Lobe Smell Cortex (Bypasses Thalamus)",
        desc: "بۆنکردن تاکە هەستە کە بە لانکدا تێپەڕ نابێت؛ ڕاستەوخۆ لە سەلکی بۆنکردنەوە دەچێتە ناوچەوانە پل و ئەمیکداڵا!",
        wizariNote: "تەڵەی گەورەی وزاری ٢٠٢٥–٢٠٢٦ خ١ (پ٢٢): تاکە هەستە کە لانک تێپەڕدەکات (پێیدا ناڕوات) = بۆنکردن!"
      },
      {
        num: 4, x: 646, y: 266,
        labelKu: "چەژە گۆپکەکان (~10,000) و گۆچکەکان",
        labelEn: "Taste Buds (~10,000) & Papillae",
        desc: "کیمیکە وەرگرەکانی چەشتن لە چەژە گۆپکەکاندان (زمان، بنمیچی دەم، گەروو) و ماددە تواوەکانی ناو لیک دەناسنەوە.",
        wizariNote: "تەڵەی وزاری ٢٠٢٢ خ١: چەژە گۆپکە لە زمان و بنمیچی دەم و گەروو هەیە، بەڵام گۆچکەکان (Papillae) تەنها لەسەر زمانن!"
      },
      {
        num: 5, x: 574, y: 186,
        labelKu: "قەدی دەماخ و لانک لە ڕێبازی چەشتندا",
        labelEn: "Brainstem & Thalamus (Taste Relay)",
        desc: "بە پێچەوانەی بۆنکردنەوە، ڕاگەیاندنی چەشتن دەچێتە قەدی دەماخ ← پاشان لانک (ناوەندی چارەسەرکردن) ← پاشان دیوارە پل.",
        wizariNote: "ڕیزبەندیی ٥ هەنگاوەکەی چەشتن (وزاری ٢٠٢٠ خ١): چەژە گۆپکە ← چەشتنە دەمار ← قەدی دەماخ ← لانک ← دیوارە پل!"
      },
      {
        num: 6, x: 556, y: 128,
        labelKu: "دیوارە پل (ناوەندی چەشتن و هەستەکانی پێست)",
        labelEn: "Parietal Lobe (Taste & Touch)",
        desc: "ناوەندی لێکدانەوەی چەشتن و هەموو هەستەکانی پێست (بەرکەوتن، پەستان، گەرمی، ئازار)ە لە توێکڵی مێشکدا.",
        wizariNote: "پۆختەی ٤ پلەکە: ناوچەوانە=بۆن/دووان/جووڵە؛ دیوارە=چەشتن/پێست؛ لاجانگە=بیستن؛ پشتە=بینین!"
      },
      {
        num: 7, x: 574, y: 454,
        labelKu: "میکانیکە وەرگرەکانی پێست (بنکی سەلکی موو)",
        labelEn: "Cutaneous Mechanoreceptors",
        desc: "چەمانەوەی مووەکانی لەش میکانیکە وەرگرەکانی بنکی سەلکی موو وریادەکاتەوە؛ لەسەر ڕوو و زمان و سەری پەنجەکان چڕترن.",
        wizariNote: "ڕێبازی هەستەکانی پێست (وزاری ٢٠٢٠ خ٣): پێست ← درکەپەتک ← قەدی دەماخ ← لانک ← دیوارە پل."
      },
      {
        num: 8, x: 712, y: 444,
        labelKu: "گەرمییە وەرگرەکان (<20°C و 30–45°C) و ئازار وەرگر",
        labelEn: "Cold/Warm Thermoreceptors & Pain Receptors",
        desc: "ساردە وەرگر (< 20°C)، گەرمی وەرگر (30–45°C)، و ئازار وەرگر لە بنکی توێژ و ناوەوەی لەشدا (چڕ لە دەم و دەستەکان بۆ پاراستن).",
        wizariNote: "ئازار وەرگرەکان بە هەموو ٤ جۆری وزە وریادەبنەوە: میکانیکی، گەرمی، کارەبایی و کیمیایی!"
      }
    ]
  },

  /* ==========================================================================
     DIAGRAM 4-10: 4-Panel Cocaine Mechanism, Tolerance & FAS (Fig 4-14, 4-15)
     ========================================================================== */
  {
    id: "diag-4-10",
    chapter: 4,
    figRef: "شێوە ٤-١٤، ٤-١٥ و ٤-١٦",
    title: "چوار هەنگاوەکەی ئالوودەبوون بە کۆکایین (شێوە ٤-١٤) + کاریگەری کهول (FAS) و تووتن",
    subtitle: "4-Stage Cocaine Dopamine Synapse, Tolerance Curve, FAS & Tobacco Effects",
    priority: "P0",
    testedIn: "٢٠٢١ خ٢، ٢٠٢٣ خ٢، ٢٠٢٤–٢٠٢٥ خ١ (پ٢٥) و خ٢ (پ٢٥)، ٢٠٢٥–٢٠٢٦ خ٢ (پ٢٠ و پ٢٥!)",
    examTip: "پڕ-پرسیارترین بابەتی کەرتی ٤-٤! ١) کۆکایین کاردەکاتە سەر وەرگری دووبارە لە پەردەی پێش گەیێنکە ← دۆپامین کۆدەبێتەوە ← وەرگرە پرۆتینەکانی پاش گەیێنکە کەم دەبنەوە (بەرگەگرتن)! ٢) کاتێک بەرگەگرتن زیاد دەکات، ژەمی کارا لە ژەمی کوژەر نزیک دەبێتەوە! ٣) کهول وەستێنەرە و پلەی گەرمی لەش دادەبەزێنێت (BAC 0.30 بێهۆشی، 0.50 کوژەر؛ سکپڕی = FAS لە شێوە ٤-١٥)! ٤) نیکۆتین 60mg کوژەرە و وەک ئەسیتایل کۆلینە، بەڵام قەتران دەرمانی دەروونی نییە!",
    viewBox: "0 0 800 520",
    svgContent: `<defs>
  <linearGradient id="de410-plate" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0d1729"/>
    <stop offset="100%" stop-color="#13223b"/>
  </linearGradient>
  <linearGradient id="de410-panel" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#152540"/>
    <stop offset="100%" stop-color="#0e1a2e"/>
  </linearGradient>
  <linearGradient id="de410-pre" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.48"/>
    <stop offset="100%" stop-color="#0369a1" stop-opacity="0.72"/>
  </linearGradient>
  <linearGradient id="de410-post" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#7e22ce" stop-opacity="0.58"/>
    <stop offset="100%" stop-color="#3b0764" stop-opacity="0.78"/>
  </linearGradient>
  <marker id="de410-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
    <path d="M1 1.5 L9 5 L1 8.5 Z" fill="#34d399"/>
  </marker>
</defs>

<rect x="6" y="6" width="788" height="508" rx="16" fill="url(#de410-plate)" stroke="#294063" stroke-width="1.6"/>

<!-- TOP 2x2 GRID: FIG 4-14 FOUR COCAINE SYNAPSE PANELS (RTL: 1 Top-Right, 2 Top-Left, 3 Bottom-Right, 4 Bottom-Left) -->
<!-- PANEL 1 (Top-Right): Normal Dopamine Synapse -->
<g id="de410-p1">
  <rect x="408" y="50" width="374" height="162" rx="12" fill="url(#de410-panel)" stroke="#10b981" stroke-opacity="0.65" stroke-width="1.3"/>
  <!-- Presynaptic top lobe -->
  <path d="M476 74 L714 74 L714 114 Q595 124 476 114 Z" fill="url(#de410-pre)" stroke="#7dd3fc" stroke-width="1.4"/>
  <!-- 2 Open Reuptake Transporters (Green U-channels) on Presynaptic membrane -->
  <rect x="506" y="106" width="22" height="16" rx="4" fill="#10b981" stroke="#a7f3d0" stroke-width="1.2"/>
  <rect x="662" y="106" width="22" height="16" rx="4" fill="#10b981" stroke="#a7f3d0" stroke-width="1.2"/>
  <line x1="517" y1="138" x2="517" y2="96" stroke="#34d399" stroke-width="2" marker-end="url(#de410-arr-g)"/>
  <line x1="673" y1="138" x2="673" y2="96" stroke="#34d399" stroke-width="2" marker-end="url(#de410-arr-g)"/>
  <!-- Postsynaptic bottom membrane with 5 NORMAL receptors -->
  <path d="M476 164 Q595 154 714 164 L714 196 L476 196 Z" fill="url(#de410-post)" stroke="#c084fc" stroke-width="1.4"/>
  <g fill="#facc15" stroke="#fef08a" stroke-width="0.9">
    <rect x="500" y="150" width="16" height="14" rx="3"/><rect x="544" y="148" width="16" height="14" rx="3"/>
    <rect x="588" y="147" width="16" height="14" rx="3"/><rect x="632" y="148" width="16" height="14" rx="3"/>
    <rect x="676" y="150" width="16" height="14" rx="3"/>
  </g>
  <!-- Balanced Normal Dopamine Dots (Red) -->
  <g fill="#fb7185">
    <circle cx="552" cy="144" r="4"/><circle cx="596" cy="143" r="4"/><circle cx="640" cy="144" r="4"/>
    <circle cx="517" cy="132" r="4"/><circle cx="673" cy="132" r="4"/><circle cx="596" cy="128" r="4"/>
  </g>
</g>

<!-- PANEL 2 (Top-Left): Cocaine Blocks Reuptake -> Dopamine Flood! -->
<g id="de410-p2">
  <rect x="18" y="50" width="376" height="162" rx="12" fill="url(#de410-panel)" stroke="#f59e0b" stroke-opacity="0.7" stroke-width="1.4"/>
  <path d="M86 74 L326 74 L326 114 Q206 124 86 114 Z" fill="url(#de410-pre)" stroke="#7dd3fc" stroke-width="1.4"/>
  <!-- Reuptake Channels PLUGGED BY PURPLE COCAINE TRIANGLES! -->
  <rect x="116" y="106" width="22" height="16" rx="4" fill="#10b981" stroke="#a7f3d0" stroke-width="1.2"/>
  <rect x="272" y="106" width="22" height="16" rx="4" fill="#10b981" stroke="#a7f3d0" stroke-width="1.2"/>
  <polygon points="127,108 115,128 139,128" fill="#c084fc" stroke="#f5d0fe" stroke-width="1.3"/>
  <polygon points="283,108 271,128 295,128" fill="#c084fc" stroke="#f5d0fe" stroke-width="1.3"/>
  <!-- Postsynaptic with 5 Receptors ALL flooded by excess Dopamine! -->
  <path d="M86 164 Q206 154 326 164 L326 196 L86 196 Z" fill="url(#de410-post)" stroke="#fb7185" stroke-width="1.8"/>
  <g fill="#facc15" stroke="#fef08a" stroke-width="0.9">
    <rect x="110" y="150" width="16" height="14" rx="3"/><rect x="154" y="148" width="16" height="14" rx="3"/>
    <rect x="198" y="147" width="16" height="14" rx="3"/><rect x="242" y="148" width="16" height="14" rx="3"/>
    <rect x="286" y="150" width="16" height="14" rx="3"/>
  </g>
  <!-- Flood of Red Dopamine Molecules packed in cleft -->
  <g fill="#fb7185">
    <circle cx="118" cy="145" r="4"/><circle cx="162" cy="143" r="4"/><circle cx="206" cy="142" r="4"/><circle cx="250" cy="143" r="4"/><circle cx="294" cy="145" r="4"/>
    <circle cx="142" cy="134" r="4"/><circle cx="178" cy="130" r="4"/><circle cx="206" cy="128" r="4"/><circle cx="232" cy="132" r="4"/><circle cx="262" cy="135" r="4"/>
    <circle cx="154" cy="124" r="4"/><circle cx="192" cy="137" r="4"/><circle cx="222" cy="138" r="4"/><circle cx="248" cy="124" r="4"/>
  </g>
</g>

<!-- PANEL 3 (Bottom-Right): Overstimulation -> Postsynaptic Receptors DECREASE (5 -> 2 = Tolerance!) -->
<g id="de410-p3">
  <rect x="408" y="224" width="374" height="162" rx="12" fill="url(#de410-panel)" stroke="#fb7185" stroke-opacity="0.7" stroke-width="1.4"/>
  <path d="M476 248 L714 248 L714 288 Q595 298 476 288 Z" fill="url(#de410-pre)" stroke="#7dd3fc" stroke-width="1.4"/>
  <!-- Still Blocked by Cocaine -->
  <rect x="506" y="280" width="22" height="16" rx="4" fill="#10b981"/>
  <rect x="662" y="280" width="22" height="16" rx="4" fill="#10b981"/>
  <polygon points="517,282 505,302 529,302" fill="#c084fc" stroke="#f5d0fe" stroke-width="1.2"/>
  <polygon points="673,282 661,302 685,302" fill="#c084fc" stroke="#f5d0fe" stroke-width="1.2"/>
  <!-- Postsynaptic Membrane now has ONLY 2 RECEPTORS LEFT (Down-regulation!) -->
  <path d="M476 338 Q595 328 714 338 L714 370 L476 370 Z" fill="url(#de410-post)" stroke="#c084fc" stroke-width="1.4"/>
  <!-- Only 2 yellow receptors + 3 faded dashed ghosts showing loss -->
  <g fill="#facc15" stroke="#fef08a" stroke-width="1">
    <rect x="544" y="322" width="16" height="14" rx="3"/>
    <rect x="632" y="322" width="16" height="14" rx="3"/>
  </g>
  <g fill="none" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="2,2" opacity="0.55">
    <rect x="500" y="324" width="16" height="14" rx="3"/><rect x="588" y="321" width="16" height="14" rx="3"/><rect x="676" y="324" width="16" height="14" rx="3"/>
  </g>
  <g fill="#fb7185">
    <circle cx="552" cy="317" r="4"/><circle cx="640" cy="317" r="4"/><circle cx="586" cy="306" r="4"/><circle cx="614" cy="308" r="4"/>
    <circle cx="534" cy="308" r="4"/><circle cx="660" cy="312" r="4"/>
  </g>
</g>

<!-- PANEL 4 (Bottom-Left): Cocaine Removed -> Understimulation & Withdrawal! -->
<g id="de410-p4">
  <rect x="18" y="224" width="376" height="162" rx="12" fill="url(#de410-panel)" stroke="#38bdf8" stroke-opacity="0.6" stroke-width="1.3"/>
  <path d="M86 248 L326 248 L326 288 Q206 298 86 288 Z" fill="url(#de410-pre)" stroke="#7dd3fc" stroke-width="1.4"/>
  <!-- Reuptake Open Again (Cocaine gone) -->
  <rect x="116" y="280" width="22" height="16" rx="4" fill="#10b981" stroke="#a7f3d0" stroke-width="1.2"/>
  <rect x="272" y="280" width="22" height="16" rx="4" fill="#10b981" stroke="#a7f3d0" stroke-width="1.2"/>
  <line x1="127" y1="312" x2="127" y2="270" stroke="#34d399" stroke-width="2" marker-end="url(#de410-arr-g)"/>
  <line x1="283" y1="312" x2="283" y2="270" stroke="#34d399" stroke-width="2" marker-end="url(#de410-arr-g)"/>
  <!-- Postsynaptic STILL has only 2 Receptors -> Weak signal -> Craving & Withdrawal! -->
  <path d="M86 338 Q206 328 326 338 L326 370 L86 370 Z" fill="#1e1b2e" stroke="#64748b" stroke-width="1.4"/>
  <g fill="#facc15" stroke="#fef08a" stroke-width="1">
    <rect x="154" y="322" width="16" height="14" rx="3"/>
    <rect x="242" y="322" width="16" height="14" rx="3"/>
  </g>
  <g fill="#fb7185" opacity="0.78">
    <circle cx="162" cy="316" r="3.8"/><circle cx="127" cy="306" r="3.8"/><circle cx="283" cy="306" r="3.8"/>
  </g>
</g>

<!-- BOTTOM CLINICAL REFERENCE STRIP: Tolerance -> Lethal Dose + Alcohol/FAS (4-15) + Tobacco (4-16) -->
<g id="de410-clinical">
  <rect x="18" y="398" width="764" height="102" rx="14" fill="#101d34" stroke="#2c446b" stroke-width="1.2"/>
  <!-- Right Box: Tolerance Gauge (Effective Dose approaching Lethal Dose!) -->
  <rect x="536" y="410" width="234" height="78" rx="10" fill="#1b1428" stroke="#c084fc" stroke-opacity="0.65"/>
  <!-- Gradient danger bar -->
  <rect x="554" y="454" width="198" height="12" rx="6" fill="#334155"/>
  <rect x="554" y="454" width="162" height="12" rx="6" fill="#e11d48"/>
  <line x1="716" y1="448" x2="716" y2="472" stroke="#fde047" stroke-width="2.5"/>

  <!-- Center Box: Alcohol (Depressant) & Fetal Alcohol Syndrome (شێوە ٤-١٥ — 25-26 X2 Q25!) -->
  <rect x="272" y="410" width="252" height="78" rx="10" fill="#23121b" stroke="#fb7185" stroke-opacity="0.7"/>
  <!-- Left Box: Tobacco (Nicotine 60mg Lethal vs Tar paralyzing Cilia -> Emphysema) -->
  <rect x="30" y="410" width="230" height="78" rx="10" fill="#1c1b12" stroke="#f59e0b" stroke-opacity="0.65"/>
</g>

<!-- Static Labels -->
<g class="svg-static-labels" font-family="'Noto Sans Arabic', sans-serif" font-weight="700" text-anchor="middle">
  <rect x="116" y="14" width="568" height="28" rx="14" fill="#0f172a" stroke="#c084fc" stroke-opacity="0.55"/>
  <text x="400" y="33" fill="#f3e8ff" font-size="13">چوار هەنگاوەکەی ئالوودەبوون بە کۆکایین (شێوە ٤-١٤) + کهول (FAS — ٤-١٥) و تووتن</text>

  <text x="595" y="68" fill="#6ee7b7" font-size="10.8">١. گەیێنکەی ئاسایی (دۆپامین دووبارە دەمژرێتەوە)</text>
  <text x="595" y="184" fill="#e9d5ff" font-size="9.4">وەرگرە پرۆتینی ئاسایی (٥ وەرگر) • چالاکی ئاسایی</text>

  <text x="206" y="68" fill="#fde047" font-size="10.8">٢. بوونی کۆکایین (وەرگری دووبارە دادەخات!)</text>
  <text x="206" y="184" fill="#fecdd3" font-size="9.4">کۆبوونەوەی دۆپامین لە قڵیش ← زێدە وریابوون!</text>

  <text x="595" y="242" fill="#fda4af" font-size="10.8">٣. بەرگەگرتن (کەمبوونەوەی وەرگرەکانی پاش گەیێنکە!)</text>
  <text x="595" y="358" fill="#fecdd3" font-size="9.4">خانەی پاش گەیێنکە وەرگرەکانی کەمدەکاتەوە (لە ٥ بۆ ٢)</text>

  <text x="206" y="242" fill="#7dd3fc" font-size="10.8">٤. لابردنی کۆکایین (دابڕان و کەمبوونی وریابوون!)</text>
  <text x="206" y="358" fill="#cbd5e1" font-size="9.4">دووبارە مژینەوە ئاسایی دەبێت بەڵام وەرگرەکان کەمن ← دابڕان</text>

  <!-- Clinical Strip Labels -->
  <text x="653" y="430" fill="#e9d5ff" font-size="10.2">بەرگەگرتن ← نزیکبوونەوە لە ژەمی کوژەر!</text>
  <text x="653" y="446" fill="#cbd5e1" font-size="8.8">ژەمی کارا بەردەوام زیاد دەکات تا ژەمی کوژەر</text>
  <text x="653" y="480" fill="#fde047" font-size="8.8">دەرمانی کاریگەری دەروونی = گۆڕانی CNS</text>

  <text x="398" y="428" fill="#fda4af" font-size="10.2">کهول (وەستێنەر) و کهولە دیاردەی کۆرپەلەیی (FAS)</text>
  <text x="398" y="448" fill="#e2e8f0" font-size="9">پلەی گەرمی دادەبەزێنێت • BAC 0.30 بێهۆشی / 0.50 کوژەر</text>
  <text x="398" y="468" fill="#fecdd3" font-size="9">شێوە ٤-١٥ (٢٠٢٥–٢٠٢٦ خ٢): ناتەواوی جەستە، بیر و ڕەفتاری کۆرپەلە!</text>

  <text x="145" y="428" fill="#fde047" font-size="10.2">تووتن: نیکۆتین vs قەتران (شێوە ٤-١٦)</text>
  <text x="145" y="448" fill="#e2e8f0" font-size="9">نیکۆتین: وریاکەرەوە (وەک ئەسیتایل کۆلین) • 60mg کوژەر</text>
  <text x="145" y="468" fill="#cbd5e1" font-size="9">قەتران: دەرمانی دەروونی نییە • کوڵکە ئیفلیج دەکات ← Emphysema</text>
</g>`,
    hotspots: [
      {
        num: 1, x: 595, y: 140,
        labelKu: "قۆناغی ١: گەیێنکەی دۆپامینی ئاسایی",
        labelEn: "Stage 1: Normal Dopamine Reuptake",
        desc: "دۆپامین (دەمارە گوێزەرەوە) دەردەدرێتە گەیێنکە قڵیش، بە وەرگرەکانی پاش گەیێنکە دەبەسترێت، پاشان لە ڕێی وەرگری دووبارەی پێش گەیێنکەوە دووبارە دەمژرێتەوە.",
        wizariNote: "ئاگاداربە: دۆپامین و ئەسیتایل کۆلین دەمارە گوێزەرەوەن نەک دەرمان!"
      },
      {
        num: 2, x: 127, y: 120,
        labelKu: "قۆناغی ٢: گەردی کۆکایین وەرگری دووبارە دادەخات",
        labelEn: "Stage 2: Cocaine Blocks Presynaptic Reuptake",
        desc: "کۆکایین (وریاکەرەوەیە لە ڕووەکی کۆکاوە) دەبەسترێت بە وەرگرەکانی دووبارە لە پەردەی خانەی پێش گەیێنکە و دووبارە مژینەوەی دۆپامین دەوەستێنێت.",
        wizariNote: "وزاری ٢٠٢٤–٢٠٢٥ خ١ و خ٢ (پ٢٥): کۆکایین ڕاستەوخۆ کاردەکاتە سەر وەرگری دووبارەی پەردەی پێش گەیێنکە!"
      },
      {
        num: 3, x: 206, y: 140,
        labelKu: "کۆبوونەوەی دۆپامین و زێدە وریابوون",
        labelEn: "Dopamine Buildup & Overstimulation",
        desc: "بەهۆی وەستانی دووبارە مژینەوە، دۆپامین لە گەیێنکە قڵیشدا کۆدەبێتەوە و خانەی پاش گەیێنکە بە توندی زێدە وریادەکرێتەوە.",
        wizariNote: "کۆکایین، نیکۆتین و ئەمڤیتامین هەرسێکیان لە کۆمەڵەی وریاکەرەوەکانن (خشتەی ٤-٢)!"
      },
      {
        num: 4, x: 595, y: 326,
        labelKu: "قۆناغی ٣: کەمبوونەوەی وەرگرە پرۆتینەکان (بەرگەگرتن)",
        labelEn: "Stage 3: Postsynaptic Receptor Down-Regulation",
        desc: "وەک وەڵامدانەوەیەک بۆ زێدە وریابوونی دۆپامین، خانەی پاش گەیێنکە ژمارەی وەرگرە پرۆتینەکانی سەر پەردەکەی کەمدەکاتەوە ← بەرگەگرتن پەیدادەبێت!",
        wizariNote: "وزاری ٢٠٢٥–٢٠٢٦ خ٢ (پ٢٠): لە بەرگەگرتندا وەرگرەکانی پەردەی پاش گەیێنکە کەمدەبنەوە بۆیە بڕی زیاتری دەرمان دەوێت!"
      },
      {
        num: 5, x: 206, y: 326,
        labelKu: "قۆناغی ٤: لابردنی کۆکایین و نیشانەکانی دابڕان",
        labelEn: "Stage 4: Cocaine Removed (Understimulation & Withdrawal)",
        desc: "پاش لابردنی کۆکایین دووبارە مژینەوەی دۆپامین ئاسایی دەبێتەوە، بەڵام چونکە وەرگرەکانی پاش گەیێنکە کەمبوونەتەوە وریابوونەوەکەی لاواز دەبێت و دابڕان ڕوودەدات.",
        wizariNote: "دابڕان لە کهول و ئازارلابەر هەڕەشە لە ژیان دەکات و پێویستی بە نەخۆشخانەیە!"
      },
      {
        num: 6, x: 653, y: 454,
        labelKu: "بەرگەگرتن، ژەمی کارا و ژەمی کوژەر",
        labelEn: "Tolerance: Effective Dose Approaching Lethal Dose",
        desc: "هەرچەند بەرگەگرتن زیاد بکات، کەسی ئالوودەبوو پێویستی بە ژەمی کارای زیاتر دەبێت تا زۆر لە ژەمی کوژەر نزیک دەبێتەوە و مەترسی مردن دروست دەکات.",
        wizariNote: "پێداچوونەوەی کەرتی ٤-٤ پ٨: ئەمە هۆکاری مەترسیداری بەرگەگرتنی بەرزە!"
      },
      {
        num: 7, x: 398, y: 450,
        labelKu: "کهول و کهولە دیاردەی کۆرپەلەیی (FAS — شێوە ٤-١٥)",
        labelEn: "Alcohol (Depressant) & Fetal Alcohol Syndrome",
        desc: "کهول وەستێنەرە، پلەی گەرمی لەش دادەبەزێنێت (خوێن دەباتە پێست)، BAC 0.30 بێهۆشی و 0.50 کوژەرە؛ لە سکپڕیدا دەبێتە هۆی FAS (ناتەواوی جەستە، بیر و ڕەفتار).",
        wizariNote: "وێنەی شێوە ٤-١٥ ڕاستەوخۆ لە وزاری ٢٠٢٥–٢٠٢٦ خ٢ (پ٢٥) هاتووەتەوە بۆ ناسینەوەی کهولە دیاردەی کۆرپەلەیی (FAS)!"
      },
      {
        num: 8, x: 145, y: 450,
        labelKu: "نیکۆتین و قەتران و هەڵئاوسانی سییەکان (Emphysema)",
        labelEn: "Nicotine (60mg Lethal) vs Tar (Emphysema)",
        desc: "نیکۆتین وریاکەرەوەیە وەک ئەسیتایل کۆلینە (60 mg کوژەرە)؛ قەتران دەرمانی دەروونی نییە بەڵام کوڵکەکان ئیفلیج دەکات و هەڵئاوسانی سی (تەقینی سیکڵدانۆچکە) پەیدادەکات.",
        wizariNote: "ئافرەتی دووگیانی جگەرەکێش: دوو ئەوەندە لەبارچوون، کەمکێشی منداڵ، و دوو ئەوەندە مردنی زووی کۆرپە!"
      }
    ]
  }
);
