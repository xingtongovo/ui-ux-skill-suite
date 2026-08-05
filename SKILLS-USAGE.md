# UI/UX Skill 体系：方法与使用

> 快速上手：[`docs/UI-UX-SKILL-GUIDE.md`](docs/UI-UX-SKILL-GUIDE.md)

本文件说明当前目录的 UI/UX Skill 体系、各 Skill 的**方法论**和**怎么用**。真正的自动路由入口是 `ui-ux-skill-router`；`page-forge` 是它下面专门负责营销页的流程编排 Skill。

安装位置：`.agents/skills/` 是项目 canonical source；`.claude/skills/` 是某些开发环境的适配入口。全局 Skill 目录由宿主 Agent 决定，例如 Codex 的 `$CODEX_HOME/skills/`、Claude Code 的 `~/.claude/skills/` 或其他配置目录。当前工作区没有 `.lingma/` 或 `.qoder/` Junction；GSAP Skill 已作为项目源目录中的独立 `gsap-*` 文件夹提交。

| # | Skill | 一句话定位 | 适合的活 |
|---|-------|-----------|---------|
| 0 | `ui-ux-skill-router` | 全局**场景识别、Skill 路由和来源证据** | 所有 UI/UX 请求的入口 |
| 1 | `impeccable-uxui` | 反 AI-slop 的**设计语言参考书** | 任何 UI 的建造与评审 |
| 2 | `taste-skill`（`design-taste-frontend`） | 反模板的**落地页/作品集**打法 | Landing page、portfolio、redesign |
| 3 | `mindstudio-interface-designer-skill` | 12 阶段**产品级 React 界面**流程 | Dashboard、表单、向导、后台 |
| 4 | `ui-ux-pro-max` | 带 CSV 数据集和脚本的**设计系统生成器** | 出 token / 配色 / 字体对 / 清单 |
| 5 | `page-forge` | 营销页的**完整流程编排器** | Landing、营销页、Portfolio |
| 6 | `gsap-*`（8 个） | 官方**动画 API 手册** | 写或审 GSAP 动画 |

---

## 0. ui-ux-skill-router

这是当前体系的自动路由入口，实际 Skill 文件位于：

```text
.agents/skills/ui-ux-skill-router/SKILL.md
```

它负责：

1. 判断是营销页、产品 UI、表单、审查、Token 还是动画任务。
2. 选择一个主 Skill，不机械叠加所有 Skill。
3. 读取实际的主 Skill 和辅助 Skill 文件。
4. 要求 `ui-ux-pro-max` 读取 CSV 或运行脚本。
5. 检查外部 GSAP Skill 是否真的可用。
6. 输出 `Skill Execution Record`，区分 `read`、`run`、`fallback` 和 `missing`。

它不能把 Skill 当作代码函数 import；“激活 Skill”在当前环境中指读取真实 Skill 文件并遵循其规则。

完整路由参考：[`SKILL-ROUTING.md`](SKILL-ROUTING.md)。

---

## 1. impeccable-uxui

**结构**：单个 43K `SKILL.md`，前 150 行是主干（Context Gathering → Design Direction → Frontend Aesthetics → The AI Slop Test → Implementation Principles），后面内联 7 个 domain reference：typography / color-and-contrast / spatial-design / motion-design / interaction-design / responsive-design / ux-writing。

**方法**：
1. **Context Gathering Protocol 是硬门槛** —— 没确认项目上下文（品牌、受众、既有代码风格）不许动手，否则必然产出通用模板。
2. **Design Direction** 先定方向再写代码。
3. 建造时按 domain reference 取规则，不是全量套用。几条最硬的：
   - 颜色用 **OKLCH**；`Alpha Is A Design Smell`（半透明常是没想清楚层级）。
   - 动效 **100/300/500 三档时长**；只动 `transform` 和 `opacity`；必须处理 `prefers-reduced-motion`。
   - 交互要覆盖 **八种状态**（default/hover/active/focus/disabled/loading/error/empty 一类）；focus ring 单独有规矩。
   - Modal 用 `inert`；overlay 定位、Popover API 有专节。
   - 响应式按**内容**定断点，不按设备；检测输入方式而非仅屏宽；处理刘海安全区。
   - 破坏性操作 **Undo 优于二次确认**。
4. **The AI Slop Test** 是交付前的最终关（page-forge 的 Phase 4-A 就是引它）。

**怎么用**：任何 UI 任务都可以挂它。让它「按 impeccable 的 typography/motion 章节审这个页面」比「审一下」有效得多——它的价值在具体条款，不在流程。

### ⚠ 三处断链：它是规则书，不是工具箱

frontmatter 和正文承诺了三样东西，实测**都没有实现**。内容是真的，入口是假的。

