# UI/UX Skill Router 使用指南

> 面向人类使用者、开发者和其他智能体的统一说明。  
> 最后核对：2026-08-04

## 先记住这一句

新建会话后，直接描述你想做的页面，并要求使用 `ui-ux-skill-router`。不需要手动打开多个会话，也不需要自己逐个调用全部 Skill。路由器会识别场景，选择一个 **Primary Skill**，再补充必要的 **Supporting Skills**。

```text
请使用 ui-ux-skill-router，自动识别这个需求属于营销页还是产品界面，
读取实际 Skill 文件和 UI Pro Max 数据，默认使用简体中文生成，
完成后测试主要交互，并输出 Skill Execution Record。
```

未指定语言时，当前项目默认生成简体中文（`zh-CN`）。

---

## 1. 这套 Skill 是什么

这是一套带来源证据的 UI/UX 工作流：

```text
用户需求
  ↓
ui-ux-skill-router：识别场景、技术栈、语言和动画需求
  ↓
Primary Skill：负责主要工作流
  ↓
Supporting Skills：只补充当前场景需要的规则、数据或审查
  ↓
代码实现与交互测试
  ↓
Skill Execution Record：记录真实读取的文件和实际运行的检查
```

它解决以下问题：

- 营销页、SaaS 后台、表单、Token 和页面审查不再走同一套流程。
- Agent 必须读取真实的 `SKILL.md`，不能只凭模型记忆描述 Skill。
- 使用 `ui-ux-pro-max` 时，应读取实际 CSV 或运行脚本来支持配色、字体和模式选择。
- 依赖缺失必须标记 `missing` 或 `fallback`，不能冒充成功调用。
- 交付保留路由证据，方便人类复核和其他 Agent 接手。

### 重要边界

- Skill 是说明文件，不是可以在 JavaScript 中 `import` 的函数。
- `ui-ux-skill-router` 是总入口，不替代具体设计 Skill。
- `page-forge` 是营销页专用的完整流程编排器，不是全局路由器。
- 当前仓库没有真实后端或 MindStudio 运行时；Skill 本身是跨 Agent 的说明文件，MindStudio Bridge 和 GSAP 运行时需要由目标环境提供。

---

## 2. 文件位置

以 `.agents/skills/` 为真实源目录：

```text
.agents/skills/
├─ ui-ux-skill-router/                  # 全局自动路由入口
├─ page-forge/                          # 营销页完整流程
├─ taste-skill/                         # 反模板 Landing / Portfolio
├─ mindstudio-interface-designer-skill/ # 产品界面、Dashboard、表单
├─ ui-ux-pro-max/                       # 设计数据、Token、配色、字体、模式
├─ impeccable-uxui/                     # UI/UX 规则和最终审查
└─ gsap-*/                             # GSAP 动画说明
```

`.claude/skills/` 是当前开发环境中的 Junction，通常不需要提交。跨 Agent 使用时，以 `.agents/skills/` 为 canonical source，再复制到目标宿主的项目级或全局 Skill 目录。

相关文件：

- [Skill 组合与应用场景](../SKILL-ROUTING.md)
- [方法论与来源核查](../SKILLS-USAGE.md)
- [路由器原始规则](../.agents/skills/ui-ux-skill-router/SKILL.md)
- [本地化约定](../.agents/skills/ui-ux-skill-router/references/LOCALIZATION.md)

### 2.1 安装到项目或全局

如果希望在多个项目、新建会话或其他智能体中复用，可以把 `.agents/skills/` 下的目录复制到目标宿主的 Skill 根目录。

```text
仓库 canonical source：.agents/skills/
Codex 全局示例：      $CODEX_HOME/skills/
Claude 全局示例：     ~/.claude/skills/
项目级示例：          .claude/skills/ 或宿主规定的其他目录
```

不要把某个宿主的路径当作唯一标准。路由器会优先读取当前项目中的 `.agents/skills/`，然后读取项目级适配目录，最后读取宿主提供的全局 Skill 根目录。

全局安装时不要只安装 `ui-ux-skill-router`，因为它需要读取这些 Supporting Skills：

```text
ui-ux-skill-router
page-forge
taste-skill
mindstudio-interface-designer-skill
ui-ux-pro-max
impeccable-uxui
gsap-core
gsap-frameworks
gsap-performance
gsap-plugins
gsap-react
gsap-scrolltrigger
gsap-timeline
gsap-utils
```

