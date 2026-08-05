---
name: page-forge
description: Orchestrate evidence-based creation of marketing pages, landing pages, portfolios, event pages, and product marketing pages. Use when a full page workflow is needed; route in-app dashboards, data tables, multi-step product forms, and admin interfaces to the UI/UX router instead. Requires reading the actual supporting Skill files and UI Pro Max data, then emitting a Skill Execution Record.
---

# Page Forge — 五大 Skill 全流程整合

## 调度总表

| 阶段 | Skill | 核心输出 | 能跳过？ |
|------|-------|---------|---------|
| Phase 0 | `taste-skill` | Design Read 声明 + 三旋钮值 | ❌ |
| Phase 1 | `mindstudio-interface-designer-skill` | Q1-Q5 访谈结果 | Brief 清晰时可跳 |
| Phase 2 | `ui-ux-pro-max` | 从 CSV 读出的具体色值+字体+版式 | ❌ |
| Phase 2.5 | `impeccable-uxui` | 差异化锚点 + 7领域 DO/DON'T 通过 | ❌ |
| Phase 3 | `gsap-*` (8子skill，全部在 3.E 路由) | 动效代码，按场景路由到具体子skill | 无动效需求时跳 |
| Phase 4 | `taste-skill` + `impeccable-uxui` | Pre-Flight 60+项 + AI Slop测试 | ❌ |

**适用范围**：落地页/营销页/活动页/Portfolio/官网首页

## 默认输出语言：简体中文

除非用户明确指定其他语言，页面中的可见文案、表单状态、无障碍文本、Demo 数据和最终说明统一使用简体中文（`zh-CN`）。代码标识符、CSS class、API 字段、Skill 名称和用户要求保留的品牌名不翻译。用户明确要求英文或其他地区版本时覆盖该默认，并在 `Skill Execution Record` 中记录语言。

**不适用**：仪表盘、数据表格、多步骤表单、代码编辑器

### 上游规则整合参考 → `REFERENCE.md`

本文档是**流程控制**，只写「什么阶段做什么」。四份上游 skill 的**规则原文整合**在同目录的
`REFERENCE.md`（自包含，不依赖上游行号）。以下情况必须打开它：

| 情况 | 去 REFERENCE.md 的哪节 |
|---|---|
| 要用衬线字体 | §3 冲突裁决（taste-skill 禁令 vs 另两份推荐，**直接矛盾**） |
| 高端消费品/工艺/轻奢类 brief | §4 调色板禁令（含具体 hex 禁用清单） |
| 写 Hero | §4 Hero 硬约束（一屏、≤2行、≤20词、`pt-24` 上限、≤4元素） |
| 排版式族顺序 | §4 眉标配额 / split-header 禁令 / zigzag 上限 |
| 选图片 | §4 图像优先级（**本环境走 Picsum + 描述性 seed**，生图工具不适用） |
| 定颜色 | §4 OKLCH 强制 + 中性色微染 + 彩底禁灰字 |
| 定动效时长 | §4 100/300/500 律 + 退场=入场75% |
| 写交互态 | §4 八态清单（本文档 Phase 4 只覆盖约四态） |
| 查数据表 | §2 全 24 张 CSV 逐表用途（Phase 2.A 已全部接入） |

**为什么不并进本文档**：上游合计 3300 行，全文并入会让流程被规则淹没。
**为什么不直接引上游行号**：impeccable 的 `reference/*.md` 目录不存在（7 份参考内联进单文件），
行号会随上游更新静默失效。REFERENCE.md 自包含，不会。

三处上游断链已在 REFERENCE.md §1 记录，本文档不再假设它们可用：
`taste-skill/blocks/`（空契约）、`teach-impeccable`（不存在）、
`impeccable-uxui/reference/`（不存在）。

---

## Evidence Protocol：真实 Skill 来源与执行记录

`page-forge` 是营销页流程编排 Skill，不是可以通过函数语法动态 import 其他 Skill 的运行时模块。每个 Phase 必须显式读取对应的实际 Skill 文件或数据文件；只在本文件或 `REFERENCE.md` 中看到某个 Skill 名称，不算该 Skill 已被调用。

### 1. Phase 开始前先激活来源

在进入实现前，按实际启用的 Phase 读取：

| Phase | 必须读取或运行 | 证据要求 |
|---|---|---|
| Phase 0 | `.agents/skills/taste-skill/SKILL.md` | 记录 Design Read、三个旋钮和使用的章节 |
| Phase 1 | `.agents/skills/mindstudio-interface-designer-skill/SKILL.md` | 记录访谈问题和变量/技术约束；Brief 清晰跳过时说明理由 |
| Phase 2 | `.agents/skills/ui-ux-pro-max/SKILL.md` + `data/*.csv` 或 `scripts/search.py` | 记录查询、CSV 名称、选中行和输出 Token |
| Phase 2.5 | `.agents/skills/impeccable-uxui/SKILL.md` | 记录实际使用的 domain reference 章节 |
| 全阶段 | `references/LOCALIZATION.md` | 按最终语言生成并检查全部用户可见文案 | ❌ |
| Phase 3 | 当前环境可用的 `gsap-*` Skill | 记录 Skill 可用性；不可用时必须声明使用了 fallback |
| Phase 4 | `taste-skill`、`impeccable-uxui` 的实际来源 | 记录 Pre-Flight 和 AI Slop Test 的来源章节 |

### 2. 真实数据优先

Phase 2 不得凭印象发明颜色、字体或版式。优先执行：

```powershell
python .agents/skills/ui-ux-pro-max/scripts/search.py `
  "<brief keywords>" `
  --design-system `
  --project-name "<project>" `
  --format markdown
```

也可以直接读取 `.agents/skills/ui-ux-pro-max/data/` 下的 CSV，但必须在交付记录中写明文件和行号。运行 `--persist` 前确认输出目录，避免意外写入设计系统文件。

### 3. REFERENCE.md 的真实身份

`REFERENCE.md` 是规则快照、冲突裁决和遗漏补充，不是上游 Skill 的动态调用证明。优先读取当前上游 `SKILL.md`；只有在某条规则需要冲突裁决、上游 reference 文件不存在或当前环境无法读取上游时，才使用 `REFERENCE.md` 作为 fallback，并在记录中标注：

```text
source state: fallback snapshot
```

### 4. GSAP 不可用时禁止冒充调用

本仓库不包含 `gsap-*` Skill 家族。只有当当前运行环境能提供对应 Skill 时，才能在执行记录中写“使用了 `gsap-*`”。否则必须写明：

```text
gsap source state: missing / fallback
```

并说明动画实现依据是项目现有文档、可用库文档或通用实现知识。

### 5. 每次交付必须附执行记录

```markdown
## Skill Execution Record

- Primary Skill: `page-forge`
- Language: <zh-CN or explicit locale>
- Phases executed: <Phase 0 / 1 / 2 / 2.5 / 3 / 4>
- Supporting Skills actually read: <names>
- Source files read:
  - <path>
- Commands/scripts run:
  - <command or none>
- Data evidence:
  - <CSV / query / row / generated output>
- Fallback or missing sources:
  - <none or explicit list>
- Final gate:
  - <Pre-Flight / AI Slop / relevant sections>
```

