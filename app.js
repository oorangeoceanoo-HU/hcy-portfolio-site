const cases = [
  {
    id: "logistics",
    year: "2026",
    title: "跨境物流",
    summary: "把成本测算、清关邮件和问题件流转，整理成可配置的跨境物流业务系统。",
    meta: "远邮国际物流 · 产品经理 · B端业务系统",
    desc:
      "这个项目的核心不是“做几个后台页面”，而是把跨境物流 A/B/C/D 四段链路中的费用规则、清关状态和异常包裹处理抽象成可维护的系统结构。",
    problem:
      "费用规则、服务商报价、清关邮件和仓库异常件分散在 Excel、邮件和群消息里，业务人员需要大量人工核算、匹配和追踪。",
    solution:
      "将成本测算抽象为“费用-模具-样品-报告”的结构；为清关系统补充邮件解析、状态码同步和原始凭证；为仓库异常设计扫码拍照上传与 PC 查看闭环。",
    outcome:
      "支撑 5000-10000 单级测算场景，减少人工核算、漏更和跨岗位沟通成本，并沉淀出可扩展的业务规则配置方式。",
    accent: "#78caa2",
    cover: "#87d9bc",
    coverText: "#17372d",
    read: "12 min",
    logo: "YY",
    tags: ["B端系统", "物流规则", "流程数字化"],
    art: "routes",
    shots: [
      ["./assets/projects/cost-fee.png", "费用管理：把不同物流段的收费项、计费方式、币种和规则集中维护。"],
      ["./assets/projects/cost-mold.png", "模具管理：将费用和指标按物流分段组合，形成可复用的局部业务模块。"],
      ["./assets/projects/cost-sample.png", "样品管理：把多个分段模具拼接为一条完整物流方案。"],
      ["./assets/projects/cost-report.png", "测算报告：输出成本明细和综合结果，服务报价与利润判断。"],
      ["./assets/projects/mail-list.png", "邮件识别列表：聚合邮件解析结果，帮助确认清关状态同步范围。"],
      ["./assets/projects/issue-pc.png", "问题件 PC 查看：客服基于图片凭证处理异常包裹。"],
    ],
  },
  {
    id: "sangfor",
    year: "2024",
    title: "深信服",
    summary: "把入职培训从一次性人工通知，重构为移动端学习和 PC 端管理协同的线上流程。",
    meta: "深信服 · 入职培训线上化 · 产品方案",
    desc:
      "我围绕 HR、新员工和导师三类角色，拆解培训前、中、后的任务断点，用学习地图、拼图解锁和后台进度管理提升培训可完成性。",
    problem:
      "入职材料分散、培训节奏难追踪，新员工不知道学到哪一步，HR 难以统一配置课程、任务与反馈。",
    solution:
      "以“学习地图”为主线组织移动端体验，同时补齐 PC 端的课程配置、任务管理和数据反馈，让培训从内容分发变成可运营流程。",
    outcome:
      "让入职培训从线下集中讲解，升级为可提前学习、可反复查看、可后台追踪的产品化流程。",
    accent: "#5e9bf0",
    cover: "#7fb8ff",
    coverText: "#102b4e",
    read: "9 min",
    logo: "SF",
    tags: ["培训系统", "学习地图", "双端协同"],
    art: "puzzle",
    shots: [
      ["./assets/projects/sangfor-01.png", "需求分析：拆解入职培训中的用户、场景、痛点和关键设计目标。"],
      ["./assets/projects/sangfor-02.png", "移动端方案：用学习地图和任务卡片组织新员工的培训进程。"],
      ["./assets/projects/sangfor-03.png", "PC 端方案：补齐 HR 配置、进度管理和培训反馈查看能力。"],
    ],
  },
  {
    id: "zhilehuo",
    year: "2025",
    title: "智乐活",
    summary: "围绕儿童阅读，把同桌关系、勋章激励和 AI 对话转化为可验证的增长机制。",
    meta: "智乐活 · 社交板块同桌功能 · 产品优化",
    desc:
      "这个项目关注的不是单一社交入口，而是阅读行为如何被持续牵引。我从打开率、对话开启率、深度阅读率、佩戴/分享渗透率等数据里定位问题，再反推功能链路。",
    problem:
      "用户知道阅读任务，但缺少持续牵引；同伴关系没有充分转化为阅读动力，勋章和提醒也缺少闭环。",
    solution:
      "用赛道式进度条、同桌互相提醒、阶段反馈和勋章体系强化阅读行为，让社交关系服务于高频学习动作。",
    outcome:
      "同桌方案推动深度阅读率提升 10%、付费转化率提升 1.5%；AI chatbot 优化后打开率提升至 50% 以上。",
    accent: "#ee6352",
    cover: "#ff8f91",
    coverText: "#17243a",
    read: "8 min",
    logo: "ZL",
    tags: ["社交激励", "阅读增长", "行为闭环"],
    art: "track",
    shots: [
      ["./assets/projects/zhilehuo-01.png", "智乐活同桌功能：围绕同桌关系、阅读提醒、行为反馈和勋章激励形成闭环。"],
    ],
  },
  {
    id: "aigc",
    year: "2023",
    title: "AIGC",
    summary: "在校庆高噪声现场，跑通从拍照、生成到下载的 AIGC 数字纪念品体验。",
    meta: "深大 40 周年校庆 · AIGC 数字纪念品 · 项目负责人",
    desc:
      "我参与协调跨学科团队，在 3 周内完成研发部署，并通过 MVP 测试把不稳定的挥手交互收敛为 OK 手势和语音引导。",
    problem:
      "线下现场高并发、强噪声、背景复杂，传统纪念品申领效率低，手势识别容易误触。",
    solution:
      "定义体验时长、交互步数、误触率等指标，3 天验证两套 Demo，将交互从挥手收敛为 OK 手势，并加入语音提示。",
    outcome:
      "现场累计触达 5 万+，生成数字藏品 1.2 万份，单次体验控制在 40 秒内，并复用于后续 3 场校级活动。",
    accent: "#78a6d8",
    cover: "#15181f",
    coverText: "#c4edf0",
    read: "7 min",
    logo: "4D",
    tags: ["AIGC", "MVP", "线下交互"],
    art: "exhibit",
    shots: [
      ["./assets/projects/aigc-01.png", "现场方案：把 AIGC 生成流程放入校庆线下展位，连接拍照、生成和下载。"],
      ["./assets/projects/aigc-02.png", "主视觉与体验设计：围绕校园建筑和数字纪念品构建现场体验。"],
      ["./assets/projects/aigc-03.png", "展陈与产物：不同渠道、海报和实物场景共同支撑用户理解与传播。"],
    ],
  },
  {
    id: "budget",
    year: "2024",
    title: "阿柴记账",
    summary: "把预算管理的压力，转化为宠物 IP 的情绪反馈和更低成本的决策路径。",
    meta: "个人项目 · 情感化激励 × 智能预算",
    desc:
      "这个项目从“记账为什么难坚持”和“预算为什么难设置”出发，把阿柴从装饰角色重构为消费健康监督员，并用五大聚合分类降低预算配置负担。",
    problem:
      "情感反馈停留在装饰层，预算管理依赖用户手动细分，用户容易陷入“有预算需求但不知道如何合理分配”的困境。",
    solution:
      "将阿柴定位为消费健康监督员，设计消费行为与宠物状态联动；把账单聚合为五大类，并基于历史消费占比生成预算建议。",
    outcome:
      "让记账从冷冰冰的记录动作，变成有反馈、有提醒、有轻量建议的行为干预过程。",
    accent: "#f0c86a",
    cover: "#ffd45d",
    coverText: "#17342e",
    read: "6 min",
    logo: "AC",
    tags: ["情感化", "预算", "C端产品"],
    art: "budget",
    shots: [
      ["./assets/projects/achai-01.png", "阿柴记账情感化设计：重新定义宠物 IP 在记账行为中的角色和反馈方式。"],
      ["./assets/projects/achai-02.png", "产品设计推导：从情感反馈、任务链路到预算管理进行结构化拆解。"],
      ["./assets/projects/achai-03.png", "预算规划流程：展示智能预算从输入、推荐到反馈的核心页面。"],
      ["./assets/projects/achai-04.png", "智能预算管理：围绕预算设置、消费记录和月度反馈进行优化。"],
      ["./assets/projects/achai-05.png", "设计流程：总结预算功能从问题识别到交互方案的推导路径。"],
    ],
  },
];

