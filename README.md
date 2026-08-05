# UI/UX Skill Suite

一套面向 Codex、Claude Code 以及其他支持 `SKILL.md` 的 AI coding agent 的 UI/UX Skill 套件。

它可以自动识别前端任务场景，组合页面设计、设计 Token、UX 审查和 GSAP 动画 Skill，并要求记录真实读取过的来源和执行证据。

## 包含内容

### UI/UX 主套件

- `ui-ux-skill-router`：场景识别、Skill 路由和执行证据
- `page-forge`：营销页完整流程编排
- `taste-skill`：反模板 Landing、Portfolio 和营销页改版
- `mindstudio-interface-designer-skill`：Dashboard、SaaS、Admin、表单和产品界面
- `ui-ux-pro-max`：设计 Token、配色、字体、页面模式和数据检索
- `impeccable-uxui`：排版、色彩、空间、动效、交互、响应式和 UX 文案审查

### GSAP 动画套件

- `gsap-core`
- `gsap-timeline`
- `gsap-scrolltrigger`
- `gsap-react`
- `gsap-frameworks`
- `gsap-plugins`
- `gsap-performance`
- `gsap-utils`

## 目录结构

```text
.agents/skills/
├─ ui-ux-skill-router/
├─ page-forge/
├─ taste-skill/
├─ mindstudio-interface-designer-skill/
├─ ui-ux-pro-max/
├─ impeccable-uxui/
└─ gsap-*/
```

`.agents/skills/` 是仓库的 canonical source。当前项目中的 `.claude/skills/` 是开发环境 Junction，不应提交到 Git。

## 最短使用方式

在任意支持本地 Skill 的 Agent 中，直接描述需求：

```text
请使用 ui-ux-skill-router，自动识别这个需求属于营销页还是产品界面，
选择 Primary Skill 和 Supporting Skills，读取实际 Skill 文件和 UI Pro Max 数据，
默认使用简体中文生成，完成后测试主要交互，并输出 Skill Execution Record。
```

## 推荐路由

| 场景 | Primary Skill | Supporting Skills |
|---|---|---|
| 复杂营销页 | `page-forge` | 对应 `gsap-*`（需要且可用时） |
| 简单 Landing / Portfolio | `taste-skill` | `ui-ux-pro-max` + `impeccable-uxui` |
| SaaS / Dashboard / Admin | `mindstudio-interface-designer-skill` | `ui-ux-pro-max` + `impeccable-uxui` |
| 表单 / Onboarding / Wizard | `mindstudio-interface-designer-skill` | `impeccable-uxui`；缺 Token 时加 `ui-ux-pro-max` |
| Token / 配色 / 字体 | `ui-ux-pro-max` | 必要时用 `impeccable-uxui` 复核 |
| 动画专项 | 保留页面 Primary Skill | 对应 `gsap-*` |

## 安装方式

### Codex

如果宿主支持 `/skills`，可以从 GitHub 安装。提供以下仓库路径：

```text
xingtongovo/ui-ux-skill-suite
```

也可以使用 Codex 的安装脚本。下面的命令只属于 Codex 适配方式，不是本套件的运行时依赖：

```powershell
python $CODEX_HOME\skills\.system\skill-installer\scripts\install-skill-from-github.py `
  --repo xingtongovo/ui-ux-skill-suite `
  --path .agents/skills/ui-ux-skill-router `
         .agents/skills/page-forge `
         .agents/skills/taste-skill `
         .agents/skills/mindstudio-interface-designer-skill `
         .agents/skills/ui-ux-pro-max `
         .agents/skills/impeccable-uxui `
         .agents/skills/gsap-core `
         .agents/skills/gsap-frameworks `
         .agents/skills/gsap-performance `
         .agents/skills/gsap-plugins `
         .agents/skills/gsap-react `
         .agents/skills/gsap-scrolltrigger `
         .agents/skills/gsap-timeline `
         .agents/skills/gsap-utils
```

### Claude Code

将需要的 Skill 目录复制到项目级或用户级 Skill 目录：

```text
项目级：.claude/skills/<skill-name>/
用户级：~/.claude/skills/<skill-name>/
```

也可以直接保留 `.agents/skills/`，并在 Claude Code 的项目规则中指定该目录为 Skill source root。

### 其他 Agent

把 `.agents/skills/` 下的 Skill 目录复制到宿主 Agent 的 Skill 根目录，或者让 Agent 在任务开始前读取对应的 `SKILL.md`。

宿主 Agent 只需要能够访问：

```text
<skill-root>/<skill-name>/SKILL.md
```

不同平台的全局目录可能不同，不应把 `$CODEX_HOME` 或 `~/.claude` 当作唯一路径。

## GSAP 运行时说明

`gsap-*` Skill 是动画知识和工作流说明，不是 GSAP npm 运行库。目标前端项目仍然需要提供 GSAP 运行时，例如：

```bash
npm install gsap
```

没有运行时依赖时，可以读取 GSAP Skill 进行设计和代码建议，但不能声称页面已经执行了 GSAP 动画。

## 本地验证

在仓库根目录执行：

```powershell
python .agents/skills/ui-ux-skill-router/scripts/verify_sources.py `
  --skill-root .agents/skills `
  --skills ui-ux-skill-router page-forge taste-skill `
           mindstudio-interface-designer-skill ui-ux-pro-max impeccable-uxui `
           gsap-core gsap-frameworks gsap-performance gsap-plugins `
           gsap-react gsap-scrolltrigger gsap-timeline gsap-utils

python .agents/skills/ui-ux-skill-router/scripts/verify_locale.py `
  --locale zh-CN `
  --files demo/index.html demo-saas/index.html

node --check demo/script.js
node --check demo-saas/script.js
```

## 文档

- [Agent 兼容性说明](docs/AGENT-COMPATIBILITY.md)
- [UI/UX Skill 使用指南](docs/UI-UX-SKILL-GUIDE.md)
- [Skill 组合与应用场景](SKILL-ROUTING.md)
- [Skill 方法与来源核查](SKILLS-USAGE.md)
- [第三方来源声明](THIRD-PARTY-NOTICES.md)

## 真实性约束

本套件把 Skill 当作本地说明文件和资源，而不是可导入的代码函数。Agent 使用 Skill 前必须读取真实的 `SKILL.md`；使用 `ui-ux-pro-max` 时必须读取对应数据或运行脚本；缺失依赖必须标记为 `missing` 或 `fallback`，不能凭模型记忆伪造执行记录。
