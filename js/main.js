/* ==========================================================================
   5671311 ระบบดิจิตอลสำหรับอุตสาหกรรม (Digital System for Industrial)
   Interactive Course Website Script
   ========================================================================== */

(function () {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. Theme Toggle & Mobile Navigation
  // ------------------------------------------------------------------------
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const iconSun = document.getElementById("iconSun");
  const iconMoon = document.getElementById("iconMoon");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      iconSun.style.display = "block";
      iconMoon.style.display = "none";
    } else {
      root.removeAttribute("data-theme");
      iconSun.style.display = "none";
      iconMoon.style.display = "block";
    }
  }

  const savedTheme = localStorage.getItem("digital_sys_theme");
  if (savedTheme === "dark") {
    applyTheme("dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      const nextTheme = isDark ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem("digital_sys_theme", nextTheme);
    });
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // Active nav highlight on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 110;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${sec.id}`);
        });
      }
    });
  });

  // ------------------------------------------------------------------------
  // 2. 17-Week Teaching Plan Data (from SK-OBE3)
  // ------------------------------------------------------------------------
  const teachingPlan = [
    {
      week: 1,
      phase: "pre",
      title: "แนะนำรายวิชาและภาพรวมระบบดิจิตอล",
      topics: [
        "ความสำคัญของระบบดิจิตอลในยุค IoT",
        "ระบบเลขฐานและรหัสดิจิตอล (Binary, BCD, Gray code)"
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "Think-Pair-Share",
      activity: "บรรยาย ยกตัวอย่างประกอบ อภิปรายกลุ่ม",
      media: "PowerPoint",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 2,
      phase: "pre",
      title: "พีชคณิตบูลีนและวงจรลอจิก",
      topics: [
        "Boolean Algebra, กฎ De Morgan",
        "Logic Gates: AND, OR, NOT, NAND, NOR, XOR, XNOR"
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "Flipped Classroom",
      activity: "ศึกษา Datasheet ล่วงหน้า แล้วมาทำ Quiz",
      media: "PowerPoint, IC จริง",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 3,
      phase: "pre",
      title: "การลดรูปฟังก์ชันตรรกะ",
      topics: [
        "Karnaugh Map (2–4 ตัวแปร)",
        "Quine-McCluskey Method เบื้องต้น"
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "Workshop",
      activity: "ฝึกลดรูป K-Map จากโจทย์",
      media: "PowerPoint, ใบงาน",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 4,
      phase: "pre",
      isNote: true,
      title: "วงจรคอมไบเนชัน (1) — เนื้อหาเตรียมความพร้อม",
      topics: [
        "วงจรบวกและลบเลขไบนารี (Half Adder, Full Adder, Subtractor)",
        "หมายเหตุ: ในเอกสาร SK-OBE3 ต้นฉบับตารางแผนการสอนข้ามจากสัปดาห์ที่ 3 ไปสัปดาห์ที่ 5"
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "หมายเหตุจาก มคอ.3",
      activity: "ทบทวนวงจรคอมไบเนชันพื้นฐานก่อนเข้าสู่วงจรคอมไบเนชัน (2)",
      media: "PowerPoint, ใบงาน",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 5,
      phase: "pre",
      title: "วงจรคอมไบเนชัน (2)",
      topics: [
        "Encoder, Decoder, Priority Encoder",
        "Multiplexer (MUX), Demultiplexer (DEMUX)",
        "Three-State Buffer"
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "Research Integration",
      activity: "สืบค้นโครงงานวิจัยที่ใช้ VHDL/FPGA",
      media: "IDE Software, PowerPoint",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 6,
      phase: "pre",
      title: "ภาษา VHDL เบื้องต้น",
      topics: [
        "โครงสร้างภาษา VHDL (Entity, Architecture)",
        "การออกแบบวงจรลอจิกด้วย VHDL",
        "Data Flow, Behavioral, Structural Modeling"
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "Research Integration",
      activity: "สืบค้นโครงงานวิจัยที่ใช้ VHDL/FPGA",
      media: "IDE Software, PowerPoint",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 7,
      phase: "pre",
      title: "การออกแบบวงจรคอมไบเนชันด้วย VHDL",
      topics: [
        "ออกแบบ Adder, MUX, Encoder ด้วย VHDL",
        "การทดสอบ (Testbench) เบื้องต้น"
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "Workshop",
      activity: "ฝึกเขียน VHDL และ Simulation",
      media: "IDE Software, PowerPoint",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 8,
      phase: "pre",
      title: "สรุปเนื้อหาก่อนสอบกลางภาค",
      topics: [
        "ทบทวน Boolean, K-Map, วงจรคอมไบเนชัน, VHDL",
        "แบบฝึกหัดรวม"
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "Problem-based Learning",
      activity: "แก้โจทย์ปัญหาร่วมกัน ถาม-ตอบ",
      media: "PowerPoint, ใบงาน",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 9,
      phase: "exam",
      isExam: true,
      title: "สอบกลางภาค (Midterm Examination)",
      topics: [
        "ประเมินผล CLO1 (30%) และ CLO3 (15%)",
        "ข้อสอบอัตนัย / ปรนัย"
      ],
      hours: "สัปดาห์สอบกลางภาค",
      active: "Summative Assessment",
      activity: "สอบข้อเขียนกลางภาค",
      media: "ข้อสอบกลางภาค",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 10,
      phase: "post",
      title: "วงจรฟลิปฟลอป (Flip-Flop)",
      topics: [
        "SR, D, JK, T Flip-Flop",
        "การทำงานและตาราง Truth Table",
        "Edge-triggered vs. Level-triggered"
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "Jigsaw Method",
      activity: "แบ่งกลุ่มศึกษา Flip-Flop ชนิดต่างๆ แล้วมาสอนเพื่อน",
      media: "Simulation Software, PowerPoint",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 11,
      phase: "post",
      title: "วงจรซีเควนเชียลและการออกแบบด้วย FSM",
      topics: [
        "State Diagram และ State Table",
        "Mealy Machine vs. Moore Machine",
        "การออกแบบ State Machine ด้วย VHDL"
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "Workshop & Simulation",
      activity: "เขียน State Diagram จากโจทย์ระบบอุตสาหกรรม",
      media: "IDE Software, PowerPoint",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 12,
      phase: "post",
      title: "วงจรนับ (Counter)",
      topics: [
        "Asynchronous Counter (Ripple Counter)",
        "Synchronous Counter",
        "Up/Down Counter, Modulo-N Counter"
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "Research-based Learning",
      activity: "สืบค้นการใช้งาน Counter ในระบบอุตสาหกรรม",
      media: "Simulation Software, PowerPoint",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 13,
      phase: "post",
      title: "วงจรทะเบียน (Register)",
      topics: [
        "Shift Register: SISO, SIPO, PISO, PIPO",
        "Ring Counter, Johnson Counter",
        "การออกแบบ Register ด้วย VHDL"
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "Comparative Analysis",
      activity: "อภิปรายเปรียบเทียบ Register ชนิดต่างๆ",
      media: "Simulation Software, PowerPoint",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 14,
      phase: "post",
      title: "การออกแบบระบบดิจิทัลด้วยวงจรรวม (IC)",
      topics: [
        "FPGA และ CPLD เบื้องต้น",
        "การนำ VHDL ลงบน FPGA",
        "Memory: ROM, RAM, Flash"
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "Service Learning",
      activity: "ออกแบบ \"ระบบนับสินค้าสำหรับชุมชน\" โดยใช้ IC",
      media: "FPGA Board, PowerPoint",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 15,
      phase: "post",
      title: "การประยุกต์ใช้วงจรดิจิตอลในงานอุตสาหกรรม",
      topics: [
        "Digital Display Systems",
        "ระบบควบคุมดิจิตอลในงานอุตสาหกรรม",
        "ตัวอย่างงานวิจัยและโครงงานจริง"
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "Case Study Analysis",
      activity: "วิเคราะห์กรณีศึกษา \"ระบบนับและตรวจสอบชิ้นงาน\"",
      media: "Demo Board, PowerPoint",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 16,
      phase: "post",
      title: "สรุปบทเรียนและนำเสนอผลงาน (บูรณาการ)",
      topics: [
        "นำเสนอแนวคิดโครงการ \"นวัตกรรมดิจิตอลเพื่อท้องถิ่น\""
      ],
      hours: "บรรยาย 2 ชม. • ศึกษาเอง 4 ชม.",
      active: "Show & Share / Project-based",
      activity: "นำเสนอแนวคิดโครงการและรับฟังข้อเสนอแนะ",
      media: "Presentation Slides",
      lecturer: "ผศ.เสกสรร ชะนะ"
    },
    {
      week: 17,
      phase: "exam",
      isExam: true,
      title: "สอบปลายภาค (Final Examination)",
      topics: [
        "ประเมินผล CLO2 (25%) ร่วมกับใบงานภาคออกแบบและโครงงาน (15%)"
      ],
      hours: "สัปดาห์สอบปลายภาค",
      active: "Summative Assessment",
      activity: "สอบข้อเขียนปลายภาค",
      media: "ข้อสอบปลายภาค",
      lecturer: "ผศ.เสกสรร ชะนะ"
    }
  ];

  const weeksGrid = document.getElementById("weeksGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const weekSearch = document.getElementById("weekSearch");
  let currentFilter = "all";

  function renderWeeks() {
    if (!weeksGrid) return;
    const query = (weekSearch ? weekSearch.value : "").trim().toLowerCase();

    const filtered = teachingPlan.filter((item) => {
      const matchesFilter = currentFilter === "all" || item.phase === currentFilter;
      if (!matchesFilter) return false;
      if (!query) return true;
      const haystack = [
        `สัปดาห์ ${item.week}`,
        item.title,
        item.topics.join(" "),
        item.active,
        item.activity,
        item.media
      ].join(" ").toLowerCase();
      return haystack.includes(query);
    });

    if (filtered.length === 0) {
      weeksGrid.innerHTML = `<div class="empty-state">ไม่พบหัวข้อที่ตรงกับคำค้นหา "<strong>${escapeHtml(query)}</strong>"</div>`;
      return;
    }

    weeksGrid.innerHTML = filtered
      .map((item) => {
        const cls = ["week-card"];
        if (item.isExam) cls.push("week-exam");
        if (item.isNote) cls.push("week-note");

        const topicsHtml = item.topics.map((t) => `<li>${escapeHtml(t)}</li>`).join("");
        return `
          <article class="${cls.join(" ")}">
            <div class="week-top">
              <span class="week-num">สัปดาห์ที่ ${item.week}</span>
              <span class="active-badge">${escapeHtml(item.active)}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <ul class="week-topics">${topicsHtml}</ul>
            <div style="font-size:0.88rem; color:var(--text);">
              <strong>กิจกรรม:</strong> ${escapeHtml(item.activity)} • <strong>สื่อ:</strong> ${escapeHtml(item.media)}
            </div>
            <div class="week-footer">
              <span>${escapeHtml(item.hours)}</span>
              <span>ผู้สอน: ${escapeHtml(item.lecturer)}</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter") || "all";
      renderWeeks();
    });
  });

  if (weekSearch) {
    weekSearch.addEventListener("input", renderWeeks);
  }
  renderWeeks();

  // ------------------------------------------------------------------------
  // 3. Interactive Lab Tabs
  // ------------------------------------------------------------------------
  const labTabBtns = document.querySelectorAll(".lab-tab-btn");
  const labPanels = document.querySelectorAll(".lab-panel");

  function activateLabTab(targetId) {
    if (!targetId) return;
    labTabBtns.forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-lab") === targetId);
    });
    labPanels.forEach((p) => {
      p.classList.toggle("active", p.id === targetId);
    });
  }

  labTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activateLabTab(btn.getAttribute("data-lab"));
    });
  });

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href="#week1-video"]');
    if (link) {
      activateLabTab("tab-radix");
    }
  });

  if (window.location.hash === "#week1-video") {
    activateLabTab("tab-radix");
  }

  // ------------------------------------------------------------------------
  // 4. Lab 1: Radix, BCD & Gray Code Converter
  // ------------------------------------------------------------------------
  const decInput = document.getElementById("decInput");
  const binInput = document.getElementById("binInput");
  const bitStrip = document.getElementById("bitStrip");
  const resDec = document.getElementById("resDec");
  const resBin = document.getElementById("resBin");
  const resHex = document.getElementById("resHex");
  const resBcd = document.getElementById("resBcd");
  const resGray = document.getElementById("resGray");

  function toBcdString(num) {
    return String(num)
      .split("")
      .map((digit) => Number(digit).toString(2).padStart(4, "0"))
      .join(" ");
  }

  function updateConverter(val, source) {
    const clamped = Math.max(0, Math.min(255, Number.isFinite(val) ? Math.floor(val) : 0));
    const bin = clamped.toString(2).padStart(8, "0");
    const hex = "0x" + clamped.toString(16).toUpperCase().padStart(2, "0");
    const bcd = toBcdString(clamped);
    const grayVal = clamped ^ (clamped >> 1);
    const gray = grayVal.toString(2).padStart(8, "0");

    if (source !== "dec" && decInput) decInput.value = String(clamped);
    if (source !== "bin" && binInput) binInput.value = bin;

    if (resDec) resDec.textContent = String(clamped);
    if (resBin) resBin.textContent = bin;
    if (resHex) resHex.textContent = hex;
    if (resBcd) resBcd.textContent = bcd;
    if (resGray) resGray.textContent = gray;

    if (bitStrip) {
      bitStrip.innerHTML = "";
      for (let i = 0; i < 8; i++) {
        const bitVal = bin[i];
        const weight = 1 << (7 - i);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "bit-led" + (bitVal === "1" ? " on" : "");
        btn.innerHTML = `<strong>${bitVal}</strong><small>${weight}</small>`;
        btn.title = `สลับบิตน้ำหนัก ${weight}`;
        btn.addEventListener("click", () => {
          updateConverter(clamped ^ weight, "led");
        });
        bitStrip.appendChild(btn);
      }
    }
  }

  if (decInput) {
    decInput.addEventListener("input", () => {
      updateConverter(parseInt(decInput.value, 10) || 0, "dec");
    });
  }

  if (binInput) {
    binInput.addEventListener("input", () => {
      const cleaned = binInput.value.replace(/[^01]/g, "");
      if (cleaned !== binInput.value) binInput.value = cleaned;
      const parsed = cleaned ? parseInt(cleaned, 2) : 0;
      updateConverter(parsed, "bin");
    });
  }
  updateConverter(13, "init");

  // ------------------------------------------------------------------------
  // 5. Lab 2: Logic Gate Simulator & Truth Table
  // ------------------------------------------------------------------------
  const gateSelect = document.getElementById("gateSelect");
  const toggleABtn = document.getElementById("toggleA");
  const toggleBBtn = document.getElementById("toggleB");
  const gateDiagramSvg = document.getElementById("gateDiagramSvg");
  const gateFormulaText = document.getElementById("gateFormulaText");
  const gateTruthTableBody = document.querySelector("#gateTruthTable tbody");

  let inputA = 0;
  let inputB = 0;

  const gateDefs = {
    AND: {
      fn: (a, b) => a & b,
      formula: "Y = A · B   |   De Morgan: Y = (A' + B')'",
      single: false
    },
    OR: {
      fn: (a, b) => a | b,
      formula: "Y = A + B   |   De Morgan: Y = (A' · B')'",
      single: false
    },
    NOT: {
      fn: (a) => (a ? 0 : 1),
      formula: "Y = A' (Inverter — ใช้เฉพาะ Input A)",
      single: true
    },
    NAND: {
      fn: (a, b) => ((a & b) ? 0 : 1),
      formula: "Y = (A · B)'   |   De Morgan: Y = A' + B'",
      single: false
    },
    NOR: {
      fn: (a, b) => ((a | b) ? 0 : 1),
      formula: "Y = (A + B)'   |   De Morgan: Y = A' · B'",
      single: false
    },
    XOR: {
      fn: (a, b) => a ^ b,
      formula: "Y = A ⊕ B = A'B + AB'",
      single: false
    },
    XNOR: {
      fn: (a, b) => ((a ^ b) ? 0 : 1),
      formula: "Y = (A ⊕ B)' = AB + A'B'",
      single: false
    }
  };

  function renderGateSvg(gateType, a, b, y) {
    if (!gateDiagramSvg) return;
    const cA = a ? "#34d399" : "#64748b";
    const cB = b ? "#34d399" : "#64748b";
    const cY = y ? "#38bdf8" : "#64748b";

    let body = "";
    if (gateType === "AND" || gateType === "NAND") {
      body = `<path d="M130 35 H175 A40 40 0 0 1 175 115 H130 Z" fill="#131c31" stroke="#38bdf8" stroke-width="3"/>`;
      if (gateType === "NAND") {
        body += `<circle cx="223" cy="75" r="7" fill="#131c31" stroke="#fbbf24" stroke-width="3"/>`;
      }
    } else if (gateType === "OR" || gateType === "NOR" || gateType === "XOR" || gateType === "XNOR") {
      if (gateType === "XOR" || gateType === "XNOR") {
        body += `<path d="M118 35 Q138 75 118 115" fill="none" stroke="#2dd4bf" stroke-width="3"/>`;
      }
      body += `<path d="M130 35 Q150 75 130 115 Q182 115 215 75 Q182 35 130 35 Z" fill="#131c31" stroke="#38bdf8" stroke-width="3"/>`;
      if (gateType === "NOR" || gateType === "XNOR") {
        body += `<circle cx="223" cy="75" r="7" fill="#131c31" stroke="#fbbf24" stroke-width="3"/>`;
      }
    } else {
      body = `<polygon points="135,38 135,112 208,75" fill="#131c31" stroke="#2dd4bf" stroke-width="3"/>
              <circle cx="216" cy="75" r="7" fill="#131c31" stroke="#fbbf24" stroke-width="3"/>`;
    }

    const outStart = gateType === "NAND" || gateType === "NOR" || gateType === "XNOR" || gateType === "NOT" ? 230 : 215;

    const inputLines =
      gateType === "NOT"
        ? `<line x1="46" y1="75" x2="135" y2="75" stroke="${cA}" stroke-width="4"/>
           <text x="16" y="79" fill="${cA}" font-family="JetBrains Mono" font-size="13" font-weight="700">A=${a}</text>`
        : `<line x1="46" y1="54" x2="136" y2="54" stroke="${cA}" stroke-width="4"/>
           <line x1="46" y1="96" x2="136" y2="96" stroke="${cB}" stroke-width="4"/>
           <text x="14" y="58" fill="${cA}" font-family="JetBrains Mono" font-size="13" font-weight="700">A=${a}</text>
           <text x="14" y="100" fill="${cB}" font-family="JetBrains Mono" font-size="13" font-weight="700">B=${b}</text>`;

    gateDiagramSvg.innerHTML = `
      ${inputLines}
      ${body}
      <line x1="${outStart}" y1="75" x2="305" y2="75" stroke="${cY}" stroke-width="4"/>
      <circle cx="312" cy="75" r="10" fill="${y ? "#0ea5e9" : "#1e293b"}" stroke="${cY}" stroke-width="2.5"/>
      <text x="328" y="80" fill="${cY}" font-family="JetBrains Mono" font-size="13" font-weight="700">Y=${y}</text>
      <text x="172" y="138" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono" font-size="11">${gateType} GATE</text>
    `;
  }

  function updateGateSim() {
    if (!gateSelect) return;
    const type = gateSelect.value;
    const def = gateDefs[type];
    const y = def.fn(inputA, inputB);

    if (toggleABtn) {
      toggleABtn.textContent = `Input A = ${inputA}`;
      toggleABtn.classList.toggle("is-one", inputA === 1);
    }
    if (toggleBBtn) {
      toggleBBtn.textContent = `Input B = ${inputB}`;
      toggleBBtn.classList.toggle("is-one", inputB === 1);
      toggleBBtn.disabled = def.single;
      toggleBBtn.style.opacity = def.single ? "0.45" : "1";
    }

    if (gateFormulaText) gateFormulaText.textContent = def.formula;
    renderGateSvg(type, inputA, inputB, y);

    if (gateTruthTableBody) {
      const rows = def.single
        ? [
            { a: 0, b: "-", y: def.fn(0, 0), active: inputA === 0 },
            { a: 1, b: "-", y: def.fn(1, 0), active: inputA === 1 }
          ]
        : [
            { a: 0, b: 0, y: def.fn(0, 0), active: inputA === 0 && inputB === 0 },
            { a: 0, b: 1, y: def.fn(0, 1), active: inputA === 0 && inputB === 1 },
            { a: 1, b: 0, y: def.fn(1, 0), active: inputA === 1 && inputB === 0 },
            { a: 1, b: 1, y: def.fn(1, 1), active: inputA === 1 && inputB === 1 }
          ];

      gateTruthTableBody.innerHTML = rows
        .map(
          (r) => `<tr class="${r.active ? "active-row" : ""}"><td>${r.a}</td><td>${r.b}</td><td>${r.y}</td></tr>`
        )
        .join("");
    }
  }

  if (toggleABtn) {
    toggleABtn.addEventListener("click", () => {
      inputA = inputA ? 0 : 1;
      updateGateSim();
    });
  }
  if (toggleBBtn) {
    toggleBBtn.addEventListener("click", () => {
      inputB = inputB ? 0 : 1;
      updateGateSim();
    });
  }
  if (gateSelect) {
    gateSelect.addEventListener("change", updateGateSim);
  }
  updateGateSim();

  // ------------------------------------------------------------------------
  // 6. Lab 3: 3-Variable K-Map Simplifier (Quine-McCluskey exact solver)
  // ------------------------------------------------------------------------
  const kmapCells = document.querySelectorAll(".kmap-cell");
  const kmapMintermsEl = document.getElementById("kmapMinterms");
  const kmapResultEl = document.getElementById("kmapResult");
  const kmapPresetCarry = document.getElementById("kmapPresetCarry");
  const kmapReset = document.getElementById("kmapReset");

  // Default state: F(A,B,C) = C -> m1, m3, m5, m7
  const kmapState = [0, 1, 0, 1, 0, 1, 0, 1];

  function countBits(n) {
    let c = 0;
    while (n) {
      c += n & 1;
      n >>= 1;
    }
    return c;
  }

  function patternToTerm(pattern, mask) {
    const vars = ["A", "B", "C"];
    let out = "";
    for (let i = 0; i < 3; i++) {
      const bitPos = 2 - i;
      if ((mask >> bitPos) & 1) continue; // don't care
      const val = (pattern >> bitPos) & 1;
      out += val ? vars[i] : vars[i] + "'";
    }
    return out || "1";
  }

  function solve3VarKmap(state) {
    const minterms = [];
    for (let m = 0; m < 8; m++) {
      if (state[m]) minterms.push(m);
    }
    if (minterms.length === 0) return { minterms, expr: "0" };
    if (minterms.length === 8) return { minterms, expr: "1" };

    // Generate all prime implicants via iterative merging
    let current = minterms.map((m) => ({ val: m, mask: 0, used: false, covered: [m] }));
    const primes = [];

    while (current.length > 0) {
      const nextMap = new Map();
      for (let i = 0; i < current.length; i++) {
        for (let j = i + 1; j < current.length; j++) {
          const a = current[i];
          const b = current[j];
          if (a.mask === b.mask) {
            const diff = (a.val ^ b.val) & ~a.mask;
            if (countBits(diff) === 1) {
              a.used = true;
              b.used = true;
              const newMask = a.mask | diff;
              const newVal = a.val & ~newMask;
              const key = `${newVal}_${newMask}`;
              if (!nextMap.has(key)) {
                const mergedCov = Array.from(new Set([...a.covered, ...b.covered]));
                nextMap.set(key, { val: newVal, mask: newMask, used: false, covered: mergedCov });
              }
            }
          }
        }
      }
      current.forEach((item) => {
        if (!item.used) primes.push(item);
      });
      current = Array.from(nextMap.values());
    }

    // Exact minimum cover over <=8 prime implicants
    let bestCover = null;
    const total = primes.length;
    for (let subset = 1; subset < 1 << total; subset++) {
      const coveredSet = new Set();
      const chosen = [];
      let literalCount = 0;
      for (let p = 0; p < total; p++) {
        if ((subset >> p) & 1) {
          chosen.push(primes[p]);
          primes[p].covered.forEach((m) => coveredSet.add(m));
          literalCount += 3 - countBits(primes[p].mask);
        }
      }
      if (coveredSet.size === minterms.length) {
        if (
          !bestCover ||
          chosen.length < bestCover.chosen.length ||
          (chosen.length === bestCover.chosen.length && literalCount < bestCover.literalCount)
        ) {
          bestCover = { chosen, literalCount };
        }
      }
    }

    const expr = bestCover.chosen.map((p) => patternToTerm(p.val, p.mask)).join(" + ");
    return { minterms, expr };
  }

  function renderKmap() {
    kmapCells.forEach((btn) => {
      const m = Number(btn.getAttribute("data-minterm"));
      const val = kmapState[m];
      btn.classList.toggle("one", val === 1);
      const span = btn.querySelector("span");
      if (span) span.textContent = String(val);
    });

    const { minterms, expr } = solve3VarKmap(kmapState);
    if (kmapMintermsEl) {
      kmapMintermsEl.textContent = minterms.length ? `Σm(${minterms.join(", ")})` : "ไม่มี Minterm (0)";
    }
    if (kmapResultEl) {
      kmapResultEl.textContent = `F(A,B,C) = ${expr}`;
    }
  }

  kmapCells.forEach((btn) => {
    btn.addEventListener("click", () => {
      const m = Number(btn.getAttribute("data-minterm"));
      kmapState[m] = kmapState[m] ? 0 : 1;
      renderKmap();
    });
  });

  if (kmapPresetCarry) {
    kmapPresetCarry.addEventListener("click", () => {
      // Full Adder Carry-Out: m3, m5, m6, m7 -> AB + BC + AC
      [0, 0, 0, 1, 0, 1, 1, 1].forEach((v, i) => (kmapState[i] = v));
      renderKmap();
    });
  }

  if (kmapReset) {
    kmapReset.addEventListener("click", () => {
      kmapState.fill(0);
      renderKmap();
    });
  }
  renderKmap();

  // ------------------------------------------------------------------------
  // 7. Lab 4: VHDL Code Explorer
  // ------------------------------------------------------------------------
  const vhdlSelect = document.getElementById("vhdlSelect");
  const vhdlCodeDisplay = document.getElementById("vhdlCodeDisplay");
  const vhdlNote = document.getElementById("vhdlNote");
  const copyVhdlBtn = document.getElementById("copyVhdlBtn");

  const vhdlSnippets = {
    mux: {
      note: "สัปดาห์ที่ 6–7: Behavioral Modeling ด้วย process และ case สำหรับเลือกช่องสัญญาณ 4-to-1 MUX",
      code: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity mux4to1 is
  port (
    d   : in  STD_LOGIC_VECTOR(3 downto 0);
    sel : in  STD_LOGIC_VECTOR(1 downto 0);
    y   : out STD_LOGIC
  );
end entity mux4to1;

architecture Behavioral of mux4to1 is
begin
  process(d, sel)
  begin
    case sel is
      when "00"   => y <= d(0);
      when "01"   => y <= d(1);
      when "10"   => y <= d(2);
      when others => y <= d(3);
    end case;
  end process;
end architecture Behavioral;`
    },
    adder: {
      note: "สัปดาห์ที่ 6–7: Dataflow Modeling ของวงจร Full Adder 1 บิต",
      code: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity full_adder is
  port (
    a, b, cin : in  STD_LOGIC;
    sum, cout : out STD_LOGIC
  );
end entity full_adder;

architecture Dataflow of full_adder is
begin
  sum  <= a xor b xor cin;
  cout <= (a and b) or (cin and (a xor b));
end architecture Dataflow;`
    },
    dff: {
      note: "สัปดาห์ที่ 10: Rising-Edge Triggered D Flip-Flop พร้อม Synchronous Reset",
      code: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity d_flipflop is
  port (
    clk : in  STD_LOGIC;
    rst : in  STD_LOGIC;
    d   : in  STD_LOGIC;
    q   : out STD_LOGIC
  );
end entity d_flipflop;

architecture Behavioral of d_flipflop is
begin
  process(clk)
  begin
    if rising_edge(clk) then
      if rst = '1' then
        q <= '0';
      else
        q <= d;
      end if;
    end if;
  end process;
end architecture Behavioral;`
    },
    counter: {
      note: "สัปดาห์ที่ 12: Synchronous 4-bit Up/Down Counter สำหรับนับชิ้นงานบนสายพาน",
      code: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;

entity up_down_counter is
  port (
    clk   : in  STD_LOGIC;
    rst   : in  STD_LOGIC;
    en    : in  STD_LOGIC;
    up_dn : in  STD_LOGIC; -- '1' = Up, '0' = Down
    count : out STD_LOGIC_VECTOR(3 downto 0)
  );
end entity up_down_counter;

architecture Behavioral of up_down_counter is
  signal cnt_reg : UNSIGNED(3 downto 0) := (others => '0');
begin
  process(clk)
  begin
    if rising_edge(clk) then
      if rst = '1' then
        cnt_reg <= (others => '0');
      elsif en = '1' then
        if up_dn = '1' then
          cnt_reg <= cnt_reg + 1;
        else
          cnt_reg <= cnt_reg - 1;
        end if;
      end if;
    end if;
  end process;

  count <= STD_LOGIC_VECTOR(cnt_reg);
end architecture Behavioral;`
    },
    fsm: {
      note: "สัปดาห์ที่ 11 & 15: Moore Finite State Machine สำหรับระบบตรวจจับและคัดแยกชิ้นงานในอุตสาหกรรม",
      code: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity conveyor_fsm is
  port (
    clk      : in  STD_LOGIC;
    rst      : in  STD_LOGIC;
    sensor   : in  STD_LOGIC;
    pass_ok  : in  STD_LOGIC;
    motor_on : out STD_LOGIC;
    reject   : out STD_LOGIC
  );
end entity conveyor_fsm;

architecture Behavioral of conveyor_fsm is
  type state_type is (IDLE, INSPECT, PASS_STATE, REJECT_STATE);
  signal state : state_type := IDLE;
begin
  process(clk)
  begin
    if rising_edge(clk) then
      if rst = '1' then
        state <= IDLE;
      else
        case state is
          when IDLE =>
            if sensor = '1' then state <= INSPECT; end if;
          when INSPECT =>
            if pass_ok = '1' then state <= PASS_STATE;
            else state <= REJECT_STATE; end if;
          when PASS_STATE | REJECT_STATE =>
            state <= IDLE;
        end case;
      end if;
    end if;
  end process;

  -- Moore Outputs depend only on current state
  motor_on <= '1' when state = PASS_STATE else '0';
  reject   <= '1' when state = REJECT_STATE else '0';
end architecture Behavioral;`
    }
  };

  function renderVhdl() {
    if (!vhdlSelect || !vhdlCodeDisplay) return;
    const item = vhdlSnippets[vhdlSelect.value] || vhdlSnippets.mux;
    vhdlCodeDisplay.textContent = item.code;
    if (vhdlNote) vhdlNote.textContent = item.note;
  }

  if (vhdlSelect) {
    vhdlSelect.addEventListener("change", renderVhdl);
  }
  if (copyVhdlBtn && vhdlCodeDisplay) {
    copyVhdlBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(vhdlCodeDisplay.textContent || "").then(() => {
        const orig = copyVhdlBtn.textContent;
        copyVhdlBtn.textContent = "คัดลอกแล้ว ✓";
        setTimeout(() => {
          copyVhdlBtn.textContent = orig;
        }, 1600);
      });
    });
  }
  renderVhdl();

  // ------------------------------------------------------------------------
  // 8. 10-Question Self-Check Quiz
  // ------------------------------------------------------------------------
  const quizData = [
    {
      q: "1. รหัส Gray Code มีคุณสมบัติเด่นอย่างไรเมื่อเทียบกับเลขฐานสองทั่วไป (สัปดาห์ที่ 1)?",
      options: [
        "ค่าที่อยู่ติดกันมีการเปลี่ยนแปลงบิตเพียง 1 บิตเท่านั้น ลดความผิดพลาดของเซนเซอร์ตำแหน่ง",
        "ใช้จำนวนบิตน้อยกว่าเลขฐานสองครึ่งหนึ่งเสมอ",
        "ใช้แสดงผลบนหน้าจอ 7-Segment ได้โดยไม่ต้องถอดรหัส"
      ],
      answer: 0,
      explain: "Gray Code เปลี่ยนแปลงทีละ 1 บิตระหว่างค่าที่ติดกัน จึงเหมาะกับ Rotary Encoder และเซนเซอร์อุตสาหกรรม"
    },
    {
      q: "2. ตามกฎของ De Morgan นิพจน์ (A · B)' มีค่าสมมูลกับข้อใด (สัปดาห์ที่ 2)?",
      options: ["A' · B'", "A' + B'", "A + B"],
      answer: 1,
      explain: "De Morgan's Law: (A · B)' = A' + B' และ (A + B)' = A' · B'"
    },
    {
      q: "3. การจัดกลุ่มเลข 1 ในตาราง Karnaugh Map (K-Map) ขนาด 4 ช่องติดกัน (Quad) สามารถลดจำนวนตัวแปรในพจน์ผลคูณลงได้กี่ตัว (สัปดาห์ที่ 3)?",
      options: ["1 ตัวแปร", "2 ตัวแปร", "3 ตัวแปร"],
      answer: 1,
      explain: "การจัดกลุ่ม 2^k ช่องจะลดตัวแปรได้ k ตัว ดังนั้นกลุ่มขนาด 4 = 2^2 ช่อง จึงลดตัวแปรลงได้ 2 ตัว"
    },
    {
      q: "4. วงจรคอมไบเนชันใดทำหน้าที่เลือกสัญญาณข้อมูลจากหลายอินพุตส่งออกไปยังเอาต์พุตเดียวตามค่า Selector (สัปดาห์ที่ 5)?",
      options: ["Decoder", "Multiplexer (MUX)", "Priority Encoder"],
      answer: 1,
      explain: "Multiplexer (MUX) ทำหน้าที่เป็นสวิตช์ดิจิตอลเลือก 1 จากหลายช่องอินพุตส่งออกเอาต์พุต"
    },
    {
      q: "5. ในภาษา VHDL ส่วนใดที่ใช้ประกาศพอร์ตอินพุตและเอาต์พุต (Interface) ของวงจร (สัปดาห์ที่ 6)?",
      options: ["Entity", "Architecture", "Process"],
      answer: 0,
      explain: "Entity ใช้กำหนดชื่อวงจรและพอร์ต (in, out, inout) ส่วน Architecture ใช้อธิบายการทำงานภายใน"
    },
    {
      q: "6. รูปแบบการเขียน VHDL ใดที่อธิบายการไหลของข้อมูลด้วยสมการลอจิก Concurrent เช่น y <= a and b; (สัปดาห์ที่ 6)?",
      options: ["Dataflow Modeling", "Sequential Modeling", "Testbench Modeling"],
      answer: 0,
      explain: "Dataflow Modeling ใช้คำสั่ง Concurrent signal assignment อธิบายการเชื่อมต่อทางตรรกะโดยตรง"
    },
    {
      q: "7. ข้อแตกต่างหลักระหว่าง Edge-triggered Flip-Flop กับ Level-triggered Latch คือข้อใด (สัปดาห์ที่ 10)?",
      options: [
        "Flip-Flop เปลี่ยนสถานะเฉพาะขอบขาขึ้นหรือขาลงของสัญญาณนาฬิกา (Clock Edge)",
        "Flip-Flop ไม่ต้องใช้สัญญาณ Clock",
        "Latch เก็บข้อมูลได้เฉพาะเลขฐานสิบ"
      ],
      answer: 0,
      explain: "Edge-triggered Flip-Flop ตอบสนองเฉพาะจังหวะเปลี่ยนขอบสัญญาณ Clock ช่วยป้องกันความคลาดเคลื่อนในวงจรซิงโครนัส"
    },
    {
      q: "8. ความแตกต่างระหว่าง Moore Machine กับ Mealy Machine คือข้อใด (สัปดาห์ที่ 11)?",
      options: [
        "Moore Output ขึ้นอยู่กับสถานะปัจจุบัน (State) เท่านั้น ส่วน Mealy Output ขึ้นกับทั้ง State และ Input",
        "Mealy Machine ไม่มีสถานะ (State)",
        "Moore Machine ใช้กับวงจรคอมไบเนชันเท่านั้น"
      ],
      answer: 0,
      explain: "ใน Moore Machine เอาต์พุตขึ้นกับ Current State เพียงอย่างเดียว ทำให้สัญญาณเอาต์พุตมีเสถียรภาพสูงกว่า"
    },
    {
      q: "9. วงจรนับชนิดใดที่ Flip-Flop ทุกตัวได้รับสัญญาณ Clock พร้อมกัน ลดปัญหา Propagation Delay สะสม (สัปดาห์ที่ 12)?",
      options: ["Asynchronous (Ripple) Counter", "Synchronous Counter", "Ring Oscillator"],
      answer: 1,
      explain: "Synchronous Counter ต่อสัญญาณ Clock ร่วมกันทุก Flip-Flop จึงทำงานพร้อมกันและเร็วกว่า Ripple Counter"
    },
    {
      q: "10. Shift Register แบบใดที่ใช้รับข้อมูลอนุกรมทีละบิตจากสายสื่อสารแล้วส่งออกพร้อมกันแบบขนาน (สัปดาห์ที่ 13)?",
      options: ["SIPO (Serial-In, Parallel-Out)", "PISO (Parallel-In, Serial-Out)", "PIPO (Parallel-In, Parallel-Out)"],
      answer: 0,
      explain: "SIPO (Serial-In, Parallel-Out) รับข้อมูลเข้าแบบอนุกรมทีละบิตและอ่านผลออกพร้อมกันทุกบิตแบบขนาน"
    }
  ];

  const quizContainer = document.getElementById("quizContainer");
  const userAnswers = new Array(quizData.length).fill(null);

  function renderQuiz() {
    if (!quizContainer) return;

    const itemsHtml = quizData
      .map((item, qIdx) => {
        const optsHtml = item.options
          .map(
            (opt, oIdx) => `
              <label class="quiz-option" data-q="${qIdx}" data-o="${oIdx}">
                <input type="radio" name="q${qIdx}" value="${oIdx}">
                <span>${escapeHtml(opt)}</span>
              </label>
            `
          )
          .join("");

        return `
          <div class="quiz-item" id="quiz-item-${qIdx}">
            <div class="quiz-q">${escapeHtml(item.q)}</div>
            <div class="quiz-options">${optsHtml}</div>
            <div class="quiz-feedback" id="quiz-fb-${qIdx}"></div>
          </div>
        `;
      })
      .join("");

    quizContainer.innerHTML =
      itemsHtml +
      `<div class="quiz-summary" id="quizSummary">
        <h3 id="quizScoreText"></h3>
        <p id="quizScoreSub" style="color:var(--text-muted);"></p>
        <button type="button" class="btn btn-outline btn-sm" id="resetQuizBtn">ทำแบบทดสอบใหม่อีกครั้ง</button>
      </div>`;

    quizContainer.querySelectorAll(".quiz-option input").forEach((input) => {
      input.addEventListener("change", (e) => {
        const label = e.target.closest(".quiz-option");
        const qIdx = Number(label.getAttribute("data-q"));
        const oIdx = Number(label.getAttribute("data-o"));
        handleQuizAnswer(qIdx, oIdx);
      });
    });

    const resetBtn = document.getElementById("resetQuizBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        userAnswers.fill(null);
        renderQuiz();
      });
    }
  }

  function handleQuizAnswer(qIdx, chosenIdx) {
    userAnswers[qIdx] = chosenIdx;
    const item = quizData[qIdx];
    const isCorrect = chosenIdx === item.answer;
    const itemEl = document.getElementById(`quiz-item-${qIdx}`);
    const fbEl = document.getElementById(`quiz-fb-${qIdx}`);

    if (itemEl) {
      itemEl.querySelectorAll(".quiz-option").forEach((optEl) => {
        const idx = Number(optEl.getAttribute("data-o"));
        optEl.classList.remove("correct", "wrong");
        if (idx === item.answer) {
          optEl.classList.add("correct");
        } else if (idx === chosenIdx && !isCorrect) {
          optEl.classList.add("wrong");
        }
      });
    }

    if (fbEl) {
      fbEl.className = `quiz-feedback show ${isCorrect ? "ok" : "err"}`;
      fbEl.textContent = (isCorrect ? "ถูกต้อง! — " : "ยังไม่ถูก — ") + item.explain;
    }

    const answeredCount = userAnswers.filter((v) => v !== null).length;
    if (answeredCount === quizData.length) {
      const score = userAnswers.reduce((acc, v, i) => acc + (v === quizData[i].answer ? 1 : 0), 0);
      const summary = document.getElementById("quizSummary");
      const scoreText = document.getElementById("quizScoreText");
      const scoreSub = document.getElementById("quizScoreSub");
      if (summary && scoreText && scoreSub) {
        scoreText.textContent = `คะแนนของคุณ: ${score} / ${quizData.length} ข้อ (${Math.round((score / quizData.length) * 100)}%)`;
        scoreSub.textContent =
          score >= 8
            ? "ยอดเยี่ยม! คุณมีความพร้อมสำหรับเนื้อหาระบบดิจิตอลและการออกแบบ VHDL"
            : "แนะนำให้ทบทวนหัวข้อที่ตอบผิดในแผนการสอน 17 สัปดาห์ และทดลองใช้ห้องทดลองดิจิทัลด้านบน";
        summary.classList.add("show");
      }
    }
  }

  renderQuiz();

  // ------------------------------------------------------------------------
  // Helper
  // ------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