const books = document.querySelector("#books");
const drawer = document.querySelector("#caseDrawer");
const drawerMeta = document.querySelector("#drawerMeta");
const drawerTitle = document.querySelector("#drawerTitle");
const drawerDesc = document.querySelector("#drawerDesc");
const drawerProblem = document.querySelector("#drawerProblem");
const drawerSolution = document.querySelector("#drawerSolution");
const drawerOutcome = document.querySelector("#drawerOutcome");
const drawerImage = document.querySelector("#drawerImage");
const drawerCaption = document.querySelector("#drawerCaption");
const drawerFigure = document.querySelector(".drawer-gallery figure");
const prevBtn = document.querySelector(".gallery-btn.prev");
const nextBtn = document.querySelector(".gallery-btn.next");

let active = null;
let shotIndex = 0;
let flipTimer = null;

function illustration(type) {
  const stroke =
    'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const thin =
    'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  const fill = 'fill="currentColor"';
  const svgs = {
    routes: `<svg class="book-illustration" viewBox="0 0 260 190" aria-hidden="true">
      <rect x="18" y="22" width="86" height="64" rx="14" ${fill} opacity=".11"/>
      <rect x="126" y="104" width="108" height="58" rx="16" ${fill} opacity=".12"/>
      <path ${thin} opacity=".55" d="M36 44h48M36 61h34M144 125h62M144 142h44"/>
      <path ${stroke} d="M32 144C74 66 100 151 141 72s76-24 88 40"/>
      <circle cx="43" cy="124" r="9" ${fill} opacity=".72"/>
      <circle cx="139" cy="76" r="9" ${fill} opacity=".72"/>
      <circle cx="218" cy="109" r="9" ${fill} opacity=".72"/>
      <path ${stroke} opacity=".8" d="m173 64 38-16-18 34-8-13-16 9Z"/>
      <path ${thin} opacity=".48" d="M63 157h36M116 154h26M52 104h32"/>
    </svg>`,
    puzzle: `<svg class="book-illustration" viewBox="0 0 260 190" aria-hidden="true">
      <rect x="22" y="30" width="76" height="128" rx="18" ${fill} opacity=".11"/>
      <rect x="146" y="26" width="92" height="68" rx="16" ${fill} opacity=".1"/>
      <path ${thin} opacity=".52" d="M44 56h32M44 78h20M164 51h52M164 70h36"/>
      <path ${stroke} d="M66 135C92 86 112 110 132 75c18-31 45-27 64-5"/>
      <circle cx="66" cy="135" r="10" ${fill} opacity=".72"/>
      <circle cx="132" cy="75" r="10" ${fill} opacity=".72"/>
      <circle cx="196" cy="70" r="10" ${fill} opacity=".72"/>
      <path ${stroke} d="M91 106h30c0-10 16-10 16 0h28v24c10 0 10 15 0 15v22h-32c0-10-16-10-16 0H91v-23c-10 0-10-15 0-15v-23Z"/>
      <path ${thin} opacity=".55" d="M46 134h20M214 100v38M196 119h36"/>
    </svg>`,
    track: `<svg class="book-illustration" viewBox="0 0 260 190" aria-hidden="true">
      <path ${stroke} d="M43 145c23-70 87-104 145-69 31 19 37 47 20 77"/>
      <path ${thin} opacity=".64" d="M70 145c20-44 60-67 99-45 20 12 25 30 12 51"/>
      <path ${stroke} d="M42 78c34-20 68-18 103 0 30-17 52-18 74-4v68c-25-12-52-9-74 7-30-15-64-18-103-1V78Z"/>
      <path ${thin} opacity=".55" d="M145 78v71M58 98c21-8 42-7 63 3M164 100c16-8 32-10 48-5"/>
      <circle cx="182" cy="51" r="17" ${fill} opacity=".15"/>
      <path ${stroke} d="m174 52 6 6 13-16"/>
      <path ${thin} opacity=".46" d="M68 44v24M56 56h24"/>
    </svg>`,
    exhibit: `<svg class="book-illustration" viewBox="0 0 260 190" aria-hidden="true">
      <rect x="34" y="52" width="84" height="98" rx="14" ${fill} opacity=".1"/>
      <rect x="138" y="44" width="82" height="112" rx="18" ${fill} opacity=".13"/>
      <path ${stroke} d="M48 146h160M66 63v84M108 63v84M154 60v88M198 60v88"/>
      <path ${stroke} d="M129 25l15 31 34 4-25 22 7 34-31-17-31 17 7-34-25-22 34-4 15-31Z"/>
      <path ${thin} opacity=".64" d="M76 98h22M166 96h24M172 116h13"/>
      <circle cx="75" cy="121" r="11" ${fill} opacity=".54"/>
      <path ${thin} opacity=".55" d="M36 34h26M49 21v26M215 32h18M224 23v18"/>
    </svg>`,
    budget: `<svg class="book-illustration" viewBox="0 0 260 190" aria-hidden="true">
      <rect x="26" y="34" width="72" height="112" rx="18" ${fill} opacity=".1"/>
      <rect x="142" y="50" width="82" height="58" rx="16" ${fill} opacity=".12"/>
      <path ${thin} opacity=".58" d="M44 61h34M44 82h20M160 73h42M160 91h28"/>
      <path ${stroke} d="M83 128c0-29 22-51 52-51s52 22 52 51c0 27-21 45-52 45s-52-18-52-45Z"/>
      <path ${stroke} d="M96 95 78 78l4 38M174 95l19-17-5 38"/>
      <path ${stroke} d="M117 126h.5M153 126h.5M126 143c7 5 14 5 21 0"/>
      <path ${stroke} d="M190 134c8-24 26-35 48-29"/>
      <path ${thin} opacity=".58" d="M196 128l20 20 24-35M42 146h36"/>
    </svg>`,
  };
  return svgs[type] || svgs.routes;
}