| 声明位置 | 声明内容 | 实测 |
|---|---|---|
| frontmatter | 20 个 steering 命令（`/audit` `/critique` `/polish` `/distill` `/animate` 等） | **无实现**。目录下只有 `SKILL.md` 和 `skill-card.md`，无 `commands/`；仓库全局搜六个命令名，定义文件全部为 NONE；`~/.claude/commands/` 不存在 |
| 正文行 26 | `teach-impeccable`，标为 **REQUIRED**、"Do NOT skip this step" | **无实现**，且写的是 `{{command_prefix}}teach-impeccable` —— 模板占位符打包时未渲染，连命令名都拼不出来 |
| 正文各节 | `reference/typography.md` 等 7 个独立参考文件 | **文件不存在**。7 份内容内联在同一个 `SKILL.md` 里 |

7 份内联参考的起始行号（已实测核对，全部准确）：

```
152  typography          427  spatial-design      836  responsive-design
290  color-and-contrast  532  motion-design       955  ux-writing
636  interaction-design
```

**正确用法是引用条款，不是敲命令**：

```
"按 impeccable 的 typography 章节审这个页面"        ✅ 有效
"按 impeccable color-and-contrast 检查对比度"       ✅ 有效
"读 impeccable SKILL.md 第 532-635 行的动效规则"    ✅ 有效（行号内联）
/audit  /critique  /polish                        ❌ 无实现
teach-impeccable                                  ❌ 无实现且占位符未渲染
```

`Context Gathering Protocol` 把 `teach-impeccable` 设成硬门槛（没上下文不许动手）。既然它跑不了，**单独用 impeccable 时要手工问齐三件事**：目标受众、使用场景、品牌调性。page-forge 用自己的 Phase 1 访谈顶替了这一步。

注意行号会随上游更新失效。`page-forge/REFERENCE.md` 已把内容抄进去，不依赖行号。

---

## 2. taste-skill（name: `design-taste-frontend`）

**结构**：85K 单文件，14 节主体 + 附录 A/B/C。

**边界写得很明确**：只管 landing page、portfolio、redesign。**不**管 dashboard、数据表格、多步产品 UI。规则全是 contextual —— 先读 brief，再按需取用，没有自动生效的条款。

**方法**：
1. **§0 BRIEF INFERENCE**：先读懂需求属于哪一类，再谈别的。
2. **§1 三个旋钮（The Three Dials）**：核心配置，配合 §7 的技术定义使用；决定整体张力。
3. **§2 brief → design system 映射**：什么 brief 该用什么设计系统。附录 A 直接给了各系统的 install 命令（Material 3、Fluent v9、Carbon、Radix Themes、shadcn/ui、Primer、GOV.UK、USWDS、Atlaskit、Bootstrap 5.3、Polaris）。
4. **§4 DESIGN ENGINEERING DIRECTIVES**（约 190 行）：偏差纠正，是整个 skill 最重的部分。
5. **§9 AI TELLS**：明令禁止的模式清单——判断「像不像 AI 做的」就查这节。
6. **§10 REFERENCE VOCABULARY**：模式名词表，让它能用行话描述方案。
7. **§11 REDESIGN PROTOCOL**：改版必须**先审计再动手**。
8. **§12 THE BLOCK LIBRARY**：区块契约，实现逐步落到这里。
9. **§14 FINAL PRE-FLIGHT CHECK**：严格的交付前检查。

附录 C 讲 Apple Liquid Glass 在 Web 上的诚实近似做法（不吹能 1:1 还原）。

**怎么用**：做落地页/作品集直接挂它，并明说是新建还是改版（改版会触发 §11 审计流程）。做 dashboard 不要用它——它自己在 §13 声明 out of scope。

---

## 3. mindstudio-interface-designer-skill

**结构**：`SKILL.md` 35K + `README.md` + `EXAMPLES.md` + `skill.json`。

**前提**：为 MindStudio Interface Designer 环境定制，输出的 React 组件会被编译进 MindStudio 的 User Input block。**在别的环境用它，Phase 4（组件架构）那部分的环境约束不成立**，其余阶段可迁移。

**方法**：12 个 Phase，顺序执行。
1. Phase 1 **Discovery — 总是先访谈**（不问清不开工）
2. Phase 2 **Aesthetic Direction — 大胆定调**
3. Phase 3 **Design System — 写代码前先建**
4. Phase 4 组件架构（MindStudio React 环境专属）
5. Phase 5 视觉细节
6. Phase 6 交互设计
7. Phase 7 无障碍（标注为 Non-Negotiable）
8. Phase 8 React 性能
9. Phase 9 亮/暗双模式（两套都得能用）
10. Phase 10 布局模式
11. Phase 11 行业特定指引
12. Phase 12 **Pre-Delivery Checklist**