没有来源记录，不得声称“已经调用”对应 Skill；只有 `REFERENCE.md` 证据时，不得写成“已读取最新上游 Skill”。

---

## Phase 0 · Brief 推断（taste-skill）

任何工作开始前声明 Design Read，否则后续设计都是 AI 默认反射。

### 0.A 读取信号
1. 页面类型（落地页/Portfolio/改版/editorial）
2. 用户描述的氛围词（"极简"、"Linear风格"、"暗色科技感"、"Apple-y"）
3. 参考信号（URL、截图、竞品品牌名）
4. 受众（B2B采购方 / 消费者 / 招聘方）
5. 已有品牌资产（logo、主色、字体 —— 改版时这是起点不是可选）
6. 隐含约束（无障碍优先、政府监管、儿童产品）

### 0.B 先输出 Design Read，再做任何事

**格式**：`"Reading this as: <页面类型> for <受众>, with a <氛围> language, leaning toward <设计系统或审美族群>."`

Brief 模糊只问**一个问题**，能推断就直接声明。

### 0.C 三旋钮（从信号推断，不用默认值糊弄）

| 旋钮 | 范围 | 含义 |
|------|------|------|
| `DESIGN_VARIANCE` | 1-10 | 1=完全对称，10=艺术级不规则 |
| `MOTION_INTENSITY` | 1-10 | 1=纯静态，10=电影级物理动效 |
| `VISUAL_DENSITY` | 1-10 | 1=艺术画廊空旷，10=驾驶舱密集 |

| 信号 | VAR | MOT | DEN |
|------|-----|-----|-----|
| 极简/安静/Linear | 5-6 | 3-4 | 2-3 |
| 高端消费/Apple风 | 7-8 | 5-7 | 3-4 |
| 音乐节/创意代理商/Awwwards | 9-10 | 8-10 | 3-4 |
| 落地页/营销页（默认） | 7-9 | 6-8 | 3-5 |
| 信任优先/政府/监管 | 3-4 | 2-3 | 4-5 |

### 0.D 禁止 AI 默认反射
- ❌ AI紫/蓝渐变 + 暗色网格背景
- ❌ 居中 Hero + 三等分 feature 卡
- ❌ Inter 作为默认字体
- ❌ 全页泛滥 glassmorphism
- ❌ 高端消费类默认：米色 + 黄铜 + 赤褐色 + 浓缩咖啡色

---

## Phase 1 · 需求访谈（mindstudio-interface-designer-skill）

Brief 清晰可跳到 Phase 2。否则依次问，每次一题：

**Q1 — 用途**
这个界面要实现什么目标？
- A) 展示品牌/产品，转化访客
- B) 展示个人作品，吸引雇主/客户
- C) 活动/营销页，推动报名/购买
- D) 其他（描述）

**Q2 — 用户是谁**
谁会用这个页面？
- A) 企业内部/运营团队
- B) 终端消费者
- C) 商业客户/B2B
- D) 创作者本人（测试/原型）

**Q3 — 调性感受**（选一或两个）
- A) 专业可信
- B) 温暖亲近
- C) 大胆有力
- D) 极简专注
- E) 奢华精致
- F) 趣味玩味
- G) 技术精确

**Q4 — 视觉约束**
有现有的品牌色/字体/参考网站吗？
- A) 有，告诉我（色值、字体名、logo）
- B) 有参考网站或截图
- C) 没有，给我你认为最好的方向

**Q5 — 技术约束**
- A) 纯 HTML + CSS（无框架）
- B) React / Next.js + Tailwind
- C) Vue / Nuxt
- D) 已有代码库（告知路径）

收集完后**一次性**给出完整方案，不反复确认。

---

## Phase 2 · 强制读表定方向（ui-ux-pro-max）

**这一步必须实际读取 CSV 文件，不能凭印象发明颜色。**
输出具体色值+字体+版式后才能进入下一阶段。

### 2.A 必读文件及用途

数据目录：`.agents/skills/ui-ux-pro-max/data/`
（如从其他工作目录调用，用 `~/.claude/skills/ui-ux-pro-max/data/`）

**先查 `products.csv` 定方向，再查其余表填细节。** 它是入口表，跳过它就等于凭感觉挑风格。

| 文件 | 用途 | 关键列 |
|------|------|--------|
| **`products.csv`** | **入口表：产品类型 → 风格 + 版式** | Product Type / **Primary Style Recommendation** / Secondary Styles / **Landing Page Pattern** / Color Palette Focus / Key Considerations |
| `colors.csv` | 按产品类型查配色 | Primary / Secondary / CTA / Background / Text / Border |
| `styles.csv` | 20+ 视觉风格定义 | Keywords / Best For / **Do Not Use For** / 实现清单 |
| `landing.csv` | 落地页版式模板 | Section Order / CTA Placement / Color Strategy |
| `typography.csv` | 字体配对 | 显示字体 + 正文字体组合 |
| `web-interface.csv` | **交互实现对照表** | Issue / Do / Don't / **Code Example Good** / **Code Example Bad** / Severity |
| `ui-reasoning.csv` | **组件选型决策** | Question / Rule of Thumb / **Common Mistake** |
| `ux-guidelines.csv` | **交互与层级量化标准** | Principle / 实现数值 / Anti-Patterns / Priority |
| `icons.csv` | 图标名 → 库 + import 代码 | Category / Icon Name / **Library** / **Import Code** |
| `charts.csv` | 数据类型 → 图表类型 | Data Type / Best Chart Type / Color Guidance |
| `react-performance.csv` | React 性能问题对照 | Category / Issue / Platform |
| `stacks/*.csv` | **13 张按技术栈分表** | 见下 |

`products.csv` 的查法（96 行，Product Type 用英文匹配）。
**必须用词边界匹配，不能用 `in`** —— 子串匹配会大量误命中：

```bash
PYTHONIOENCODING=utf-8 python -c "
import csv,io,re
D='.agents/skills/ui-ux-pro-max/data/'
kw='bookstore'   # 换成你的产品类型关键词
pat=re.compile(r'\b'+re.escape(kw)+r'\b', re.I)
for r in csv.DictReader(io.open(D+'products.csv',encoding='utf-8-sig')):
    if pat.search(r['Product Type']+' '+r['Keywords']):
        print(r['Product Type'])
        print('  风格:', r['Primary Style Recommendation'])
        print('  版式:', r['Landing Page Pattern'])
        print('  配色:', r['Color Palette Focus'])
"
```

**子串匹配的实测危害**（同一张表，同一关键词）：

| 关键词 | `in` 子串 | 词边界 | 被砍掉的假阳性 |
|---|---|---|---|
| `book` | 11 条 | 0 条 | 全部来自 "Boo**king**"、"Service" 等 |
| `art` | 6 条 | 1 条 | Sm**art** Home、**Air**line、Magazine 等 |
| `event` | 2 条 | 2 条 | 无影响 |
| `shop` / `store` / `magazine` | 4/3/1 | 4/3/1 | 无影响 |

修正只砍假阳性，不伤真命中。但**词边界会让 `bookstore` 返回 0 条** ——
该表没有书店类目。返回 0 条是正常结果，不是命令坏了。

