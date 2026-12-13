/* ==========================================================================
   Offline Q&A Chatbot for 5671311 Digital System for Industrial
   Strictly answers using course website content only (100% client-side/offline)
   ========================================================================== */

(function () {
  "use strict";

  const toggleBtn = document.getElementById("chatbotToggle");
  const panel = document.getElementById("chatbotPanel");
  const closeBtn = document.getElementById("chatbotClose");
  const clearBtn = document.getElementById("chatbotClear");
  const messagesEl = document.getElementById("chatbotMessages");
  const form = document.getElementById("chatbotForm");
  const input = document.getElementById("chatbotInput");
  const chipsEl = document.getElementById("chatbotChips");

  if (!toggleBtn || !panel || !messagesEl || !form || !input) return;

  // Week-by-week plan mirrored strictly from the website's 17-week table
  const weeksKB = [
    { w: 1, title: "แนะนำรายวิชาและภาพรวมระบบดิจิตอล", detail: "ความสำคัญของระบบดิจิตอลในยุค IoT, ระบบเลขฐานและรหัสดิจิตอล (Binary, BCD, Gray code)", active: "Think-Pair-Share", media: "PowerPoint", activity: "บรรยาย ยกตัวอย่างประกอบ อภิปรายกลุ่ม" },
    { w: 2, title: "พีชคณิตบูลีนและวงจรลอจิก", detail: "Boolean Algebra, กฎ De Morgan, Logic Gates (AND, OR, NOT, NAND, NOR, XOR, XNOR)", active: "Flipped Classroom", media: "PowerPoint, IC จริง", activity: "ศึกษา Datasheet ล่วงหน้า แล้วมาทำ Quiz" },
    { w: 3, title: "การลดรูปฟังก์ชันตรรกะ", detail: "Karnaugh Map (2–4 ตัวแปร), Quine-McCluskey Method เบื้องต้น", active: "Workshop", media: "PowerPoint, ใบงาน", activity: "ฝึกลดรูป K-Map จากโจทย์" },
    { w: 4, title: "วงจรคอมไบเนชัน (1) — เนื้อหาเตรียมความพร้อม", detail: "วงจรบวกและลบเลขไบนารี (Half Adder, Full Adder, Subtractor) — หมายเหตุ: ในเอกสาร SK-OBE3 ต้นฉบับตารางแผนการสอนข้ามจากสัปดาห์ที่ 3 ไปสัปดาห์ที่ 5", active: "หมายเหตุจาก มคอ.3", media: "PowerPoint, ใบงาน", activity: "ทบทวนวงจรคอมไบเนชันพื้นฐานก่อนเข้าสู่วงจรคอมไบเนชัน (2)" },
    { w: 5, title: "วงจรคอมไบเนชัน (2)", detail: "Encoder, Decoder, Priority Encoder, Multiplexer (MUX), Demultiplexer (DEMUX), Three-State Buffer", active: "Research Integration", media: "IDE Software, PowerPoint", activity: "สืบค้นโครงงานวิจัยที่ใช้ VHDL/FPGA" },
    { w: 6, title: "ภาษา VHDL เบื้องต้น", detail: "โครงสร้างภาษา VHDL (Entity, Architecture), การออกแบบวงจรลอจิกด้วย VHDL (Data Flow, Behavioral, Structural Modeling)", active: "Research Integration", media: "IDE Software, PowerPoint", activity: "สืบค้นโครงงานวิจัยที่ใช้ VHDL/FPGA" },
    { w: 7, title: "การออกแบบวงจรคอมไบเนชันด้วย VHDL", detail: "ออกแบบ Adder, MUX, Encoder ด้วย VHDL และการทดสอบ (Testbench) เบื้องต้น", active: "Workshop", media: "IDE Software, PowerPoint", activity: "ฝึกเขียน VHDL และ Simulation" },
    { w: 8, title: "สรุปเนื้อหาก่อนสอบกลางภาค", detail: "ทบทวน Boolean, K-Map, วงจรคอมไบเนชัน, VHDL และแบบฝึกหัดรวม", active: "Problem-based Learning", media: "PowerPoint, ใบงาน", activity: "แก้โจทย์ปัญหาร่วมกัน ถาม-ตอบ" },
    { w: 9, title: "สอบกลางภาค (Midterm Examination)", detail: "ประเมินผล CLO1 (30%) และ CLO3 (15%) ข้อสอบอัตนัย / ปรนัย", active: "Summative Assessment", media: "ข้อสอบกลางภาค", activity: "สอบข้อเขียนกลางภาค" },
    { w: 10, title: "วงจรฟลิปฟลอป (Flip-Flop)", detail: "SR, D, JK, T Flip-Flop, การทำงานและตาราง Truth Table, Edge-triggered vs. Level-triggered", active: "Jigsaw Method", media: "Simulation Software, PowerPoint", activity: "แบ่งกลุ่มศึกษา Flip-Flop ชนิดต่างๆ แล้วมาสอนเพื่อน" },
    { w: 11, title: "วงจรซีเควนเชียลและการออกแบบด้วย FSM", detail: "State Diagram และ State Table, Mealy Machine vs. Moore Machine, การออกแบบ State Machine ด้วย VHDL", active: "Workshop & Simulation", media: "IDE Software, PowerPoint", activity: "เขียน State Diagram จากโจทย์ระบบอุตสาหกรรม" },
    { w: 12, title: "วงจรนับ (Counter)", detail: "Asynchronous Counter (Ripple Counter), Synchronous Counter, Up/Down Counter, Modulo-N Counter", active: "Research-based Learning", media: "Simulation Software, PowerPoint", activity: "สืบค้นการใช้งาน Counter ในระบบอุตสาหกรรม" },
    { w: 13, title: "วงจรทะเบียน (Register)", detail: "Shift Register (SISO, SIPO, PISO, PIPO), Ring Counter, Johnson Counter, การออกแบบ Register ด้วย VHDL", active: "Comparative Analysis", media: "Simulation Software, PowerPoint", activity: "อภิปรายเปรียบเทียบ Register ชนิดต่างๆ" },
    { w: 14, title: "การออกแบบระบบดิจิทัลด้วยวงจรรวม (IC)", detail: "FPGA และ CPLD เบื้องต้น, การนำ VHDL ลงบน FPGA, Memory (ROM, RAM, Flash)", active: "Service Learning", media: "FPGA Board, PowerPoint", activity: "ออกแบบ \"ระบบนับสินค้าสำหรับชุมชน\" โดยใช้ IC" },
    { w: 15, title: "การประยุกต์ใช้วงจรดิจิตอลในงานอุตสาหกรรม", detail: "Digital Display Systems, ระบบควบคุมดิจิตอลในงานอุตสาหกรรม, ตัวอย่างงานวิจัยและโครงงานจริง", active: "Case Study Analysis", media: "Demo Board, PowerPoint", activity: "วิเคราะห์กรณีศึกษา \"ระบบนับและตรวจสอบชิ้นงาน\"" },
    { w: 16, title: "สรุปบทเรียนและนำเสนอผลงาน (บูรณาการ)", detail: "นำเสนอแนวคิดโครงการ \"นวัตกรรมดิจิตอลเพื่อท้องถิ่น\"", active: "Show & Share / Project-based", media: "Presentation Slides", activity: "นำเสนอแนวคิดโครงการและรับฟังข้อเสนอแนะ" },
    { w: 17, title: "สอบปลายภาค (Final Examination)", detail: "ประเมินผล CLO2 (25%) ร่วมกับใบงานภาคออกแบบและโครงงาน (15%)", active: "Summative Assessment", media: "ข้อสอบปลายภาค", activity: "สอบข้อเขียนปลายภาค" }
  ];

  // Topic knowledge entries strictly sourced from this website
  const topicKB = [
    {
      id: "greeting",
      keywords: ["สวัสดี", "หวัดดี", "hello", "hi", "ช่วยอะไรได้", "ทำอะไรได้", "คุณคือใคร"],
      answer:
        "สวัสดีครับ! ผมเป็นผู้ช่วยถาม-ตอบแบบออฟไลน์ประจำเว็บไซต์รายวิชา <strong>5671311 ระบบดิจิตอลสำหรับอุตสาหกรรม</strong><br>คุณสามารถถามข้อมูลที่มีในเว็บไซต์นี้ได้เลย เช่น ข้อมูลรายวิชา หน่วยกิต อาจารย์ผู้สอน CLO เกณฑ์ตัดเกรด แผนการสอนสัปดาห์ที่ 1–17 ห้องทดลองดิจิทัล โค้ด VHDL ตำรา หรือไอซี 74LS ครับ",
      link: "#overview",
      linkLabel: "ไปที่ภาพรวมรายวิชา"
    },
    {
      id: "course-info",
      keywords: [
        "ข้อมูลรายวิชา", "รหัสวิชา", "ชื่อวิชา", "หน่วยกิต", "กี่หน่วยกิต", "ชั่วโมง", "บรรยาย",
        "ศึกษาด้วยตนเอง", "หลักสูตร", "สาขา", "ชั้นปี", "ภาคการศึกษา", "วิชาที่ต้องเรียนมาก่อน",
        "prerequisite", "ควบคู่", "5671312", "5671311", "หมวดวิชา", "คำอธิบายรายวิชา"
      ],
      answer:
        "<strong>ข้อมูลทั่วไปของรายวิชา (SK-OBE3):</strong><ul>" +
        "<li><strong>รหัส/ชื่อวิชา:</strong> 5671311 ระบบดิจิตอลสำหรับอุตสาหกรรม (Digital System for Industrial)</li>" +
        "<li><strong>หน่วยกิต:</strong> 2(2-0-4) — บรรยาย 30 ชม. (2 ชม./สัปดาห์) และศึกษาด้วยตนเอง 60 ชม. (4 ชม./สัปดาห์)</li>" +
        "<li><strong>หลักสูตร/หมวดวิชา:</strong> อส.บ. เทคโนโลยีสารสนเทศและไอโอที (ต่อเนื่อง) • หมวดวิชาเฉพาะ (เฉพาะด้าน เลือก)</li>" +
        "<li><strong>ชั้นปี/ภาคเรียน:</strong> ชั้นปีที่ 4 ภาคการศึกษาที่ 1 ปีการศึกษา 2569</li>" +
        "<li><strong>วิชาที่ต้องเรียนมาก่อน:</strong> ไม่มี | <strong>วิชาบังคับร่วม (Co-requisite):</strong> 5671312 ปฏิบัติการระบบดิจิตอลสำหรับอุตสาหกรรม 1(0-2-1)</li>" +
        "</ul>",
      link: "#overview",
      linkLabel: "ดูข้อมูลรายวิชาทั้งหมด"
    },
    {
      id: "instructors-location",
      keywords: [
        "อาจารย์", "ผู้สอน", "ผู้รับผิดชอบ", "ต่วนนูรีซันน์", "เสกสรร", "ห้องเรียน", "สถานที่เรียน",
        "ตึก", "74-506", "ติดต่อ", "คำปรึกษา", "ติว", "ปรึกษา", "อีเมล"
      ],
      answer:
        "<strong>อาจารย์ผู้สอน สถานที่เรียน และเวลาให้คำปรึกษา:</strong><ul>" +
        "<li><strong>อาจารย์ผู้รับผิดชอบรายวิชา:</strong> อ.ดร.ต่วนนูรีซันน์ สุกิจจานันท์</li>" +
        "<li><strong>อาจารย์ผู้สอน:</strong> ผศ.เสกสรร ชะนะ</li>" +
        "<li><strong>สถานที่เรียน:</strong> ตึก 74 ห้อง 74-506 คณะเทคโนโลยีอุตสาหกรรม มรภ.สงขลา</li>" +
        "<li><strong>การให้คำปรึกษา:</strong> รายบุคคล/รายกลุ่ม 1 ชม./สัปดาห์, แจ้งเวลาผ่านสื่อสังคมออนไลน์, ติวเพิ่มเติม 2 ชม. ก่อนสอบกลางภาคและปลายภาค และติดต่อผ่านอีเมล/สื่อสังคมออนไลน์สำหรับข้อสงสัยเร่งด่วน</li>" +
        "</ul>",
      link: "#contact",
      linkLabel: "ไปที่ส่วนติดต่อผู้สอน"
    },
    {
      id: "goals-purposes",
      keywords: ["จุดมุ่งหมาย", "วัตถุประสงค์", "เป้าหมาย", "เพื่ออะไร"],
      answer:
        "<strong>จุดมุ่งหมายและวัตถุประสงค์รายวิชา:</strong><br>มุ่งเน้นให้เข้าใจหลักการออกแบบวงจรลอจิกและระบบดิจิตอล ประยุกต์ใช้ภาษา VHDL ออกแบบวงจรคอมไบเนชันและซีเควนเชียลสำหรับงานอุตสาหกรรม พร้อมบูรณาการงานวิจัยและบริการวิชาการ โดยมีวัตถุประสงค์ 3 ข้อ:<ul>" +
        "<li>อธิบายหลักการ ทฤษฎี และส่วนประกอบของระบบดิจิตอลสำหรับงานอุตสาหกรรมได้</li>" +
        "<li>ออกแบบวงจรดิจิตอลด้วยภาษา VHDL ทั้งวงจรคอมไบเนชันและวงจรซีเควนเชียลได้</li>" +
        "<li>ประยุกต์ใช้วงจรดิจิตอลในงานอุตสาหกรรมได้อย่างเหมาะสม</li>" +
        "</ul>",
      link: "#overview",
      linkLabel: "ดูจุดมุ่งหมายและวัตถุประสงค์"
    },
    {
      id: "clos",
      keywords: ["clo", "clo1", "clo2", "clo3", "ผลลัพธ์การเรียนรู้", "learning outcome"],
      answer:
        "<strong>ผลลัพธ์การเรียนรู้ระดับรายวิชา (CLOs):</strong><ul>" +
        "<li><strong>CLO1 (40%):</strong> ความรู้และความเข้าใจหลักการ ทฤษฎีระบบดิจิตอล วงจรลอจิก คอมไบเนชัน และซีเควนเชียล (วัดผลจากสอบกลางภาค 30% + ส่วนร่วมในชั้นเรียน 10%)</li>" +
        "<li><strong>CLO2 (40%):</strong> ออกแบบและแก้ปัญหาระบบดิจิตอลสำหรับอุตสาหกรรมด้วยภาษา VHDL และวงจรรวม IC (วัดผลจากสอบปลายภาค 25% + ใบงาน/โครงงาน 15%)</li>" +
        "<li><strong>CLO3 (20%):</strong> ประยุกต์ใช้วงจรดิจิตอลในงานอุตสาหกรรมและบอกส่วนประกอบได้ (วัดผลจากสอบกลางภาค 15% + Quiz/นำเสนอหน้าชั้น 5%)</li>" +
        "</ul>",
      link: "#overview",
      linkLabel: "ดูรายละเอียด CLOs"
    },
    {
      id: "grading-assessment",
      keywords: [
        "เกรด", "ตัดเกรด", "คะแนน", "สัดส่วน", "ประเมินผล", "สอบ", "กลางภาค", "ปลายภาค",
        "อุทธรณ์", "ตก", "เกณฑ์", "a", "b+", "formative", "summative", "quiz", "ใบงาน", "โครงงาน"
      ],
      answer:
        "<strong>สัดส่วนคะแนนและเกณฑ์การตัดเกรด (อิงเกณฑ์):</strong><ul>" +
        "<li><strong>สัดส่วนคะแนน 100%:</strong> สอบกลางภาค 45% (CLO1 30% + CLO3 15%), สอบปลายภาค 25% (CLO2), ใบงาน/รายงานโครงงาน 15% (CLO2), มีส่วนร่วมในชั้นเรียน 10% (CLO1), Quiz/นำเสนอหน้าชั้น 5% (CLO3)</li>" +
        "<li><strong>เกณฑ์เกรด:</strong> A (80 ขึ้นไป), B+ (75–79*), B (70–74), C+ (65–69), C (60–64), D+ (55–59), D (50–54), E (ต่ำกว่า 50) <em>(*ใน มคอ.3 ต้นฉบับระบุ B+ เป็น 75–80)</em></li>" +
        "<li><strong>การสอบ:</strong> สอบกลางภาค สัปดาห์ที่ 9 | สอบปลายภาค สัปดาห์ที่ 17</li>" +
        "<li><strong>การอุทธรณ์ผลคะแนน:</strong> ยื่นคำร้องได้ภายใน 15 วันหลังประกาศผลคะแนน คณะพิจารณาภายใน 30 วัน</li>" +
        "</ul>",
      link: "#overview",
      linkLabel: "ดูตารางสัดส่วนและเกณฑ์เกรด"
    },
    {
      id: "teaching-plan-overview",
      keywords: ["แผนการสอน", "17 สัปดาห์", "active learning", "เรียนอะไรบ้าง", "เนื้อหาทั้งหมด", "ก่อนกลางภาค", "หลังกลางภาค"],
      answer:
        "<strong>แผนการสอน 17 สัปดาห์:</strong><ul>" +
        "<li><strong>ก่อนกลางภาค (สัปดาห์ 1–8):</strong> ระบบเลขฐาน/BCD/Gray Code, Boolean & Logic Gates, K-Map & Quine-McCluskey, วงจรคอมไบเนชัน (MUX/DEMUX/Encoder/Decoder), ภาษา VHDL และ Testbench</li>" +
        "<li><strong>สัปดาห์ 9:</strong> สอบกลางภาค</li>" +
        "<li><strong>หลังกลางภาค (สัปดาห์ 10–16):</strong> Flip-Flop, FSM (Mealy/Moore), Counter, Shift Register, FPGA/CPLD/Memory, การประยุกต์ใช้ในอุตสาหกรรม และนำเสนอโครงการ</li>" +
        "<li><strong>สัปดาห์ 17:</strong> สอบปลายภาค</li>" +
        "</ul><em>พิมพ์ถามเฉพาะสัปดาห์ได้ เช่น \"สัปดาห์ที่ 6 เรียนอะไร\" หรือ \"สัปดาห์ที่ 11\" ครับ</em>",
      link: "#teaching-plan",
      linkLabel: "เปิดดูแผนการสอน 17 สัปดาห์"
    },
    {
      id: "lab-tools",
      keywords: [
        "ห้องทดลอง", "เครื่องมือ", "lab", "แปลงเลขฐาน", "binary", "bcd", "gray code",
        "hexadecimal", "logic gate", "truth table", "de morgan", "k-map", "karnaugh",
        "sop", "minterm", "simulator", "จำลอง", "วิดีโอ", "vdo", "video", "คลิปสอน", "mp4"
      ],
      answer:
        "<strong>ห้องทดลองดิจิทัลโต้ตอบและวิดีโอสอนบนเว็บไซต์ (4 เครื่องมือ):</strong><ul>" +
        "<li><strong>1. ตัวแปลงระบบเลขฐาน + วิดีโอสอน (สัปดาห์ที่ 1):</strong> แปลง Decimal (0–255) ↔ 8-bit Binary ↔ Hexadecimal ↔ BCD (8421) ↔ Gray Code พร้อมคลิกสลับบิต LED 8 บิต และมี<strong>วิดีโอสอนบรรยายไทย (1080p MP4)</strong> ฝังอยู่ด้านล่าง</li>" +
        "<li><strong>2. จำลอง Logic Gates (สัปดาห์ที่ 2):</strong> ทดลองเปลี่ยน Input A/B สำหรับ AND, OR, NOT, NAND, NOR, XOR, XNOR ดูแผนภาพ SVG สมการ De Morgan และ Truth Table แบบเรียลไทม์</li>" +
        "<li><strong>3. ฝึก K-Map 3 ตัวแปร (สัปดาห์ที่ 3):</strong> คลิกสลับค่า Minterm (m0–m7) เพื่อหาสมการลดรูป SOP อัตโนมัติ</li>" +
        "<li><strong>4. คลังโค้ด VHDL (สัปดาห์ที่ 6, 7, 11, 13):</strong> ดูและคัดลอกโค้ด VHDL 5 ตัวอย่าง</li>" +
        "</ul>",
      link: "#week1-video",
      linkLabel: "ไปที่ห้องทดลองและวิดีโอสอน"
    },
    {
      id: "vhdl",
      keywords: ["vhdl", "entity", "architecture", "testbench", "dataflow", "behavioral", "structural", "mux", "adder", "fsm", "moore", "mealy", "โค้ด", "ตัวอย่างโค้ด"],
      answer:
        "<strong>เนื้อหาและคลังโค้ด VHDL ในเว็บไซต์นี้:</strong><ul>" +
        "<li><strong>โครงสร้างหลัก:</strong> <code>Entity</code> ใช้ประกาศพอร์ตอินพุต/เอาต์พุต และ <code>Architecture</code> ใช้อธิบายการทำงาน (แบบ Data Flow, Behavioral, Structural)</li>" +
        "<li><strong>ตัวอย่างโค้ด 5 ชุดในห้องทดลอง:</strong> (1) 4-to-1 Multiplexer, (2) Full Adder Dataflow, (3) D Flip-Flop Rising-Edge + Reset, (4) 4-bit Up/Down Industrial Counter, (5) Moore FSM ระบบนับและคัดแยกชิ้นงาน</li>" +
        "<li><strong>สัปดาห์ที่สอน VHDL:</strong> สัปดาห์ที่ 6 (พื้นฐาน), สัปดาห์ที่ 7 (วงจรคอมไบเนชัน + Testbench), สัปดาห์ที่ 11 (FSM), สัปดาห์ที่ 13 (Register) และสัปดาห์ที่ 14 (นำลง FPGA)</li>" +
        "</ul>",
      link: "#lab-tools",
      linkLabel: "เปิดคลังโค้ด VHDL"
    },
    {
      id: "quiz",
      keywords: ["แบบทดสอบ", "ข้อสอบ", "pre-test", "self-check", "ทบทวน", "10 ข้อ"],
      answer:
        "เว็บไซต์มี <strong>แบบทดสอบทบทวนความรู้ (Pre-Test &amp; Self-Check) จำนวน 10 ข้อ</strong> ครอบคลุมตั้งแต่ Gray Code, กฎ De Morgan, K-Map, MUX, VHDL Entity/Dataflow, Edge-triggered Flip-Flop, Moore vs. Mealy FSM, Synchronous Counter จนถึง Shift Register (SIPO) พร้อมเฉลยและคำอธิบายทันทีหลังเลือกคำตอบครับ",
      link: "#quiz",
      linkLabel: "ไปทำแบบทดสอบ 10 ข้อ"
    },
    {
      id: "resources-books-research",
      keywords: [
        "ตำรา", "หนังสือ", "เอกสาร", "อ้างอิง", "ลัญฉกร", "wakerly", "งานวิจัย", "เมล่อน",
        "คุณภาพน้ำ", "xilinx", "altera", "nandland", "มคอ.3", "pdf", "ดาวน์โหลด", "เว็บแนะนำ"
      ],
      answer:
        "<strong>ตำรา เอกสารหลัก และงานวิจัยบูรณาการบนเว็บไซต์:</strong><ul>" +
        "<li><strong>ตำราไทย:</strong> ลัญฉกร นิลทรัตน์ (2568). <em>เอกสารประกอบคำสอน ระบบดิจิตอลสำหรับอุตสาหกรรม</em> มรภ.สงขลา</li>" +
        "<li><strong>ตำราอังกฤษ:</strong> Wakerly, J.F. (2018). <em>Digital Design: Principles and Practices</em> (5th ed.)</li>" +
        "<li><strong>งานวิจัยบูรณาการ:</strong> ระบบควบคุมอัจฉริยะโรงเรือนอนุบาลต้นกล้าเมล่อนญี่ปุ่น (2567) และเทคโนโลยีตรวจสอบคุณภาพน้ำต้นทุนต่ำเพื่อชุมชน (2567)</li>" +
        "<li><strong>เว็บแนะนำ &amp; ไฟล์:</strong> xilinx.com, altera.com, nandland.com และไฟล์ดาวน์โหลด มคอ.3 (SK-OBE3 5671311 PDF)</li>" +
        "</ul>",
      link: "#resources",
      linkLabel: "ไปที่คลังเอกสารและงานวิจัย"
    },
    {
      id: "ic-74ls",
      keywords: [
        "ไอซี", "ic", "74ls", "74ls08", "74ls32", "74ls04", "74ls00", "74ls02", "74ls86",
        "74ls74", "74ls163", "สัญลักษณ์", "ลอจิกเกต", "fpga", "cpld", "memory", "rom", "ram", "flash"
      ],
      answer:
        "<strong>ไอซีมาตรฐานตระกูล 74LS และวงจรรวมที่แสดงบนเว็บไซต์:</strong><ul>" +
        "<li><strong>74LS08:</strong> Quad 2-Input AND | <strong>74LS32:</strong> Quad 2-Input OR</li>" +
        "<li><strong>74LS04:</strong> Hex Inverter (NOT) | <strong>74LS00:</strong> NAND (Universal Gate)</li>" +
        "<li><strong>74LS02:</strong> NOR (Universal Gate) | <strong>74LS86:</strong> XOR (Comparator/Parity)</li>" +
        "<li><strong>74LS74:</strong> Dual Edge-Triggered D Flip-Flop | <strong>74LS163:</strong> 4-bit Synchronous Counter</li>" +
        "<li><strong>สัปดาห์ที่ 14:</strong> ศึกษา FPGA, CPLD เบื้องต้น, การนำ VHDL ลงบน FPGA และหน่วยความจำ ROM, RAM, Flash</li>" +
        "</ul>",
      link: "#resources",
      linkLabel: "ดูสัญลักษณ์และไอซี 74LS"
    },
    {
      id: "sequential-topics",
      keywords: [
        "flip-flop", "ฟลิปฟลอป", "counter", "วงจรนับ", "register", "ทะเบียน", "shift register",
        "siso", "sipo", "piso", "pipo", "ring counter", "johnson", "ripple", "synchronous", "modulo"
      ],
      answer:
        "<strong>เนื้อหาวงจรซีเควนเชียลในรายวิชา (สัปดาห์ 10–13):</strong><ul>" +
        "<li><strong>สัปดาห์ 10 (Flip-Flop):</strong> SR, D, JK, T Flip-Flop, ตาราง Truth Table และ Edge-triggered vs. Level-triggered</li>" +
        "<li><strong>สัปดาห์ 11 (FSM):</strong> State Diagram/Table, Mealy vs. Moore Machine และการออกแบบด้วย VHDL</li>" +
        "<li><strong>สัปดาห์ 12 (Counter):</strong> Asynchronous (Ripple), Synchronous, Up/Down และ Modulo-N Counter</li>" +
        "<li><strong>สัปดาห์ 13 (Register):</strong> Shift Register (SISO, SIPO, PISO, PIPO), Ring Counter และ Johnson Counter</li>" +
        "</ul>",
      link: "#teaching-plan",
      linkLabel: "ดูแผนการสอนสัปดาห์ 10–13"
    }
  ];

  function extractWeekNumber(text) {
    const match = text.match(/(?:สัปดาห์(?:ที่)?|week|wk|w)\s*[:#-]?\s*(\d{1,2})/i);
    if (!match) return null;
    const num = parseInt(match[1], 10);
    return num >= 1 && num <= 17 ? num : null;
  }

  function findBestAnswer(rawQuery) {
    const query = rawQuery.trim();
    if (!query) return null;

    // 1. Direct week query (Week 1–17)
    const weekNum = extractWeekNumber(query);
    if (weekNum !== null) {
      const wItem = weeksKB.find((x) => x.w === weekNum);
      if (wItem) {
        return {
          html:
            `<strong>สัปดาห์ที่ ${wItem.w}: ${escapeHtml(wItem.title)}</strong><ul>` +
            `<li><strong>เนื้อหา:</strong> ${escapeHtml(wItem.detail)}</li>` +
            `<li><strong>รูปแบบการสอน:</strong> ${escapeHtml(wItem.active)}</li>` +
            `<li><strong>กิจกรรม/สื่อ:</strong> ${escapeHtml(wItem.activity)} (${escapeHtml(wItem.media)})</li>` +
            `</ul>`,
          link: "#teaching-plan",
          linkLabel: "ดูแผนการสอนทั้งหมด"
        };
      }
    }

    // Check out-of-range week number (>17)
    const anyWeekMatch = query.match(/(?:สัปดาห์(?:ที่)?|week)\s*(\d+)/i);
    if (anyWeekMatch) {
      return {
        html: "รายวิชานี้มีแผนการสอนทั้งหมด <strong>17 สัปดาห์</strong> (สัปดาห์ที่ 1–17 ตามเอกสาร SK-OBE3) กรุณาระบุสัปดาห์ระหว่าง 1 ถึง 17 ครับ",
        link: "#teaching-plan",
        linkLabel: "ดูแผนการสอน 17 สัปดาห์"
      };
    }

    // 2. Score against website topicKB and weeksKB
    const qLower = query.toLowerCase();
    let bestEntry = null;
    let bestScore = 0;

    topicKB.forEach((entry) => {
      let score = 0;
      entry.keywords.forEach((kw) => {
        if (qLower.includes(kw.toLowerCase())) {
          // Longer keyword match gets higher weight
          score += Math.max(2, kw.length);
        }
      });
      if (score > bestScore) {
        bestScore = score;
        bestEntry = entry;
      }
    });

    // Also check if user typed a specific subtopic appearing in weeksKB (e.g., "three-state", "quine", "service learning", "เมล่อน")
    let bestWeekMatch = null;
    let bestWeekScore = 0;
    const tokens = qLower.split(/\s+/).filter((t) => t.length >= 2);

    weeksKB.forEach((wItem) => {
      const hay = `${wItem.title} ${wItem.detail} ${wItem.active} ${wItem.activity} ${wItem.media}`.toLowerCase();
      let s = 0;
      tokens.forEach((tok) => {
        if (hay.includes(tok)) s += tok.length;
      });
      if (s > bestWeekScore) {
        bestWeekScore = s;
        bestWeekMatch = wItem;
      }
    });

    if (bestEntry && bestScore >= bestWeekScore) {
      return {
        html: bestEntry.answer,
        link: bestEntry.link,
        linkLabel: bestEntry.linkLabel
      };
    }

    if (bestWeekMatch && bestWeekScore >= 3) {
      return {
        html:
          `พบเนื้อหาที่เกี่ยวข้องใน <strong>สัปดาห์ที่ ${bestWeekMatch.w}: ${escapeHtml(bestWeekMatch.title)}</strong><ul>` +
          `<li><strong>รายละเอียด:</strong> ${escapeHtml(bestWeekMatch.detail)}</li>` +
          `<li><strong>Active Learning:</strong> ${escapeHtml(bestWeekMatch.active)} • <strong>สื่อ:</strong> ${escapeHtml(bestWeekMatch.media)}</li>` +
          `</ul>`,
        link: "#teaching-plan",
        linkLabel: "ไปที่แผนการสอน"
      };
    }

    // 3. Strict out-of-scope fallback (website content only)
    return {
      html:
        "ขออภัยครับ ระบบถาม-ตอบนี้ทำงานแบบออฟไลน์และตอบเฉพาะ<strong>ข้อมูลที่อยู่บนเว็บไซต์รายวิชา 5671311 ระบบดิจิตอลสำหรับอุตสาหกรรม</strong> เท่านั้น<br>" +
        "ลองถามเกี่ยวกับหัวข้อเหล่านี้ได้ครับ: <em>ข้อมูลรายวิชา, อาจารย์ผู้สอน, เกณฑ์ตัดเกรด, CLO, สัปดาห์ที่ 1–17, ห้องทดลอง/VHDL, แบบทดสอบ, ตำรา หรือไอซี 74LS</em>",
      link: "#overview",
      linkLabel: "สำรวจเนื้อหาบนเว็บไซต์"
    };
  }

  function appendMessage(role, htmlContent, linkHref, linkLabel) {
    const div = document.createElement("div");
    div.className = `chat-msg ${role}`;
    div.innerHTML = htmlContent;

    if (role === "bot" && linkHref) {
      const br = document.createElement("br");
      const a = document.createElement("a");
      a.className = "chat-link";
      a.href = linkHref;
      a.textContent = `→ ${linkLabel || "ดูรายละเอียด"}`;
      a.addEventListener("click", () => {
        if (window.innerWidth < 600) {
          setOpen(false);
        }
      });
      div.appendChild(br);
      div.appendChild(a);
    }

    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showWelcome() {
    messagesEl.innerHTML = "";
    appendMessage(
      "bot",
      "สวัสดีครับ! ผมคือผู้ช่วยถาม-ตอบแบบออฟไลน์ของรายวิชา <strong>5671311 ระบบดิจิตอลสำหรับอุตสาหกรรม</strong><br>ถามได้เฉพาะข้อมูลในเว็บไซต์นี้ เช่น รหัสวิชา อาจารย์ผู้สอน เกณฑ์ตัดเกรด CLO แผนการสอนสัปดาห์ที่ 1–17 ห้องทดลอง VHDL หรือไอซี 74LS ครับ"
    );
  }

  function handleUserQuery(text) {
    const clean = text.trim();
    if (!clean) return;
    appendMessage("user", escapeHtml(clean));
    const reply = findBestAnswer(clean);
    if (reply) {
      appendMessage("bot", reply.html, reply.link, reply.linkLabel);
    }
  }

  function setOpen(isOpen) {
    panel.hidden = !isOpen;
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      setTimeout(() => input.focus(), 60);
    }
  }

  toggleBtn.addEventListener("click", () => {
    setOpen(panel.hidden);
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => setOpen(false));
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", showWelcome);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) {
      setOpen(false);
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = "";
    handleUserQuery(val);
  });

  if (chipsEl) {
    chipsEl.querySelectorAll(".chat-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const q = chip.getAttribute("data-q") || chip.textContent;
        handleUserQuery(q);
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  showWelcome();
})();
