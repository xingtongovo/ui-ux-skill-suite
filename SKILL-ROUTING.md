# Skill Routing：UI/UX Skill 组合与应用场景

> 快速上手：[`docs/UI-UX-SKILL-GUIDE.md`](docs/UI-UX-SKILL-GUIDE.md)

本文件是当前目录的 **Skill 路由参考**，用于说明不同 UI/UX 任务应该启用哪些 Skill、谁负责主导、谁负责供料、谁负责审查，以及什么时候应该加入 GSAP。

真正的自动路由入口是：

```text
.agents/skills/ui-ux-skill-router/SKILL.md
```

本文件面向项目维护者和人工阅读；Skill 内置的详细参考副本位于：

```text
.agents/skills/ui-ux-skill-router/references/ROUTING.md
```

完整 Skill 原文仍以 `.agents/skills/` 为准；本文件只说明组合和调度，不重复复制各 Skill 的全部规则。

---

## 1. 总体分层

不要把所有 Skill 当成平级工具。它们分别承担不同职责：

| 层级 | Skill | 主要职责 |
|---|---|---|
| 总调度 | `page-forge` | 营销页、Landing Page、Portfolio 的完整创作流程 |
| 审美主导 | `taste-skill` | 页面类型判断、视觉方向、设计张力、Redesign 审计 |
| 产品流程主导 | `mindstudio-interface-designer-skill` | Dashboard、表单、向导、工作流界面、React 产品 UI |
| 数据供给 | `ui-ux-pro-max` | 配色、字体、版式、Token、技术栈和检查项 |
| 规则与验收 | `impeccable-uxui` | 具体设计规则、反 AI-slop、可访问性和交付审查 |
| 动画实现 | `gsap-*` | GSAP API、时间轴、滚动动画、框架集成和性能 |

一句话分工：

> `ui-ux-pro-max` 供料，`taste-skill` / `mindstudio` 定流程，`impeccable-uxui` 定规则和终审，`page-forge` 负责营销页编排，`gsap-*` 负责动画实现。

---

## 2. 先判断任务类型

开始任何 UI 工作前，先回答三个问题：

1. 这是 **营销/展示页面**，还是 **产品/业务界面**？
2. 是新建、改版，还是单纯审查？
3. 是否需要设计 Token、复杂交互或动画？

### 2.1 页面类型路由

| 任务类型 | 主入口 | 推荐辅助 Skill | 不建议作为主入口 |
|---|---|---|---|
| Landing / Marketing | `taste-skill` 或 `page-forge` | `ui-ux-pro-max` + `impeccable-uxui` | `mindstudio` 的完整产品流程 |
| Portfolio / 创意官网 | `taste-skill` | `impeccable-uxui` + `gsap-*` | `mindstudio` |
| SaaS Dashboard | `mindstudio-interface-designer-skill` | `ui-ux-pro-max` + `impeccable-uxui` | `taste-skill`、`page-forge` |
| Admin / 数据后台 | `mindstudio-interface-designer-skill` | `ui-ux-pro-max` + `impeccable-uxui` | `taste-skill` |
| 表单 / Onboarding / 向导 | `mindstudio-interface-designer-skill` | `impeccable-uxui`，必要时加 `ui-ux-pro-max` | `page-forge` |
| MindStudio User Input | `mindstudio-interface-designer-skill` | `ui-ux-pro-max` + `impeccable-uxui` | `page-forge` |
| 页面审查 | 按页面类型选 `taste-skill` 或 `mindstudio` | `impeccable-uxui` | 直接套用完整创作流程 |
| 设计 Token / 配色 / 字体 | `ui-ux-pro-max` | `impeccable-uxui` 做规则复核 | `page-forge` |
| 动画实现 | 对应 `gsap-*` | 由页面主 Skill 提供设计上下文 | GSAP 单独决定页面审美 |

---

## 3. 标准组合

### 3.1 `MARKETING_PAGE`：标准营销页

**适用**：Landing Page、品牌官网、产品宣传页、活动页、Portfolio。

```text
taste-skill
→ ui-ux-pro-max
→ impeccable-uxui
```