匹配不到时用邻近类型，并**明确声明是邻近而非精确匹配**。
文化/出版类的邻近行：`Magazine/Blog`（行72）、`Museum/Gallery`（行83）、
`Event Management`（行76）。三者的 Primary Style 各不相同，
选哪个要给理由，不能随手挑第一个。

**`stacks/` 子目录（13 张，page-forge 此前从未提及）**：
`astro / flutter / html-tailwind / jetpack-compose / nextjs / nuxt-ui / nuxtjs /
react-native / react / shadcn / svelte / swiftui / vue`

按 Phase 1 的 Q5 技术约束选表。纯 HTML 输出查 `stacks/html-tailwind.csv`，
React 查 `stacks/react.csv`，Vue/Nuxt 查 `stacks/vue.csv` 或 `stacks/nuxtjs.csv`。

用 Read 或 Grep 工具读取，按关键词过滤。**styles.csv 的 `Do Not Use For` 列必须看**，它会直接排除掉不匹配的风格。

后三张表容易被跳过，但它们才是交互质量的来源 —— 前四张只解决"长什么样"，后三张解决"用起来什么感觉"。
CSV 含逗号和引号，用 Python `csv` 模块读比 grep 可靠：

```bash
# 注意：python3 在 Windows 上可能是空壳（报 exit 49），用 python
# Windows 下 GBK 会让 ✓/⚡ 等符号报 UnicodeEncodeError，必须先设 PYTHONIOENCODING
PYTHONIOENCODING=utf-8 python -c "
import csv,io
rows=list(csv.DictReader(io.open('.agents/skills/ui-ux-pro-max/data/web-interface.csv',encoding='utf-8-sig')))
for r in rows:
    if (r.get('Severity') or '').strip()=='Critical': print(r['Issue'],'|',r['Do'])
"
```

**必须筛出每张表的最高档，但三张表的标签互不相同 —— 照抄 `=='Critical'` 会静默漏掉两张表。**

| 表 | 实际标签取值 | 最高档 | 该档行数 |
|----|------------|-------|---------|
| `web-interface.csv` | Critical / High / Medium / Low / 空 | `Critical` | 5 |
| `ux-guidelines.csv` | High / Medium / Low（**无 Critical**） | `High` | 32 |
| `ui-reasoning.csv` | HIGH / MEDIUM（**大写**） | `HIGH` | 87 |

按 `=='Critical'` 过滤后两张表，返回 0 行且不报错，看起来像"这表没有硬伤"。
用下面这段一次筛三张，大小写归一 + 空值防护：

```bash
PYTHONIOENCODING=utf-8 python -c "
import csv,io
D='.agents/skills/ui-ux-pro-max/data/'
for f,top in [('web-interface.csv','critical'),('ux-guidelines.csv','high'),('ui-reasoning.csv','high')]:
    rows=list(csv.DictReader(io.open(D+f,encoding='utf-8-sig')))
    hit=[r for r in rows if (r.get('Severity') or '').strip().lower()==top]
    print('==',f,top.upper(),len(hit),'rows')
    for r in hit[:40]:
        print('  ',(r.get('Issue') or r.get('UI_Category') or '')[:44],'|',(r.get('Do') or r.get('Anti_Patterns') or '')[:60])
"
```

`ui-reasoning.csv` 有 87 条 HIGH，全打出来没用，**按 `UI_Category` 过滤到你的页面类型**再看。

### 2.B 必须输出的设计语言摘要（进入Phase 2.5 的通行证）

```
主色:     #______  (来源: colors.csv 第__行)
辅色:     #______
背景色:   #______
强调填充: #______  (CTA 底色)
强调文字: #______  (同色系深一档，专用于浅底上的文字)
标题字体: ______   (来源: typography.csv)
正文字体: ______
版式模式: ______   (来源: landing.csv / styles.csv)

按钮三级层级（每级必须视觉可辨，不能只差 1px 边框）:
  一级 primary : 底 #______ / 字 #______ / 对比度 ___:1
  二级 ghost   : 底 ______ / 字 #______ / 边框 #______
  三级 text    : 字 #______ / 对比度 ___:1
悬停手法:  ______  (方向感知填充 / 反色 / 位移，任选但要具体)
按压方向:  ______  ← 取决于有无硬阴影，见下方两种情形
```

**按压方向分两种情形，不可混用**：

| 情形 | `:active` 写法 | 物理隐喻 |
|------|---------------|---------|
| **无硬阴影** | `translateY(-1px)` 或 `scale(.98)` | 按钮向内凹陷 |
| **有硬阴影**（Neubrutalism） | `translate(+Npx,+Npx)` + `box-shadow:0 0 0`，N = 阴影偏移量 | 按钮落进阴影原位，阴影归零 = 压平 |

有阴影时若用负值位移，按钮会朝阴影**反方向**跑，读作"浮起来"而非"按下去"。

**字体那两栏填之前，先过衬线闸门**（这是 REFERENCE.md §2.1 的裁决，最容易在这里踩）：

`typography.csv` 里一半以上的配对是衬线，直接照抄会撞上 taste-skill §4.1 的禁令 ——
它把「创意 brief = 衬线」列为**生产测试中最常命中的 AI tell**，且**点名禁用 `Fraunces` 和
`Instrument Serif`**。但 impeccable 的 typography 参考和 mindstudio 的速查卡都在推荐它们。
这是三份上游的**直接矛盾**，不裁决就会随机挑一边。

裁决取 taste-skill（更严、有生产测试依据、且 page-forge 正落在它的落地页领域）：

```
默认走无衬线 display：Geist Display / ABC Diatype / Söhne Breit /
                    Cabinet Grotesk Display / GT Walsheim / PP Neue Montreal

衬线仅在两个条件之一成立时可用：
  (a) brand brief 点名了某个衬线
  (b) 业态真属编辑/出版/奢品/手稿/传承/复古，
      且能说清「这个衬线为什么配这个品牌」

即使成立，Fraunces 和 Instrument Serif 仍然禁用。
可轮换池：PP Editorial New / GT Sectra Display / Reckless Neue / Tiempos Headline /
         Recoleta / Cormorant Garamond / Playfair Display / EB Garamond / Canela
```

三份上游唯一一致同意的一条：**Inter 不作默认**。
override 只有两种：用户明确要中性 / Linear 风，或公共部门与无障碍优先站点。

**标题内强调用同族的斜体或粗体。** 在无衬线标题里塞一个衬线词（或反之）是业余做法。
用斜体且词含 `y g j p q` 时，`leading-none` 会切掉降部 —— 最低 `leading-[1.1]` 并加 `pb-1` 余量。

**强调色必须拆两档**：饱和橙/黄/青这类颜色当底色能过 AA，当浅底上的文字必挂。
实测：`#F97316` 底 + 黑字 = 6.4:1 ✅，但 `#F97316` 文字 + 浅底 = 2.65:1 ❌。

**没有填满以上字段，禁止进入 Phase 2.5。** 按钮那一段是后补的 —— 早期版本漏了它，
导致 primary 和 ghost 用了同一个底色、层级完全塌掉，页面看起来"按钮方方的没变化"。

### 2.C 可选：生成完整 Token 文件

```bash
# 传入需求关键词，输出完整 Token 表
python .agents/skills/ui-ux-pro-max/scripts/design_system.py "<需求关键词>" -f markdown

# 示例
python .agents/skills/ui-ux-pro-max/scripts/design_system.py "music festival" -f markdown
```