function renderBooks() {
  books.innerHTML = cases
    .map(
      (item) => `
      <button class="book-card" type="button" data-id="${item.id}" style="--accent:${item.accent}; --cover:${item.cover}; --cover-text:${item.coverText}">
        <div class="book-object">
          <div class="book-pages" aria-hidden="true"><span></span></div>
          <div class="book-cover">
            <div class="book-content">
              <div class="book-topline">
                <span class="book-logo">${item.logo}</span>
                <span>${item.read}</span>
              </div>
              <span class="book-rule"></span>
              <h2>${item.title}</h2>
              <p>${item.summary}</p>
              <div class="book-visual book-visual-${item.art}">
                ${illustration(item.art)}
                <span class="visual-card primary"></span>
                <span class="visual-card secondary"></span>
                <span class="visual-card tertiary"></span>
              </div>
              <div class="book-tags">${item.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
            </div>
          </div>
        </div>
      </button>
    `
    )
    .join("");
}

function fallbackShot(item) {
  const svg = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#f2f0ea"/>
      <rect x="82" y="78" width="1036" height="624" rx="28" fill="${item.accent}" opacity=".88"/>
      <rect x="138" y="138" width="924" height="500" rx="24" fill="rgba(255,255,255,.42)" stroke="rgba(0,0,0,.16)" stroke-width="3"/>
      <text x="176" y="220" font-family="Arial, sans-serif" font-size="56" font-weight="700" fill="#111">${item.title}</text>
      <text x="176" y="294" font-family="Arial, sans-serif" font-size="28" fill="rgba(0,0,0,.66)">${item.summary}</text>
      <path d="M190 520 C330 338 470 638 610 438 S850 250 1020 510" fill="none" stroke="rgba(0,0,0,.54)" stroke-width="10" stroke-linecap="round"/>
    </svg>
  `)}`;
  return [svg, "概念图：用于表达案例的问题域和产品路径。"];
}