#### 阶段

1. `taste-skill`
   - 判断页面类型和目标受众
   - 输出 Design Read
   - 设置 `DESIGN_VARIANCE`
   - 设置 `MOTION_INTENSITY`
   - 设置 `VISUAL_DENSITY`
2. `ui-ux-pro-max`
   - 查询颜色、字体和版式
   - 生成设计 Token 草案
   - 记录数据来源
3. `impeccable-uxui`
   - 审查 typography、color、spatial、motion、interaction、responsive、UX writing
   - 执行 AI Slop 检查
4. 根据需要实现页面并做最终 Pre-Flight。

#### 最小组合

如果页面很简单，可以使用：

```text
taste-skill + impeccable-uxui
```

如果只是缺配色和字体，则只调用：

```text
ui-ux-pro-max
```

---

### 3.2 `FULL_MARKETING_PAGE`：复杂营销页

**适用**：需要完整设计流程、复杂版式或高质量动效的页面。

```text
page-forge
→ gsap-*（有动画时）
```

`page-forge` 已经编排了 `taste-skill`、`mindstudio-interface-designer-skill`、`ui-ux-pro-max` 和 `impeccable-uxui`，不需要再次手工重复启动全部子 Skill。

#### page-forge 阶段

```text
Phase 0   taste-skill
          Design Read + 三个设计旋钮

Phase 1   mindstudio-interface-designer-skill
          需求模糊时做访谈；Brief 清晰时按 page-forge 规则可跳过

Phase 2   ui-ux-pro-max
          从 CSV 读取配色、字体、版式和 Token

Phase 2.5 impeccable-uxui
          差异化锚点 + 七大设计领域规则

Phase 3   gsap-*
          仅在确有动画需求时启用

Phase 4   taste-skill + impeccable-uxui
          Pre-Flight + AI Slop Test
```

#### 适用边界

`page-forge` 适用于：

- Landing Page
- Marketing Page
- 活动页
- Portfolio
- 品牌官网首页

`page-forge` 不适用于：

- Dashboard
- 数据表格
- 多步骤业务表单
- 代码编辑器
- 高密度后台系统

---

### 3.3 `PRODUCT_UI`：产品型界面

**适用**：Dashboard、SaaS、后台、数据展示、AI Agent 输入界面。

```text
mindstudio-interface-designer-skill
→ ui-ux-pro-max
→ impeccable-uxui
```

#### 阶段

1. `mindstudio-interface-designer-skill`
   - Discovery：用户、目的、语气、品牌、技术约束
   - 明确页面信息架构和组件边界
   - 设计 loading、empty、error、success 等状态
   - 如果是 MindStudio，完成变量映射和 Bridge 约束
2. `ui-ux-pro-max`
   - 查询产品型配色、字体、图表、表格和组件建议
   - 输出 Token 和实现建议
3. `impeccable-uxui`
   - 检查视觉层级、交互状态、焦点、键盘、响应式和 UX 文案
4. 执行 MindStudio 的 Pre-Delivery Checklist 或项目自身的验收清单。

#### MindStudio 环境说明

如果目标是 MindStudio User Input block，必须使用确认后的变量名：

```text
字段名称 → workflow variable
主题     → topic
语气     → tone
关键词   → keywords
```

不要使用 `input1`、`field_value` 等泛化变量名。普通 React/Next.js 项目可以借鉴这套流程，但不要直接照搬 MindStudio Bridge。

---

### 3.4 `FORM_FLOW`：表单、向导和 Onboarding

**适用**：注册、配置、分步收集、文件上传、AI Agent 参数输入。

```text
mindstudio-interface-designer-skill
→ impeccable-uxui
```

必要时增加：

```text
ui-ux-pro-max
```

#### 重点验收项

- 字段是否按用户任务分组
- 步骤数量是否合理
- 字段命名和变量映射是否明确
- 校验是否就近反馈
- 错误信息是否说明解决方法
- loading 和提交中状态是否完整
- 用户能否返回而不丢失输入
- 是否支持键盘操作
- 移动端输入体验是否合格
- 是否提供 empty、error、success 状态