Codex 可以通过 `/skills` 或 `skill-installer` 从 GitHub 安装；Claude Code 可以把目录复制到 `.claude/skills/`；其他 Agent 只需要把每个 Skill 目录放入其配置的 Skill root，并确保可以读取 `SKILL.md`。

安装完成后，通常需要新建会话或刷新宿主的 Skill registry。

---
## 3. 每个 Skill 负责什么

| Skill | 角色 | 适用场景 | 不适合单独承担 |
|---|---|---|---|
| `ui-ux-skill-router` | 总入口、分类器、证据记录器 | 所有 UI/UX 请求 | 代替专业页面流程 |
| `page-forge` | 营销页完整流程编排器 | Landing、品牌官网、活动页、Portfolio | SaaS 后台、数据表格、复杂业务表单 |
| `taste-skill` | 反模板、反 AI-slop 的落地页方法 | 简单 Landing、作品集、营销页改版 | 产品后台的完整业务流程 |
| `mindstudio-interface-designer-skill` | 产品级界面设计与实现流程 | Dashboard、SaaS、Admin、表单、向导、Onboarding | 只做一张简单宣传页 |
| `ui-ux-pro-max` | 数据驱动的设计系统辅助 | 配色、字体、Token、页面模式、图表 | 单独决定最终品牌审美 |
| `impeccable-uxui` | 设计规则和最终审查 | 排版、色彩、空间、动效、交互、响应式、UX 文案 | 无范围地全量套用 |
| `gsap-*` | 动画说明和 API 工作流 | GSAP tween、timeline、ScrollTrigger 等 | 目标项目没有 GSAP runtime 时声称已执行动画 |

### 两个容易混淆的入口

- 需求未分类：先用 `ui-ux-skill-router`。
- 已明确是复杂营销页：由路由器选择 `page-forge`。
- `page-forge` 已经编排了其他营销页相关 Skill，不要再机械重复调用全部子 Skill。
- 面向访客、强调品牌表达和转化：优先 `taste-skill` 或 `page-forge`。
- 面向登录用户、强调业务任务和数据操作：优先 `mindstudio-interface-designer-skill`。

---

## 4. 自动路由规则

路由器先整理：

```text
surface:     marketing | product | form | audit | tokens | motion
operation:   create | redesign | review | implement
stack:       html-tailwind | react | nextjs | vue | nuxtjs | svelte | other
environment: MindStudio | web | unknown
animation:   none | simple | timeline | scroll | plugin | performance
language:    zh-CN（默认） | en-US | ja-JP | other
```

### 推荐组合

| 需求 | Primary Skill | Supporting Skills |
|---|---|---|
| 复杂营销页、完整 Landing 流程 | `page-forge` | `gsap-*`（仅在真实可用且需要时） |
| 简单营销页、作品集 | `taste-skill` | `ui-ux-pro-max` + `impeccable-uxui` |
| SaaS Dashboard、Admin、产品后台 | `mindstudio-interface-designer-skill` | `ui-ux-pro-max` + `impeccable-uxui` |
| 表单、Onboarding、Wizard | `mindstudio-interface-designer-skill` | `impeccable-uxui`；缺 Token 时加 `ui-ux-pro-max` |
| Landing / Portfolio 审查或改版 | `taste-skill` | `impeccable-uxui`；需要新 Token 时加 `ui-ux-pro-max` |
| Dashboard / 产品 UI 审查或改版 | `mindstudio-interface-designer-skill` | `impeccable-uxui`；需要新 Token 时加 `ui-ux-pro-max` |
| 只要配色、字体、Token、页面模式 | `ui-ux-pro-max` | 必要时用 `impeccable-uxui` 复核 |
| 只改动画 | 保留现有 Primary Skill | 对应 `gsap-*`（如果可用） |

### GSAP 路由

```text
单个 tween / ease / stagger → gsap-core
时间序列                 → gsap-timeline
滚动、pin、scrub           → gsap-scrolltrigger
React / Next.js            → gsap-react
Vue / Nuxt / Svelte        → gsap-frameworks
特定插件                  → gsap-plugins
性能问题                  → gsap-performance
mapping / random / snap   → gsap-utils
```