function shotsFor(item) {
  return item.shots.length ? item.shots : [fallbackShot(item)];
}

function setGalleryContent() {
  const shots = shotsFor(active);
  const [src, caption] = shots[shotIndex];
  drawerImage.src = src;
  drawerImage.alt = `${active.title} 证据截图 ${shotIndex + 1}`;
  drawerCaption.textContent = caption;
  prevBtn.hidden = shotIndex === 0;
  nextBtn.hidden = shotIndex === shots.length - 1;
}

function updateGallery(direction = 0) {
  clearTimeout(flipTimer);
  drawerFigure.classList.remove("turn-next", "turn-prev");
  drawerFigure.querySelectorAll(".page-flip").forEach((node) => node.remove());

  if (!direction) {
    setGalleryContent();
    return;
  }

  const className = direction > 0 ? "turn-next" : "turn-prev";
  setGalleryContent();
  const flip = document.createElement("span");
  flip.className = "page-flip";
  flip.setAttribute("aria-hidden", "true");
  drawerFigure.appendChild(flip);

  requestAnimationFrame(() => {
    drawerFigure.classList.add(className);
    flipTimer = window.setTimeout(() => {
      flip.remove();
    }, 560);
    window.setTimeout(() => {
      drawerFigure.classList.remove(className);
    }, 600);
  });
}

