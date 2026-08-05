# UI/UX 输出语言约定

本项目的 UI/UX Skill 默认生成 **简体中文（`zh-CN`）**。

## 语言决策顺序

1. 用户明确指定语言、地区或目标市场时，以用户指定为准，例如“请用英文”、“面向日本用户”。
2. 用户没有指定时，默认使用 `zh-CN`，包括页面可见文案、交互反馈、表单提示、无障碍文本和测试数据。
3. 如果用户明确要求双语或多语言，先确定默认语言，再按页面范围提供对应的语言版本；不要把两种语言随机混在同一个界面里。

## 必须本地化的内容

- `title`、meta description、导航、标题、正文、按钮和链接文案
- placeholder、label、tooltip、`aria-label`、`alt`、键盘提示和状态说明
- loading、empty、error、success、toast、校验和确认反馈
- Demo / mock 数据中的字段名、状态、任务、时间描述和图表标签
- 页面根元素的 `lang` 属性；中文页面使用 `<html lang="zh-CN">`

## 不要翻译的内容

- CSS class、DOM id、JavaScript 变量、workflow variable、API 字段和代码标识符
- 库名、Skill 名、命令、文件路径、技术栈名称
- 用户提供且要求保留的品牌名、产品名、人名或专有名词

品牌名可以保留英文，但周围的产品文案仍应遵守当前语言。不要因为代码或数据中的英文标识符存在，就把可见 UI 文案留成英文。

## 交付前检查

- 在 `Skill Execution Record` 中记录最终语言，例如 `Language: zh-CN`。
- 发现用户没有要求英文却出现英文 UI 文案时，先翻译再交付；专有名词和代码标识符除外。
- 用户后续说“改成英文 / 改成日文”等，应只切换语言，不要无关地重做视觉方向。

## 自动检查

静态 HTML Demo 可使用以下命令检查 `lang` 属性和常见英文 UI 漏翻：

```powershell
python .agents/skills/ui-ux-skill-router/scripts/verify_locale.py `
  --locale zh-CN `
  --files demo/index.html demo-saas/index.html
```
