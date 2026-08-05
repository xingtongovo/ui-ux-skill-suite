# Agent Compatibility

这套 Skill 不绑定 Codex。它的核心格式是普通的 `SKILL.md` 目录，因此只要目标智能体支持读取本地 Skill / instruction bundle，就可以复用。

## 支持层级

| 环境 | 使用方式 | 备注 |
|---|---|---|
| Codex | 将 Skill 放入 `$CODEX_HOME/skills/`，或使用支持 `/skills` 的安装流程 | `/skills` 是 Codex 的便捷入口，不是本套件的必要依赖 |
| Claude Code | 将 Skill 放入项目 `.claude/skills/` 或用户级 `~/.claude/skills/` | 当前仓库的 `.claude/skills/` 仅是指向 `.agents/skills/` 的项目 Junction |
| 其他支持 `SKILL.md` 的 Agent | 将 Skill 目录放入该 Agent 的项目级或全局 Skill 根目录 | 具体目录由宿主 Agent 决定 |
| 仅支持提示词的 Agent | 直接读取对应 `SKILL.md` 并把内容作为工作规则 | 需要手动提供 source path 和工具权限 |

## 推荐的跨平台目录约定

仓库把 `.agents/skills/` 作为 canonical source：

```text
.agents/skills/<skill-name>/SKILL.md
```

不同宿主可以建立自己的适配入口：

```text
Claude Code project:  .claude/skills/<skill-name>/
Codex global:        $CODEX_HOME/skills/<skill-name>/
Claude global:       ~/.claude/skills/<skill-name>/
Other agent:         <host-configured-skill-root>/<skill-name>/
```

不要把某个宿主的 Junction、缓存目录或全局配置提交到仓库；只提交 `.agents/skills/` 源目录。

## 路由器的来源解析

`ui-ux-skill-router` 按以下原则查找：

1. 当前项目 `.agents/skills/`；
2. 当前项目 `.claude/skills/`；
3. 宿主 Agent 提供的全局 Skill 根目录；
4. 只有在真实源文件已读取后，才在 `Skill Execution Record` 中标记为 `read`。

路由器不会假设当前一定是 Codex，也不会把 `$CODEX_HOME` 当作唯一全局位置。

## MindStudio 兼容性边界

`mindstudio-interface-designer-skill` 中包含 MindStudio local tunnel、Bridge 和 User Input 约束。这些是运行环境能力，不是普通 Skill 文件本身可以提供的：

- 在 MindStudio 环境中，可以执行完整的 Bridge / workflow 变量流程；
- 在 Claude Code、Codex 或其他普通 Web 项目中，可以复用产品 UI、React、状态和可访问性规则；
- 如果没有 MindStudio Bridge，不得声称已经完成 MindStudio 运行时兼容，应记录为 `missing` 或 `fallback`。

## GSAP 兼容性边界

仓库里的 `gsap-*` 是动画知识和工作流 Skill，不是 GSAP npm 运行库。目标项目仍需自行提供运行时依赖，例如：

```bash
npm install gsap
```

或使用目标项目已经存在的 CDN / 包管理器配置。使用 `gsap-*` Skill 前仍要读取实际的 `SKILL.md`；使用 `gsap-plugins` 时还要检查插件许可。

## 平台适配建议

### Codex

可以使用 `/skills` 或 `skill-installer` 从 GitHub 安装。安装后验证：

```powershell
python <skill-root>/ui-ux-skill-router/scripts/verify_sources.py `
  --skill-root <skill-root> `
  --skills ui-ux-skill-router page-forge ui-ux-pro-max
```

### Claude Code

将 `.agents/skills/` 下需要的 Skill 复制到项目 `.claude/skills/` 或用户级 `~/.claude/skills/`。如果目标项目已经使用 `.agents/skills/` 作为源目录，也可以直接让 Claude Code 读取该目录。

### 其他 Agent

提供以下信息即可完成适配：

```text
Skill root: <宿主 Agent 的 Skill 根目录>
Primary Skill: ui-ux-skill-router
Supporting Skills: 根据场景选择
Required source files: 对应目录下的 SKILL.md
Required scripts/data: ui-ux-pro-max 的 CSV 和 scripts/
Final evidence: Skill Execution Record
```