仓库已经包含 8 个 `gsap-*` Skill 目录；它们是说明文件，不会自动安装 GSAP runtime。目标项目没有真实来源或 runtime 时，使用 CSS/原生 JS 或其他已存在实现，并在记录中写明 `fallback` / `missing`。

---

## 5. 人类使用方式

### 5.1 通用提示词

```text
请使用 ui-ux-skill-router。
自动识别页面场景并选择 Primary Skill 和 Supporting Skills，
读取实际 Skill 文件及 UI Pro Max 数据，默认使用简体中文，
完成后测试主要交互，并输出 Skill Execution Record。
```

### 5.2 Landing Page

```text
请做一个 AI 写作产品的营销落地页。

要求：
- 使用 ui-ux-skill-router 自动路由；
- 面向中文创作者和内容团队；
- 默认输出 zh-CN；
- 使用原生 HTML/CSS/JS，不引入构建工具；
- 先读取 page-forge、ui-ux-pro-max 和 impeccable-uxui 的实际文件；
- 用真实 UI Pro Max 数据支持配色、字体和页面模式；
- 需要滚动叙事；如果没有可用 gsap-*，使用原生实现并记录 fallback；
- 测试移动端导航、表单校验、按钮状态和 reduced-motion；
- 最后输出 Skill Execution Record。
```

预期路由：`page-forge` 为 Primary；动画依实际依赖情况处理。`page-forge` 内部会协调其他营销页相关 Skill。

### 5.3 SaaS Dashboard

```text
请做一个中文 SaaS 管理后台，用于查看客户、收入和账户健康度。

要求：
- 使用 ui-ux-skill-router 自动路由；
- 这是登录后的产品界面，不是营销页；
- 不要使用 page-forge 作为主流程；
- 技术栈使用 React；
- 先读取 mindstudio-interface-designer-skill、ui-ux-pro-max 和 impeccable-uxui；
- 用 UI Pro Max 数据辅助确定字体、颜色、图表和间距；
- 生成中文导航、KPI、筛选器、表格、空状态、加载状态和错误状态；
- 测试筛选、主题切换、移动端导航、键盘焦点和 Toast；
- 完成后输出 Skill Execution Record。
```

预期路由：`mindstudio-interface-designer-skill` 为 Primary，`ui-ux-pro-max` 和 `impeccable-uxui` 为 Supporting。

### 5.4 UI 审查

```text
请审查这个已有的 SaaS Dashboard，不要直接重写。

请使用 ui-ux-skill-router：
1. 先判断它是产品 UI 还是营销页；
2. 读取对应 Primary Skill 和 impeccable-uxui 的实际规则；
3. 检查信息层级、交互状态、响应式、无障碍、表单错误、空状态和性能；
4. 如果建议新的颜色或字体，再读取 ui-ux-pro-max 的相关数据；
5. 先给出问题清单和优先级，再修改代码；
6. 输出来源证据和 Skill Execution Record。
```

### 5.5 改成英文

```text
保留当前的布局、颜色、组件和交互逻辑，
只把页面可见文案、表单提示、Toast、无障碍文本和 Demo 数据切换为 en-US。
不要因为换语言而重做视觉方向，并记录 Language: en-US。
```

---

## 6. 给其他智能体使用

可以把下面内容放进另一个智能体的 system/developer prompt：

```text
你是本项目的 UI/UX 实现智能体。处理任何前端设计、实现、审查、改版、Token 或动画请求时，必须先使用本地 ui-ux-skill-router。

执行要求：
1. 读取 .agents/skills/ui-ux-skill-router/SKILL.md；
2. 将请求分类为 surface、operation、stack、environment、animation、language；
3. 选择一个 Primary Skill，不要机械调用全部 Skill；
4. 使用某个 Skill 前，读取真实的 .agents/skills/<name>/SKILL.md；
5. 使用 ui-ux-pro-max 时，读取相关 CSV 或运行对应脚本，并记录数据证据；
6. 默认生成简体中文 zh-CN，用户明确指定语言时才覆盖；
7. 开始实现前输出 Classification、Primary Skill、Supporting Skills、Required source files、Required data/script checks、Out-of-scope constraints、Final gate；
8. 结束时输出 Skill Execution Record；
9. 不得把没有读取的文件、没有运行的脚本或不可用的 GSAP Skill 描述成已使用；
10. 依赖缺失时标记 missing 或 fallback，并选择可验证的替代方案。
```

