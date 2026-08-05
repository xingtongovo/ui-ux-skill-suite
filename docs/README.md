# UI/UX Skill 文档入口

这套 Skill 的自动入口是 `ui-ux-skill-router`。

## 推荐阅读顺序

1. [UI/UX Skill Router 使用指南](UI-UX-SKILL-GUIDE.md) —— 给人和其他智能体的快速使用文档。
2. [Agent 兼容性说明](AGENT-COMPATIBILITY.md) —— Codex、Claude Code 和其他 Agent 的安装与边界。
3. [Skill 组合与应用场景](../SKILL-ROUTING.md) —— 详细的路由矩阵、组合边界和输出合同。
4. [方法论与来源核查说明](../SKILLS-USAGE.md) —— 每个 Skill 的职责、方法和已知断链。
5. [路由器原始规则](../.agents/skills/ui-ux-skill-router/SKILL.md) —— 真正执行时应读取的本地 Skill 文件。
6. [本地化约定](../.agents/skills/ui-ux-skill-router/references/LOCALIZATION.md) —— 默认中文和多语言规则。

## 最短提示词

```text
请使用 ui-ux-skill-router，自动识别场景并组合合适的 Skill，
读取实际 Skill 文件和 UI Pro Max 数据，默认使用简体中文，
完成后测试主要交互并输出 Skill Execution Record。
```