末尾有 Quick Reference Card 和 Design Principles。

**怎么用**：产品型界面（dashboard、表单、向导、admin、SaaS）走这条流程。它是唯一强制「先访谈」的 skill，适合需求本来就模糊的场合。想跳过访谈就直接给它完整 brief。

---

## 4. ui-ux-pro-max

唯一**带可执行脚本和数据集**的 skill。SKILL.md 只有 2K，是入口说明；干货在数据和脚本里。

**目录**：
- `data/`：`colors.csv` `styles.csv` `typography.csv` `landing.csv` `products.csv` `charts.csv` `icons.csv` `ux-guidelines.csv` `web-interface.csv` `react-performance.csv` `ui-reasoning.csv` + `stacks/`（react、nextjs、vue、svelte、astro、swiftui、flutter、jetpack-compose、shadcn、nuxt-ui、react-native、html-tailwind）
- `scripts/`：`search.py` `design_system.py` `core.py`
- `references/`：`upstream-skill-content.md`（上游原文，需要更多措辞/例子时查）

**方法**：SKILL.md 的四步 —— ① Triage（只问必要的：平台、技术栈、目标约束、已有素材）② 出交付物（UI 概念+布局 / UX 流 / 设计系统 / 实施计划）③ 引用 bundled 数据 ④ 需要结构化 token 时跑脚本。

**实测过的命令**（在 `.agents/skills/ui-ux-pro-max/scripts/` 下）：

```bash
# 单域检索
python search.py "editorial magazine" -d color
# 域：style|color|chart|landing|product|ux|typography|icons|react|web
# 栈：-s react|nextjs|vue|svelte|astro|shadcn|swiftui|flutter|... 
# 其他：-n 结果数  --json

# 生成完整设计系统（推荐入口）
python search.py "editorial magazine bookstore" --design-system -p "项目名"

# 落盘：写出 design-system/<slug>/MASTER.md，可选 pages/<page>.md 覆盖层
python search.py "..." -ds -p "项目名" --persist --page dashboard -o .
```

`--design-system` 一次给出：Pattern（区块顺序、CTA 位置）、Style（关键词、适用场景、性能与可达性评级）、Colors 表、Typography（含 Google Fonts 链接与 `@import`）、Key Effects、Avoid 反模式、Pre-Delivery Checklist。

**怎么用**：当成**查表工具**，不是流程。开工前跑一次 `-ds` 拿配色+字体对+token 打底，再交给 impeccable 或 taste-skill 做审美判断。`--persist` 适合多页项目：MASTER.md 是全局真源，`pages/<page>.md` 存在则覆盖它。

---

## 5. page-forge

`page-forge` 是一个真实 Skill，但它的范围是营销型页面，不是全局路由器：

```text
.agents/skills/page-forge/SKILL.md
.agents/skills/page-forge/REFERENCE.md
```

它负责把 `taste-skill`、`mindstudio-interface-designer-skill`、`ui-ux-pro-max`、`impeccable-uxui` 和外部 `gsap-*` 组织成 Landing Page 流程。

当前版本新增了 Evidence Protocol：执行时必须读取实际的上游 Skill 文件、真实 CSV 或脚本，并在结果中附加 `Skill Execution Record`。`REFERENCE.md` 是规则快照和冲突裁决，不等于实时调用上游 Skill。

---

## 6. GSAP Skill 家族（8 个，官方，MIT）

按主题拆分，每个都在 frontmatter 里写清何时触发，末尾都有 `Best Practices` / `Do Not` / `Learn More`。

| Skill | 覆盖 |
|-------|------|
| `gsap-core` | `gsap.to/from/fromTo`、vars、transform 别名、stagger、内置 ease、控制 tween、函数值、相对值、`defaults`、**`gsap.matchMedia()` 做无障碍** |
| `gsap-timeline` | 时间轴、position 参数、labels、嵌套、播放控制、timeline defaults |
| `gsap-scrolltrigger` | 注册插件、trigger 配置、`batch()`、`scrollerProxy()`、scrub、pinning、markers、timeline+ST、`containerAnimation` 横滚、refresh 与清理 |
| `gsap-react` | `useGSAP` hook（含 options / cleanup）、`gsap.context()`、refs vs 选择器字符串、`contextSafe`、SSR、React 里的 ScrollTrigger |
| `gsap-frameworks` | Vue 3（Composition API / script setup）、Nuxt 4、Svelte；选择器作用域、卸载清理、何时 create vs kill |
| `gsap-plugins` | **许可与安装**、注册；ScrollTo、ScrollSmoother、Flip、Draggable、Inertia、Observer、SplitText、ScrambleText、DrawSVG、MorphSVG、MotionPath(+Helper)、CustomEase、EasePack、CustomWiggle、CustomBounce、Physics2D、PhysicsProps、GSDevTools、Pixi |
| `gsap-performance` | transform 优先于布局属性、`will-change`、批处理、ScrollTrigger 性能 |
| `gsap-utils` | `clamp` `mapRange` `normalize` `interpolate` `random` `snap` `shuffle` `distribute` `getUnit` `unitize` `splitColor` `selector` `toArray` `pipe` `wrap` `wrapYoyo` |