### Agent 的标准交接包

```text
Classification:
- surface: product
- operation: create
- stack: react
- environment: web
- animation: simple
- language: zh-CN

Primary Skill:
- mindstudio-interface-designer-skill

Supporting Skills:
- ui-ux-pro-max
- impeccable-uxui

Required source files:
- .agents/skills/ui-ux-skill-router/SKILL.md
- .agents/skills/mindstudio-interface-designer-skill/SKILL.md
- .agents/skills/ui-ux-pro-max/SKILL.md
- .agents/skills/impeccable-uxui/SKILL.md

Required data/script checks:
- 读取 ui-ux-pro-max/data/ 的相关 CSV
- 运行或记录对应检索脚本

Out-of-scope constraints:
- 不接真实后端
- 不声称已使用不可用的 gsap-* Skill

Final gate:
- 交互状态、响应式、键盘焦点、中文本地化、主要交互测试
```

---

## 7. 真实来源与执行记录

“使用 Skill”在本项目中准确指：

1. 在 `.agents/skills/<skill-name>/` 定位源目录。
2. 读取真实的 `SKILL.md`。
3. 读取相关参考文件，或运行 Skill 要求的脚本。
4. 按文件中的规则设计和实现。
5. 把路径、命令、数据来源和缺失依赖写入执行记录。

如果只凭模型记忆，没有读取文件，就不能说“已使用该 Skill”。

### `Skill Execution Record` 模板

```markdown
## Skill Execution Record

- Classification: <surface / operation / stack / environment / animation>
- Language: <zh-CN or explicit locale>
- Primary Skill: `<name>`
- Supporting Skills: `<names or none>`
- Source files read:
  - `<path>`
- Commands/scripts run:
  - `<command or none>`
- Data evidence:
  - `<CSV / query / row / generated output>`
- Unavailable dependencies:
  - `<none or explicit list>`
- Final gate:
  - `<checklist or reference sections used>`
```

证据状态：

| 状态 | 含义 |
|---|---|
| `read` | 真实源文件已经打开并被使用 |
| `run` | 脚本或命令已经执行 |
| `fallback` | 依赖不可用，使用了明确声明的替代方案 |
| `missing` | 预期源文件或依赖不存在 |

`fallback` 和 `missing` 不能写成成功调用；没有运行脚本时也不能伪造数据查询结果。

---

## 8. 中文默认与多语言

默认语言为 `zh-CN`，需要本地化：

- 标题、导航、正文、按钮、链接；
- placeholder、label、tooltip、`aria-label`、`alt`；
- loading、empty、error、success、Toast、校验和确认反馈；
- 图表标签、筛选项、Demo 数据、测试数据；
- HTML 根元素的 `lang` 属性。

通常不翻译：

- CSS class、DOM id、JavaScript 变量、API 字段、workflow variable；
- 库名、Skill 名、命令、文件路径、技术栈名称；
- 用户明确要求保留的品牌名和专有名词。

用户后续要求“改成英文”时，默认只切换文案和语言属性，不要无关地重做视觉方向。

---

## 9. 指定技术栈和运行环境

建议在提示词中写明：

```text
技术栈：原生 HTML/CSS/JS | React | Next.js | Vue | Svelte
运行环境：普通 Web | MindStudio | 仅生成代码 | 需要本地可运行 Demo
是否接后端：否 | 使用现有 API | 只用 mock 数据
动画：无 | CSS/原生 JS | GSAP | ScrollTrigger
语言：zh-CN | en-US | ja-JP | 多语言
```

`mindstudio-interface-designer-skill` 面向 MindStudio 产品型界面流程，但当前仓库两个验收 Demo 为了脱离构建环境运行，使用原生 HTML/CSS/JS：

- `demo/`：Inkline 营销页；
- `demo-saas/`：Northstar SaaS 管理平台。

它们验证页面结构、视觉方向、本地化和主要交互，不代表接入了真实 MindStudio bridge、API 或生产数据。

---

## 10. 自动测试与验收

在项目根目录 `E:\projects\ui_skill` 执行：

