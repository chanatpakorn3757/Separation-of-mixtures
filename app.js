document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. ระบบเปลี่ยน THEME ร่วมกันทั้งเครือข่าย SEIKO
  // ==========================================
  const themes = [
    { id: 'abyssal',  label: 'ABYSSAL' },
    { id: 'phosphor', label: 'PHOSPHOR' },
    { id: 'amber',    label: 'AMBER CRT' },
    { id: 'titanium', label: 'TITANIUM' }
  ];

  let currentThemeIdx = 0;
  const savedThemeId = localStorage.getItem('seiko_labs_theme');
  if (savedThemeId) {
    const idx = themes.findIndex(t => t.id === savedThemeId);
    if (idx !== -1) currentThemeIdx = idx;
  }

  function applyTheme(idx) {
    const t = themes[idx];
    document.documentElement.setAttribute('data-theme', t.id);
    document.getElementById('themeLabel').textContent = t.label;
    localStorage.setItem('seiko_labs_theme', t.id);
  }

  document.getElementById('themeBtn').addEventListener('click', () => {
    currentThemeIdx = (currentThemeIdx + 1) % themes.length;
    applyTheme(currentThemeIdx);
  });
  applyTheme(currentThemeIdx);

  // ==========================================
  // 2. ข้อมูลการแยกสารทั้ง 6 วิธี
  // ==========================================
  const methodsData = {
    filtration: {
      apparatus: 'FUNNEL & FILTER PAPER SETUP',
      kicker: 'หลักการ: ความแตกต่างของขนาดอนุภาคและการละลาย',
      title: 'การกรอง (Filtration)',
      mixture: 'สารแขวนลอย: ผงถ่าน + น้ำ (หรือทรายละเอียดปนน้ำ)',
      principle: 'ใช้กระดาษกรองซึ่งมีรูพรุนขนาดเล็กมาก ยอมให้โมเลกุลของตัวทำละลายและสารที่ละลายน้ำไหลผ่านลงไปได้ ส่วนอนุภาคของแข็งที่ไม่ละลายน้ำที่มีขนาดใหญ่กว่ารูพรุนจะค้างอยู่บนกระดาษกรอง',
      fractions: [
        { name: 'กากตะกอน (Residue)', desc: 'ผงถ่าน/ทราย ค้างอยู่บนกระดาษกรอง' },
        { name: 'สารละลายใส (Filtrate)', desc: 'น้ำบริสุทธิ์ไหลผ่านลงสู่บีกเกอร์ด้านล่าง' }
      ],
      realWorld: 'การประยุกต์ใช้: ระบบผลิตน้ำประปา เครื่องกรองฝุ่น PM2.5 และหน่วยไตเทียมสำหรับกรองของเสียออกจากเลือด',
      hasSlider: false
    },
    crystallization: {
      apparatus: 'EVAPORATING DISH & BURNER',
      kicker: 'หลักการ: สภาพละลายได้ (Solubility) และจุดอิ่มตัวของสาร',
      title: 'การตกผลึก (Crystallization)',
      mixture: 'สารละลายอิ่มตัว: คอปเปอร์(II) ซัลเฟต (CuSO₄) ในน้ำ',
      principle: 'ให้ความร้อนเพื่อระเหยตัวทำละลายออกไปบางส่วนจนสารละลายมีความเข้มข้นสูงถึงจุดอิ่มตัว เมื่อปล่อยให้เย็นตัวลงอย่างช้าๆ สภาพละลายได้จะลดลง ทำให้ตัวละลายแยกตัวออกมาจัดเรียงโครงสร้างเป็นผลึกบริสุทธิ์',
      fractions: [
        { name: 'ผลึกบริสุทธิ์ (Crystals)', desc: 'ผลึก CuSO₄ สีฟ้าทรงเรขาคณิตที่มีความบริสุทธิ์สูง' },
        { name: 'ไอตัวทำละลาย (Vapor)', desc: 'ไอน้ำระเหยออกไปในอากาศ' }
      ],
      realWorld: 'ข้อแตกต่างจากการระเหยแห้ง: การตกผลึกช่วยให้สิ่งเจือปนยังคงละลายอยู่ในสารละลายที่เหลือ (Mother Liquor) จึงได้สารบริสุทธิ์กว่าการระเหยแห้ง',
      hasSlider: true,
      sliderLabel: 'ความร้อนตะเกียง:',
      min: 40, max: 100, val: 85, unit: ' °C'
    },
    distillation: {
      apparatus: 'DISTILLATION FLASK & LIEBIG CONDENSER',
      kicker: 'หลักการ: ความแตกต่างของจุดเดือด (Boiling Point)',
      title: 'การกลั่น (Distillation)',
      mixture: 'สารละลายเนื้อเดียว: เอทานอล (จุดเดือด 78.4°C) + น้ำ (จุดเดือด 100°C)',
      principle: 'เมื่อให้ความร้อนแก่สารผสม สารที่มีจุดเดือดต่ำกว่า (เอทานอล) จะระเหยกลายเป็นไอขึ้นสู่คอขวดกลั่นก่อน จากนั้นไอจะเคลื่อนผ่านเครื่องควบแน่น (Condenser) ที่มีน้ำเย็นไหลสวนทาง ทำให้ไอคายความร้อนและควบแน่นกลับเป็นของเหลวบริสุทธิ์',
      fractions: [
        { name: 'สารกลั่น (Distillate)', desc: 'เอทานอลบริสุทธิ์ (เก็บได้ที่อุณหภูมิ ~78–80°C)' },
        { name: 'สารที่เหลือในฟลาสก์', desc: 'น้ำบริสุทธิ์ (หากควบคุมอุณหภูมิไม่ให้ถึง 100°C)' }
      ],
      realWorld: 'การกลั่นลำดับส่วน (Fractional Distillation): หากจุดเดือดของสารใกล้เคียงกันมาก จะเพิ่มหอกลั่นที่มีลูกปัดแก้วเพื่อควบแน่นซ้ำหลายรอบ เช่น การกลั่นน้ำมันดิบ',
      hasSlider: true,
      sliderLabel: 'อุณหภูมิฮีตเตอร์:',
      min: 30, max: 110, val: 80, unit: ' °C'
    },
    extraction: {
      apparatus: 'SEPARATING FUNNEL (กรวยแยก)',
      kicker: 'หลักการ: สภาพมีขั้ว (Polarity) และความหนาแน่น (Density)',
      title: 'การสกัดด้วยตัวทำละลาย (Solvent Extraction)',
      mixture: 'ของเหลวไม่รวมตัวกัน: น้ำมันพืช (d ≈ 0.91 g/cm³) + น้ำ (d = 1.00 g/cm³)',
      principle: 'อาศัยหลัก "Like Dissolves Like" สารมีขั้วละลายในตัวทำละลายมีขั้ว และสารไม่มีขั้วละลายในตัวทำละลายไม่มีขั้ว เมื่อตั้งทิ้งไว้ในกรวยแยก ของเหลวทั้งสองจะแยกชั้นตามความหนาแน่น โดยชั้นที่มีความหนาแน่นมากกว่าจะอยู่ด้านล่าง',
      fractions: [
        { name: 'ชั้นล่าง (Lower Layer)', desc: 'น้ำ (ความหนาแน่นสูงกว่า ไขออกทางก๊อกด้านล่างก่อน)' },
        { name: 'ชั้นบน (Upper Layer)', desc: 'น้ำมันพืช (ความหนาแน่นต่ำกว่า ลอยอยู่ด้านบน)' }
      ],
      realWorld: 'การประยุกต์ใช้: การสกัดคาเฟอีนออกจากเมล็ดกาแฟ และการแยกสารสำคัญทางเภสัชกรรมด้วยตัวทำละลายอินทรีย์',
      hasSlider: false
    },
    chromatography: {
      apparatus: 'PAPER CHROMATOGRAPHY CHAMBER',
      kicker: 'หลักการ: การละลายในตัวทำละลายและการดูดซับบนตัวดูดซับ',
      title: 'โครมาโทกราฟี (Paper Chromatography)',
      mixture: 'หมึกสีผสม (ประกอบด้วยรงควัตถุสีแดง เหลือง และน้ำเงิน)',
      principle: 'อาศัย 2 เฟส คือ เฟสเคลื่อนที่ (Mobile Phase — ตัวทำละลายที่ซึมขึ้นไปตามกระดาษ) และเฟสคงที่ (Stationary Phase — กระดาษกรอง) สารที่ละลายในตัวทำละลายได้ดีและถูกกระดาษดูดซับน้อยจะเคลื่อนที่ได้ไกลกว่า ทำให้แยกแถบสีออกจากกันได้',
      fractions: [
        { name: 'แถบสีน้ำเงิน (Rf ≈ 0.82)', desc: 'ละลายในตัวทำละลายได้ดีมาก เคลื่อนที่ไปได้ไกลที่สุด' },
        { name: 'แถบสีแดง & เหลือง (Rf ≈ 0.55, 0.30)', desc: 'ถูกกระดาษดูดซับไว้ได้ดีกว่า จึงเคลื่อนที่ช้ากว่า' }
      ],
      realWorld: 'ค่าอัตราการเคลื่อนที่ (Rf): คำนวณจาก ระยะทางที่สารเคลื่อนที่ ÷ ระยะทางที่ตัวทำละลายเคลื่อนที่ ซึ่งเป็นค่าเฉพาะตัวของสารแต่ละชนิด',
      hasSlider: false
    },
    steam: {
      apparatus: 'STEAM GENERATOR & CONDENSER',
      kicker: 'หลักการ: จุดเดือดต่ำของสารระเหยง่ายและไม่ละลายน้ำ',
      title: 'การสกัดด้วยไอน้ำ (Steam Distillation)',
      mixture: 'ใบยูคาลิปตัส / ผิวมะกรูด + ไอน้ำร้อน',
      principle: 'ผ่านไอน้ำร้อนเข้าไปในพืช น้ำมันหอมระเหยซึ่งไม่ละลายน้ำและระเหยง่ายจะระเหยปนออกมากับไอน้ำที่อุณหภูมิต่ำกว่า 100°C (ช่วยป้องกันไม่ให้น้ำมันหอมระเหยสลายตัวจากความร้อนสูง) เมื่อผ่านเครื่องควบแน่นจะแยกชั้นลอยอยู่เหนือน้ำ',
      fractions: [
        { name: 'น้ำมันหอมระเหย (Essential Oil)', desc: 'ลอยเป็นชั้นบางๆ อยู่ด้านบนของน้ำกลั่น' },
        { name: 'น้ำกลั่นสมุนไพร (Hydrosol)', desc: 'ชั้นน้ำด้านล่างที่แยกออกจากน้ำมันอย่างชัดเจน' }
      ],
      realWorld: 'การประยุกต์ใช้: อุตสาหกรรมน้ำหอม การสกัดน้ำมันยูคาลิปตัส น้ำมันตะไคร้หอม และน้ำมันเปปเปอร์มินต์',
      hasSlider: false
    }
  };

  let currentMethod = 'filtration';
  let isRunning = false;
  let progress = 0; // 0.0 -> 1.0

  const canvas = document.getElementById('sepCanvas');
  const ctx = canvas.getContext('2d');
  const startSimBtn = document.getElementById('startSimBtn');
  const resetSimBtn = document.getElementById('resetSimBtn');
  const simStatusText = document.getElementById('simStatusText');
  const extraControlWrap = document.getElementById('extraControlWrap');
  const paramSlider = document.getElementById('paramSlider');
  const paramLabel = document.getElementById('paramLabel');
  const paramValue = document.getElementById('paramValue');

  function selectMethod(methodKey) {
    currentMethod = methodKey;
    isRunning = false;
    progress = 0;
    startSimBtn.textContent = '▶ เริ่มการแยกสาร';
    simStatusText.textContent = 'พร้อมเริ่มการทดลอง';

    document.querySelectorAll('.m-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.method === methodKey);
    });

    const info = methodsData[methodKey];
    document.getElementById('apparatusTitle').textContent = info.apparatus;
    document.getElementById('methodPrincipleTag').textContent = info.kicker;
    document.getElementById('methodHeading').textContent = info.title;
    document.getElementById('methodMixture').textContent = info.mixture;
    document.getElementById('methodPrinciple').textContent = info.principle;
    document.getElementById('methodRealWorld').textContent = info.realWorld;

    const fracGrid = document.getElementById('fractionsGrid');
    fracGrid.innerHTML = '';
    info.fractions.forEach(f => {
      const div = document.createElement('div');
      div.className = 'frac-item';
      div.innerHTML = `<strong>${f.name}</strong><span>${f.desc}</span>`;
      fracGrid.appendChild(div);
    });

    if (info.hasSlider) {
      extraControlWrap.classList.remove('hidden');
      paramLabel.textContent = info.sliderLabel;
      paramSlider.min = info.min;
      paramSlider.max = info.max;
      paramSlider.value = info.val;
      paramValue.textContent = `${info.val}${info.unit}`;
    } else {
      extraControlWrap.classList.add('hidden');
    }
  }

  document.querySelectorAll('.m-tab').forEach(tab => {
    tab.addEventListener('click', () => selectMethod(tab.dataset.method));
  });

  paramSlider.addEventListener('input', () => {
    const info = methodsData[currentMethod];
    paramValue.textContent = `${paramSlider.value}${info.unit || ''}`;
  });

  startSimBtn.addEventListener('click', () => {
    if (progress >= 1) progress = 0;
    isRunning = !isRunning;
    startSimBtn.textContent = isRunning ? '⏸ หยุดชั่วคราว' : '▶ ดำเนินการต่อ';
    simStatusText.textContent = isRunning ? 'กำลังดำเนินการแยกสาร...' : 'หยุดชั่วคราว';
  });

  resetSimBtn.addEventListener('click', () => {
    isRunning = false;
    progress = 0;
    startSimBtn.textContent = '▶ เริ่มการแยกสาร';
    simStatusText.textContent = 'พร้อมเริ่มการทดลอง';
  });

  // ==========================================
  // 3. วาดแอนิเมชันอุปกรณ์แยกสารบน CANVAS
  // ==========================================
  function drawGlasswareOutline(ctx) {
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2.5;
  }

  function renderFrame() {
    if (isRunning && progress < 1) {
      const tempFactor = methodsData[currentMethod].hasSlider ? (Number(paramSlider.value) / 80) : 1;
      progress = Math.min(1, progress + 0.0045 * tempFactor);
      if (progress >= 1) {
        isRunning = false;
        startSimBtn.textContent = '▶ ทดลองอีกครั้ง';
        simStatusText.textContent = '✓ แยกสารสมบูรณ์แล้ว';
      }
    }

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    if (currentMethod === 'filtration') drawFiltration(ctx, progress);
    else if (currentMethod === 'crystallization') drawCrystallization(ctx, progress);
    else if (currentMethod === 'distillation') drawDistillation(ctx, progress);
    else if (currentMethod === 'extraction') drawExtraction(ctx, progress);
    else if (currentMethod === 'chromatography') drawChromatography(ctx, progress);
    else if (currentMethod === 'steam') drawSteamDistillation(ctx, progress);

    requestAnimationFrame(renderFrame);
  }

  // 1. การกรอง (Filtration)
  function drawFiltration(ctx, p) {
    drawGlasswareOutline(ctx);
    // บีกเกอร์ด้านล่าง
    ctx.strokeRect(175, 230, 130, 125);
    // น้ำใสที่กรองได้ (Filtrate)
    const waterH = p * 85;
    if (waterH > 0) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.fillRect(177, 353 - waterH, 126, waterH);
    }

    // กรวยกรอง (Funnel)
    ctx.beginPath();
    ctx.moveTo(155, 75);
    ctx.lineTo(325, 75);
    ctx.lineTo(250, 185);
    ctx.lineTo(250, 245);
    ctx.lineTo(230, 245);
    ctx.lineTo(230, 185);
    ctx.closePath();
    ctx.stroke();

    // กระดาษกรองสีขาว
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(165, 82);
    ctx.lineTo(240, 178);
    ctx.lineTo(315, 82);
    ctx.stroke();

    // น้ำผสมด้านบนที่ค่อยๆ ลดลง
    const topLevel = 1 - p;
    if (topLevel > 0.05) {
      ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.beginPath();
      ctx.moveTo(240 - 70 * topLevel, 175 - 88 * topLevel);
      ctx.lineTo(240 + 70 * topLevel, 175 - 88 * topLevel);
      ctx.lineTo(240, 175);
      ctx.closePath();
      ctx.fill();
    }

    // กากตะกอนผงถ่านค้างบนกระดาษกรอง
    ctx.fillStyle = '#1e293b';
    for (let i = 0; i < 24; i++) {
      const rx = 205 + ((i * 19) % 70);
      const ry = 132 + ((i * 13) % 38);
      ctx.beginPath();
      ctx.arc(rx, ry, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // หยดน้ำใสไหลลงบีกเกอร์
    if (p > 0.02 && p < 0.98) {
      const dropY = 248 + ((Date.now() / 4) % 90);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(240, dropY, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    drawLabels(ctx, [
      ['กากตะกอน (Residue)', 355, 115],
      ['กระดาษกรอง', 355, 145],
      ['สารละลายใส (Filtrate)', 355, 310]
    ]);
  }

  // 2. การตกผลึก (Crystallization)
  function drawCrystallization(ctx, p) {
    const temp = Number(paramSlider.value);
    // ตะเกียงแอลกอฮอล์
    drawGlasswareOutline(ctx);
    ctx.fillStyle = '#334155';
    ctx.fillRect(205, 315, 70, 45);
    // เปลวไฟ
    if (p < 0.85) {
      const flameH = (temp / 100) * 34;
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.ellipse(240, 295, 11, flameH * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // ถ้วยระเหย (Evaporating Dish)
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(240, 210, 82, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();

    // สารละลายสีฟ้าที่ค่อยๆ ลดระดับ
    const solAlpha = Math.max(0.1, 0.7 - p * 0.55);
    ctx.fillStyle = `rgba(14, 165, 233, ${solAlpha})`;
    ctx.beginPath();
    ctx.arc(240, 212, 76, 0.14 * Math.PI, 0.86 * Math.PI);
    ctx.fill();

    // ไอน้ำระเหยขึ้น
    if (p > 0.05 && p < 0.85) {
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.5)';
      ctx.lineWidth = 2;
      [-30, 0, 30].forEach((dx, i) => {
        const wy = 190 - ((Date.now() / 12 + i * 35) % 85);
        ctx.beginPath();
        ctx.arc(240 + dx, wy, 7, 0, Math.PI);
        ctx.stroke();
      });
    }

    // ผลึก CuSO4 ก่อตัวขึ้นก้นถ้วย
    const crystalCount = Math.floor(p * 14);
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < crystalCount; i++) {
      const cx = 195 + (i % 7) * 14;
      const cy = 272 - Math.floor(i / 7) * 10;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 6);
      ctx.lineTo(cx + 6, cy);
      ctx.lineTo(cx, cy + 6);
      ctx.lineTo(cx - 6, cy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    drawLabels(ctx, [
      ['ไอน้ำระเหยออก', 355, 130],
      [`ผลึกบริสุทธิ์ (${Math.round(p * 100)}%)`, 355, 265]
    ]);
  }

  // 3. การกลั่น (Distillation)
  function drawDistillation(ctx, p) {
    const temp = Number(paramSlider.value);
    drawGlasswareOutline(ctx);

    // ขวดกลั่นก้นกลม (Distillation Flask)
    ctx.beginPath();
    ctx.arc(115, 255, 52, 0, Math.PI * 2);
    ctx.stroke();
    // คอขวดกลั่น
    ctx.strokeRect(105, 135, 20, 70);

    // ของเหลวผสมในฟลาสก์
    ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.beginPath();
    ctx.arc(115, 255, 48, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.fill();

    // ฮีตเตอร์ด้านล่าง
    ctx.fillStyle = temp >= 78 ? '#ef4444' : '#f59e0b';
    ctx.fillRect(80, 315, 70, 16);

    // เครื่องควบแน่น (Liebig Condenser)
    ctx.strokeStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(125, 155);
    ctx.lineTo(355, 235);
    ctx.stroke();

    // กระบอกน้ำหล่อเย็นรอบท่อ
    ctx.fillStyle = 'rgba(34, 211, 238, 0.2)';
    ctx.strokeStyle = '#22d3ee';
    ctx.beginPath();
    ctx.moveTo(165, 155);
    ctx.lineTo(325, 210);
    ctx.lineTo(317, 234);
    ctx.lineTo(157, 179);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // บีกเกอร์รับสารกลั่น (Distillate)
    ctx.strokeStyle = '#94a3b8';
    ctx.strokeRect(335, 265, 75, 85);

    const canBoil = temp >= 78;
    const collectedH = canBoil ? p * 60 : 0;
    if (collectedH > 0) {
      ctx.fillStyle = '#4ade80';
      ctx.fillRect(337, 348 - collectedH, 71, collectedH);
    }

    // ไอสารเคลื่อนที่ผ่านท่อควบแน่น
    if (p > 0.02 && p < 0.98 && canBoil) {
      const t = (Date.now() / 900) % 1;
      const vx = 125 + t * 230;
      const vy = 155 + t * 80;
      ctx.fillStyle = t < 0.6 ? '#fde047' : '#4ade80';
      ctx.beginPath();
      ctx.arc(vx, vy, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    drawLabels(ctx, [
      ['ฟลาสก์สารผสม', 115, 352],
      ['เครื่องควบแน่น (Condenser)', 255, 155],
      [canBoil ? 'สารกลั่นเอทานอล' : 'อุณหภูมิต่ำกว่า 78°C!', 372, 250]
    ]);
  }

  // 4. กรวยแยก (Solvent Extraction)
  function drawExtraction(ctx, p) {
    drawGlasswareOutline(ctx);
    // กรวยแยก (Separating Funnel)
    ctx.beginPath();
    ctx.moveTo(175, 55);
    ctx.lineTo(305, 55);
    ctx.lineTo(250, 195);
    ctx.lineTo(250, 255);
    ctx.lineTo(230, 255);
    ctx.lineTo(230, 195);
    ctx.closePath();
    ctx.stroke();

    // วาล์วเปิด-ปิด (Stopcock)
    ctx.fillStyle = (p > 0.05 && p < 0.85) ? '#4ade80' : '#f87171';
    ctx.fillRect(220, 218, 40, 8);

    // บีกเกอร์รองรับด้านล่าง
    ctx.strokeRect(190, 275, 100, 85);

    // ชั้นล่าง (น้ำ - สีฟ้า) ค่อยๆ ไหลลงบีกเกอร์
    const lowerRemain = Math.max(0, 1 - p * 1.25);
    if (lowerRemain > 0) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.7)';
      ctx.beginPath();
      ctx.moveTo(240 - 38 * lowerRemain, 190 - 52 * lowerRemain);
      ctx.lineTo(240 + 38 * lowerRemain, 190 - 52 * lowerRemain);
      ctx.lineTo(240, 190);
      ctx.closePath();
      ctx.fill();
    }

    // ชั้นบน (น้ำมัน - สีเหลืองทอง) เลื่อนต่ำลงแต่ค้างในกรวย
    const oilTopY = 85 + (1 - lowerRemain) * 48;
    const oilBotY = 138 + (1 - lowerRemain) * 52;
    ctx.fillStyle = 'rgba(250, 204, 21, 0.75)';
    ctx.beginPath();
    ctx.moveTo(240 - (190 - oilTopY) * 0.62, oilTopY);
    ctx.lineTo(240 + (190 - oilTopY) * 0.62, oilTopY);
    ctx.lineTo(240 + (190 - oilBotY) * 0.62, oilBotY);
    ctx.lineTo(240 - (190 - oilBotY) * 0.62, oilBotY);
    ctx.closePath();
    ctx.fill();

    // น้ำที่ไขลงมาอยู่ในบีกเกอร์
    const drainedH = Math.min(1, p * 1.25) * 55;
    if (drainedH > 0) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.75)';
      ctx.fillRect(192, 358 - drainedH, 96, drainedH);
    }

    drawLabels(ctx, [
      ['ชั้นบน: น้ำมัน (d ต่ำ)', 365, 115],
      ['ชั้นล่าง: น้ำ (d สูง)', 365, 165],
      ['น้ำที่ไขแยกออกมา', 365, 325]
    ]);
  }

  // 5. โครมาโทกราฟี (Paper Chromatography)
  function drawChromatography(ctx, p) {
    drawGlasswareOutline(ctx);
    // โหลแก้วโครมาโทกราฟี
    ctx.strokeRect(165, 50, 150, 305);

    // ตัวทำละลาย (Mobile Phase) ก้นโหล
    ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.fillRect(167, 315, 146, 38);

    // แผ่นกระดาษกรอง (Stationary Phase)
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(205, 65, 70, 275);

    // เส้นดินสอจุดเริ่มต้น (Baseline)
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(205, 295);
    ctx.lineTo(275, 295);
    ctx.stroke();

    // แนวตัวทำละลายซึมขึ้น (Solvent Front)
    const frontY = 295 - p * 205;
    ctx.strokeStyle = '#38bdf8';
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(205, frontY);
    ctx.lineTo(275, frontY);
    ctx.stroke();
    ctx.setLineDash([]);

    // จุดหมึกเริ่มต้น (ถ้ายังไม่เริ่ม)
    if (p < 0.05) {
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(240, 295, 6, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // แยกออกเป็น 3 แถบสีตามค่า Rf
      const dist = p * 205;
      const bands = [
        { color: '#ef4444', rf: 0.32, label: 'แดง (Rf 0.32)' },
        { color: '#eab308', rf: 0.58, label: 'เหลือง (Rf 0.58)' },
        { color: '#3b82f6', rf: 0.84, label: 'น้ำเงิน (Rf 0.84)' }
      ];
      bands.forEach(b => {
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.ellipse(240, 295 - dist * b.rf, 9, 5, 0, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    drawLabels(ctx, [
      ['แนวตัวทำละลาย', 375, Math.max(85, frontY)],
      ['จุดเริ่มต้น (Baseline)', 375, 295],
      ['ตัวทำละลาย (Mobile)', 375, 335]
    ]);
  }

  // 6. การสกัดด้วยไอน้ำ (Steam Distillation)
  function drawSteamDistillation(ctx, p) {
    drawGlasswareOutline(ctx);
    // หม้อต้มไอน้ำซ้าย
    ctx.strokeRect(45, 210, 75, 115);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.fillRect(47, 265, 71, 58);

    // ฟลาสก์บรรจุใบพืชตรงกลาง
    ctx.beginPath();
    ctx.arc(195, 255, 48, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#22c55e';
    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      ctx.ellipse(172 + (i % 4) * 15, 240 + Math.floor(i / 4) * 12, 8, 4, i, 0, Math.PI * 2);
      ctx.fill();
    }

    // ท่อส่งไอน้ำเข้าฟลาสก์พืชและต่อไปบีกเกอร์
    ctx.strokeStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(82, 210);
    ctx.lineTo(82, 150);
    ctx.lineTo(185, 150);
    ctx.lineTo(185, 225);
    ctx.moveTo(205, 208);
    ctx.lineTo(205, 145);
    ctx.lineTo(365, 215);
    ctx.stroke();

    // บีกเกอร์รับน้ำมันหอมระเหย + น้ำกลั่น
    ctx.strokeRect(335, 245, 85, 105);
    const totalH = p * 75;
    if (totalH > 0) {
      // ชั้นน้ำกลั่นด้านล่าง
      ctx.fillStyle = 'rgba(56, 189, 248, 0.5)';
      ctx.fillRect(337, 348 - totalH * 0.8, 81, totalH * 0.8);
      // ชั้นน้ำมันหอมระเหยลอยด้านบน
      ctx.fillStyle = '#facc15';
      ctx.fillRect(337, 348 - totalH, 81, totalH * 0.2);
    }

    drawLabels(ctx, [
      ['หม้อต้มไอน้ำ', 82, 345],
      ['พืชสมุนไพร', 195, 322],
      ['น้ำมันหอมระเหย (ชั้นบน)', 375, 230]
    ]);
  }

  function drawLabels(ctx, items) {
    ctx.save();
    ctx.font = 'bold 11px sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.textAlign = 'center';
    items.forEach(([txt, x, y]) => {
      ctx.fillText(txt, x, y);
    });
    ctx.restore();
  }

  selectMethod('filtration');
  renderFrame();
});