输出内容：spacing scale / type scale / color tokens / component states

---

## Phase 2.5 · 差异化锚点（impeccable-uxui）

写代码前，先过这两关。**任一不通过，回到 Phase 2 调整方向。**

### 关卡 A — 差异化问题（来自 impeccable-uxui）

> "如果你把这个页面展示给别人，他们会问'这是 AI 做的吗？'还是'这是怎么做到的？'"

必须能用一句话回答：**这个页面让人记住的是什么？**

然后确认设计方向中有一个"让人停下来"的亮点，比如：
- 极度克制的字体层级，反而让标题炸裂
- 滚动触发的粒子轨迹，绑定鼠标位置
- 只用两种颜色但对比惊人的布局
- 一个打破网格的照片构图

**如果说不出来，方向要重想。**

### 关卡 B — 七领域 DO/DON'T 检查（impeccable-uxui 核心规则）

在动手写代码前，对照以下规则确认方向可行：

**字体（Typography）**
- ✅ 用模块化字阶，5个尺寸覆盖全部需求
- ✅ 字体之间有真实对比（结构对比 or 个性对比）
- ❌ 禁止 Inter / Roboto / Open Sans 作为默认选择
- ❌ 禁止用等宽字体暗示"技术感"
- ❌ 字号梯度太小（14px/15px/16px/18px — 层级模糊）

**颜色（Color）**
- ✅ 用 `oklch()` / `color-mix()` 保持感知一致性
- ✅ 中性色向品牌色微偏（哪怕只是 1° 色相偏移）
- ❌ 禁止灰色文字放彩色背景（显得褪色）
- ❌ 禁止纯 `#000` / `#fff`（永远用off-black/off-white）
- ❌ 禁止 AI 色盘：深色底+青色/紫色渐变+霓虹高亮
- ❌ 禁止用渐变文字制造"冲击力"

**布局（Layout）**
- ✅ 间距有节奏（紧凑分组 + 宽松分隔，不是所有padding一样）
- ✅ 适当打破网格——有意识的不对称
- ❌ 禁止把所有内容装进卡片（不是所有东西都需要容器）
- ❌ 禁止卡片套卡片
- ❌ 禁止相同尺寸的卡片网格（图标+标题+描述，无限重复）
- ❌ 禁止所有内容居中

**视觉细节（Visual Details）**
- ✅ 装饰元素服务品牌，不是随意填充
- ❌ 禁止到处用 glassmorphism
- ❌ 禁止"一侧有彩色粗边框的圆角矩形"
- ❌ 禁止装饰性迷你图表（sparklines）
- ❌ 禁止通用圆角矩形+标准阴影（安全但遗忘）

**动效（Motion）**
- ✅ 集中在高冲击时刻（页面加载入场比分散微交互更有力）
- ✅ 用 exponential easing（ease-out-quart/quint/expo）
- ✅ 高度动画用 `grid-template-rows` 过渡，不动 height
- ❌ 禁止动 layout 属性（width/height/padding/margin）
- ❌ 禁止 bounce/elastic easing（显得廉价）

**交互（Interaction）**
- ✅ 按钮层级分明（primary / ghost / text link，不全是 primary）
- ✅ 空状态要教用户怎么用，不只说"暂无内容"
- ❌ 禁止每个按钮都用 primary 样式

**响应式（Responsive）**
- ✅ 用 `@container` 做组件级响应
- ✅ 移动端适配界面，不只是缩小
- ❌ 禁止在移动端隐藏核心功能

### 关卡 C — 深挖参考文档（按需查阅）

impeccable-uxui 的 7 个领域参考文档**内嵌在它的 SKILL.md 里**，不是独立文件。
需要细节时按行号读取：

| 领域 | 起始行 | 查什么 |
|------|-------|-------|
| typography | 152 | 字阶比例、字体配对、垂直节奏 |
| color-and-contrast | 290 | OKLCH 用法、色盘构建、暗色模式 |
| spatial-design | 427 | 网格系统、间距节奏、container query |
| motion-design | 532 | 时长、缓动曲线、reduced-motion |
| interaction-design | 636 | 表单、focus 态、加载模式 |
| responsive-design | 836 | 移动优先、流式设计 |
| ux-writing | 955 | 标签、错误信息、空状态文案 |

```bash
# 示例：查颜色深度指南
sed -n '290,426p' .agents/skills/impeccable-uxui/SKILL.md
```

---

## Phase 3 · 代码实现

### 3.A 默认架构（taste-skill）

- **纯 HTML**: 原生 CSS 变量 + GSAP CDN（加 SRI integrity hash）
- **React/Next.js**: Tailwind v4 + Motion (`motion/react`) + GSAP 隔离在 leaf component
- **图标**: Phosphor / HugeIcons / Radix / Tabler（按优先级）
- **字体**: `next/font` 或 `@font-face + font-display:swap`，禁止 `<link>` Google Fonts
- **布局**: `min-h-[100dvh]`，禁用 `h-screen`；Grid 优先于 Flex 百分比

### 3.B 交互态规范（此前完全缺失的一环）

**按钮是最容易做成"平淡方块"的地方，规则集中在这里。**

**层级：一屏一个 primary**（来源 `ui-reasoning.csv` 第1条）
```
primary   实色填充     — 全页仅 1 个（不含导航复用的同意图 CTA）
secondary 描边/透明底  — background 必须与 primary 明显不同
text      纯文字+下划线 — 用于第三级动作
```
⚠️ **最易犯**：secondary 底色照抄 primary，两个按钮长得几乎一样，层级塌掉。
写完必须实际比对两者 `background` 值。

**八态清单**（来源 impeccable-uxui）—— 不是四态

| 态 | 视觉处理 |
|----|---------|
| default | 基础样式 |
| hover | 轻微抬起 + 色彩位移（`scale(1.02)` 量级） |
| focus | `:focus-visible` 环，2-3px，对比度 ≥ 3:1，带 offset |
| active | **向内按下** |
| disabled | 降透明度 + `cursor:not-allowed` + 说明原因 |
| loading | 骨架/spinner，禁止无反馈 |
| error | 内联提示 + `aria-describedby` |
| success | 明确确认 |

营销页可只做前 5 态，但 **hover 与 focus 必须分别设计**（键盘用户永远看不到 hover）。

**触觉反馈方向**（来源 taste-skill §4.5）

先判断按钮有没有硬阴影，两种情形的正确写法相反：

```css
/* 情形 1：无硬阴影 —— 向内/向上，模拟凹陷 */
.btn:active{ transform:translateY(-1px) }   /* 或 scale(.98) */
/* 错误：translateY(+1px) 读作"掉下去"，不是"按下去" */


/* 情形 2：有硬阴影（Neubrutalism）—— 正值位移 + 阴影归零 */
.btn{
  --so:4px;
  box-shadow:var(--so) var(--so) 0 var(--ink);
}
.btn:active{
  transform:translate(var(--so),var(--so));  /* 位移量 = 阴影偏移量 */
  box-shadow:0 0 0 var(--ink);               /* 阴影同时归零 */
}
/* 净效果：按钮落进阴影原来的位置，整体压平
   错误：此时用 translateY(-1px) 会朝阴影反方向跑，读作"浮起来" */
```