### 检查 Skill 源文件

```powershell
python .agents/skills/ui-ux-skill-router/scripts/verify_sources.py `
  --skills ui-ux-skill-router page-forge taste-skill `
           mindstudio-interface-designer-skill ui-ux-pro-max impeccable-uxui
```

### 检查中文页面

```powershell
python .agents/skills/ui-ux-skill-router/scripts/verify_locale.py `
  --locale zh-CN `
  --files demo/index.html demo-saas/index.html
```

### 检查 JavaScript 语法

```powershell
node --check demo/script.js
node --check demo-saas/script.js
```

### 启动静态页面检查 HTTP

```powershell
python -m http.server 4173 --directory demo
```

另开 PowerShell：

```powershell
(Invoke-WebRequest http://127.0.0.1:4173/).StatusCode
```

SaaS Demo 将 `--directory demo` 换为 `--directory demo-saas`。结束后在服务器窗口按 `Ctrl+C`。

### 浏览器级验收至少检查

- 页面加载和 `lang` 正确；
- 移动端导航可以打开和关闭；
- 表单无效提交显示中文错误态；
- 筛选器、主题切换、通知、Toast 和焦点状态可用；
- `prefers-reduced-motion` 下不依赖动画完成任务；
- 没有明显横向溢出或无法访问的控件。

---

## 11. 已知边界与常见错误

### 不要每次调用全部 Skill

只选一个 Primary Skill，再按场景添加 Supporting Skills。否则流程变长、职责冲突，也无法说明每个 Skill 的贡献。

### 不要把 `page-forge` 用在 SaaS 后台

Dashboard、Admin、表格和工作流输入优先走 `mindstudio-interface-designer-skill`。

### 不要让 `ui-ux-pro-max` 单独决定审美

它支持配色、字体、Token 和模式选择，但页面品牌方向应由页面主 Skill 决定。

### 不要声称运行了当前不存在的命令

`impeccable-uxui` 正文提到 `/audit`、`/critique`、`/polish`、`teach-impeccable` 等命令，但当前工作区没有这些命令实现。应读取其实际章节，手工执行检查，并在记录中说明命令不可用。

### 不要声称使用了不可用的 GSAP Skill

仓库已经包含 8 个 `gsap-*` Skill，但 Skill 文件不等于 GSAP runtime。其他机器或运行环境仍需确认 Skill 源文件和目标项目的 `gsap` 依赖；任一缺失时使用 CSS/原生 JS 或现有库，并写明 `fallback`。

### 不要只翻译标题

placeholder、错误提示、Toast、`aria-label`、图表和 Demo 数据也属于 UI 文案，应运行 `verify_locale.py`。

---

## 12. 交付前清单

- [ ] 已判断 marketing / product / form / audit / tokens / motion。
- [ ] 已选择一个 Primary Skill，没有无理由叠加全部 Skill。
- [ ] 已读取 Primary 和 Supporting Skills 的真实 `SKILL.md`。
- [ ] `ui-ux-pro-max` 任务已读取真实数据或运行脚本。
- [ ] 已记录不适用或缺失的依赖。
- [ ] 主要组件覆盖 default / hover / active / focus / disabled / loading / error / empty 等状态。
- [ ] 已检查响应式、键盘焦点、对比度和 reduced-motion。
- [ ] 未指定语言时使用 `zh-CN`，并正确设置 `lang`。
- [ ] 可见文案、无障碍文本和 Demo 数据没有无意漏翻。
- [ ] JavaScript、HTTP/构建和主要交互检查通过。
- [ ] 已输出完整 `Skill Execution Record`。

---

## 13. 文档关系

- 快速使用：本文件。
- 组合边界和路由矩阵：[SKILL-ROUTING.md](../SKILL-ROUTING.md)。
- 各 Skill 的方法论和断链说明：[SKILLS-USAGE.md](../SKILLS-USAGE.md)。
- Agent 兼容性：[AGENT-COMPATIBILITY.md](AGENT-COMPATIBILITY.md)。
- 修改自动路由规则：[ui-ux-skill-router/SKILL.md](../.agents/skills/ui-ux-skill-router/SKILL.md)。
- 修改本地化规则：[LOCALIZATION.md](../.agents/skills/ui-ux-skill-router/references/LOCALIZATION.md)。
