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
  // 2. ข้อมูลการแยกสารระดับ IJSO (ภาษาเข้าใจง่าย + ศัพท์เทคนิค + สูตรคู่คำแปลไทย)
  // ==========================================
  const methodsData = {
    classification: {
      apparatus: 'TYNDALL EFFECT & PARTICLE SIZE COMPARISON',
      kicker: 'พื้นฐานระดับ IJSO: การจำแนกสารตามขนาดอนุภาค (Particle Size)',
      title: 'สารละลาย คอลลอยด์ และสารแขวนลอย',
      mixture: 'เทียบ 3 บีกเกอร์: [1] น้ำเกลือ (สารละลาย) • [2] น้ำนม/เจลาติน (คอลลอยด์) • [3] น้ำโคลน (สารแขวนลอย)',
      principle: 'ก่อนเลือกวิธีแยกสาร ต้องดู "ขนาดอนุภาคของตัวละลาย" ก่อน: (1) สารละลาย (Solution) อนุภาคเล็กมากจนรวมเป็นเนื้อเดียว แสงเลเซอร์ทะลุผ่านได้โดยไม่เห็นลำแสงในน้ำ (2) คอลลอยด์ (Colloid) อนุภาคขนาดกลางลอยกระจายตัว ไม่ตกตะกอนเมื่อตั้งทิ้งไว้ แต่กระเจิงแสงให้เห็นเป็นลำแสงชัดเจน เรียกว่า "ปรากฏการณ์ทินดอลล์ (Tyndall Effect)" (3) สารแขวนลอย (Suspension) อนุภาคใหญ่กว่ามาก จึงตกตะกอนเมื่อตั้งทิ้งไว้และกรองแยกด้วยกระดาษกรองได้',
      formulaStd: 'Solution < 10⁻⁷ cm  |  Colloid: 10⁻⁷ – 10⁻⁴ cm  |  Suspension > 10⁻⁴ cm',
      formulaThai: 'คำแปลสูตร: สารละลายอนุภาคเล็กกว่า 1 นาโนเมตร (ผ่านกระดาษกรองและกระดาษเซลโลเฟนได้) • คอลลอยด์อยู่ระหว่าง 1–1,000 นาโนเมตร (ผ่านกระดาษกรองได้ แต่ไม่ผ่านกระดาษเซลโลเฟน) • สารแขวนลอยใหญ่กว่า 1,000 นาโนเมตร (ค้างบนกระดาษกรอง)',
      fractions: [
        { name: 'สารละลาย (Solution)', desc: 'เนื้อเดียวใส ไม่ตกตะกอน ไม่เกิดทินดอลล์ แยกด้วยวิธีทางกายภาพเช่น การกลั่น หรือการตกผลึก' },
        { name: 'คอลลอยด์ (Colloid)', desc: 'ขุ่นเล็กน้อย ไม่ตกตะกอน เกิดปรากฏการณ์ทินดอลล์ แยกด้วยเยื่อกึ่งซึมผ่าน (Dialysis)' },
        { name: 'สารแขวนลอย (Suspension)', desc: 'ขุ่นทึบ ตกตะกอนเมื่อตั้งทิ้งไว้ แยกได้ง่ายด้วยการกรอง (Filtration)' }
      ],
      realWorld: 'ทริคข้อสอบ IJSO: ถ้าโจทย์บอกว่า "สารผสมใส ไม่มีตะกอน แต่เมื่อฉายไฟฉายผ่านแล้วมองเห็นลำแสงพุ่งเป็นทางในของเหลว" สารนั้นคือ คอลลอยด์ (Colloid) ทันที!',
      hasSlider: false
    },
    filtration: {
      apparatus: 'FUNNEL & FILTER PAPER SETUP',
      kicker: 'หลักการ: ขนาดอนุภาค (Particle Size) และสภาพการละลาย',
      title: 'การกรอง (Filtration)',
      mixture: 'สารแขวนลอย: ผงถ่านกัมมันต์ (Activated Carbon) + น้ำเกลือ',
      principle: 'ใช้แผ่นกั้นที่มีรูพรุนขนาดเล็ก (Filter Medium) เช่น กระดาษกรอง ซึ่งยอมให้โมเลกุลของน้ำและไอออนของเกลือที่ละลายน้ำไหลผ่านลงไปได้ ส่วนอนุภาคของแข็งที่ไม่ละลายน้ำ (ขนาดใหญ่กว่ารูพรุนกระดาษกรองประมาณ 10⁻⁴ cm) จะถูกกักไว้ด้านบน',
      formulaStd: 'Particle Diameter (Solid) > Pore Size (Filter Paper) > Particle Diameter (Solute)',
      formulaThai: 'คำแปลสูตร: ขนาดของแข็งที่ไม่ละลายน้ำ > ขนาดรูพรุนกระดาษกรอง > ขนาดอนุภาคสารละลาย (ของแข็งจึงค้างอยู่ด้านบน ส่วนสารละลายไหลผ่านลงด้านล่าง)',
      fractions: [
        { name: 'กากตะกอน (Residue)', desc: 'ของแข็งที่ไม่ละลายน้ำซึ่งค้างอยู่บนกระดาษกรอง' },
        { name: 'สารละลายใส (Filtrate)', desc: 'ของเหลวหรือสารละลายที่ไหลผ่านกระดาษกรองลงสู่ภาชนะรับ' }
      ],
      realWorld: 'ข้อควรระวังในการทดลอง: หากสารผสมเป็น "เกลือแกงปนทราย" ต้องเติมน้ำลงไปละลายเกลือก่อน (Dissolution) แล้วจึงนำไปกรอง จากนั้นนำน้ำเกลือที่กรองได้ไประเหยแห้ง',
      hasSlider: false
    },
    evaporation: {
      apparatus: 'EVAPORATING DISH & BUNSEN BURNER',
      kicker: 'หลักการ: จุดเดือดต่างกันมาก (ตัวละลายไม่ระเหยและทนความร้อนสูง)',
      title: 'การระเหยแห้ง (Evaporation to Dryness)',
      mixture: 'สารละลายเนื้อเดียว: น้ำเกลือ (NaCl จุดเดือด 1,413°C ในน้ำจุดเดือด 100°C)',
      principle: 'ให้ความร้อนแก่สารละลายในถ้วยระเหย (Evaporating Dish) จนตัวทำละลาย (น้ำ) ดูดความร้อนและเปลี่ยนสถานะกลายเป็นไอระเหยออกไปจนหมด เหลือเพียงเนื้อของแข็ง (ตัวละลาย) แห้งติดอยู่ก้นภาชนะ วิธีนี้เหมาะกับสารที่ทนความร้อนสูงโดยไม่สลายตัว',
      formulaStd: 'q = m · Lᵥ   (เมื่อตัวทำละลายเปลี่ยนสถานะจากของเหลวเป็นไอจนหมด)',
      formulaThai: 'คำแปลสูตร: ปริมาณความร้อนที่ใช้ในการระเหย = มวลของตัวทำละลาย × ความร้อนแฝงจำเพาะของการกลายเป็นไอ (น้ำดูดความร้อนจนระเหยหมด เหลือเกลือแห้ง)',
      fractions: [
        { name: 'ของแข็งแห้ง (Dry Solid)', desc: 'เกลือแกง (NaCl) แห้งสนิทติดก้นถ้วยระเหย (ได้ปริมาณครบถ้วน 100%)' },
        { name: 'ไอตัวทำละลาย (Vapor)', desc: 'ไอน้ำระเหยสู่อากาศ (ไม่ได้เก็บน้ำกลับมาใช้)' }
      ],
      realWorld: 'ข้อจำกัดสำคัญ: ห้ามใช้วิธีระเหยแห้งกับ "น้ำตาลซูโครส" เพราะเมื่อน้ำระเหยหมด น้ำตาลจะได้รับความร้อนสูงเกินไปจนไหม้กลายเป็นคาร์บอนสีดำ (Caramelization/Decomposition)',
      hasSlider: true,
      sliderLabel: 'ความร้อนตะเกียง:',
      min: 50, max: 110, val: 95, unit: ' °C'
    },
    crystallization: {
      apparatus: 'SATURATED SOLUTION & COOLING BATH',
      kicker: 'หลักการ: สภาพละลายได้ (Solubility) ลดลงเมื่ออุณหภูมิลดลง',
      title: 'การตกผลึก (Crystallization)',
      mixture: 'สารละลายอิ่มตัวร้อน: คอปเปอร์(II) ซัลเฟต (CuSO₄) ที่มีสิ่งเจือปนเล็กน้อย',
      principle: 'ละลายสารในตัวทำละลายร้อนจัดจนได้ "สารละลายอิ่มตัว (Saturated Solution)" แล้วปล่อยให้เย็นตัวลงอย่างช้าๆ เนื่องจากของแข็งส่วนใหญ่ละลายน้ำได้น้อยลงเมื่ออุณหภูมิต่ำลง ตัวละลายส่วนเกินจะแยกตัวออกมาจัดเรียงโมเลกุลอย่างเป็นระเบียบกลายเป็นผลึกบริสุทธิ์ โดยทิ้งสิ่งเจือปนไว้ในสารละลายที่เหลือ',
      formulaStd: 'Mass of Crystal = S(T_high) − S(T_low)',
      formulaThai: 'คำแปลสูตร: มวลของผลึกที่เกิดขึ้น = ปริมาณสารที่ละลายได้สูงสุด ณ อุณหภูมิสูง − ปริมาณสารที่ละลายได้สูงสุด ณ อุณหภูมิต่ำ',
      fractions: [
        { name: 'ผลึกบริสุทธิ์ (Pure Crystals)', desc: 'ผลึกทรงเรขาคณิตที่มีความบริสุทธิ์สูงกว่าการระเหยแห้ง' },
        { name: 'สารละลายแม่ (Mother Liquor)', desc: 'สารละลายที่เหลือซึ่งกักเก็บสิ่งเจือปนเอาไว้' }
      ],
      realWorld: 'ทำไมผลึกถึงเม็ดใหญ่และสวย? ยิ่งปล่อยให้เย็นตัวลง "อย่างช้าๆ" ไอออนหรือโมเลกุลจะมีเวลาจัดเรียงตัวเข้าสู่โครงสร้างผลึกได้อย่างสมบูรณ์',
      hasSlider: true,
      sliderLabel: 'อุณหภูมิสารละลาย:',
      min: 20, max: 90, val: 25, unit: ' °C'
    },
    simple_distillation: {
      apparatus: 'SIMPLE DISTILLATION FLASK & CONDENSER',
      kicker: 'หลักการ: ความแตกต่างของจุดเดือดที่ต่างกันมาก (> 25–30°C)',
      title: 'การกลั่นแบบธรรมดา (Simple Distillation)',
      mixture: 'สารละลายน้ำทะเล / น้ำเกลือ (เก็บทั้งน้ำบริสุทธิ์และเกลือ)',
      principle: 'ใช้แยกตัวทำละลายที่ระเหยง่ายออกจากตัวละลายไม่ระเหย เมื่อต้มจนถึงจุดเดือด (100°C) ไอน้ำจะลอยผ่านเข้าสู่ "เครื่องควบแน่นแบบลีบิก (Liebig Condenser)" ที่มีน้ำเย็นไหลสวนทาง (Counter-current) เพื่อดึงความร้อนออก ทำให้ไอควบแน่นกลับเป็นของเหลวบริสุทธิ์',
      formulaStd: 'ΔT_b = T_b(สูง) − T_b(ต่ำ) > 25°C',
      formulaThai: 'คำแปลสูตร: ผลต่างจุดเดือด = จุดเดือดของสารที่เดือดยาก − จุดเดือดของสารที่เดือดง่าย ต้องต่างกันมากกว่า 25 องศาเซลเซียส จึงจะแยกได้บริสุทธิ์ในรอบเดียว',
      fractions: [
        { name: 'สารกลั่น (Distillate)', desc: 'น้ำกลั่นบริสุทธิ์ ปราศจากไอออนของเกลือ' },
        { name: 'กากในฟลาสก์ (Residue)', desc: 'เกลือแกงตกค้างอยู่ในขวดกลั่น' }
      ],
      realWorld: 'เทคนิคระดับ IJSO: น้ำหล่อเย็นในเครื่องควบแน่นต้องต่อเข้า "ทางด้านล่าง" และไหลออก "ทางด้านบน" เสมอ เพื่อให้น้ำเต็มท่อหล่อเย็นตลอดเวลาและแลกเปลี่ยนความร้อนได้ดีที่สุด',
      hasSlider: true,
      sliderLabel: 'อุณหภูมิฮีตเตอร์:',
      min: 40, max: 115, val: 102, unit: ' °C',
      boilThreshold: 100
    },
    fractional_distillation: {
      apparatus: 'FRACTIONATING COLUMN & CONDENSER',
      kicker: 'หลักการ: จุดเดือดใกล้เคียงกัน + การควบแน่นซ้ำในหอกลั่น',
      title: 'การกลั่นลำดับส่วน (Fractional Distillation)',
      mixture: 'ของเหลวเนื้อเดียว: เอทานอล (จุดเดือด 78.4°C) + น้ำ (จุดเดือด 100°C)',
      principle: 'เมื่อของเหลว 2 ชนิดมีจุดเดือดใกล้เคียงกัน (< 25°C) หากกลั่นธรรมดาจะมีไอปนกันออกมา จึงต้องติดตั้ง "หอกลั่นลำดับส่วน (Fractionating Column)" ที่บรรจุลูกปัดแก้ว ไอของน้ำที่ติดขึ้นมาจะชนลูกปัดแก้วที่เย็นกว่าแล้วควบแน่นไหลกลับลงฟลาสก์ ส่วนไอเอทานอลที่มีจุดเดือดต่ำกว่าจะผ่านขึ้นยอดหอกลั่นไปควบแน่นได้ก่อน',
      formulaStd: 'ΔT_b = T_b(สูง) − T_b(ต่ำ) < 25°C   (ต้องใช้หอกลั่นช่วยแยก)',
      formulaThai: 'คำแปลสูตร: ผลต่างจุดเดือดน้อยกว่า 25 องศาเซลเซียส (เช่น 100°C − 78.4°C = 21.6°C) จึงต้องอาศัยการระเหยและควบแน่นซ้ำหลายรอบบนผิวลูกปัดแก้ว',
      fractions: [
        { name: 'ส่วนกลั่นที่ 1 (78.4°C)', desc: 'เอทานอลความบริสุทธิ์สูง กลั่นออกมาก่อน' },
        { name: 'ส่วนกลั่นที่ 2 (100°C)', desc: 'น้ำบริสุทธิ์ (เมื่ออุณหภูมิเพิ่มถึง 100°C)' }
      ],
      realWorld: 'การประยุกต์ใช้: หอกลั่นน้ำมันดิบในโรงกลั่นปิโตรเลียม ใช้หลักการนี้แยกแก๊สหุงต้ม น้ำมันเบนซิน น้ำมันก๊าด น้ำมันดีเซล และยางมะตอยตามช่วงจุดเดือด',
      hasSlider: true,
      sliderLabel: 'อุณหภูมิยอดหอกลั่น:',
      min: 40, max: 110, val: 79, unit: ' °C',
      boilThreshold: 78
    },
    steam_distillation: {
      apparatus: 'STEAM GENERATOR + HERBAL FLASK + CONDENSER',
      kicker: 'หลักการ: กฎความดันไอรวม (Dalton’s Law) สกัดสารที่ไม่ละลายน้ำ',
      title: 'การกลั่นด้วยไอน้ำ (Steam Distillation)',
      mixture: 'ใบยูคาลิปตัส / ผิวมะกรูด (น้ำมันหอมระเหย) + ไอน้ำร้อน',
      principle: 'สารอินทรีย์บางชนิดมีจุดเดือดสูงมาก (เช่น 180–200°C) หากต้มตรงๆ จะไหม้และสลายตัว แต่เมื่อผ่านไอน้ำร้อนเข้าไปในสารที่ไม่ละลายน้ำ ความดันไอของน้ำและน้ำมันจะช่วยกันดันให้สารเดือดกลายเป็นไอออกมารวมกันที่อุณหภูมิ "ต่ำกว่า 100°C" เมื่อควบแน่นแล้ว น้ำมันหอมระเหยจะแยกชั้นลอยอยู่เหนือน้ำ',
      formulaStd: 'P_atm = P°_water + P°_oil   ⇒   T_boil < 100°C',
      formulaThai: 'คำแปลสูตร: ความดันบรรยากาศ = ความดันไอบริสุทธิ์ของน้ำ + ความดันไอบริสุทธิ์ของน้ำมัน (เนื่องจากช่วยกันสร้างความดันไอ สารผสมจึงเดือดที่อุณหภูมิต่ำกว่า 100°C)',
      fractions: [
        { name: 'น้ำมันหอมระเหย (Essential Oil)', desc: 'ไม่ละลายน้ำและมีความหนาแน่นต่ำกว่า จึงลอยเป็นชั้นบน' },
        { name: 'น้ำกลั่นสมุนไพร (Hydrosol)', desc: 'ชั้นน้ำด้านล่างที่แยกออกจากน้ำมันอย่างชัดเจน' }
      ],
      realWorld: 'เงื่อนไข 3 ข้อของการกลั่นด้วยไอน้ำ: สารที่ต้องการแยกต้อง (1) ระเหยง่ายเมื่อโดนไอน้ำ (2) ไม่ละลายน้ำ และ (3) ไม่ทำปฏิกิริยากับน้ำ',
      hasSlider: true,
      sliderLabel: 'อุณหภูมิหม้อต้มไอน้ำ:',
      min: 50, max: 110, val: 95, unit: ' °C',
      boilThreshold: 90
    },
    extraction: {
      apparatus: 'SEPARATING FUNNEL (กรวยแยก)',
      kicker: 'หลักการ: สภาพมีขั้ว (Like Dissolves Like) และความหนาแน่น (Density)',
      title: 'การสกัดด้วยตัวทำละลาย (Solvent Extraction)',
      mixture: 'สารละลายไอโอดีน (I₂) ในน้ำ + ตัวทำละลายไม่มีขั้ว (เฮกเซน d = 0.66 g/cm³)',
      principle: 'อาศัยหลัก "Like Dissolves Like" (สารมีขั้วละลายในตัวทำละลายมีขั้ว สารไม่มีขั้วละลายในตัวทำละลายไม่มีขั้ว) เมื่อเขย่าสารละลายไอโอดีนในน้ำร่วมกับเฮกเซน ไอโอดีน (ไม่มีขั้ว) จะย้ายไปละลายในชั้นเฮกเซนได้ดีกว่ามาก และแยกชั้นตามความหนาแน่นในกรวยแยก (Separating Funnel)',
      formulaStd: 'K_D = C_organic / C_aqueous    และ    D = m / V',
      formulaThai: 'คำแปลสูตร: ค่าสัมประสิทธิ์การกระจายตัว = ความเข้มข้นในชั้นอินทรีย์ ÷ ความเข้มข้นในชั้นน้ำ • ความหนาแน่น = มวล ÷ ปริมาตร (สารที่ความหนาแน่นสูงกว่าจะอยู่ชั้นล่าง)',
      fractions: [
        { name: 'ชั้นล่าง: น้ำ (d = 1.00 g/cm³)', desc: 'ความหนาแน่นสูงกว่า ไขออกทางก๊อกด้านล่างก่อน' },
        { name: 'ชั้นบน: เฮกเซน + ไอโอดีน (d = 0.66 g/cm³)', desc: 'ความหนาแน่นต่ำกว่า ลอยอยู่ชั้นบน (สีม่วงเข้ม)' }
      ],
      realWorld: 'ข้อควรจำในห้องแล็บ: ก่อนไขของเหลวออกจากกรวยแยก ต้อง "ดึงจุกแก้วด้านบนออกก่อน" เสมอ เพื่อให้อากาศภายนอกเข้าไปแทนที่ ไม่เช่นนั้นจะเกิดสุญญากาศและของเหลวไม่ไหล',
      hasSlider: false
    },
    seed_oil: {
      apparatus: 'SOLID-LIQUID EXTRACTION + SOLVENT RECOVERY',
      kicker: 'หลักการ: การชะละลายไขมัน (Leaching) + การกลั่นแยกตัวทำละลาย',
      title: 'การสกัดน้ำมันจากเมล็ดพืช (Seed Oil Extraction)',
      mixture: 'เมล็ดถั่วเหลือง / เมล็ดทานตะวันบดละเอียด + ตัวทำละลายเฮกเซน (Hexane)',
      principle: 'เมล็ดพืชมีน้ำมัน (ไตรกลีเซอไรด์ — ไม่มีขั้ว) แทรกอยู่ในเนื้อเยื่อพืช จึงต้องทำเป็น 2 ขั้นตอน: (ขั้นที่ 1) แช่เมล็ดพืชบดในตัวทำละลายไม่มีขั้ว เช่น เฮกเซน (จุดเดือด 69°C) เพื่อชะละลายน้ำมันออกมา แล้วกรองกากพืชทิ้ง (ขั้นที่ 2) นำสารละลายน้ำมันไปกลั่นที่ 70°C เพื่อระเหยเฮกเซนกลับไปใช้ใหม่ เหลือเพียงน้ำมันพืชบริสุทธิ์',
      formulaStd: '% Oil Yield = (m_oil / m_seed) × 100',
      formulaThai: 'คำแปลสูตร: ร้อยละผลผลิตน้ำมันพืช = (มวลของน้ำมันพืชที่สกัดได้ ÷ มวลของเมล็ดพืชเริ่มต้น) × 100',
      fractions: [
        { name: 'น้ำมันพืชบริสุทธิ์ (Vegetable Oil)', desc: 'ไตรกลีเซอไรด์บริสุทธิ์ที่เหลืออยู่ในฟลาสก์หลังกลั่นไล่เฮกเซน' },
        { name: 'ตัวทำละลายเฮกเซน (Recovered Hexane)', desc: 'ควบแน่นกลับมาใช้สกัดรอบต่อไปได้ (ประหยัดและปลอดภัย)' }
      ],
      realWorld: 'ทำไมไม่ใช้น้ำสกัดน้ำมันพืช? เพราะน้ำมันพืชเป็นโมเลกุลไม่มีขั้ว (Nonpolar) จึงไม่ละลายในน้ำที่มีขั้ว แต่ละลายได้ดีมากในเฮกเซนซึ่งไม่มีขั้วเหมือนกัน',
      hasSlider: false
    },
    chromatography: {
      apparatus: 'PAPER CHROMATOGRAPHY CHAMBER (IJSO ANALYSIS)',
      kicker: 'หลักการ: สมดุลระหว่างการละลาย (Mobile Phase) และการดูดซับ (Stationary Phase)',
      title: 'โครมาโทกราฟี (Paper Chromatography & ค่า Rf)',
      mixture: 'หมึกสีผสม 3 ชนิด: สีน้ำเงิน (มีขั้วสูง) • สีเหลือง (มีขั้วปานกลาง) • สีแดง (มีขั้วต่ำ)',
      principle: 'แยกสารปริมาณน้อยๆ โดยใช้ 2 เฟส: (1) เฟสคงที่ (Stationary Phase) คือ กระดาษกรองเซลลูโลส (ซึ่งมีหมู่ -OH ที่มีขั้ว) (2) เฟสเคลื่อนที่ (Mobile Phase) คือ ตัวทำละลายที่ซึมขึ้นไปตามกระดาษ • หากใช้ตัวทำละลายที่มีขั้วสูง สารที่มีขั้วสูงจะละลายในตัวทำละลายได้ดีจึงเคลื่อนที่ไปได้ไกล (ค่า Rf สูง) แต่ถ้าเปลี่ยนเป็นตัวทำละลายไม่มีขั้ว สารที่มีขั้วต่ำจะเคลื่อนที่ได้ไกลกว่าแทน!',
      formulaStd: 'R_f = d_substance / d_solvent    (โดยค่า 0 ≤ R_f ≤ 1 เสมอ)',
      formulaThai: 'คำแปลสูตร: ค่าอัตราการเคลื่อนที่ (Rf) = ระยะทางที่สารเคลื่อนที่จากจุดเริ่มต้น ÷ ระยะทางที่ตัวทำละลายเคลื่อนที่จากจุดเริ่มต้น (ไม่มีหน่วย และมีค่าไม่เกิน 1)',
      fractions: [
        { name: 'เฟสเคลื่อนที่ (Mobile Phase)', desc: 'ตัวทำละลายที่พาตัวละลายเคลื่อนที่ไปบนกระดาษ (ยิ่งละลายดียิ่งไปไกล)' },
        { name: 'เฟสคงที่ (Stationary Phase)', desc: 'กระดาษกรองที่คอยดูดซับสารไว้ (ยิ่งถูกดูดซับมากยิ่งเคลื่อนที่ช้า)' }
      ],
      realWorld: 'กฎเหล็กข้อสอบ IJSO: (1) เส้นจุดเริ่มต้น (Baseline) ต้องขีดด้วย "ดินสอ" เท่านั้น ห้ามใช้ปากกาเพราะหมึกปากกาจะละลายปนไปกับตัวทำละลาย (2) ระดับตัวทำละลายในโหลต้องอยู่ "ต่ำกว่า" จุดเริ่มต้นเสมอ ไม่เช่นนั้นสารตัวอย่างจะละลายลงก้นโหลหมด!',
      hasSlider: false
    }
  };

  let currentMethod = 'classification';
  let isRunning = false;
  let progress = 0;

  const canvas = document.getElementById('sepCanvas');
  const ctx = canvas.getContext('2d');
  const startSimBtn = document.getElementById('startSimBtn');
  const resetSimBtn = document.getElementById('resetSimBtn');
  const simStatusText = document.getElementById('simStatusText');
  const extraControlWrap = document.getElementById('extraControlWrap');
  const paramSlider = document.getElementById('paramSlider');
  const paramLabel = document.getElementById('paramLabel');
  const paramValue = document.getElementById('paramValue');
  const chromatoExtraPanel = document.getElementById('chromatoExtraPanel');
  const solventPolaritySelect = document.getElementById('solventPolaritySelect');
  const rfLiveOutput = document.getElementById('rfLiveOutput');

  function selectMethod(methodKey) {
    currentMethod = methodKey;
    isRunning = false;
    progress = 0;
    startSimBtn.textContent = '▶ เริ่มการทดลอง';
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

    const formulaBox = document.getElementById('formulaBox');
    if (info.formulaStd) {
      formulaBox.classList.remove('hidden');
      document.getElementById('formulaStandard').textContent = info.formulaStd;
      document.getElementById('formulaThai').textContent = info.formulaThai;
    } else {
      formulaBox.classList.add('hidden');
    }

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

    chromatoExtraPanel.classList.toggle('hidden', methodKey !== 'chromatography');
    if (methodKey === 'chromatography') {
      rfLiveOutput.textContent = 'กด "▶ เริ่มการทดลอง" เพื่อดูการแยกแถบสีและค่า Rf แบบเรียลไทม์';
    }
  }

  document.querySelectorAll('.m-tab').forEach(tab => {
    tab.addEventListener('click', () => selectMethod(tab.dataset.method));
  });

  paramSlider.addEventListener('input', () => {
    const info = methodsData[currentMethod];
    paramValue.textContent = `${paramSlider.value}${info.unit || ''}`;
  });

  solventPolaritySelect.addEventListener('change', () => {
    progress = 0;
    isRunning = true;
    startSimBtn.textContent = '⏸ หยุดชั่วคราว';
  });

  startSimBtn.addEventListener('click', () => {
    if (progress >= 1) progress = 0;
    isRunning = !isRunning;
    startSimBtn.textContent = isRunning ? '⏸ หยุดชั่วคราว' : '▶ ดำเนินการต่อ';
    simStatusText.textContent = isRunning ? 'กำลังดำเนินการ...' : 'หยุดชั่วคราว';
  });

  resetSimBtn.addEventListener('click', () => {
    isRunning = false;
    progress = 0;
    startSimBtn.textContent = '▶ เริ่มการทดลอง';
    simStatusText.textContent = 'พร้อมเริ่มการทดลอง';
    if (currentMethod === 'chromatography') {
      rfLiveOutput.textContent = 'กด "▶ เริ่มการทดลอง" เพื่อดูการแยกแถบสีและค่า Rf แบบเรียลไทม์';
    }
  });

  // ==========================================
  // 3. วาดแอนิเมชันบน CANVAS ทั้ง 10 โมดูล
  // ==========================================
  function drawGlasswareOutline(ctx) {
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2.5;
  }

  function renderFrame() {
    const info = methodsData[currentMethod];
    const currentTemp = Number(paramSlider.value);
    const threshold = info.boilThreshold || 0;
    const canProceed = !threshold || currentTemp >= threshold;

    if (isRunning && progress < 1) {
      if (canProceed) {
        const speedFactor = info.hasSlider ? (currentTemp / 85) : 1;
        progress = Math.min(1, progress + 0.0045 * speedFactor);
        simStatusText.textContent = 'กำลังดำเนินการทดลอง...';
        if (progress >= 1) {
          isRunning = false;
          startSimBtn.textContent = '▶ ทดลองอีกครั้ง';
          simStatusText.textContent = '✓ การทดลองเสร็จสมบูรณ์';
        }
      } else {
        simStatusText.textContent = `⚠ อุณหภูมิยังไม่ถึงจุดเดือด (${threshold}°C)`;
      }
    }

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    if (currentMethod === 'classification') drawClassification(ctx, progress);
    else if (currentMethod === 'filtration') drawFiltration(ctx, progress);
    else if (currentMethod === 'evaporation') drawEvaporation(ctx, progress);
    else if (currentMethod === 'crystallization') drawCrystallization(ctx, progress);
    else if (currentMethod === 'simple_distillation') drawSimpleDistillation(ctx, progress);
    else if (currentMethod === 'fractional_distillation') drawFractionalDistillation(ctx, progress);
    else if (currentMethod === 'steam_distillation') drawSteamDistillation(ctx, progress);
    else if (currentMethod === 'extraction') drawExtraction(ctx, progress);
    else if (currentMethod === 'seed_oil') drawSeedOilExtraction(ctx, progress);
    else if (currentMethod === 'chromatography') drawChromatography(ctx, progress);

    requestAnimationFrame(renderFrame);
  }

  // 0. สารละลาย คอลลอยด์ สารแขวนลอย (Tyndall Effect)
  function drawClassification(ctx, p) {
    drawGlasswareOutline(ctx);
    const beakers = [
      { x: 75,  title: '1. สารละลาย', sub: 'Solution (< 1 nm)', fill: 'rgba(56, 189, 248, 0.22)', tyndall: false, settle: false },
      { x: 200, title: '2. คอลลอยด์', sub: 'Colloid (1-1000 nm)', fill: 'rgba(226, 232, 240, 0.38)', tyndall: true,  settle: false },
      { x: 325, title: '3. แขวนลอย', sub: 'Suspension (> 1000 nm)', fill: 'rgba(180, 140, 95, 0.42)', tyndall: true,  settle: true }
    ];

    // ไฟฉายเลเซอร์ด้านซ้าย
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(14, 182, 34, 18);
    ctx.fillStyle = '#fca5a5';
    ctx.fillRect(48, 186, 6, 10);

    beakers.forEach((b) => {
      ctx.strokeStyle = '#94a3b8';
      ctx.strokeRect(b.x, 125, 95, 135);
      ctx.fillStyle = b.fill;
      ctx.fillRect(b.x + 2, 150, 91, 108);

      // อนุภาคภายใน
      if (b.settle) {
        // ตกตะกอนเมื่อเวลาผ่านไป (p)
        ctx.fillStyle = '#92400e';
        for (let i = 0; i < 22; i++) {
          const px = b.x + 10 + ((i * 17) % 75);
          const basePy = 165 + ((i * 29) % 85);
          const py = basePy + p * (252 - basePy);
          ctx.beginPath();
          ctx.arc(px, py, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (b.tyndall) {
        // อนุภาคคอลลอยด์กระจายสม่ำเสมอไม่ตกตะกอน
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        for (let i = 0; i < 18; i++) {
          const px = b.x + 10 + ((i * 23) % 75);
          const py = 160 + ((i * 31) % 90);
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // ลำแสงเลเซอร์ (Tyndall Effect) เมื่อกดเริ่ม
      if (p > 0.05) {
        ctx.fillStyle = b.tyndall ? 'rgba(248, 113, 113, 0.72)' : 'rgba(248, 113, 113, 0.1)';
        ctx.fillRect(b.x + 2, 188, 91, 6);
      }

      drawLabels(ctx, [
        [b.title, b.x + 47, 282],
        [b.sub, b.x + 47, 298],
        [p > 0.05 ? (b.tyndall ? 'เกิดทินดอลล์ ✓' : 'ไม่เห็นลำแสง ✕') : '', b.x + 47, 112]
      ]);
    });

    if (p > 0.05) {
      // เส้นแสงระหว่างบีกเกอร์
      ctx.fillStyle = 'rgba(248, 113, 113, 0.65)';
      ctx.fillRect(54, 189, 21, 4);
      ctx.fillRect(170, 189, 30, 4);
      ctx.fillRect(295, 189, 30, 4);
      ctx.fillRect(420, 189, 45, 4);
    }
  }

  // 1. การกรอง (Filtration)
  function drawFiltration(ctx, p) {
    drawGlasswareOutline(ctx);
    ctx.strokeRect(175, 230, 130, 125);
    const waterH = p * 85;
    if (waterH > 0) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.fillRect(177, 353 - waterH, 126, waterH);
    }

    ctx.beginPath();
    ctx.moveTo(155, 75);
    ctx.lineTo(325, 75);
    ctx.lineTo(250, 185);
    ctx.lineTo(250, 245);
    ctx.lineTo(230, 245);
    ctx.lineTo(230, 185);
    ctx.closePath();
    ctx.stroke();

    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(165, 82);
    ctx.lineTo(240, 178);
    ctx.lineTo(315, 82);
    ctx.stroke();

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

    ctx.fillStyle = '#1e293b';
    for (let i = 0; i < 24; i++) {
      const rx = 205 + ((i * 19) % 70);
      const ry = 132 + ((i * 13) % 38);
      ctx.beginPath();
      ctx.arc(rx, ry, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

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

  // 2. การระเหยแห้ง (Evaporation to Dryness)
  function drawEvaporation(ctx, p) {
    const temp = Number(paramSlider.value);
    drawGlasswareOutline(ctx);
    ctx.fillStyle = '#334155';
    ctx.fillRect(205, 315, 70, 45);
    if (p < 0.96) {
      const flameH = (temp / 100) * 36;
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.ellipse(240, 294, 12, flameH * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // ถ้วยระเหย (Evaporating Dish)
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(240, 210, 82, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();

    // น้ำเกลือระเหยจนหมด (p -> 1 น้ำหายหมด)
    const waterRemain = Math.max(0, 1 - p);
    if (waterRemain > 0.02) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.beginPath();
      ctx.arc(240, 212, 76, (0.5 - 0.36 * waterRemain) * Math.PI, (0.5 + 0.36 * waterRemain) * Math.PI);
      ctx.fill();
    }

    // ไอน้ำพุ่งขึ้น
    if (p > 0.03 && p < 0.96) {
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.6)';
      ctx.lineWidth = 2;
      [-32, 0, 32].forEach((dx, i) => {
        const wy = 195 - ((Date.now() / 10 + i * 35) % 95);
        ctx.beginPath();
        ctx.arc(240 + dx, wy, 8, 0, Math.PI);
        ctx.stroke();
      });
    }

    // เกลือแห้งติดก้นถ้วย
    if (p > 0.35) {
      ctx.fillStyle = '#f8fafc';
      const saltAmt = Math.floor((p - 0.35) * 35);
      for (let i = 0; i < saltAmt; i++) {
        ctx.fillRect(195 + (i % 15) * 6, 276 - Math.floor(i / 15) * 4, 4, 3);
      }
    }

    drawLabels(ctx, [
      ['ไอน้ำระเหยออกทั้งหมด', 360, 120],
      [p >= 0.95 ? 'เหลือเกลือแห้ง 100% (NaCl)' : `น้ำระเหยไปแล้ว ${Math.round(p * 100)}%`, 360, 265]
    ]);
  }

  // 3. การตกผลึก (Crystallization)
  function drawCrystallization(ctx, p) {
    drawGlasswareOutline(ctx);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(240, 200, 86, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();

    // สารละลายสีฟ้ายังคงอยู่ (Mother Liquor)
    ctx.fillStyle = 'rgba(14, 165, 233, 0.45)';
    ctx.beginPath();
    ctx.arc(240, 202, 80, 0.14 * Math.PI, 0.86 * Math.PI);
    ctx.fill();

    // ผลึก CuSO4 ก่อตัวขึ้นในสารละลาย
    const crystalCount = Math.floor(p * 14);
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < crystalCount; i++) {
      const cx = 195 + (i % 7) * 14;
      const cy = 264 - Math.floor(i / 7) * 11;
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
      ['สารละลายแม่ (กักเก็บสิ่งเจือปน)', 360, 185],
      [`ผลึกบริสุทธิ์ (${Math.round(p * 100)}%)`, 360, 260]
    ]);
  }

  // 4.1 การกลั่นแบบธรรมดา (Simple Distillation)
  function drawSimpleDistillation(ctx, p) {
    const temp = Number(paramSlider.value);
    const canBoil = temp >= 100;
    drawGlasswareOutline(ctx);

    ctx.beginPath();
    ctx.arc(110, 255, 50, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(101, 148, 18, 57);

    const liqLevel = Math.max(0.25, 0.85 - p * 0.5);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.beginPath();
    ctx.arc(110, 255, 46, (1 - liqLevel) * Math.PI, liqLevel * Math.PI);
    ctx.fill();

    if (p > 0.2) {
      ctx.fillStyle = '#f8fafc';
      for (let i = 0; i < Math.floor(p * 12); i++) {
        ctx.fillRect(92 + (i % 6) * 6, 294 - Math.floor(i / 6) * 5, 4, 4);
      }
    }

    ctx.fillStyle = canBoil ? '#ef4444' : '#f59e0b';
    ctx.fillRect(75, 312, 70, 15);

    ctx.strokeStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(119, 162);
    ctx.lineTo(355, 238);
    ctx.stroke();

    ctx.fillStyle = 'rgba(34, 211, 238, 0.2)';
    ctx.strokeStyle = '#22d3ee';
    ctx.beginPath();
    ctx.moveTo(160, 162);
    ctx.lineTo(322, 214);
    ctx.lineTo(314, 238);
    ctx.lineTo(152, 186);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#94a3b8';
    ctx.strokeRect(335, 265, 75, 85);
    const collectedH = p * 60;
    if (collectedH > 0) {
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(337, 348 - collectedH, 71, collectedH);
    }

    if (p > 0.02 && p < 0.98 && canBoil) {
      const t = (Date.now() / 850) % 1;
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.arc(119 + t * 236, 162 + t * 76, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    drawLabels(ctx, [
      ['ฟลาสก์น้ำเกลือ (เหลือเกลือ)', 110, 348],
      ['เครื่องควบแน่น (Liebig)', 255, 160],
      ['น้ำกลั่นบริสุทธิ์ (100°C)', 372, 250]
    ]);
  }

  // 4.2 การกลั่นลำดับส่วน (Fractional Distillation)
  function drawFractionalDistillation(ctx, p) {
    const temp = Number(paramSlider.value);
    const canBoil = temp >= 78;
    const isWaterBoiling = temp >= 100;
    drawGlasswareOutline(ctx);

    ctx.beginPath();
    ctx.arc(110, 275, 46, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeRect(98, 95, 24, 134);
    ctx.fillStyle = 'rgba(148, 163, 184, 0.55)';
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 2; col++) {
        ctx.beginPath();
        ctx.arc(105 + col * 10 + (row % 2) * 2, 125 + row * 11, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = 'rgba(168, 85, 247, 0.45)';
    ctx.beginPath();
    ctx.arc(110, 275, 42, 0.12 * Math.PI, 0.88 * Math.PI);
    ctx.fill();

    ctx.fillStyle = canBoil ? '#ef4444' : '#f59e0b';
    ctx.fillRect(75, 328, 70, 14);

    ctx.strokeStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(122, 112);
    ctx.lineTo(355, 215);
    ctx.stroke();

    ctx.fillStyle = 'rgba(34, 211, 238, 0.2)';
    ctx.strokeStyle = '#22d3ee';
    ctx.beginPath();
    ctx.moveTo(165, 118);
    ctx.lineTo(320, 186);
    ctx.lineTo(311, 208);
    ctx.lineTo(156, 140);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#94a3b8';
    ctx.strokeRect(335, 245, 75, 95);
    const collectedH = p * 68;
    if (collectedH > 0) {
      ctx.fillStyle = isWaterBoiling ? '#38bdf8' : '#4ade80';
      ctx.fillRect(337, 338 - collectedH, 71, collectedH);
    }

    if (p > 0.02 && p < 0.98 && canBoil) {
      const t = (Date.now() / 900) % 1;
      ctx.fillStyle = isWaterBoiling ? '#38bdf8' : '#4ade80';
      ctx.beginPath();
      ctx.arc(122 + t * 233, 112 + t * 103, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    drawLabels(ctx, [
      ['หอกลั่น (ลูกปัดแก้ว)', 110, 82],
      ['ฟลาสก์เอทานอล + น้ำ', 110, 358],
      [isWaterBoiling ? 'ส่วนกลั่นที่ 2: น้ำ (100°C)' : 'ส่วนกลั่นที่ 1: เอทานอล (78.4°C)', 365, 230]
    ]);
  }

  // 4.3 การกลั่นด้วยไอน้ำ (Steam Distillation)
  function drawSteamDistillation(ctx, p) {
    const temp = Number(paramSlider.value);
    const canBoil = temp >= 90;
    drawGlasswareOutline(ctx);

    ctx.strokeRect(35, 205, 72, 115);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.5)';
    ctx.fillRect(37, 255, 68, 63);
    ctx.fillStyle = canBoil ? '#ef4444' : '#f59e0b';
    ctx.fillRect(42, 325, 58, 12);

    ctx.beginPath();
    ctx.arc(190, 255, 46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#22c55e';
    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      ctx.ellipse(168 + (i % 4) * 14, 240 + Math.floor(i / 4) * 11, 7, 3.5, i, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(71, 205);
    ctx.lineTo(71, 145);
    ctx.lineTo(182, 145);
    ctx.lineTo(182, 235);
    ctx.moveTo(198, 210);
    ctx.lineTo(198, 140);
    ctx.lineTo(365, 215);
    ctx.stroke();

    ctx.fillStyle = 'rgba(34, 211, 238, 0.2)';
    ctx.strokeStyle = '#22d3ee';
    ctx.beginPath();
    ctx.moveTo(232, 145);
    ctx.lineTo(335, 192);
    ctx.lineTo(327, 212);
    ctx.lineTo(224, 165);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#94a3b8';
    ctx.strokeRect(335, 245, 85, 100);
    const totalH = p * 72;
    if (totalH > 0) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.5)';
      ctx.fillRect(337, 343 - totalH * 0.78, 81, totalH * 0.78);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(337, 343 - totalH, 81, totalH * 0.22);
    }

    if (p > 0.02 && p < 0.98 && canBoil) {
      const t = (Date.now() / 900) % 1;
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(198 + t * 167, 140 + t * 75, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    drawLabels(ctx, [
      ['หม้อต้มไอน้ำ', 71, 355],
      ['พืชสมุนไพร', 190, 322],
      ['น้ำมันหอมระเหย (ชั้นบน)', 375, 232]
    ]);
  }

  // 5. การสกัดด้วยตัวทำละลาย (Solvent Extraction)
  function drawExtraction(ctx, p) {
    drawGlasswareOutline(ctx);
    ctx.beginPath();
    ctx.moveTo(175, 55);
    ctx.lineTo(305, 55);
    ctx.lineTo(250, 195);
    ctx.lineTo(250, 255);
    ctx.lineTo(230, 255);
    ctx.lineTo(230, 195);
    ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = (p > 0.05 && p < 0.85) ? '#4ade80' : '#f87171';
    ctx.fillRect(220, 218, 40, 8);

    ctx.strokeRect(190, 275, 100, 85);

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

    // ชั้นบน (เฮกเซนละลายไอโอดีน - สีม่วง)
    const oilTopY = 85 + (1 - lowerRemain) * 48;
    const oilBotY = 138 + (1 - lowerRemain) * 52;
    ctx.fillStyle = 'rgba(192, 132, 252, 0.8)';
    ctx.beginPath();
    ctx.moveTo(240 - (190 - oilTopY) * 0.62, oilTopY);
    ctx.lineTo(240 + (190 - oilTopY) * 0.62, oilTopY);
    ctx.lineTo(240 + (190 - oilBotY) * 0.62, oilBotY);
    ctx.lineTo(240 - (190 - oilBotY) * 0.62, oilBotY);
    ctx.closePath();
    ctx.fill();

    const drainedH = Math.min(1, p * 1.25) * 55;
    if (drainedH > 0) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.75)';
      ctx.fillRect(192, 358 - drainedH, 96, drainedH);
    }

    drawLabels(ctx, [
      ['ชั้นบน: เฮกเซน+I₂ (d ต่ำ)', 370, 115],
      ['ชั้นล่าง: น้ำ (d สูง)', 370, 165],
      ['น้ำที่ไขแยกออกมา', 370, 325]
    ]);
  }

  // 6. การสกัดน้ำมันจากเมล็ดพืช (Seed Oil Extraction)
  function drawSeedOilExtraction(ctx, p) {
    drawGlasswareOutline(ctx);
    // ขั้นที่ 1: บีกเกอร์แช่เมล็ดพืชในเฮกเซน
    ctx.strokeRect(45, 135, 115, 130);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
    ctx.fillRect(47, 175, 111, 88);

    // เมล็ดพืชบดก้นบีกเกอร์
    ctx.fillStyle = '#a16207';
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      ctx.ellipse(58 + (i % 6) * 17, 240 + Math.floor(i / 6) * 7, 6, 3.2, 0.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // ลูกศรเชื่อมไปขั้นที่ 2 (การกลั่นแยกเฮกเซน)
    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(172, 200);
    ctx.lineTo(215, 200);
    ctx.lineTo(208, 193);
    ctx.moveTo(215, 200);
    ctx.lineTo(208, 207);
    ctx.stroke();

    // ขั้นที่ 2: ฟลาสก์กลั่นไล่เฮกเซน (เหลือน้ำมันพืชบริสุทธิ์)
    ctx.strokeStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(275, 235, 45, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(267, 145, 16, 46);

    // น้ำมันพืชสีเหลืองทองเข้มข้นขึ้นในฟลาสก์
    ctx.fillStyle = `rgba(234, 179, 8, ${0.4 + p * 0.5})`;
    ctx.beginPath();
    ctx.arc(275, 235, 41, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.fill();

    // บีกเกอร์รับเฮกเซนที่กลั่นกลับมาใช้ใหม่
    ctx.strokeRect(375, 235, 65, 75);
    const hexH = p * 52;
    if (hexH > 0) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.5)';
      ctx.fillRect(377, 308 - hexH, 61, hexH);
    }

    ctx.beginPath();
    ctx.moveTo(283, 155);
    ctx.lineTo(405, 215);
    ctx.stroke();

    drawLabels(ctx, [
      ['1. ชะละลายด้วยเฮกเซน', 102, 288],
      ['2. น้ำมันพืชบริสุทธิ์', 275, 302],
      ['เฮกเซนนำกลับมาใช้ใหม่', 405, 328]
    ]);
  }

  // 7. โครมาโทกราฟี (Paper Chromatography + Rf Calculator)
  function drawChromatography(ctx, p) {
    const solventMode = solventPolaritySelect.value; // 'polar' | 'nonpolar'
    drawGlasswareOutline(ctx);
    ctx.strokeRect(145, 45, 160, 310);

    // ตัวทำละลายก้นโหล
    ctx.fillStyle = solventMode === 'polar' ? 'rgba(56, 189, 248, 0.35)' : 'rgba(250, 204, 21, 0.3)';
    ctx.fillRect(147, 315, 156, 38);

    // กระดาษกรอง (Stationary Phase)
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(185, 60, 80, 280);

    // เส้น Baseline (y = 295)
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(185, 295);
    ctx.lineTo(265, 295);
    ctx.stroke();

    // ระยะทางตัวทำละลายเคลื่อนที่สูงสุด = 200 px (10.0 cm)
    const maxDistPx = 200;
    const currentSolventDistPx = p * maxDistPx;
    const frontY = 295 - currentSolventDistPx;

    ctx.strokeStyle = '#0284c7';
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(185, frontY);
    ctx.lineTo(265, frontY);
    ctx.stroke();
    ctx.setLineDash([]);

    // ค่า Rf ตามหลักสภาพมีขั้ว (Polarity)
    const bands = solventMode === 'polar'
      ? [
          { color: '#ef4444', rf: 0.30, name: 'แดง (ขั้วต่ำ)' },
          { color: '#eab308', rf: 0.56, name: 'เหลือง (ขั้วกลาง)' },
          { color: '#2563eb', rf: 0.85, name: 'น้ำเงิน (ขั้วสูง)' }
        ]
      : [
          { color: '#2563eb', rf: 0.25, name: 'น้ำเงิน (ขั้วสูง)' },
          { color: '#eab308', rf: 0.55, name: 'เหลือง (ขั้วกลาง)' },
          { color: '#ef4444', rf: 0.88, name: 'แดง (ขั้วต่ำ)' }
        ];

    if (p < 0.04) {
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(225, 295, 6, 0, Math.PI * 2);
      ctx.fill();
    } else {
      bands.forEach(b => {
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.ellipse(225, 295 - currentSolventDistPx * b.rf, 10, 5, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      const solCm = (p * 10).toFixed(1);
      rfLiveOutput.innerHTML =
        `ระยะตัวทำละลาย = <strong>${solCm} cm</strong> | ` +
        bands.map(b => `${b.name}: <strong>Rf = ${b.rf.toFixed(2)}</strong>`).join(' • ');
    }

    drawLabels(ctx, [
      ['แนวตัวทำละลาย (Solvent Front)', 385, Math.max(80, frontY)],
      ['เส้นเริ่มต้น (ดินสอ)', 385, 295],
      [solventMode === 'polar' ? 'ตัวทำละลายมีขั้ว' : 'ตัวทำละลายไม่มีขั้ว', 385, 335]
    ]);
  }

  function drawLabels(ctx, items) {
    ctx.save();
    ctx.font = 'bold 11px sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.textAlign = 'center';
    items.forEach(([txt, x, y]) => {
      if (txt) ctx.fillText(txt, x, y);
    });
    ctx.restore();
  }

  selectMethod('classification');
  renderFrame();
});