**微交互参数**（来源 `ux-guidelines.csv`）
- hover `scale(1.02)` 量级，过渡 200-300ms
- 即时反馈类（按下、切换、变色）用 100-150ms

**磁性微物理**：`MOTION_INTENSITY > 5` 且调性偏 premium / playful / agency 时**应当启用**。
纯 CSS 场景用 `pointermove` 读坐标写 CSS 变量，驱动 `translate`；React 场景用
Motion 的 `useMotionValue` / `useTransform`，**禁止 `useState`**（每帧重渲染，移动端必崩）。

**方向感知填充**（Directional Hover-Aware Button，taste-skill §10）：
填充从光标进入的那一侧展开，而非统一淡入。低成本，质感提升明显。

**触摸设备分流**（来源 impeccable-uxui）
```css
@media (hover: hover){ .btn:hover{ /* 悬停效果 */ } }
@media (hover: none) { /* 只做 :active，触摸设备无 hover */ }
```
触摸目标最小 44×44px，间距 ≥ 8px。

**无障碍硬要求**（`web-interface.csv` Critical 级）
- 纯图标按钮必须有 `aria-label`
- 禁止 `outline:none` 而不给替代
- 交互元素用 `<button>` / `<a>`，不用 `<div onClick>`
- `disabled` 必须说明原因（`title` 或旁注）

**文案规则**（来源 impeccable-uxui "The Button Label Problem"）
禁止 "OK" / "Submit" / "Yes" / "点击这里"，用 **动词 + 对象**：

| 差 | 好 |
|----|-----|
| 提交 | 创建账号 |
| 确定 | 保存修改 |
| 是 | 删除消息 |
| 取消 | 继续编辑 |

破坏性操作要点명数量："删除 5 个项目"，不是"删除所选"。

### 3.C 动画编排（避免"节奏全平"）

**同一序列里禁止所有元素做同一件事。** 5 个元素全用 `opacity + y` 淡入上移，
即使时长错开也会显得机械 —— 这是"动画感觉奇怪"最常见的成因。

一次入场里至少混用 3 种手法：
```
遮罩上滑   overflow:hidden 容器 + 子元素 translateY(100%) → 0   （标题专用）
淡入位移   opacity + translateY                                  （正文/副标题）
描边生长   clip-path 或 scaleX 从 0 展开                          （分隔线/下划线）
缩放淡入   scale(.94) + opacity                                   （图片/卡片）
错帧 stagger  同类元素间 0.06-0.12s                               （列表/名单）
```

**幅度也要分层**：主标题位移 40-100px 级，正文 12-20px 级，微元素 6-10px 级。
全用同一个 `y:24` 是平的。

**动机审查**（taste-skill 强制）：每个动画要能一句话说清它传达什么 ——
层级、叙事、反馈、状态变化。答"看着酷"即删除。

### 3.D 风格串味检查

`styles.csv` 每行的 Effects 列带有该风格的**动效约束**，与你的方向读必须一致。

典型冲突：Brutalism 行写着 `No smooth transitions (instant), sharp corners (0px)`。
如果照抄了它的"直角 + 无过渡"，却又想要 premium 的动效质感，
结果就是**按钮僵硬平淡，但也没有 Brutalism 该有的粗野对比** —— 两头不靠。

**规则**：采用某风格的视觉约束时，必须同时采用它的动效约束；
只想借直角但要丰富动效，那方向读就不是 Brutalism，别引用它那行。

### 3.E GSAP 动效路由（按需调用对应子 skill）

| 场景 | 调用 skill | 关键参数 |
|------|-----------|---------|
| 单元素 fade/slide/scale | `gsap-core` | `gsap.to/from/fromTo()`, ease, duration |
| 多元素时序编排 | `gsap-timeline` | `tl.to().to().from()`, position参数 |
| 滚动触发/视差/pin | `gsap-scrolltrigger` | `start/end` 格式，`scrub`，`pin` |
| React 项目集成 | `gsap-react` | `gsap.context()` + cleanup |
| SVG/DrawSVG/MorphSVG | `gsap-plugins` | 插件注册 |
| 性能/掉帧排查 | `gsap-performance` | `will-change` / `force3D` |
| **工具函数**（本文档样例已在用） | `gsap-utils` | `toArray`、`clamp`、`mapRange`、`snap`、`distribute`、`wrap` |
| **Vue / Svelte / Nuxt 集成** | `gsap-frameworks` | `onMounted`/`onMount` 生命周期、作用域选择器、卸载清理 |

⚠️ `gsap.utils.toArray()` 在本文档 3.F 的样例里出现多次，它属于 `gsap-utils` 而非 `gsap-core`。
早期版本的路由表漏了这一行，导致查 `toArray` 时被指向错误的子 skill。

⚠️ Phase 3 的栈选择目前只覆盖「纯 HTML」和「React/Next.js」。
栈是 Vue / Nuxt / Svelte 时，走 `gsap-frameworks`，不要套用 `gsap-react` 的 `gsap.context()` 写法。

**ScrollTrigger `start/end` 精确格式（来自 gsap-scrolltrigger）**：
```
格式: "triggerPosition viewportPosition"
示例: "top center"    → trigger顶部到达视口中心时触发
     "top top"       → trigger顶部到达视口顶部（pin常用）
     "bottom 80%"    → trigger底部到达视口80%时触发
     "+=300"         → start位置再往下300px
```

**Sticky-Stack 标准骨架**

⛔ **CSS `position:sticky` 与 ScrollTrigger `pin:true` 二者只能选一个，同时用会打架。**
`pin:true` 会把元素包进 pin-spacer 并改成 `position:fixed`，与 CSS sticky 冲突，
表现为卡片跳动、重复固定、或 pin 位置错位。

**方案 A（推荐，纯 HTML/CSS 首选）** — CSS 负责固定，GSAP 只做 scrub 变换：
```css
.card{ position:sticky; top:0; min-height:100dvh; }
```
```js
const arr = gsap.utils.toArray('.card');
arr.forEach((card, i) => {
  if (i === arr.length - 1) return;
  // 不加 pin —— CSS sticky 已经在固定了
  gsap.to(card, { scale: 0.94, opacity: 0.35, ease: 'none',
    scrollTrigger: { trigger: arr[i+1], start: 'top bottom', end: 'top top', scrub: true }});
});
```

**方案 B** — 完全交给 ScrollTrigger（CSS 里**不能**有 `position:sticky`）：
```js
const arr = gsap.utils.toArray('.card');
arr.forEach((card, i) => {
  if (i === arr.length - 1) return;
  ScrollTrigger.create({ trigger: card, start: 'top top', pin: true, pinSpacing: false,
    endTrigger: arr[arr.length - 1], end: 'top top' });
  gsap.to(card, { scale: 0.92, opacity: 0.3, ease: 'none',
    scrollTrigger: { trigger: arr[i+1], start: 'top bottom', end: 'top top', scrub: true }});
});
```

两个方案里 `start:'top top'` 都是关键，用 `top 80%` 会导致提前触发、卡片显示不全。

**水平滚动劫持骨架**：
```js
const distance = track.scrollWidth - window.innerWidth;
gsap.to(track, { x: -distance, ease: 'none',
  scrollTrigger: { trigger: wrap, start: 'top top', end: () => `+=${distance}`,
    pin: true, scrub: 1, invalidateOnRefresh: true }});
```