这个场景的首要目标是降低认知负担和提交错误，不是增加视觉装饰。

---

### 3.5 `AUDIT_REDESIGN`：改版和审查

先判断页面是营销页还是产品 UI，然后选择主流程。

#### Landing / Portfolio 改版

```text
taste-skill 的 Redesign Protocol
→ ui-ux-pro-max（缺 Token 时）
→ impeccable-uxui
→ Pre-Flight
```

#### Dashboard / 产品 UI 改版

```text
mindstudio-interface-designer-skill
→ 用户流程和组件审计
→ ui-ux-pro-max（缺 Token 时）
→ impeccable-uxui
```

#### 改版前必须确认

```text
保留：品牌资产、不可改变的业务规则、关键用户路径
调整：层级、间距、字体、颜色、状态、响应式
重做：确认存在真实 UX 问题的区块或组件
```

不要在没有审计的情况下直接更换整套视觉系统。

---

### 3.6 `DESIGN_TOKENS`：设计系统和 Token

**适用**：只需要配色、字体、间距、圆角、阴影、组件状态或设计系统草案。

```text
ui-ux-pro-max
```

推荐命令：

```powershell
python .agents/skills/ui-ux-pro-max/scripts/search.py `
  "editorial SaaS dashboard" `
  --design-system `
  --project-name "项目名" `
  --format markdown
```

输出之后，再根据实际页面需要交给：

```text
taste-skill       营销页和品牌页面的审美校准
mindstudio        产品 UI 和组件流程校准
impeccable        可访问性、状态和视觉规则复核
```

带 `--persist` 的命令会在目标目录创建或覆盖 `design-system/MASTER.md`，执行前必须确认输出目录。

---

## 4. GSAP 路由

GSAP Skill 家族不在本仓库目录内；当前 Codex 全局目录 `$CODEX_HOME/skills/` 已同步 8 个 `gsap-*` Skill。其他环境仍需先确认实际文件存在并读取后，才能记为 `read`。

| 需求 | Skill | 组合建议 |
|---|---|---|
| 单个淡入、位移、缩放、hover | `gsap-core` | `gsap-core` |
| 多段连续动画 | `gsap-timeline` | `gsap-core + gsap-timeline` |
| 滚动触发、Pin、视差 | `gsap-scrolltrigger` | `gsap-core + gsap-scrolltrigger` |
| React / Next.js | `gsap-react` | `gsap-react + gsap-core`，滚动时再加 `gsap-scrolltrigger` |
| Vue / Nuxt / Svelte | `gsap-frameworks` | `gsap-frameworks + gsap-core` |
| Flip、SplitText、MorphSVG 等 | `gsap-plugins` | 先检查 Licensing & Install，再组合具体框架 Skill |
| 动画卡顿 | `gsap-performance` | 与实际动画 Skill 一起使用 |
| 数值映射、随机、吸附 | `gsap-utils` | 与 `gsap-core` 或 `gsap-scrolltrigger` 一起使用 |

### GSAP 使用边界

- GSAP 只负责动画实现，不负责页面整体审美。
- 动画应该由页面主 Skill 先确定目的，再由 GSAP Skill 选择 API。
- React 中优先使用 `gsap-react` 的 `useGSAP`、cleanup 和 context 机制。
- 滚动动画必须考虑 refresh、cleanup、移动端表现和 `prefers-reduced-motion`。
- 使用付费或受许可约束的插件前，必须先阅读 `gsap-plugins` 的 Licensing & Install。

---

## 5. 不要这样组合

### 5.1 不要每次调用全部 Skill

错误方式：

```text
每个任务都启动 page-forge + taste + mindstudio + pro-max + impeccable + 全部 GSAP
```

问题：流程重复，产品 UI 会被营销页规则污染，输出也会变得冗长。

正确方式：先选一个主 Skill，再按需增加供料层和验收层。

### 5.2 不要让 `taste-skill` 和 `mindstudio` 同时作为主流程

二者的领域不同：

```text
taste-skill   主导品牌、营销、Portfolio
mindstudio    主导产品、表单、Dashboard、工作流
```