function openCase(id) {
  active = cases.find((item) => item.id === id);
  shotIndex = 0;
  drawerMeta.textContent = active.meta;
  drawerTitle.textContent = active.title;
  drawerDesc.textContent = active.desc;
  drawerProblem.textContent = active.problem;
  drawerSolution.textContent = active.solution;
  drawerOutcome.textContent = active.outcome;
  updateGallery();
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
}

function closeCase() {
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
}

renderBooks();

function scrollToContact(behavior = "smooth") {
  const contact = document.querySelector("#contact");
  if (contact) {
    window.scrollTo({ top: contact.offsetTop, behavior });
  }
}

document.querySelectorAll('a[href="#contact"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    history.pushState(null, "", "#contact");
    scrollToContact();
  });
});

if (window.location.hash === "#contact") {
  window.requestAnimationFrame(() => window.setTimeout(() => scrollToContact("auto"), 80));
}

books.addEventListener("click", (event) => {
  const book = event.target.closest(".book-card");
  if (book) openCase(book.dataset.id);
});

document.querySelectorAll("[data-close]").forEach((node) => node.addEventListener("click", closeCase));

prevBtn.addEventListener("click", () => {
  if (shotIndex > 0) {
    shotIndex -= 1;
    updateGallery(-1);
  }
});

nextBtn.addEventListener("click", () => {
  if (shotIndex < shotsFor(active).length - 1) {
    shotIndex += 1;
    updateGallery(1);
  }
});

window.addEventListener("keydown", (event) => {
  if (!drawer.classList.contains("is-open")) return;
  if (event.key === "Escape") closeCase();
  if (event.key === "ArrowLeft") prevBtn.click();
  if (event.key === "ArrowRight") nextBtn.click();
});