**简单入场（用 Motion，比 GSAP 更轻）**：
```tsx
<motion.div initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
  viewport={{ once:true, amount:0.3 }}
  transition={{ duration:0.6, ease:[0.16,1,0.3,1] }} />
```

**强制清单**：
- 动画必须能一句话说清动机（层级/叙事/反馈/状态变化），否则删
- `prefers-reduced-motion` 必须包裹所有 `MOTION_INTENSITY > 3` 的动画
- React 中 `useEffect` 动画必须 `return () => ctx.revert()`
- 禁止 `window.addEventListener('scroll', ...)` —— 用 ScrollTrigger / `useScroll`

---

## Phase 4 · 收尾检查（taste-skill Pre-Flight + impeccable-uxui AI Slop测试）

**不通过不算交付完成。**

### 0 — 检查命令自身先过关（元规则，先于下面所有检查）

**任何检查命令在被信任之前，必须先在真实页面上跑通，并做一次反向注入确认它不是空过。**

这条是统计出来的，不是预设的。本 skill 写进文档的检查命令里，**第一版坏掉的比例超过一半**：

| 命令 | 第一版的毛病 | 症状 |
|---|---|---|
| class 定义完整性 | 正则 `\.{cls}[{,: ]` 要求类名后紧跟特定字符 | 15 个假阳性。`.wrap{\n`、`.hero .eyebrow`、`.spine:nth-of-type(...)` 全被误报 |
| scroll 监听 | PASS / FAIL 判定写反了 | 零匹配时报 FAIL，永远不可能通过 |
| 动效选择器计数 | 硬编码选择器清单，含我凭印象编的 `[data-reveal]` | 页面从没用过它，照抄的人必然拿到假失败 |
| 眉标配额 | 整文件数 `.eyebrow`，把 CSS 定义和 HTML 用法相加 | 假报"违规"，实际刚好合规 |
| 空章节统计 | 把代码块里的 bash 注释 `# 1.` 当成 markdown 标题 | 假报 56 处空壳，实际 7 处 |
| em-dash | `grep -c '[—–]'` 在中文页面上整体失效 | 零违规页面被报成 52 条 |

两种失败方向都要防，**只测一个方向不够**：

- **假阳性**：命令报错但页面是对的。会导致把好东西改坏
- **假通过（更危险）**：命令报 PASS 但页面是错的。会让缺陷带着绿灯出厂

所以流程是三步，缺一步就不算验证过：

```
1. 在真实页面上跑，看输出是否符合已知事实
2. 反向注入 —— 故意制造一个违规，确认命令能抓到
3. 只有两步都过，才把命令写进文档或据此下结论
```

反向注入的实例（scroll 监听那条）：

```bash
# 正常页面：PASS
# 注入一行 addEventListener('scroll', ...) 后重跑：
#   FAIL: 1 hits   <-- 证明它真的在查，不是空过
```

**推论：任何写进 REFERENCE.md §4.A / §4.B 的命令都必须带上"已实测"标记。**
没有实测过的命令不要写进去 —— 未验证的检查比没有检查更糟，
因为它会给出虚假的确定性。

### A — AI Slop 测试（impeccable-uxui 最终关）

> 把页面截图给别人看，他们会说"AI做的吧"，还是会问"这怎么做到的？"

检查以下 AI 特征，有一条即需修改：
- [ ] 页面用了 Inter 作为主字体
- [ ] Hero 区居中 + 副标题 + 三等分 feature 卡
- [ ] 有 AI 紫/蓝渐变背景或霓虹高亮
- [ ] 所有卡片大小相同、结构相同
- [ ] 有装饰性的 glassmorphism 卡片
- [ ] 按钮全是 primary 样式，没有层级区分
- [ ] 没有一处让人"为之停留"的设计亮点

### B — 核心规则 Pre-Flight

**零 em-dash（最高频违规）**
- [ ] 页面上零个 `—` 或 `–`。标题/正文/按钮/引用/署名全部用 `-` 或句号替代

⛔ **不要用 `grep '[—–]'` 查中文页面，它会整体失效。**
`grep` 的 `[...]` 是**字节**集合，不是字符集合。`—` 的 UTF-8 编码为 `E2 80 94`，
`–` 为 `E2 80 93`，于是 `[—–]` 实际匹配字节集 `{E2, 80, 94, 93}`。
而 `·`(E2 80 A2)、`，`(EF BC 8C)、`。`(E3 80 82) 等中文标点都含 `E2` 或 `80`，
**每个中文标点都会命中**。实测一个零违规的中文页面被报成 52 条。

用 Python 按字符判定，同时剥掉注释与 `<script>`/`<style>`，只留用户可见文本：

```bash
PYTHONIOENCODING=utf-8 python -c "
import re,io
s=io.open('page.html',encoding='utf-8').read()
s=re.sub(r'<!--.*?-->','',s,flags=re.S)          # HTML 注释
s=re.sub(r'<script.*?</script>','',s,flags=re.S) # 脚本整体
s=re.sub(r'<style.*?</style>','',s,flags=re.S)   # 样式整体（含 CSS 注释）
s=re.sub(r'<[^>]+>',' ',s)                       # 标签
hits=[c for c in s if c in '—–']
print('可见文本 em/en-dash:',len(hits))
"
```

`re.S` 让 `.` 跨行，这才管得住多行 `/* ... */`；单行 `sed` 做不到。
剥掉 `<script>` 有个盲点：写进 DOM 的 JS 模板字符串里的 em-dash 查不出来。
页面有 JS 注入文案时，另外单独 grep 一遍 JS 里的引号内容。

**主题与颜色一致性**
- [ ] 全页单一主题（亮/暗/auto），无区块主题翻转
- [ ] 强调色全页一致锁定，无半途换色
- [ ] 圆角系统一致（全直角/全16px/全pill，不混用）
- [ ] 无纯 `#000000` 或 `#ffffff`（用 off-black/off-white）

**Hero 区**
- [ ] Hero 在初始视口内完整（标题≤2行，副文字≤20词，CTA可见）
- [ ] Hero 顶部内边距最多 `pt-24`
- [ ] Hero 文字元素最多4个
- [ ] "Trusted by" logo 墙在 Hero 下方独立区块，不塞进 Hero

**按钮与表单**
- [ ] 所有 CTA 文字与背景对比度 ≥ 4.5:1（WCAG AA）
- [ ] CTA 文字桌面端不换行
- [ ] 按钮四态齐全：default / hover / active / focus-visible
- [ ] 同页无两个相同意图的 CTA
- [ ] **一屏只有一个 primary 按钮**（ui-reasoning.csv 第1条）
- [ ] **各层级按钮 `background` 值互不相同**（层级塌陷检查，见下方命令）
- [ ] `:active` 位移方向是 `-1px` 或 `scale(<1)`，不是 `+1px`
- [ ] 图标按钮有 `aria-label`（web-interface.csv Critical 级）
- [ ] 按钮文案是"动词+对象"，无 OK / 提交 / 确定

