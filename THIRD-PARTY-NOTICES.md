# Third-Party Notices

本仓库同时包含项目自定义 Skill、上游 Skill 内容、数据文件和动画参考资料。根目录不对所有内容统一声明单一许可证；发布前请逐项核对来源和授权。

## 来源清单

| Skill / 内容 | 当前来源 | 发布注意 |
|---|---|---|
| `ui-ux-skill-router` | 本项目路由器 | 项目维护者需要为自己的修改声明许可证 |
| `page-forge` | 本项目营销页编排 Skill | 项目维护者需要确认发布权限 |
| `taste-skill` | 本项目使用的反模板 Skill | 当前本地 `SKILL.md` 未声明许可证，公开发布前应确认来源授权 |
| `mindstudio-interface-designer-skill` | 本项目使用的 MindStudio 界面 Skill | 当前本地 `SKILL.md` 未声明许可证，公开发布前应确认来源授权 |
| `ui-ux-pro-max` | 包含上游设计数据、参考资料和脚本 | `references/upstream-README.md` 声明上游项目使用 MIT；发布时保留上游归属和原始说明 |
| `impeccable-uxui` | 来源文件保留 `https://github.com/pbakaus/impeccable` 主页信息 | 当前本地文件未声明许可证，公开发布前应核对上游许可证并保留归属 |
| `gsap-*` | 用户级 Claude Skill 已同步到本项目 | 各 GSAP Skill 的 `SKILL.md` 声明 MIT；仍应保留 Skill 名称、归属和 GSAP 相关许可说明 |

## 发布前检查

- 不要提交 API Key、Personal Access Token、Cookie、私有 URL 或本机配置。
- 不要提交 `.claude/` Junction；只提交 `.agents/skills/` 源文件。
- 如果不确定某个第三方 Skill 是否允许再发布，先把 GitHub 仓库设为 Private，并向原作者确认。
- 不要用一个新的根目录许可证覆盖第三方 Skill 原有许可证。
- 如果只想发布自己的编排层，可以只发布 `ui-ux-skill-router`、`page-forge`、文档和安装说明，把其他 Skill 列为外部依赖。
