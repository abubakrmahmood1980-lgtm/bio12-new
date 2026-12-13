/* =====================================================================
   Bio12 Master Platform — 8 Master Chapter Infographics (Ch 1–8 ONLY)
   Visual high-yield one-page revision posters & cheat-sheets
   ===================================================================== */

window.BIO12 = window.BIO12 || { chapters: {}, diagrams: [], motionLabs: [], infographics: [] };

window.BIO12.infographics = [
  {
    id: 'info-1',
    chapter: 1,
    color: '#10b981',
    icon: '🦴',
    title: 'ئینفۆگرافیکی بەندی ١: پەیکەرە کۆئەندام و ماسولکە کۆئەندام',
    subtitle: 'پوختەی بینراوی ٤ شانە، ٥ کەلێن، ٢٠٦ ئێسک، جومگەکان و ٣ جۆری ماسولکە',
    render: () => `
      <div class="infographic-sheet">
        <div class="info-banner" style="background:linear-gradient(135deg,rgba(16,185,129,.22),rgba(6,182,212,.14));border:1px solid rgba(16,185,129,.4)">
          <div><h3 style="margin:0;font-size:1.3rem">🦴 نەخشەی گشتیی بەندی ١ (١٢–١٤ نمرە لە وزاری)</h3><small style="color:var(--text-muted)">کۆتایی هەفتەی سێیەم = تەنیشتەهاویەک • ٢٠٦ ئێسک (&lt; ٢٠٪ کێشی لەش) • ٣ جۆر ماسولکە</small></div>
          <button class="btn btn-sm no-print" onclick="window.print()">🖨️ چاپکردن / PDF</button>
        </div>

        <div class="grid-4" style="margin-bottom:16px">
          <div class="concept-card" style="border-top:3px solid #10b981"><h4>١. بەستەرەشانە (Matrix)</h4><p style="font-size:.82rem"><strong>ڕەقی کریستاڵی:</strong> ئێسک (کالیسیۆم)<br/><strong>نیمچەڕەقی ڕیشاڵی:</strong> کڕکڕاگە، ژێ، چەوری<br/><strong>شل:</strong> خوێن (پلازما)</p></div>
          <div class="concept-card" style="border-top:3px solid #06b6d4"><h4>٢. ڕووکەشە شانە</h4><p style="font-size:.82rem">ناوپۆش و دەرپۆش: لوولەکانی خوێن (تاک چینی تەخت)، بۆڕی هەوا (کوڵکدار + لینجەدەردەر)، چینی سەرەوەی پێست (تەخت و مردوو)</p></div>
          <div class="concept-card" style="border-top:3px solid #f59e0b"><h4>٣. ماسولکە شانە</h4><p style="font-size:.82rem"><strong>پەیکەرە:</strong> خۆویست، هێڵدار، فرەناووک، جووتی هاودژ<br/><strong>دڵە:</strong> خۆنەویست، هێڵدار، تاك ناووک<br/><strong>لووسە:</strong> خۆنەویست، بێ هێڵ، تاك ناووک</p></div>
          <div class="concept-card" style="border-top:3px solid #8b5cf6"><h4>٤. پێنج لەشەکەلێن</h4><p style="font-size:.82rem">١. کەللە (دەماخ) • ٢. دڕکە (دڕکەپەتک)<br/>٣. سنگە (دڵ، سی، سورێنچک، بۆڕی هەوا)<br/>⬅️ <em>ناوپەنچک</em> (لە هیچ کەلێنێک نییە!)<br/>٤. سکە (هەرس) • ٥. حەوزە (زاوزێ + دەرهاویشتن)</p></div>
        </div>

        <div class="grid-2">
          <div class="card" style="margin:0">
            <h4 class="card-title">🦴 دابەشبوونی ٢٠٦ ئێسکەکە (تەوەرە vs پەلە)</h4>
            <div class="table-wrap"><table class="data-table">
              <thead><tr><th>تەوەرە پەیکەر (Axial)</th><th>پەلە پەیکەر (Appendicular)</th></tr></thead>
              <tbody>
                <tr><td>کەللەی سەر (جومگەی نەبزێو، بێ قۆناغی کڕکڕاگە!)</td><td>چەڵەمە + دەفەی شان (پشتێنەی شان)</td></tr>
                <tr><td>بڕبڕەی پشت (تەوەرەیی لە مل + جووڵە سنووردار)</td><td>پەلەکانی سەرەوە (بازوو، کەوەرە، زەند، دەست)</td></tr>
                <tr><td>ئێسکی کۆڵە (Sternum) + پەراسووەکان (مۆخی سوور)</td><td>حەوز + پەلەکانی خوارەوە (ڕان، کڵاوە، قامیشە، تەلەزمە)</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="card" style="margin:0">
            <h4 class="card-title">⚙️ هەر ٥ جۆرەکەی جومگەی بزێو + پێکهاتەی ئێسک</h4>
            <ul class="concept-points">
              <li><strong>گۆیی و قاپیی:</strong> شان و حەوز (فراوانترین جووڵە)</li>
              <li><strong>ڕێزەیی:</strong> ئەژنۆ و ئانیشک (چەمانەوە و ڕاستبوونەوە)</li>
              <li><strong>تەوەرەیی:</strong> نێوان ٢ بڕبڕەی سەرەوەی مل (سووڕانەوەی سەر)</li>
              <li><strong>خلیسک:</strong> مەچەک و پاژنە (خلیسکانی ئێسکە بچووکەکان)</li>
              <li><strong>زینی:</strong> بنکەی پەنجەگەورەی دەست</li>
              <li><strong>⚠️ تەڵەی ئێسکی درێژ:</strong> مۆخی زەرد لە کەلێنی قەدە (نەک لە جۆگەی هاڤەرس!)؛ مۆخی سوور لە ئێسکی ئیسفەنجیدایە.</li>
            </ul>
          </div>
        </div>
      </div>`
  },
  {
    id: 'info-2',
    chapter: 2,
    color: '#ef4444',
    icon: '🫀',
    title: 'ئینفۆگرافیکی بەندی ٢: سوڕان، خوێن و هەناسە',
    subtitle: 'پوختەی سووڕی دڵ (0.8s)، خشتەی تۆپەڵبوونی ABO/Rh، پێکهاتەکانی خوێن و گواستنەوەی O₂/CO₂',
    render: () => `
      <div class="infographic-sheet">
        <div class="info-banner" style="background:linear-gradient(135deg,rgba(239,68,68,.22),rgba(245,158,11,.14));border:1px solid rgba(239,68,68,.4)">
          <div><h3 style="margin:0;font-size:1.3rem">🫀 نەخشەی گشتیی بەندی ٢ (١٢–١٦ نمرە لە وزاری)</h3><small style="color:var(--text-muted)">٤–٥ لیتر خوێن • ٥٥٪ پلازما / ٤٥٪ خانە • ٣٠٠ ملیۆن سیکڵدانۆچکە (٧٠ م² = ٤٠× پێست)</small></div>
          <button class="btn btn-sm no-print" onclick="window.print()">🖨️ چاپکردن / PDF</button>
        </div>

        <div class="grid-3" style="margin-bottom:16px">
          <div class="concept-card" style="border-top:3px solid #ef4444">
            <h4>⏱️ سووڕی دڵ (0.8 چرکە / ~70 لێدان)</h4>
            <p style="font-size:.83rem"><strong>P (0.1s):</strong> گرێی SA ← گرژبوونی گوێچکەڵەکان<br/><strong>QRS (0.3s):</strong> گرێی AV ← گرژبوونی سکۆڵەکان + داخرانی دوو/سێ پەڕەیی («ڵەب»)<br/><strong>T (0.4s):</strong> خاوبوونەوە + داخرانی کەوانەیی («دەب») — <u>درێژترین قۆناغ!</u></p>
          </div>
          <div class="concept-card" style="border-top:3px solid #3b82f6">
            <h4>🩸 خانەکانی خوێن (مۆخی سوور)</h4>
            <p style="font-size:.83rem"><strong>خڕۆکەی سوور:</strong> 4 ملیۆن/mm³، بێ ناووک، 120 ڕۆژ، هیمۆگلۆبین (4 ئاسن = 4 O₂)<br/><strong>خڕۆکەی سپی:</strong> کەمتر، بەناووک، دەتوانن لە دیواری موولوولە تێپەڕن<br/><strong>پەڕەی خوێن:</strong> 500,000/mm³، بێ ناووک، 7–12 ڕۆژ، فایبرین دروست دەکەن</p>
          </div>
          <div class="concept-card" style="border-top:3px solid #10b981">
            <h4>🌬️ گواستنەوەی گازەکان (O₂ و CO₂)</h4>
            <p style="font-size:.83rem"><strong>ئۆکسجین (O₂):</strong> 95–98% بە هیمۆگلۆبین (HbO₈) + 2–5% لە پلازما<br/><strong>دوانۆکسیدی کاربۆن (CO₂):</strong> <strong>70%</strong> وەک ئایۆنی بیکاربۆنات (HCO₃⁻) + <strong>23%</strong> بە هیمۆگلۆبین + <strong>7%</strong> تواوە لە پلازما.<br/><em>لە سییەکاندا:</em> H₂CO₃ ← CO₂ + H₂O</p>
          </div>
        </div>

        <div class="card" style="margin:0">
          <h4 class="card-title">🩸 خشتەی زێڕینی گواستنەوەی خوێن (ABO و Rh)</h4>
          <div class="table-wrap"><table class="data-table">
            <thead><tr><th>کۆمەڵە</th><th>دژەپەیداکەر (سەر خڕۆکەی سوور)</th><th>دژەتەن (لە پلازمادا)</th><th>دەیداتە</th><th>وەردەگرێت لە</th></tr></thead>
            <tbody>
              <tr><td><strong>A</strong></td><td>A</td><td>دژە-B</td><td>A, AB</td><td>A, O</td></tr>
              <tr><td><strong>B</strong></td><td>B</td><td>دژە-A</td><td>B, AB</td><td>B, O</td></tr>
              <tr><td><strong>AB</strong></td><td>A و B</td><td>نییە!</td><td>AB تەنها</td><td>هەمووان (AB+ وەرگری گشتی)</td></tr>
              <tr><td><strong>O</strong></td><td>نییە!</td><td>دژە-A و دژە-B</td><td>هەمووان (O- بەخشەری گشتی)</td><td>O تەنها</td></tr>
            </tbody>
          </table></div>
        </div>
      </div>`
  },
  {
    id: 'info-3',
    chapter: 3,
    color: '#8b5cf6',
    icon: '🛡️',
    title: 'ئینفۆگرافیکی بەندی ٣: بەرگرییە کۆئەندام و نەخۆشی ئایدز',
    subtitle: '٣ هێڵی بەرگری، ٤ بنەمای کوخ، خانەیی vs دەردانی، خۆییەبەرگری و ٣ قۆناغی HIV',
    render: () => `
      <div class="infographic-sheet">
        <div class="info-banner" style="background:linear-gradient(135deg,rgba(139,92,246,.22),rgba(236,72,153,.14));border:1px solid rgba(139,92,246,.4)">
          <div><h3 style="margin:0;font-size:1.3rem">🛡️ نەخشەی گشتیی بەندی ٣ (١٢ نمرە لە وزاری)</h3><small style="color:var(--text-muted)">کۆمەڵێک هێڵی بەرگری (گشتی + تایبەت) • مۆخی ئێسک ڕۆژانە بلیۆنان لیمفەخانە دروست دەکات • ئایدز &lt; 200 خانەی T یارمەتیدەر</small></div>
          <button class="btn btn-sm no-print" onclick="window.print()">🖨️ چاپکردن / PDF</button>
        </div>
        <div class="grid-3" style="margin-bottom:16px">
          <div class="concept-card" style="border-top:3px solid #38bdf8"><h4>هێڵی ١ (بەرگری گشتی — ڕێگر)</h4><p style="font-size:.83rem">پێست (چەوری، ئارەق، ترش)، لینجەپەردەکان + کوڵکەکانی هەناسە، ترشی گەدە، ئەنزیمی لایسۆزیم (فرمێسک و لیک — ڕژێنی جۆگەدار!).</p></div>
          <div class="concept-card" style="border-top:3px solid #f59e0b"><h4>هێڵی ٢ (بەرگری گشتی — ناوەکی)</h4><p style="font-size:.83rem"><strong>هەوکردن:</strong> هیستامین ← فراوانبوونی موولوولە. <strong>گەرمی (تا):</strong> پڕۆستاگلاندین و کیمیکەماددە.<br/><strong>خانەکان:</strong> هاوتا و هەڵلوشێنەری گەورە (قووتدان)؛ کوژەرە خانەی سروشتی (هێرش بۆ خانەی تووشبوو!).<br/><strong>پڕۆتین:</strong> تەواوکار + ئینتەرفیرۆن (دژی ڤایرۆس).</p></div>
          <div class="concept-card" style="border-top:3px solid #a855f7"><h4>هێڵی ٣ (بەرگری تایبەت — لیمفەخانە)</h4><p style="font-size:.83rem"><strong>مۆخی ئێسک:</strong> دروستکردنی B و T + پێگەیشتنی B.<br/><strong>ثایمۆس:</strong> تەنها پێگەیشتنی T.<br/><strong>خانەیی:</strong> T ژەهراوی.<br/><strong>دەردانی:</strong> B ← پلازمە خانە (دژەتەن) + بیرخەرەوە.</p></div>
        </div>
        <div class="grid-2">
          <div class="card" style="margin:0"><h4 class="card-title">🔬 ٤ بنەمای بەدەستهاتەکانی کوخ</h4><p style="font-size:.85rem"><strong>١.</strong> بەراوردی گیانەوەری تووشبوو و ساغ • <strong>٢.</strong> جیاکردنەوە و <u>پەرەپێدان لە تاقیگە</u> • <strong>٣.</strong> کوتانی گیانەوەری ساغ ← تووشبوون • <strong>٤.</strong> دووبارە جیاکردنەوە و <u>پەرەپێدان لە تاقیگە</u> (وزاری ٢٠٢٤–٢٠٢٥: پەرەپێدان لە تاقیگە لە بنەمای ٢ و ٤ دایە!).</p></div>
          <div class="card" style="margin:0"><h4 class="card-title">⚠️ ناتەواوییەکانی بەرگری (خشتەی 3-2)</h4><p style="font-size:.85rem"><strong>خۆییەبەرگری:</strong> شەکرەی جۆری ١ (پەنکریاس)، فرە ڕەقبوون (دەمارە کۆئەندام، گەنجان)، هەوکردنی جومگەی ڕۆماتیدی، بەقاوغبوون (پێست)، گورگەسوورە.<br/><strong>هەستیاری:</strong> هیستامین؛ <strong>ئەسثما:</strong> گرژبوونی لووسەماسولکەی بۆڕیچکە + ئاوسان + لینجەماددە.</p></div>
        </div>
      </div>`
  },
  {
    id: 'info-4',
    chapter: 4,
    color: '#f59e0b',
    icon: '🧠',
    title: 'ئینفۆگرافیکی بەندی ٤: دەمارە کۆئەندام، هەستە ئەندام و دەرمان',
    subtitle: 'قورسترین بەندی کۆرسی یەکەم (١٤–١٦ نمرە) — دەماخ، ٥ وەرگر، چاو و گوێ و ٦ کۆمەڵەی دەرمان',
    render: () => `
      <div class="infographic-sheet">
        <div class="info-banner" style="background:linear-gradient(135deg,rgba(245,158,11,.22),rgba(239,68,68,.12));border:1px solid rgba(245,158,11,.4)">
          <div><h3 style="margin:0;font-size:1.3rem">🧠 نەخشەی گشتیی بەندی ٤ (١٤–١٦ نمرە — #٢ قورسترین بەند)</h3><small style="color:var(--text-muted)">حەسانەوە -70mV • کار +40mV • پەمپی 3 Na⁺ دەرەوە : 2 K⁺ ناوەوە • ٤ پلەکەی مێشک + ٣ بەشی قەدی دەماخ</small></div>
          <button class="btn btn-sm no-print" onclick="window.print()">🖨️ چاپکردن / PDF</button>
        </div>
        <div class="grid-3" style="margin-bottom:16px">
          <div class="concept-card" style="border-top:3px solid #f59e0b"><h4>🧠 چوار پلەکەی توێکڵی مێشک</h4><p style="font-size:.83rem"><strong>نێوچەوانە پل:</strong> دووان، بیرکردنەوە، جووڵەی خۆویست<br/><strong>دیوارە پل:</strong> بەرکەوتن، چەشتن، خوێندنەوە<br/><strong>لاجانگە پل:</strong> بیستن، بۆنکردن<br/><strong>پشتە پل:</strong> بینین</p></div>
          <div class="concept-card" style="border-top:3px solid #38bdf8"><h4>🏛️ قەدی دەماخ و نێوانە دەماخ</h4><p style="font-size:.83rem"><strong>لانک (Thalamus):</strong> ئاراستەکردنی زۆربەی هەستە ڕاگەیاندنەکان (جگە لە بۆن!)<br/><strong>ژێرلانک:</strong> هاوسەنگی ناوەکی، پلەی گەرمی، برسێتی<br/><strong>ناوەڕاستە دەماخ + پرد + لاکێشە مۆخ:</strong> لاکێشە مۆخ کۆنتڕۆڵی لێدانی دڵ و هەناسةدان و هاوسەنگی ناوەکی دەکات!<br/><strong>مێشکۆڵە:</strong> هاوسەنگی و ڕێکخستنی جووڵە (ڕووی لۆچدار، خوارەوەی پشتەوە)</p></div>
          <div class="concept-card" style="border-top:3px solid #ec4899"><h4>👁️👂 هەستە ئەندامەکان (٥ وەرگر)</h4><p style="font-size:.83rem"><strong>گوێ (دەرەوە→ناوەوە):</strong> چەکوش ← دەزگا ← ئاوزەنگ • کونی هێلکەیی ← لوولپێچ ← ئەندامی کۆرتی (مووەخانە) • کەوانە جۆگەکان (هاوسەنگی + کاربۆناتی کالیسیۆم!)<br/><strong>چاو:</strong> چیلکەیی (ڕۆدۆپسین، ڕووناکی کەم) vs قووچەکی (ڕەنگ و وردەکاری، ڕووناکی درەوشاوە)<br/><strong>ئازار:</strong> میکانیکی + کیمیایی + گەرمی (هەموویان!)</p></div>
        </div>
        <div class="card" style="margin:0"><h4 class="card-title">⚖️ خۆکارە دەمارە کۆئەندام (سمپاثاوی vs پاراسمپاثاوی) + دەرمانەکان</h4>
          <p style="font-size:.86rem"><strong>سمپاثاوی (شەڕ و هەڵاتن):</strong> فراوانکردنی بیلبیلە، خێراکردنی لێدانی دڵ، هاندانی ئەدریناڵ، کەمکردنەوەی هەرس • <strong>پاراسمپاثاوی (پشوو و هەرس):</strong> تەسککردنەوەی بیلبیلە، هێواشکردنی دڵ، هاندانی هەرس. <br/><strong>دەرمانەکان:</strong> کۆکایین (ڕێگری دووبارە مژینەوەی دۆپامین ← کەمبوونەوەی وەرگر)، تووتن (نیکۆتین = ئالوودەبوون؛ قەتران = ئیفلیجکردنی کوڵکەکان)، کهول (وەستێنەری CNS ← کهولەدیاردەی کۆرپەلەیی FAS).</p>
        </div>
      </div>`
  },
  {
    id: 'info-5',
    chapter: 5,
    color: '#ec4899',
    icon: '⚗️',
    title: 'ئینفۆگرافیکی بەندی ٥: دیواری گشتیی هۆرمۆن و کوێرە ڕژێنەکان',
    subtitle: 'تەواوی کوێرە ڕژێنەکان، هۆرمۆنە هاودژەکان، شوێنی دەردان، خانەی ئامانج و نەخۆشییەکان (٨–١٠ نمرە)',
    render: () => `
      <div class="infographic-sheet">
        <div class="info-banner" style="background:linear-gradient(135deg,rgba(236,72,153,.22),rgba(139,92,246,.14));border:1px solid rgba(236,72,153,.4)">
          <div><h3 style="margin:0;font-size:1.3rem">⚗️ نەخشەی گشتیی بەندی ٥ (٤ پرسیاری جێگیر = ٨ نمرە)</h3><small style="color:var(--text-muted)">بەرزترین کارایی کۆکردنەوەی نمرە بەرامبەر ژمارەی لاپەڕە (تەنها ١٥ لاپەڕەی کتێب!)</small></div>
          <button class="btn btn-sm no-print" onclick="window.print()">🖨️ چاپکردن / PDF</button>
        </div>
        <div class="table-wrap"><table class="data-table">
          <thead><tr><th>ڕژێن / ئەندام</th><th>هۆرمۆنەکان</th><th>جۆری کار</th><th>فرمان و تەڵەی وزاری</th></tr></thead>
          <tbody>
            <tr><td><strong>پلی پێشەوەی ژێرمێشکە</strong></td><td>GH، TSH، ACTH، FSH، LH، پڕۆلاکتین</td><td>پپتیدی (cAMP)</td><td>کۆنتڕۆڵی ثایرۆید، توێکڵی ئەدریناڵ، تومخە ڕژێن دەکات (نەک پەنکریاس و کاژیی و ثایمۆس!)</td></tr>
            <tr><td><strong>پلی دواوەی ژێرمێشکە</strong></td><td>ئۆکسیتۆسین، ADH (دژەمیزتن)</td><td>دەردانی ژێرلانک!</td><td>لە ژێرلانک دروست دەبن و تەنها لە پلی دواوە کۆدەکرێنەوە و دەردەدرێن!</td></tr>
            <tr><td><strong>ثایرۆیدە ڕژێن</strong></td><td>ثایرۆکسین (T4)، T3، کالسيتۆنین</td><td>T3/T4 لە چەوری دەتوێنەوە!</td><td>T3/T4: ئۆکساندنی گلوکۆز • کالسيتۆنین: Ca²⁺ لە خوێنەوە بۆ ئێسک (دژە PTH)</td></tr>
            <tr><td><strong>پاراثایرۆید (٤ ڕژێن)</strong></td><td>پاراثایرۆید هۆرمۆن (PTH)</td><td>پپتیدی</td><td>Ca²⁺ لە ئێسکەوە بۆ خوێن هاندەدات (هاودژی کالسيتۆنین)</td></tr>
            <tr><td><strong>ئەدریناڵ (توێکڵ vs کرۆک)</strong></td><td>توێکڵ: کۆرتیزۆڵ، ئەڵدۆستیرۆن • کرۆک: ئەدریناڵین (ئێپینیفرین)</td><td>توێکڵ=ستیرۆید / کرۆک=ئەمینی</td><td>ئەدریناڵین دەردەدرێت لە فشاری دەروونی <u>و کەمی خەستی گلوکۆز</u> (وزاری ٢٠٢٤–٢٠٢٥ خ٢ پ٢٧!)</td></tr>
            <tr><td><strong>پەنکریاس (تێکەڵ!)</strong></td><td>ئەنسۆلین vs گلوکاگۆن (دوورگەکانی لانگەرهانز)</td><td>پپتیدی</td><td>تاکە ڕژێنە لە لیستدا هەردوو خانەی جۆگەدار و کوێرەخانەی هەیە! ئەنسۆلین گلوکۆز نزم دەکات، گلوکاگۆن بەرزی دەکات.</td></tr>
            <tr><td><strong>ئەندامەکانی تر</strong></td><td>کاژیی (میلاتۆنین)، ثایمۆس (ثایمۆسین)، گەدە (گاسترین)، دوانزەگرێ (سیکریتین)</td><td>پپتیدی/ئەمینی</td><td>🎯 <strong>گاسترین:</strong> خانەی دەردان و خانەی ئامانجی هەردووکیان لە گەدەدان! (وزاری ٢٠٢٤–٢٠٢٥ خ٢ پ٢٨)</td></tr>
          </tbody>
        </table></div>
      </div>`
  },
  {
    id: 'info-6',
    chapter: 6,
    color: '#06b6d4',
    icon: '🧬',
    title: 'ئینفۆگرافیکی بەندی ٦: کۆئەندامی زاوزێ و سکپڕی',
    subtitle: 'ڕێبازی تۆوەخانە، سووڕی ٢٨ ڕۆژە، پیتێن تا چەقین، ٤ پەردە، وێڵاش و ٣ سێیەکی سکپڕی',
    render: () => `
      <div class="infographic-sheet">
        <div class="info-banner" style="background:linear-gradient(135deg,rgba(6,182,212,.22),rgba(16,185,129,.14));border:1px solid rgba(6,182,212,.4)">
          <div><h3 style="margin:0;font-size:1.3rem">🧬 نەخشەی گشتیی بەندی ٦ (١٢ نمرە لە وزاری)</h3><small style="color:var(--text-muted)">گون 34–35°C • 300–400 ملیۆن تۆو • هێلکە 75,000× گەورەترە • ٣ سێیەکی سکپڕی</small></div>
          <button class="btn btn-sm no-print" onclick="window.print()">🖨️ چاپکردن / PDF</button>
        </div>
        <div class="grid-3" style="margin-bottom:14px">
          <div class="concept-card" style="border-top:3px solid #06b6d4"><h4>♂️ ڕێبازی تۆوەخانە + ٣ ڕژێنی یاریدەدەر</h4><p style="font-size:.83rem"><strong>ڕێباز:</strong> تۆوەبۆڕیچکە (دروستبوون) ← ئاڵۆزە (پێگەیشتن و توانای جووڵە) ← لوولەی گوێزەرەوە (٢ دانە) ← میزەڕۆ.<br/><strong>لە ڕێبازدا نین! (وزاری ٢٥–٢٦ خ١ پ٣٤):</strong> تۆواوەچیکڵدانە (شەکر/وزە)، پرۆستات (هاوتاکردنی ترشەڵۆکی مێیە)، کۆپەر (هاوتاکردنی ترشی میز لە میزەڕۆ).</p></div>
          <div class="concept-card" style="border-top:3px solid #ec4899"><h4>♀️ جۆگەی فالوپ vs منداڵدان</h4><p style="font-size:.83rem"><strong>لە جۆگەی فالوپ:</strong> پیتێن، دابەشبوونی دووەمی کەمەدابەشبوون، زایگۆت، شەقبوون، مۆریۆلا.<br/><strong>لە هێلکەدان:</strong> جەمسەرە تەنی یەکەم! (تەڵەی وزاری ٢٠٢٤–٢٠٢٥ خ٢ پ٣٢!)<br/><strong>لە منداڵدان:</strong> چەقینی بلاستۆچیکڵدانە و گەشەی کۆرپەلە.</p></div>
          <div class="concept-card" style="border-top:3px solid #10b981"><h4>🤰 ٤ پەردەی کۆرپەلە و وێڵاش</h4><p style="font-size:.83rem"><strong>کۆریۆن:</strong> دەرەوەترین پەردەیە دەوری هەموویان دەدات + وێڵاش + HCG.<br/><strong>سەراو (Amnion):</strong> شلەی پارێزەر.<br/><strong>توورەکەی زەردێنە:</strong> یەکەم خڕۆکە سوورەکان (سێیەکی ١).<br/><strong>ناوکەپەتک:</strong> <u>٢ ناوکەخوێنبەر</u> (CO₂) + <u>١ ناوکەخوێنهێنەر</u> (O₂)!</p></div>
        </div>
        <div class="card" style="margin:0"><h4 class="card-title">📅 قۆناغەکانی ٣ سێیەکی سکپڕی (وزاری زۆر دووبارە!)</h4>
          <p style="font-size:.86rem"><strong>سێیەکی ١ (مانگی ١–٣):</strong> ٣ چینە خانە، ٤ پەردە، لێدانی دڵ (هەفتەی ٤)، دەست و قاچ و پەنجە و چاو و گوێ و گۆپکەی ددان (١٢ هەفتە)، بەڵام <u>دایک هەست بە جووڵەی ناکات</u>!<br/><strong>سێیەکی ٢ (مانگی ٤–٦):</strong> دایک هەست بە جووڵە دەکات، لێدانی دڵ بە سەماعە دەبیسترێت، برژانگ و برۆ و نینۆک و گەندەموو.<br/><strong>سێیەکی ٣ (مانگی ٧–٩):</strong> گەشەی خێرای کێش، کۆرپەلە وەڵامی دەنگی بەرز دەداتەوە؛ لە <u>مانگی هەشتەمدا</u> ئێسکەکان ڕەق دەبن، گەندەموو ون دەبێت و چەوری گەشە دەکات!</p>
        </div>
      </div>`
  },
  {
    id: 'info-7',
    chapter: 7,
    color: '#22c55e',
    icon: '🌱',
    title: 'ئینفۆگرافیکی بەندی ٧: بنەماکانی بۆماوەزانی و کلیلە بیرکارییەکان',
    subtitle: '٧ سیفەتەکەی پۆڵکە (+١٤٠٪ بەرزبوونەوە لە وزاری دوای تەرکی بەندی ٩ و ١٠!)',
    render: () => `
      <div class="infographic-sheet">
        <div class="info-banner" style="background:linear-gradient(135deg,rgba(34,197,94,.22),rgba(16,185,129,.14));border:1px solid rgba(34,197,94,.4)">
          <div><h3 style="margin:0;font-size:1.3rem">🌱 نەخشەی گشتیی بەندی ٧ (١٢–١٦ نمرە — +١٤٠٪ زیادبووە!)</h3><small style="color:var(--text-muted)">لێکدانی تاقیکاری • زاڵبوونی تەواو vs ناتەواو vs هاوزاڵبوون • کورتەڕێی بیرکاریی جووتە دووڕەگبوون</small></div>
          <button class="btn btn-sm no-print" onclick="window.print()">🖨️ چاپکردن / PDF</button>
        </div>
        <div class="grid-2" style="margin-bottom:14px">
          <div class="card" style="margin:0">
            <h4 class="card-title">🫛 هەر ٧ سیفەتەکەی مەندل (ئاگاداری ڕەنگی تۆو vs کەلوو بە!)</h4>
            <div class="table-wrap"><table class="data-table">
              <thead><tr><th>سیفەت</th><th>زاڵ (Dominant)</th><th>بەزیو (Recessive)</th></tr></thead>
              <tbody>
                <tr><td>ڕەنگی گوڵ</td><td>ئەرخەوانی (P)</td><td>سپی (p)</td></tr>
                <tr><td>شوێنی گوڵ</td><td>تەوەرەیی (A)</td><td>لووتکەیی (a)</td></tr>
                <tr><td><strong>ڕەنگی تۆو ⚠️</strong></td><td><strong>زەرد (Y)</strong></td><td><strong>سەوز (y)</strong></td></tr>
                <tr><td>شێوەی تۆو</td><td>لووس (R)</td><td>چڕچ (r)</td></tr>
                <tr><td><strong>ڕەنگی کەلوو ⚠️</strong></td><td><strong>سەوز (G)</strong></td><td><strong>زەرد (g)</strong></td></tr>
                <tr><td>شێوەی کەلوو</td><td>هەڵئاوساو</td><td>کەمەریەکهاتوو</td></tr>
                <tr><td>درێژی قەد</td><td>درێژ (T)</td><td>کورت (t)</td></tr>
              </tbody>
            </table></div>
          </div>
          <div class="card" style="margin:0">
            <h4 class="card-title">🧮 کورتەڕێی زێڕینی شیکارکردنی جووتە دووڕەگبوون لە ٣٠ چرکەدا!</h4>
            <ul class="concept-points">
              <li><strong>یاسای جیاکردنەوەی سیفەتەکان:</strong> هەرگیز پەنێتی ١٦-خانەیی مەکێشە! هەر سیفەتێک بەجیا حیساب بکە پاشان لێکدانیان بکە! نموونە: <code style="direction:ltr">YyRr × YYrr</code> ← (<code style="direction:ltr">Yy×YY</code> = 2 بۆماوە، 1 ڕووخسار) × (<code style="direction:ltr">Rr×rr</code> = 2 بۆماوە، 2 ڕووخسار) ← کۆی بۆماوە = <code>2×2=4</code>، کۆی ڕووخسار = <code>1×2=2</code>!</li>
              <li><strong>ژمارەی جۆری گەمیت:</strong> <code>2ⁿ</code> کە <code>n</code> ژمارەی جووتە دووڕەگەکانە (بۆ <code>AaBb</code> = 4؛ بۆ <code>AABb</code> = 2).</li>
              <li><strong>کەی ڕێژەی بۆماوە = ڕووخسار؟</strong> لە زاڵبوونی ناتەواو (گوڵی کاتژمێر ٤)، هاوزاڵبوون (خوێنی <code>M, N, MN</code>)، و <code>Aa × aa</code>!</li>
              <li><strong>لێکدانی تاقیکاری:</strong> تەنها بۆ ڕووخساری زاڵ دەکرێت (نەک بەزیو و نەک زاڵبوونی ناتەواو!).</li>
            </ul>
          </div>
        </div>
      </div>`
  },
  {
    id: 'info-8',
    chapter: 8,
    color: '#3b82f6',
    icon: '🔬',
    title: 'ئینفۆگرافیکی بەندی ٨: DNA، RNA و دروستبوونی پڕۆتین',
    subtitle: '#١ قورسترین بەند لە هەموو تاقیکردنەوەی وزاری (١٤–١٨ نمرە!) — هەموو یاسا و خشتەکان',
    render: () => `
      <div class="infographic-sheet">
        <div class="info-banner" style="background:linear-gradient(135deg,rgba(59,130,246,.22),rgba(139,92,246,.16));border:1px solid rgba(59,130,246,.4)">
          <div><h3 style="margin:0;font-size:1.3rem">🔬 نەخشەی گشتیی بەندی ٨ (#١ قورسترین بەند: ١٤–١٨ نمرە!)</h3><small style="color:var(--text-muted)">8 نیوکلیۆتایدی جیاواز • 0 نیوکلیۆتایدی هاوشێوە لە نێوان DNA و RNA • 64 کۆدۆن (61 + 3 وەستان)</small></div>
          <button class="btn btn-sm no-print" onclick="window.print()">🖨️ چاپکردن / PDF</button>
        </div>
        <div class="grid-3" style="margin-bottom:14px">
          <div class="concept-card" style="border-top:3px solid #3b82f6"><h4>🧪 ٣ تاقیکردنەوە مێژووییەکە</h4><p style="font-size:.83rem"><strong>گریفث (1928):</strong> گۆڕانی R بۆ S (نەیزانی DNAـیە!)<br/><strong>ئاڤری (1940ـەکان):</strong> ئەنزیمی DNAse ڕێی لە گۆڕان گرت ← سەلماندی DNAـیە.<br/><strong>هێرشی و چەیس (1952):</strong> <code>³⁵S</code> پڕۆتین (سەر شلە)، <code>³²P</code> DNA (ناو بەکتریا)!</p></div>
          <div class="concept-card" style="border-top:3px solid #10b981"><h4>🧬 پێکهاتە و دووهێندبوون</h4><p style="font-size:.83rem"><strong>پیورین (٢ ئەڵقە):</strong> A, G • <strong>پیریمیدین (١ ئەڵقە):</strong> C, T, U.<br/><strong>بەندی هایدرۆجینی:</strong> A=T (٢)، G≡C (٣).<br/><strong>هەر دووڕیانێک:</strong> ١ هێلیکێز + ٢ پەلمەرەی DNA (چاکسازی: ١ هەڵە لە ١ بلیۆن!).<br/><strong>UV:</strong> جووتە ثایمین (گرێ) ← پێویستی بە بڕین و چاکسازییە.</p></div>
          <div class="concept-card" style="border-top:3px solid #f59e0b"><h4>🎯 خاڵی زێڕینی کۆدۆنەکان!</h4><p style="font-size:.83rem"><strong>دەستپێک:</strong> DNA <code>TAC</code> ← mRNA <code>AUG</code> (میسیۆنین) ← tRNA <code>UAC</code>.<br/><strong>٣ کۆدۆنی وەستان (دژەکۆدۆنیان نییە!):</strong><br/>DNA قالب: <code>ATT, ATC, ACT</code><br/>mRNA: <code>UAA, UAG, UGA</code><br/><strong>ژمارەی دژەکۆدۆن:</strong> 61 (نەک 64!)</p></div>
        </div>
        <div class="card" style="margin:0"><h4 class="card-title">📋 چوار جیاوازییەکەی DNA vs RNA + ٥ هەنگاوی وەرگێڕان</h4>
          <p style="font-size:.86rem"><strong>١. شەکر:</strong> DNA (ڕایبۆزی کەم ئۆکسجین) vs RNA (ڕایبۆز) ← بۆیە <u>سفر (0)</u> نیوکلیۆتایدی هاوشێوەیان هەیە! • <strong>٢. تفت:</strong> T vs U • <strong>٣. زنجیرە:</strong> دوو زنجیرە vs تاك زنجیرە (جگە لە ناوچە قەدکراوەکانی tRNA!) • <strong>٤. فرمان:</strong> هەڵگری زانیاری vs جێبەجێکردن و دروستکردنی پڕۆتین.<br/><strong>٥ هەنگاوی وەرگێڕان:</strong> ١. دەستپێک ← ٢. درێژبوونەوە ← ٣. بەردەوامی درێژبوونەوە ← ٤. کۆتاییهێنان (دوا tRNA ڕایبۆسۆم بەجێدەهێڵێت!) ← ٥. جیابوونەوە.</p>
        </div>
      </div>`
  }
];