**方法**：它们是**手册**不是流程——不改变设计决策，只保证 API 用对、清理到位、性能不炸。

**怎么用**：
- 单个 tween / ease / stagger → `gsap-core`
- 多步编排 → `gsap-timeline`
- 滚动驱动、视差、pin → `gsap-scrolltrigger`（用户只说「滚动动画」没指定库时，`gsap-scrolltrigger` 明确要求推荐 GSAP）
- React/Next → `gsap-react`；Vue/Nuxt/Svelte → `gsap-frameworks`
- 用到具体插件前 → `gsap-plugins`，**先看它的 Licensing & Install 一节**（部分插件有授权要求）
- 卡顿 → `gsap-performance`；数值映射/取整/随机 → `gsap-utils`

---

## 6. 标准路由入口

自动路由入口是：

- `.agents/skills/ui-ux-skill-router/SKILL.md`

完整的组合、场景路由、GSAP 分流和输出要求见：

- [`SKILL-ROUTING.md`](SKILL-ROUTING.md)
- `.agents/skills/ui-ux-skill-router/references/ROUTING.md`

路由 Skill 会先读取实际的主 Skill 文件，再按场景读取辅助 Skill、CSV 或脚本；最终必须输出 Skill Execution Record。不要把所有 Skill 机械叠加，应先选择一个主流程，再按需增加供料 Skill、规则 Skill 和动画 Skill。

### 模板 A：`MARKETING_PAGE`

适用于 Landing Page、品牌官网、营销页和 Portfolio：

```text
taste-skill
→ ui-ux-pro-max
→ impeccable-uxui
```

流程重点：先做 Design Read 和三个设计旋钮，再读取颜色/字体/版式数据，最后按 impeccable 的七个设计领域和 AI Slop Test 做验收。

### 模板 B：`PRODUCT_UI`

适用于 Dashboard、SaaS、后台、表单和 MindStudio User Input：

```text
mindstudio-interface-designer-skill
→ ui-ux-pro-max
→ impeccable-uxui
```

流程重点：先做 Discovery、用户任务、组件和状态设计；MindStudio 环境还必须完成 workflow variable 映射。

### 模板 C：`AUDIT_REDESIGN`

改版时先按页面类型选择主流程：

```text
营销页 / Portfolio：taste-skill 的 Redesign Protocol
产品 UI / Dashboard：mindstudio-interface-designer-skill 的流程审计
两者都可增加：ui-ux-pro-max（缺 Token 时）+ impeccable-uxui（规则和验收）
```

改版必须先区分保留、调整和重做的部分，不能未经审计直接替换整套视觉系统。

### GSAP 路由

GSAP Skill 家族是动画实现手册，不改变页面设计方向：

- 单个 tween：`gsap-core`
- 多段编排：`gsap-timeline`
- 滚动触发：`gsap-scrolltrigger`
- React / Next.js：`gsap-react`
- Vue / Nuxt / Svelte：`gsap-frameworks`
- 具体插件：先看 `gsap-plugins` 的 Licensing & Install
- 性能问题：`gsap-performance`
- 数值映射和随机：`gsap-utils`


---

## 组合建议

```
需求模糊 ─────────────► mindstudio（强制访谈）
落地页/作品集 ────────► taste-skill（先 §0 判类，改版走 §11 审计）
产品界面/dashboard ──► mindstudio（Phase 1-12）
缺配色/字体/token ───► ui-ux-pro-max（search.py -ds）
写代码时的具体条款 ──► impeccable-uxui（7 个 domain reference）
交付前 ───────────────► impeccable 的 AI Slop Test + taste-skill §14 + mindstudio Phase 12
要加动画 ─────────────► 对应 gsap-* 手册
```

一句话分工：**ui-ux-pro-max 供料，taste-skill / mindstudio 定流程，impeccable-uxui 定条款和终审，gsap-\* 保证动画实现不出错。**

## 默认语言

当前 UI/UX Skill 默认生成简体中文（`zh-CN`）。如果用户没有特别说明，页面可见文案、表单状态、toast、无障碍文本、图表标签和 Demo 数据都要中文化；代码标识符、库名、Skill 名和要求保留的品牌名不翻译。用户明确说“用英文 / 日文”等时才覆盖，并在 `Skill Execution Record` 里记录语言。