需求模糊时可以先用 `taste-skill` 做页面分类，或用 `mindstudio` 做产品 Discovery，但不要把两套完整流程并行执行。

### 5.3 不要让 `ui-ux-pro-max` 单独决定最终审美

它提供数据和建议，不替代用户、品牌和页面目标。

### 5.4 不要让 `impeccable-uxui` 变成无范围的全量规则堆叠

审查时指定章节：

```text
Typography
Color & Contrast
Spatial Design
Motion Design
Interaction Design
Responsive Design
UX Writing
```

### 5.5 不要让 GSAP 先于设计方向

先明确动画目的，再决定是 `timeline`、`scrolltrigger` 还是具体插件。

---

## 6. 标准输出合同

### 营销页输出至少包含

1. Design Read
2. 三个设计旋钮及推断理由
3. 设计语言摘要
4. 颜色、字体和版式来源
5. 差异化亮点
6. 完整可运行代码
7. 动效说明（如有）
8. Pre-Flight 和 AI Slop 检查结果

### 产品 UI 输出至少包含

1. Discovery 结果
2. 用户任务和核心路径
3. 信息架构和组件清单
4. 设计 Token
5. 组件状态
6. 空态、加载态、错误态和成功态
7. 键盘、焦点、对比度和响应式说明
8. MindStudio 变量映射或项目数据流说明
9. Pre-Delivery Checklist 结果

### 审查输出至少包含

1. 问题位置
2. 问题类型
3. 影响范围
4. 推荐修改
5. 优先级
6. 修改后验证方式

### Skill Execution Record

每次路由任务都要区分“实际读取”“实际运行”“fallback”和“缺失”：

```markdown
## Skill Execution Record

- Classification: <surface / operation / stack / environment>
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

只有在实际读取了 Skill 文件或运行了所需数据脚本后，才能把 Skill 标记为已使用。只读取 `REFERENCE.md` 时，应标记为 `fallback snapshot`；找不到 GSAP 等外部 Skill 时，必须明确标记为 `missing`。

---

## 7. 当前仓库实现状态

- `.agents/skills/` 是项目 Skill 源目录。
- `.claude/skills/` 是指向项目源目录的 Junction。
- `$CODEX_HOME/skills/` 是全局 Skill 源目录；全局使用时优先读取项目内版本，项目内不存在时再回退到全局版本。
- `page-forge` 是本地编排 Skill，不在 `skills-lock.json` 的四个外部 Skill 锁定项中。
- GSAP Skill 家族不在本仓库项目目录内；当前环境通过 `$CODEX_HOME/skills/gsap-*` 提供。
- `impeccable-uxui` 文档中提到的部分命令和独立 reference 文件当前没有对应实现，应直接引用 `SKILL.md` 章节。
- `ui-ux-pro-max/scripts/` 实际读取 `ui-ux-pro-max/data/`；`assets/data/` 是重复数据镜像，维护时要避免两份不一致。

---

## 8. 快速选择

```text
需求模糊
└─ 产品型界面：mindstudio-interface-designer-skill
└─ 营销型页面：taste-skill 或 page-forge

Landing / Portfolio
└─ taste + ui-ux-pro-max + impeccable

复杂营销页 + 动画
└─ page-forge + 对应 gsap-*

Dashboard / SaaS / Admin
└─ mindstudio + ui-ux-pro-max + impeccable

表单 / 向导 / Onboarding
└─ mindstudio + impeccable

只要配色 / 字体 / Token
└─ ui-ux-pro-max

只做专项审查
└─ impeccable-uxui

改版
└─ 先按页面类型选择 taste 或 mindstudio，再加 impeccable
```

## 默认语言

默认输出语言为简体中文（`zh-CN`）。用户未指定语言时，所有可见 UI 文案、交互状态、无障碍文本、图表标签和测试数据都使用中文；代码标识符、库名、Skill 名和用户明确要求保留的品牌名保持原样。用户明确指定其他语言时，以用户指定为准。详细约定见 `references/LOCALIZATION.md`。