**按钮机械检查**（三个 bug 都靠这组命令抓出来）
```bash
# 1. 层级塌陷：各按钮 background 若相同 → 视觉上没区别
grep -o '\.btn-[a-z]*{[^}]*background:[^;]*' page.html

# 2. 按压方向：先看有没有硬阴影，再判方向
#    grep -c 数的是"行数"不是"次数"，多声明写在一行会漏计，必须用 -o 计数
grep -o 'box-shadow:[^;}]*[0-9]px [0-9]px 0' page.html | wc -l
#    结果 >0 → 硬阴影按钮，:active 应为【正值】位移 + 阴影归零
#    结果 =0 → 普通按钮，:active 应为【负值】位移或 scale(<1)
#    多行规则 grep 读不全，用 awk 取完整块
awk '/:active\{/,/\}/' page.html

# 3. 重复变量声明（JS 静默 bug）
grep -o 'var [A-Z_]*' page.html | sort | uniq -d
```

**版式规律**
- [ ] Eyebrow 数量 ≤ ceil(总区块数/3)
- [ ] 无连续3个以上"左图右文/左文右图"交替区块
- [ ] 无"左大标题+右小说明段"分裂式区块头
- [ ] 8个区块中至少4种不同版式族

**内容与图片**
- [ ] **Picsum 的 seed 不做语义检索，只是随机取图的哈希**
      写 `seed/shanghai-alley-window` 不会返回上海弄堂的木窗。
      实测返回过：`seed/shanghai-alley-window` → **美式橄榄球场**，
      `seed/narrow-stairway-books` → **一位真人的肖像**。

      后果不是"图不够好看"，是**内容造假**：alt 和图注在描述一件画面里不存在的事。
      用陌生人肖像充当店内楼梯，等于对这家店做虚假陈述。
      纯静态检查与 `getComputedStyle` 都查不出来，**只有截图能看出来**。

      所以 Picsum 只能当"有颜色的占位方块"用，两条硬规则：
      - **alt 与图注必须写成占位说明**，不许描述画面内容。
        写「占位图，待替换为一楼旧收银台的实拍」，不许写「一楼的旧收银台」
      - 页面若面向真实交付，**优于 Picsum 的做法是标注尺寸的占位槽**：
        ```html
        <div class="img-slot" style="aspect-ratio:900/620" role="img"
             aria-label="待补实拍：书局二楼临街木窗">
          <span>待补实拍　二楼临街木窗　900 × 620</span>
        </div>
        ```
        斜纹底 + 尺寸标注。它不假装有图，交付说明里直接列出待补清单。
        代价是视觉密度下降 —— 这是诚实的代价，要在交付说明里讲明

      机械检查：有 picsum 就必须有占位标注，两者必须同时出现
      ```bash
      n=$(grep -c 'picsum' page.html)
      m=$(grep -c '占位\|placeholder\|TODO' page.html)
      [ "$n" -eq 0 ] || [ "$m" -gt 0 ] && echo PASS || echo "FAIL: 用了 picsum 但无占位标注"
      ```

      **关于生图工具**：taste-skill §4.8 原文把"有生图工具就必须用"写成强制条款。
      本环境不适用，**不要为此去探测或调用 `mmx`**（用户已明确说明 mmx 不可用）。
      默认直接走占位槽或 Picsum，不必解释为什么没生成图。
      如果哪天要改回生成优先，先问用户，不要自行探测后就当授权。
- [ ] 无 div 拼接假产品截图
- [ ] 无手绘装饰 SVG（图标库除外）
- [ ] 文案无 "Elevate/Seamless/Unleash/Next-Gen" 空洞动词

**动效**
- [ ] 每个动画能一句话说清动机
- [ ] `MOTION_INTENSITY > 3` 的所有动画响应 `prefers-reduced-motion`
- [ ] 无 `window.addEventListener('scroll',...)`
- [ ] `useEffect` 动画有 cleanup
- [ ] GSAP sticky-stack 用 `start:"top top"`；**CSS sticky 与 `pin:true` 二选一，不可同时用**
- [ ] **入场动画手法有层次，不是所有元素都 `opacity + y`**（节奏全平会显得廉价）
      ```bash
      # 统计入场动画用了几种手法。只有 1 种 = 节奏平坦
      grep -o "opacity: *1\|yPercent\|xPercent\|scale:\|clipPath\|rotate:" page.html \
        | sort | uniq -c | sort -rn
      ```
      建议：标题用遮罩上滑（`yPercent`），图片用 `scale` 微缩放，
      文字用 `opacity+y`，装饰用 `clipPath` —— 至少 3 种手法
- [ ] **每个动效选择器的实际匹配数必须 > 0**（改 DOM 结构会让它静默失配）

      实际发生过的链条 ——
      1. 动效写的是 `gsap.utils.toArray('[data-img-reveal] img')`
      2. 后来把三个 `<img>` 换成了 `<div class="img-slot">` 占位槽
      3. 选择器匹配到 **0 个元素**。GSAP 不报错，动画只是不存在了
      4. 声称的"六种入场手法"实际只剩五种，而 grep 统计仍然数得到
         `scale:` 这个字符串，**静态检查照样通过**

      这与"`nth-child` 被插入的兄弟节点打乱"是同一类问题：
      **选择器写对过，但 DOM 变了之后它指向了空集。**
      改任何 DOM 结构之后，都要回来数一遍动效目标：

      **不要手写选择器清单。** 手写会漏掉项目实际用的，还会掺进项目根本没用的
      （实测过：清单里写了 `[data-reveal]`，页面从来没有这个属性，
      于是检查报出一个不存在的"死动画"，是假阳性）。
      从页面自己的脚本里把选择器**抽出来**再数：

      ```js
      // 从内联 script 里提取传给 gsap / querySelector 的选择器字面量，逐个数
      (() => {
        const src = [...document.querySelectorAll('script:not([src])')]
          .map(s => s.textContent).join('\n');
        const re = /(?:gsap\.(?:from|to|fromTo)|gsap\.utils\.toArray|querySelectorAll?)\s*\(\s*(['"])(.*?)\1/g;
        const sels = [...new Set([...src.matchAll(re)].map(m => m[2]))]
          .filter(s => /^[.#\[]/.test(s));            // 只留真选择器，滤掉 ease 名等
        const rows = sels.map(sel => {
          let n = -1;
          try { n = document.querySelectorAll(sel).length } catch (e) { n = 'INVALID' }
          return { sel, n };
        });
        return { all: rows, dead: rows.filter(o => o.n === 0 || o.n === 'INVALID') };
      })()
      // dead 必须是空数组
      ```

      配套：**grep 数到的是源码里的字符串，不是运行时的目标数。**
      手法种类要靠上面这段在浏览器里数，不能只靠 grep 统计关键字。
- [ ] 幅度太小的动画直接删掉（`xPercent:-3` 这类肉眼看不见，纯属浪费）
- [ ] **JS 无重复变量声明**
      ```bash
      grep -o "var [A-Za-z_]\+" page.html | sort | uniq -d
      ```
- [ ] **横向劫持的轨道必须真的宽于视口**（否则 pin 了零距离，动效是死的）

      这是实测过的坑：6 个竖排书脊总宽 872px，桌面视口 1440px，
      `track.scrollWidth - window.innerWidth` = **-568**。
      代码里若写了 `Math.max(0, ...)` 防负，就被夹成 0，
      于是 `end: '+=0'` —— 区块 pin 住但纹丝不动，且不报任何错。
      静态 grep 查不出来，中段截图也看不出来（画面本来就是静止的）。

      必须在浏览器里量，桌面和平板各量一次：
      ```js
      // Playwright / DevTools console
      (() => {
        const track = document.querySelector('[data-shelf-track]'); // 换成实际轨道选择器
        const d = track.scrollWidth - window.innerWidth;
        return { viewport: window.innerWidth, trackWidth: track.scrollWidth,
                 distance: d, verdict: d > 120 ? 'OK' : 'FAIL：推移距离不足' };
      })()
      ```
      `distance` 需 **> 120px** 才有可感知的推移。不足时的解法，按优先级：
      1. 内容本身不够宽 —— 加真实内容（书架加库存书脊、画廊加作品），
         装饰性元素加 `aria-hidden="true"` 且不可聚焦，无障碍树只留真实条目
      2. 加宽单个元素 —— 但别破坏比例语义（书脊宽度若编码时长，就不能乱改）
      3. 放弃横向劫持，该断点改用 scroll-snap 横滑或纵向堆叠

      同理适用于 sticky-stack：卡片数 × 卡片高必须超过视口高，否则 pin 也是空转。
- [ ] **改完动效后回到浏览器量一次实际 transform**，确认真的在动
      ```js
      // 滚到 pin 区间深处再读，不要只在起点读（起点本来就是 0）
      ```

**代码一致性（机械检查，肉眼极易漏）**
- [ ] **HTML 里每个 class 都在 CSS 里有定义**（类名写错会静默失效，按钮尤其常见）
      ```bash
      # 提取 HTML 用到的 class，逐个反查 CSS 是否定义
      grep -o 'class="[^"]*"' page.html | tr ' ' '\n' | grep -o '[a-z0-9-]\+' \
        | sort -u | while read c; do grep -q "\.$c[{,: ]" page.html || echo "未定义: .$c"; done
      ```
- [ ] CSS 里定义的按钮层级类名与 HTML 实际使用的一致
- [ ] **HTML 里每个 class 在 CSS 里有定义的反向检查：CSS 里的类名 HTML 也真的在用**
      （只查一个方向会漏掉「写了 CSS 但 HTML 用的是别的类名」这种静默失效）
- [ ] **声称改过的地方，回读文件确认字符串真的落进去了**

      这是本 skill 记录到的最隐蔽的一类错误，而且是**报告造假**，比代码 bug 更糟：

      实际发生过的链条 ——
      1. 执行编辑，把书脊底色从米色改成墨色
      2. 工具返回 success
      3. 文件里 `.spine` 的 `background:var(--paper-2)` **其实没变**
      4. 接着报告「已改深色，实测对比度 16.44:1」——
         这个数字是拿**计划中的 hex** 算的，不是文件里的颜色
      5. 只有截图才暴露：整片书架仍是浅色，一本深色都没有

      工具返回 success 只保证「某处发生了替换」，不保证替换在你以为的那条规则上
      （同名属性在多条规则里出现时尤其容易错位）。

      硬规则，两条都要守：
      - **改完立刻回读**，确认新值在预期的选择器下：
        ```bash
        PYTHONIOENCODING=utf-8 python -c "
        import io,re
        s=io.open('page.html',encoding='utf-8').read()
        m=re.search(r'\.spine\s*\{[^}]*\}', s, re.S)   # 换成实际选择器
        print(m.group(0) if m else 'NOT FOUND')
        "
        ```
      - **任何对比度、尺寸、颜色的数字，只能来自文件或浏览器，不能来自计划值**。
        浏览器实测才是终局（`getComputedStyle` 会算上继承和层叠）：
        ```js
        [...document.querySelectorAll('.spine')].map(el => ({
          bg: getComputedStyle(el).backgroundColor,
          color: getComputedStyle(el).color
        }))
        ```

      配套的选择器陷阱：**`nth-child` 数的是全部兄弟节点，不分类型**。
      往容器里插了别的元素（装饰元素、库存占位）之后，
      原有的 `nth-child(3n)` 循环会整体错位且不报错。
      同类元素的循环配色一律用 `nth-of-type`。
- [ ] **计数类脚本先自检，再信它的输出**

      上一条防的是「编辑没落地」，防不住「脚本测错了东西」。
      两类错误的后果一样：报出错误结论且自己察觉不到。本 skill 记录到两次实例：

      1. **统计空章节**：脚本按 `^#+ ` 匹配 markdown 标题，但 fenced code
         block 里的 bash 注释（`# 1.` `# 2.`）也以 `#` 开头，被算成标题。
         报「56 处空壳、9 个空章节」，真值是 6 条检查有注释无命令。
         修法：计数前先剥掉围栏内的内容。

      2. **统计眉标配额**：脚本 grep 全文 `.eyebrow`，把 CSS 里的一条定义
         和 HTML 里的若干用法加在一起，报「配额违规」。
         真值是 7 区块 3 个眉标，配额 `ceil(7/3)=3`，合规。
         修法：只数 HTML 的 `class=` 属性，并按区块分组。

      硬规则：**计数脚本先拿一个已知答案的样本跑一遍**。对不上是脚本错，不是页面错。

      反向陷阱同样存在 —— **过严的模式给出假通过**。
      class 定义检查若写成 `\.{cls}[{,: ]`，要求类名后紧跟特定字符，
      则 `.wrap{\n`（换行）、复合选择器 `.hero .eyebrow`、
      伪类 `.spine:nth-of-type(...)` 全部漏判，实测在真实页面上产生 15 条假阳性。
      改用词边界（类名后跟任意非标识符字符）修正，并**双向验证**：
      真实页面应为 0 条，注入一个不存在的类名应被抓到。

**性能与无障碍**
- [ ] 只动 `transform` / `opacity`，不动 `top/left/width/height`
- [ ] 暗色/亮色两种模式都测过
- [ ] 所有多列布局有移动端 collapse 声明
- [ ] `min-h-[100dvh]`，无 `h-screen`
- [ ] 空态/加载态/错误态已提供

---

## 快捷命令

| 命令 | 跳到哪里 |
|------|---------|
| `/forge` | 完整流程 Phase 0-4 |
| `/forge-quick` | 跳过 Phase 1 访谈，从 Phase 0 直接出稿 |
| `/forge-animate` | 直接 Phase 3 GSAP 动效部分 |
| `/forge-audit` | 只跑 Phase 4（AI Slop测试+Pre-Flight）|
| `/forge-tokens` | 只走 Phase 2（读CSV，输出设计Token）|
| `/forge-redesign` | 改版模式：先审计现状，按保留/重做两档执行 |

---

## 每次交付必须包含

1. **Design Read 声明**（Phase 0.B 格式）
2. **三旋钮值**（附推断理由）
3. **设计语言摘要**（Phase 2.B 格式，含 CSV 来源行号）
4. **差异化亮点**（Phase 2.5 关卡 A 的答案）
5. **完整可运行代码**（不省略，不用 `// ...` 占位）
6. **动效说明**（用了哪个 gsap-* skill，ScrollTrigger 参数为什么这样选）
7. **Pre-Flight 结果**（Phase 4 清单，标注通过/待改）
