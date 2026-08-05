# page-forge 整合参考

SKILL.md 是流程控制器,只写"做什么、什么顺序"。这份文件是**内容底账和冲突裁决**:它收录 page-forge 需要的上游规则快照,并补充 page-forge 正文遗漏的条目。

它的作用是减少猜测并提供 fallback,但**不等于实时调用上游 Skill**。执行时应优先读取当前 `.agents/skills/*/SKILL.md`；只有需要冲突裁决、上游 reference 缺失或源文件不可用时,才使用本文件,并在 Skill Execution Record 中标记 `fallback snapshot`。

---

## 0. 依赖地图

| 上游 skill | 行数 | page-forge 引用次数 | 实际用到的部分 |
|---|---|---|---|
| `taste-skill` | 1206 | 10 | 三旋钮、AI Tells、Pre-Flight、GSAP 骨架 |
| `impeccable-uxui` | 1072 | 14 | 7 张 Reference 分册(排版/色彩/空间/动效/交互/响应/文案) |
| `ui-ux-pro-max` | 43 | 9 | **正文几乎为空**,价值全在 24 张 CSV + 3 个脚本 |
| `mindstudio-interface-designer-skill` | 987 | 3 | 仅 Phase 1 访谈法、Phase 3 令牌、Phase 12 清单 |

`impeccable-uxui` 的 7 个 Reference 起始行号(**已实测核对,全部准确**):

```
152  typography          427  spatial-design      836  responsive-design
290  color-and-contrast  532  motion-design       955  ux-writing
636  interaction-design
```

`ui-ux-pro-max/SKILL.md` 只有 43 行且内容单薄(Triage / Deliverables / Assets / Script)。**不要指望从它正文获得设计规则**,它的实体是数据表。

---

## 1. 数据表全清单(24 张,page-forge 正文只提了 7 张)

路径:`.agents/skills/ui-ux-pro-max/data/`。脚本默认读取 `data/`；`assets/data/` 是重复镜像，只有在核对一致性时才读取。

### 1.A 根目录 11 张

| 表 | 行 | 关键列 | page-forge 是否收录 |
|---|---|---|---|
| `colors` | 96 | Palette / Primary / Background / CTA | ✅ |
| `typography` | 57 | Style / Heading Font / Body Font / Pairing | ✅ |
| `styles` | 67 | Style / Best For / **Do Not Use For** | ✅ |
| `landing` | 30 | Pattern / Sections / Conversion Notes | ✅ |
| `web-interface` | 30 | Issue / Do / Don't / **Severity** | ✅ |
| `ux-guidelines` | 99 | Principle / 实现数值 / Anti-Patterns / **Priority** | ✅ |
| `ui-reasoning` | 100 | UI_Category / Decision_Rule / **Priority** | ✅ |
| `products` | 96 | Product Type / **Primary Style** / **Landing Page Pattern** | ❌ **应收录** |
| `icons` | 100 | Category / Icon Name / Library / **Import Code** | ❌ |
| `charts` | 25 | Data Type / Best Chart Type / Color Guidance | ❌ |
| `react-performance` | 44 | Category / Issue / Platform | ❌ (单文件 HTML 不适用) |

**`products.csv` 是最该补的一张。** 它把产品类型直接映射到风格 + 落地页版式,正是 Phase 2 要做的判断。实测样本:

```
行72  Magazine/Blog      -> Swiss Modernism 2.0 + Motion-Driven | Storytelling-Driven
行76  Event Management   -> Vibrant & Block-based + Motion-Driven | Hero-Centric + Feature-Rich
行83  Museum/Gallery     -> Minimalism + Motion-Driven | Storytelling-Driven + Feature-Rich
行 6  Service Landing    -> Hero-Centric + Trust & Authority | Hero-Centric Design
行15  Government/Public  -> Accessible & Ethical + Minimalism | Minimal & Direct
```

注意:表里**没有"书店/独立零售/文化活动"条目**。遇到未覆盖的业态,取最近邻并**说明是近邻推断**,不要假装表里有。

### 1.B `stacks/` 子目录 13 张(page-forge 完全没提)

```
astro  flutter  html-tailwind  jetpack-compose  nextjs  nuxt-ui  nuxtjs
react-native  react  shadcn  svelte  swiftui  vue
```

**`stacks/html-tailwind.csv` 直接对应 page-forge 的单文件 HTML 产物**,应在 Phase 2 一并读。其余按目标栈选,单文件 HTML 场景下 `react*` / `nextjs` / `flutter` / `swiftui` 等不适用。

### 1.C 脚本 3 个

```
scripts/design_system.py   1071 行  令牌生成器,--help 看用法
scripts/core.py             253 行
scripts/search.py           111 行
```

`ui-ux-pro-max/SKILL.md` 写的是 `python3`。**Windows 上 `python3` 是空壳(exit 49),用 `python`。**

### 1.D Severity / Priority 三张表标签不统一(已修入 SKILL.md Phase 2)

| 表 | 实际标签 | 必读档 | 数量 |
|---|---|---|---|
| `web-interface` | Critical / High / Medium / Low | Critical | 5 |
| `ux-guidelines` | High / Medium / Low,**无 Critical** | High | 32 |
| `ui-reasoning` | **大写** HIGH / MEDIUM | HIGH | 87(按 UI_Category 过滤) |

照字面只筛 `Severity=='Critical'` 会静默漏掉后两张表。

---

## 2. 上游硬冲突与裁决

四份 skill 互相矛盾的地方。**不裁决就会在执行时随机挑一边。**

### 2.1 衬线字体 —— 最严重的冲突

| 来源 | 立场 |
|---|---|
| `taste-skill` §4.1 | 衬线**极不推荐作默认**。"创意 brief = 衬线"是**生产测试中最常命中的 AI tell**。`Fraunces` 和 `Instrument Serif` **点名禁用** |
| `impeccable` typography(行194) | 编辑/高端感**推荐** Fraunces、Newsreader、Lora |
| `mindstudio` Phase 3 + 速查卡 | Luxury Editorial 用 Playfair / Cormorant;Refined Minimal 用 **Fraunces** |

**裁决:taste-skill 优先。** 它的禁令有生产测试依据,另两家只是列了字体表。

具体执行:
- 默认走**无衬线 display**:Geist Display、ABC Diatype、Söhne Breit、Cabinet Grotesk Display、Migra Sans、GT Walsheim、PP Neue Montreal
- 衬线仅在**两个条件之一**成立时可用:(a) brand brief 点名了某个衬线;(b) 业态真属编辑/出版/奢品/手稿/传承/复古,**且能说清这个衬线为什么配这个品牌**
- 即使成立,**Fraunces 和 Instrument Serif 仍然禁用**
- 可轮换池(不要连续两个项目用同一个):PP Editorial New、GT Sectra Display、Reckless Neue、Tiempos Headline、Recoleta、**Cormorant Garamond**、Playfair Display、EB Garamond、IvyPresto、Canela、Domaine Display、Saol Display
- **标题内强调用同族的斜体或粗体**。在无衬线标题里塞一个衬线词(或反之)是业余做法

三家一致同意的一条:**Inter 不作默认**(taste-skill §4.1 / impeccable 行188 / mindstudio Phase 12)。override 路径:用户明确要中性 / Linear 风,或公共部门与无障碍优先站点。

### 2.2 间距基数 4pt vs 8pt

- `impeccable` spatial(行433):**用 4pt**,8pt 太粗,经常需要 12px
- `mindstudio` Phase 3:**用 8 点网格**

**裁决:4pt。** 4pt 刻度 `4 8 12 16 24 32 48 64 96` 已含 8pt 全部值,采 4pt 不违反 8pt 约束,反之则不成立。

### 2.3 阴影强度

- `impeccable` spatial(行524):**阴影要微妙,能明显看见就是太重了**
- `mindstudio` Phase 5:分层阴影,给了 `0 8px 32px rgba(0,0,0,.12)` 这类具体值
- `taste-skill` §4.4:阴影要**染背景色相**,浅底禁纯黑投影

**裁决:三条可并存。** 用 mindstudio 的分层结构,把不透明度压到 impeccable 的"微妙"档,颜色按 taste-skill 染色相。**浅底页面上纯黑阴影是违规**。

### 2.4 背景是否必须有纹理

- `mindstudio` Phase 5:**永远不要用纯色平背景**,要渐变网格 / 噪点 / 颗粒
- `impeccable` + `taste-skill`:禁 AI 紫蓝渐变、禁霓虹外发光、禁滥用玻璃态

**裁决:不冲突,但 mindstudio 给的示例代码本身违规** —— 它那段 `radial-gradient(hsl(220 80% 60%/.3))` + `hsl(280 70% 50%/.2)` 正是被另两家点名禁掉的紫蓝渐变。要纹理就用:纸纹、印刷网点、极低不透明度颗粒、单色相微渐变。**颗粒/噪点滤镜只能挂在 `position:fixed` + `pointer-events:none` 的伪元素上**,挂到滚动容器会持续触发 GPU 重绘(taste-skill §6.E)。

### 2.5 暗色模式:强制双模 vs 单一主题锁

- `taste-skill` §6.C:消费向页面**必须双模设计**,不得只交light或只交dark
- `taste-skill` §4.11:全页**单一主题锁定**,区块不得翻转
- `taste-skill` §8:默认双模,**但印刷感编辑向可以单模**

**裁决:两条不矛盾。** §6.C 管的是"两种模式都要能用",§4.11 管的是"同一次浏览里不许跳变"。做法:页面级选定 light / dark / auto 之一并锁死,同时把另一模式的 token 准备好。走单模需要**显式声明豁免理由**(印刷感编辑向是 §8 明列的合法豁免)。

### 2.6 卡片

- `impeccable`(行80-82):不要什么都包卡片、不要卡片套卡片、不要等尺寸卡片阵列
- `taste-skill` §4.4:只在层级真需要抬升时用卡片,否则用 `border-t` / `divide-y` / 负空间;`VISUAL_DENSITY > 7` 时**禁用**通用卡片容器
- `mindstudio`:Bento Grid 是推荐版式之一

**裁决:先问"不用卡片能不能表达清楚"。** 用了就守 taste-skill §4.7:Bento 格子数**必须等于内容数**(3 项 3 格,不许空格),且**至少 2-3 格要有真实视觉变化**(真图 / 品牌渐变 / 纹理 / 染色底),不能全是白底文字卡。

### 2.7 流体字号 —— impeccable 自身矛盾

- 行53:用 clamp 做模块化流体字号
- 行246:正文**应固定 rem**,主流设计系统(Material / Polaris / Primer / Carbon)产品 UI **都不用**流体字号

**裁决:显示级与标题用 `clamp()`,正文固定 `rem`。** 行246 更具体,且给了理由。

### 2.8 动效库

- `taste-skill` §3.A / §10:默认 **Motion (`motion/react`)**;GSAP + ScrollTrigger 只用于整页 scrolltelling 与滚动劫持;**严禁在同一组件树里混用 GSAP / Three.js / Motion**,它们抢同一批帧
- page-forge 产物是**单文件 HTML,无 React**

**裁决:单文件 HTML 场景下 Motion 的 hooks 不可用,GSAP + ScrollTrigger 是正确选择。** "不混用"仍然要守 —— 一页只用一个库。

### 2.9 字体加载

- `taste-skill` §3.A:**生产环境禁止用 `<link>` 引 Google Fonts**,要 `next/font` 或自托管 `@font-face` + `font-display:swap`
- `impeccable` typography(行209-236):给了 `@font-face` + `size-adjust` / `ascent-override` 的度量匹配方案,防 CLS

**裁决:两家一致,`<link>` 是偏离。** 单文件 demo 无本地字体资源时,加 `preconnect` + `display=swap` 可以降低阻塞,但**必须在交付说明里如实声明这是偏离**,不要蒙。

### 2.10 透明度

- `impeccable` color(行417):**大量用 alpha 是调色板不完整的征兆**,会导致对比度不可预测。例外:焦点环与交互态
- `mindstudio` Phase 5:玻璃态大量用 `rgba` 与 `border-white/10`

**裁决:impeccable 优先。** 为每个语境定义显式的叠加色,而不是靠 alpha 堆。mindstudio 自己也在 Phase 9 承认了后果:浅色模式下 `bg-white/10` 是**不可见的**,必须 `≥ 0.6`。

---

## 3. page-forge 正文遗漏的上游硬规则

这些在上游是 **mandatory / 硬禁**,但 page-forge 正文没有收录。**这是"靠猜"风险最大的一段。**

### 3.1 排版

- **斜体降部间隙(硬性)**:display 里用斜体且词含 `y g j p q` 时,`leading-none` / `leading-[1]` 会切掉降部。最低 `leading-[1.1]`,外层加 `pb-1` / `mb-1` 余量。交付前逐个斜体词检查
- 正文用 `rem` 不用 `px`(尊重浏览器设置),移动端正文**最低 16px**
- 禁 `user-scalable=no`。200% 缩放下版式坏掉就修版式
- 字体族**上限 2-3 个**
- 浅底深字与深底浅字的行高不同:**深底上的浅字要 +0.05~0.1 行高**(感知字重更轻)
- 字号档位要**少而对比大**。14/15/16/18 四档挤在一起 = 层级糊掉。5 档够用:xs .75 / sm .875 / base 1 / lg 1.25-1.5 / xl+ 2-4rem
- 数字对齐用 `font-variant-numeric: tabular-nums`

### 3.2 高端消费品调色板禁令(taste-skill §4.2,点名 hex)

premium-consumer 类 brief(炊具/健康/手作/奢品/传承工艺/DTC 家居)**禁止默认**米色+黄铜+赭石+浓咖啡这一族:

```
背景禁用  #f5f1ea #f7f5f1 #fbf8f1 #efeae0 #ece6db #faf7f1 #e8dfcb
强调禁用  #b08947 #b6553a #9a2436 #9c6e2a #bc7c3a #7d5621
文字禁用  #1a1714 #1a1814 #1b1814
```

七个替代族(轮换,不要连续两次用同一族):冷奢银灰+铬+烟 / 森林深绿+骨白+琥珀 / 真黑+暖棕褐 / 钴蓝+米 / 陶土+石板灰 / 橄榄+砖红+纸 / **纯单色+单一饱和点**。

### 3.3 Hero 硬约束(taste-skill §4.7)

- **必须一屏装下**。标题 ≤ 2 行,副文案 ≤ **20 词** 且 ≤ 3-4 行,CTA 无需滚动可见
- 字号与图片尺寸**一起规划**。标题超 6 词就别从 `text-7xl` 起。常规区间 `text-4xl md:text-5xl lg:text-6xl`;`text-6xl md:text-7xl` 只给 3-5 词标题。**4 行标题永远是字号错误,不是文案太长**
- **顶部内边距上限 `pt-24`**(≈6rem)。再多就是内容浮在视口中间,读起来像布局 bug
- **文本元素最多 4 个**:眉标或品牌条(**二选一或都不要**)、标题、副文案、CTA(1 主 + 最多 1 次)
- Hero 内**禁止**:CTA 下的小标语、信任微条("已被 X 团队使用")、定价预告、功能清单、头像社会证明行。全部移到 hero 下方独立区块
- "Trusted by" logo 墙在 **hero 下方**,不在 hero 里

### 3.4 版式节奏(taste-skill §4.7)

- **眉标配额:每 3 个区块最多 1 个**,hero 算 1 个。9 区块最多 3 个。A 区块有眉标,后两个区块不能有。机械检查:数 `uppercase tracking` 类小标签,`count ≤ ceil(sectionCount/3)`
- **分栏标题禁用**:"左大标题 + 右小解释段"(左 7/8 栏 + 右 4/5 栏塞小段正文)禁作默认。改竖排堆叠,正文 `max-width:65ch`。只有右栏承载真实视觉或交互元素时才可用
- **Z 字形上限 2 个**。连续第 3 个"图左文右 / 文左图右"分栏 = Pre-Flight Fail。用全宽区块 / 竖排堆叠 / Bento / 跑马灯打断
- 8 区块至少 **4 种**不同版式族。同一族全页最多出现 1 次
- 导航**桌面端必须单行**,高度 ≤ 80px(默认 64-72px)
- 移动端塌陷**逐区块显式声明**,不许假设"Tailwind 会处理"
- 跑马灯**全页最多 1 个**

### 3.5 图像策略(taste-skill §4.8)

优先级顺序,**不许跳级**:

1. **有生图工具就必须用**(`generate_image` / MCP 图像工具 / IDE 集成 / OpenAI 图像工具)。按区块需要的宽高比生成。**不许因为手写 CSS 更快就跳过这步**
2. 真实网图:`https://picsum.photos/seed/{描述性-seed}/{w}/{h}`,seed 要描述区块内容
3. 兜底:留 `<!-- TODO: hero 产品图 1600x1200 -->` 占位槽,并在回复末尾列出需要真图的位置

**即使极简站也要 2-3 张真图。纯文字页不是极简,是没做完。** 禁 div 假截图、禁手绘装饰 SVG、禁 hero 只有文字+渐变球。

logo 墙:用 Simple Icons(`https://cdn.simpleicons.org/{slug}/{color}`)或 devicon;虚构品牌就画简单字母组合 SVG;**只放 logo,不许在下面标行业类别**。

### 3.6 文案自审(taste-skill §4.9,交付前强制)

逐条重读**每一个可见字符串**(标题/副标题/眉标/按钮/正文/图注/alt/页脚/错误信息),标记并重写:

- 语法坏掉的("free on its past" 这类)
- 指代不明的("我们打算保持这样",前面没有铺垫)
- 像 AI 幻觉的(可爱但不通的文字游戏、跟不上的强行比喻)
- 装深刻的(被动式自谦、假匠人标签、故作诗意的微元叙述)

不确定就换成平实的功能句。**AI 生成的可爱文案比无聊文案更糟。**

假精确数字(`92%` `4.1×` `48k` `5.8mm`)要么有真实来源,要么显式标 mock,否则禁用。**一页保持一个文案语调**。

### 3.7 长列表与规格表(taste-skill §4.9)

超过 5 项**禁止**用默认 `<ul>` + `divide-y`。替代:2 栏分组 / 图卡阵列 / 标签页或手风琴 / 横向滚动药丸 / 轮播 / 跑马灯。

**规格表专项**:每行都带 `border-b` 的 10 行规格表是最差默认(也是 taste-skill §9.F 明列的禁项)。替代:2 栏卡片(规格名 + 大号数值 + 一行"为什么重要") / 横向药丸 / 3 簇分组各 1 条淡分隔 / 3-4 个主规格大砖 + 其余折叠。

### 3.8 引文(taste-skill §4.10)

正文**最多 3 行**(不是 6)。署名 = 姓名 + 身份 +(可选)机构,**禁止只有名字**("- Sarah" 不合格)。引号用真排印引号或干脆不用,**禁 ASCII 直引号**。引文内禁 em-dash。

### 3.9 生产测试禁项(taste-skill §9.F,page-forge 只收了约一半)

**Hero 与顶部**
- 禁版本标签眉标:`V0.6` `v2.0` `BETA` `INVITE-ONLY PREVIEW` `EARLY ACCESS` `ALPHA`(除非 brief 就是发布/预览)
- 禁 "品牌 · No. 01" 式微元副眉标

**编号与微标签**
- 禁区块编号眉标:`00 / INDEX` `001 · Capabilities` `06 · how it works`
- 禁图片/Bento 上的 `01 / 4` 式分页标
- 禁 `Scroll · 001 Capabilities` 式滚动提示
- 禁 "Index of Work, 2018 - 2026" 式区间标签作眉标

**分隔符**
- **中点 `·` 每行最多 1 个**。不许当默认分隔符("foo · bar · baz · qux")。要分隔就用换行、发丝线、分栏
- **装饰性彩色状态点默认零个**。只有传达真实语义状态(服务器状态、真实档期标志)时可用,且每区块限 1 个

**排版花招**
- 禁 `<br>` 断行 + 斜体化标题作"设计动作"("for thirty\<br\>*years.*")
- 禁竖排旋转文字(90° 旋转的 "INDEX OF WORK"),除非 brief 明确是 agency/Awwwards/实验向**且**服务真实构图
- 禁纯装饰的十字线 / 发丝网格线。只有组织真实内容时可用

**假产品预览**
- 禁 div 拼的假产品 UI(假任务列表、假终端、假仪表盘)—— **这是 #1 AI 设计 tell**
- 禁假版本页脚(`v0.6.2-rc.1` `last sync 4s ago · main`)

**营销文案 tell**
- 禁 "Quietly in use at" / "Quietly trusted by"
- 禁 "From the field" / "Field notes" / "Currently on the bench" / "On our desks" 式诗化标签
- 禁天气/地点/时间条(`LIS 14:23 · 18°C`、hero 里的 "Lisbon, working with founders"),除非 brief 真是跨时区工作室 / 旅行品牌 / 实体场地。页脚一行联系地址可以,氛围式地点条不行
- 禁眉标下的微元句("这些都是我们今天就发布的功能,不是路线图承诺。列表会刻意保持简短。")
- 禁通用步骤标签:`Stage 1/2/3` `Step 1/2/3` `Phase 01/02/03` `Pass One/Two/Three`。**步骤内容本身就是标签**,用动词("安装""配置""发布")

**标签与版本戳**
- 禁图片上叠加的 pill / 标签(`Brand · 02` `PLATE · BRAND`)。要么让图片自己说话,要么图注放在图**下方外部**
- 禁装饰性摄影署名(`Field study no. 12 · Ines Caetano` `Frame XII · 35mm`)。只有真实摄影师为真实照片署名(且有授权)时才可以
- 禁营销页版本页脚(`v1.4.2` `Build 0048`)
- 禁 "Reservation 412 of 800" 式库存计数器,除非是有真实数据的限量等候名单

**装饰文字条**
- 禁 hero 底部装饰文字条:`BRAND. MOTION. SPATIAL.` `TYPE / FORM / MOTION` `ESTD. 2018 · LISBON`。只有承载真实可导航链接或真实状态信息时可用
- 禁区块标题右上角浮动小段落(左边巨型标题 + 右上角无对齐关系的小解释段)

**列表与评分**
- 禁长列表/规格表每行都有 `border-t` + `border-b`。二选一且用得稀疏
- 禁带填充轨道的评分/进度条作对比可视化。要显示 "X of Y" 就用数字 + 小图标,或**无背景轨道**的细内联条

**滚动提示**
- **禁一切滚动提示**:`Scroll` `↓ scroll` `Scroll to explore` `Scroll to walk through it`、动画鼠标滚轮图标。用户还没滚动时正在看 hero,他们知道什么是滚动

> ⚠️ 与 impeccable "Gesture Discoverability" 的张力:横向滚动劫持这类非显性手势确实需要暗示。**解法是结构性暗示,不是文字标签** —— impeccable 原文推荐的第一条就是 "Partially reveal: show peeking from edge"。让内容在视口边缘露出一截,用户自然知道还有东西。**不要写"向下滚动"四个字。**

### 3.10 交互八态(impeccable interaction 行640)

每个可交互元素都要设计:**default / hover / focus / active / disabled / loading / error / success**。

最常见的漏项:**设计了 hover 却没设计 focus**。键盘用户永远看不到 hover 态。

焦点环规范:
- 禁 `outline:none` 而不给替代 —— 这是无障碍违规
- 用 `:focus-visible`(只给键盘用户显示)
- 对比度 **≥ 3:1** vs 相邻色,粗 2-3px,**在元素外侧偏移**而非内嵌
- 全站一致

### 3.11 色彩(impeccable color 行294)

- **用 OKLCH,不用 HSL**。HSL 感知不均匀(黄色 50% 亮度看着亮,蓝色 50% 看着暗)
- **趋近黑白时降饱和度**。85% 亮度的浅蓝需要 chroma ≈ 0.08,不是基础色的 0.15
- **中性色要染品牌色相**。chroma 0.01 就够,可感知但不明显。纯灰是死的
- **禁纯灰纯黑**。自然界没有,真实阴影总带色偏。chroma 0.005-0.01 足够
- **彩色底上禁用灰字**。灰在彩底上又脏又死,用背景色的深一档
- 60-30-10 说的是**视觉重量**不是像素数。强调色**因为稀少才有力量**
- 危险组合:浅灰字配白底(#1 无障碍失败)、红配绿(8% 男性无法区分)、蓝字配红底(视觉震动)、黄字配白、图片上的细浅字
- **占位符文字也要 4.5:1**

WCAG 档位:

| 内容 | AA | AAA |
|---|---|---|
| 正文 | 4.5:1 | 7:1 |
| 大字(18px+ 或 14px 粗) | 3:1 | 4.5:1 |
| UI 组件 / 图标 | 3:1 | 4.5:1 |

### 3.12 动效(impeccable motion 行536)

**100/300/500 时长规范:**

| 时长 | 用途 |
|---|---|
| 100-150ms | 即时反馈(按压、开关、变色) |
| 200-300ms | 状态变化(菜单展开、tooltip、hover) |
| 300-500ms | 布局变化(手风琴、模态、抽屉) |
| 500-800ms | 入场动画(页面载入、hero 揭示) |

- **退场 = 入场的 ~75%**
- **禁 `ease`**,它是个很少最优的折中。入场 `cubic-bezier(0.16,1,0.3,1)`,出场 `cubic-bezier(0.7,0,0.84,0)`,来回切换 `cubic-bezier(0.65,0,0.35,1)`
- 微交互用指数曲线:quart `cubic-bezier(.25,1,.5,1)` / quint `(.22,1,.36,1)` / expo `(.16,1,.3,1)`
- **禁弹跳与弹性曲线**。2015 年流行,现在显得俗气。真实物体停下来是平滑减速,不是弹跳
- **只动 `transform` 和 `opacity`**。高度变化用 `grid-template-rows: 0fr → 1fr`
- **stagger 总时长要封顶**。10 项 × 50ms = 500ms 已是上限
- `will-change` **不要预置**,只在动画即将发生时加
- **80ms 阈值**:大脑缓冲感知约 80ms,低于这个数感觉是"瞬间"。这是微交互的目标
- reduced-motion 下**保留功能性动画**(进度条、加载指示、焦点指示),只去掉空间位移

### 3.13 响应式(impeccable responsive 行848)

- **检测输入方式,不只是屏幕宽度**。笔记本可能有触屏,平板可能接键盘:
  ```css
  @media (pointer: coarse) { .btn { padding: 12px 20px } }  /* 触摸 */
  @media (hover: hover)    { .card:hover { … } }            /* 支持悬停 */
  ```
- **不许依赖 hover 承载功能**。触摸用户无法悬停
- 安全区:`env(safe-area-inset-*)`,配 `viewport-fit=cover`
- **容器查询管组件,视口查询管页面**
- 响应式图片:`srcset` + `sizes`(分辨率)/ `<picture>`(裁切构图不同时)
- 移动端**适配而非阉割**,不许隐藏关键功能
- 三个断点通常够:640 / 768 / 1024

### 3.14 UX 文案(impeccable ux-writing 行959)

- 按钮用**动词 + 对象**:`保存更改` 不是 `确定`;`创建账户` 不是 `提交`;`删除消息` 不是 `是`;`继续编辑` 不是 `取消`
- 破坏性操作**说明破坏什么**:`删除 5 项` 不是 `删除所选`
- 错误信息回答三问:发生了什么 / 为什么 / 怎么修。`邮箱地址无效,请包含 @ 符号` 不是 `输入无效`
- **不许责怪用户**:`请按 MM/DD/YYYY 格式输入日期` 不是 `你输入了无效日期`
- **撤销优于确认**。确认框大多是设计失败,用户会无脑点过。只在真不可逆(销户)、高成本、批量操作时确认
- 空状态是引导时机:承认 + 说明填充价值 + 明确动作
- **链接文字要能独立成立**:`查看定价方案` 不是 `点击这里`
- **alt 描述信息而非图像**:`Q4 营收增长 40%` 不是 `图表`。装饰图 `alt=""`
- **术语一致**。删除/移除/丢弃 → 只用一个。变化制造混乱
- 加载文案要具体:`正在保存草稿…` 不是 `加载中…`
- 中文相对英文缩短约 30%(但字宽相同);德语 +30%,法语 +20%,芬兰语 +30-40%

### 3.15 z-index 语义分级(mindstudio Phase 3 + impeccable interaction 行793)

```
dropdown 100 → sticky 200 → modal-backdrop 300 → modal 400 → toast 500 → tooltip 600
```

**禁任意 `z-50` / `z-9999`**。z-index 只用于系统性层级语境。

### 3.16 下拉/浮层裁切(impeccable interaction 行724)

`position:absolute` 放在 `overflow:hidden|auto` 容器里会被裁切 —— **这是生成代码里最常见的下拉 bug**。三个解法:`popover` 属性(进 top layer,不受 z-index 与 overflow 影响)/ portal / `position:fixed` + JS 定位。

---

## 4. 合并后的 Pre-Flight(去重版)

`taste-skill` §14 有 63 项,`mindstudio` Phase 12 有 45 项,重叠约一半。以下按**可否机械验证**重排。

### 4.A 机械可验(能用命令跑出真假)

**实测状态**(SKILL.md Phase 4 的元规则要求标注,不许写未验证的命令):

| | 正向跑通 | 反向注入 |
|---|---|---|
| 全部 10 条 | ✅ 对 `longtang-books.html` 跑过,输出与已知事实相符 | |
| 检查 5(class 定义) | ✅ | ✅ 注入一个未定义类名,被抓到 |
| 检查 8(scroll 监听) | ✅ | ✅ 注入 `addEventListener('scroll',…)`,返回 `FAIL: 1 hits` |
| 其余 8 条 | ✅ | ⬜ **只做了正向,未做反向注入** |

没做反向注入的那 8 条,**不能排除"空过"的可能**。据它们下结论前,自己补一次注入测试。

```bash
# 1. em-dash 零容忍。中文页面必须用 Python 按字符判定,grep '[—–]' 会整体失效
PYTHONIOENCODING=utf-8 python -c "
import re,io
s=io.open('page.html',encoding='utf-8').read()
s=re.sub(r'<!--.*?-->','',s,flags=re.S)
s=re.sub(r'<script.*?</script>','',s,flags=re.S)
s=re.sub(r'<style.*?</style>','',s,flags=re.S)
s=re.sub(r'<[^>]+>',' ',s)
print('可见 em/en-dash:', len([c for c in s if c in '—–']))
"

# 2. 纯黑纯白
grep -nE '#000\b|#000000|#fff\b|#ffffff' page.html

# 3. h-screen / vh
grep -nE 'h-screen|[^dsl]vh\b' page.html

# 4. 眉标配额 count <= ceil(sectionCount/3)
#    只数 HTML 的 class= 用法。连 CSS 定义一起 grep 会多算一条,本 skill 因此误报过违规
PYTHONIOENCODING=utf-8 python -c "
import io,re,math
s=io.open('page.html',encoding='utf-8').read()
secs=re.findall(r'<section\b.*?</section>', s, re.S)
tot=0
for i,sec in enumerate(secs,1):
    n=len(re.findall(r'class=\"[^\"]*\beyebrow\b', sec)); tot+=n
    print(' section',i,'eyebrow',n)
q=math.ceil(len(secs)/3)
print('sections',len(secs),'eyebrows',tot,'quota',q,'PASS' if tot<=q else 'FAIL')
"

# 5. class 定义完整性:HTML 用到的 class 全部在 CSS 里有定义
#    必须用词边界。写成 \.cls[{,: ] 会漏判 '.wrap{\n'、'.hero .eyebrow'、'.spine:nth-of-type(...)'
#    本 skill 用前一种写法时报出 15 个假阳性
PYTHONIOENCODING=utf-8 python -c "
import io,re
s=io.open('page.html',encoding='utf-8').read()
used=set()
for m in re.findall(r'class=\"([^\"]*)\"', s):
    used.update(m.split())
bad=[c for c in sorted(used) if not re.search(r'\.'+re.escape(c)+r'(?![-\w])', s)]
print('undefined:', bad if bad else 'none  PASS')
"

# 6. 单一 primary 按钮(只数 HTML 元素,不数 CSS 选择器)
PYTHONIOENCODING=utf-8 python -c "
import io,re
s=io.open('page.html',encoding='utf-8').read()
n=len(re.findall(r'class=\"[^\"]*\bbtn-primary\b', s))
print('btn-primary in HTML:', n, 'PASS' if n<=1 else 'FAIL')
"

# 7. 三级按钮 background 互不相同
PYTHONIOENCODING=utf-8 python -c "
import io,re
s=io.open('page.html',encoding='utf-8').read()
out={}
for cls in ['btn-primary','btn-ghost','btn-text']:
    m=re.search(r'\.'+cls+r'\s*\{([^}]*)\}', s, re.S)
    b=re.search(r'background\s*:\s*([^;}]+)', m.group(1)) if m else None
    out[cls]=b.group(1).strip() if b else 'NONE'
print(out)
print('PASS' if len(set(out.values()))==len(out) else 'FAIL 有重复或缺失')
"

# 8. scroll 事件监听必须为零(零匹配才是 PASS,注意不要把判定写反)
n=$(grep -c \"addEventListener *( *['\\\"]scroll\" page.html); \
  [ \"\$n\" -eq 0 ] && echo \"scroll listener 0  PASS\" || echo \"scroll listener \$n  FAIL\"

# 9. 中点配额:每行 · 最多 1 个
PYTHONIOENCODING=utf-8 python -c "
import io
bad=[(i,l.count(chr(183))) for i,l in enumerate(io.open('page.html',encoding='utf-8'),1) if l.count(chr(183))>1]
print('超配额行:', bad if bad else '0  PASS')
"

# 10. 滚动提示必须为零。taste-skill 9.F 硬禁,page-forge 正文原先没收录
#     手势不直观时,用「元素在视口边缘露出半个」做结构性暗示,不要用文字标签
grep -nE '向下滚动|向下滑|Scroll to|scroll down|↓' page.html || echo "scroll cue 0  PASS"
```

### 4.B 需浏览器实测(静态 grep 查不出)

这一段是**最容易假过**的。以下几项都有过"静态检查通过、浏览器一看就错"的实例。

**实测状态**:7 条全部在浏览器里跑过,均未做反向注入。其中**两条不加前置条件必然误报**,
已在各自条目里写成硬前置:

| 条目 | 缺前置时的症状 | 必须先做 |
|---|---|---|
| reduced-motion 卡死 | 11 个假阳性。GSAP `from` 动画在 ScrollTrigger 未触发前本来就是 `opacity:0` | `emulateMedia({reducedMotion:'reduce'})` |
| 触摸目标 44px | 2 个假阳性。桌面是精确指针,44px 下限不适用 | `setViewportSize({width:375})` |

另有一条**不是误报而是真发现**:`nth-child` 序号检查在书脊上返回 6,7,11,12,17,18(不连续),
正确指出了那里不能用 `nth-child` —— 这正是本轮修掉的 bug。

```js
// 区块主题翻转 —— 纯 grep 查不出
[...document.querySelectorAll('section,footer,nav')].map(el => ({
  cls: el.className,
  bg: getComputedStyle(el).backgroundColor,
  color: getComputedStyle(el).color
}))

// 对比度 —— 必须用 computed 值算,不能用"计划中的"颜色。
// 手输 hex 会算出"计划值"而非文件真实值,这是本 skill 记录过的假报告来源
const lum = c => { const [r,g,b] = c.match(/\d+/g).slice(0,3).map(Number)
  .map(v => { v/=255; return v<=0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055,2.4); });
  return 0.2126*r + 0.7152*g + 0.0722*b; };
const ratio = (a,b) => { const [L1,L2]=[lum(a),lum(b)].sort((x,y)=>y-x);
  return +((L1+0.05)/(L2+0.05)).toFixed(2); };
// 用法:换成实际选择器,对每个变体都要测(循环配色时每一档都不同)
[...document.querySelectorAll('.spine')].map(el => ({
  bg: getComputedStyle(el).backgroundColor,
  textVsBg: ratio(getComputedStyle(el).color, getComputedStyle(el).backgroundColor)
}))   // 正文需 >= 4.5,大字号 >= 3.0

// 横向滚动劫持的实际推移距离,必须 > 0。<= 0 则 pin 了 0 距离,区块完全不动
// 实测过的失败:轨道 872px < 视口 1440px,getDistance 返回 -568,
// 被 Math.max(0,...) 夹成 0,end:'+=0',静态检查与中段截图都查不出
(() => { const t = document.querySelector('[data-shelf-track]');   // 换成实际轨道
  const d = t.scrollWidth - window.innerWidth;
  return { trackWidth: t.scrollWidth, viewport: innerWidth, distance: d,
           verdict: d > 0 ? 'PASS' : 'FAIL 推移为零,动效是死的' }; })()

// nth-child vs nth-of-type —— 往容器插入其它类型的兄弟节点会打乱 nth-child 计数
// 输出 spine 在兄弟中的序号,若不是 1,2,3... 连续,则 nth-child 循环已错位
(() => { const t = document.querySelector('[data-shelf-track]');
  const kids = [...t.children];
  return kids.map((el,i) => ({ idx: i+1, tag: el.tagName, cls: el.className }))
             .filter(o => o.cls.includes('spine')); })()

// reduced-motion 下元素是否卡在 opacity:0(动画被禁用但初始态没恢复)
// ⚠ 必须先开模拟再跑,否则结果无意义。实测:不开模拟时本页报 11 个"卡住",
//   全是假阳性 —— GSAP 的 from 动画在 ScrollTrigger 未触发前本来就是 opacity:0。
//   开模拟后真实结果是 23 个元素、0 个卡住。
//   Playwright: await page.emulateMedia({ reducedMotion:'reduce' }); 然后 reload
//   DevTools:   Rendering 面板 → Emulate CSS prefers-reduced-motion
[...document.querySelectorAll('[data-fade],[data-reveal],[data-quote],[data-img-reveal] img,[data-row]')]
  .map(el => +getComputedStyle(el).opacity)
  .filter(o => o < 0.1).length   // 必须为 0

// 375px 下横向溢出。先把视口调到 375 再跑
({ scrollW: document.documentElement.scrollWidth, inner: innerWidth,
   overflow: document.documentElement.scrollWidth > innerWidth })

// 触摸目标 >= 44px(取 width 与 height 的较小值)
// ⚠ 必须先把视口调到 375px 再跑。44px 是触摸设备下限,桌面宽度下不适用。
//   实测:1440px 下本页报 .logo(24px) 与 .link-cta(26px) 两个"不合格",
//   都是假阳性 —— 375px 下这两个元素的移动端样式使其达标,实测 0 个不合格。
//   Playwright: await page.setViewportSize({ width:375, height:812 })
[...document.querySelectorAll('a,button,[role=button],input,select')]
  .map(el => { const r = el.getBoundingClientRect();
    return { tag: el.tagName, cls: el.className,
             min: Math.round(Math.min(r.width, r.height)) }; })
  .filter(o => o.min < 44)   // 必须为空数组
```

### 4.C 只能人工判断

- 设计读取一句话是否成立
- 三旋钮值是否从 brief 推出而非默认
- 衬线是否有正当理由(§2.1)
- 调色板是否落进禁用族(§3.2)
- 每个动画能否用一句话说清它传达什么(层级/叙事/反馈/状态转换)
- 文案自审(§3.6)
- Bento 格子数是否等于内容数
- 版式族是否 ≥ 4 种
- 图像:**本环境不探测生图工具**(用户已说明 mmx 不可用)。要判断的是
  「用了 Picsum 却写了具体的 alt / 图注」这种虚假描述,见 §3.5
- Squint Test:截图后模糊,还能否分辨第一/第二重点与分组

**这一节不标"实测状态"** —— 人工判断项无法机械验证,标了反而是假确定性。

---

## 5. 明确不适用的部分

以下上游内容在 page-forge 场景下**不适用**,不要照搬:

| 来源 | 内容 | 为什么不适用 |
|---|---|---|
| `mindstudio` Phase 4 | MindStudio Bridge、`submit()`、`useIsRunning()`、禁 `<form>` 标签 | 平台专属,单文件 HTML 无此环境 |
| `mindstudio` Phase 8 | React 性能(waterfall、bundle、memo) | 无 React |
| `mindstudio` Phase 12 末段 | MindStudio 兼容性 12 项 | 同上 |
| `taste-skill` §3.A-B | RSC / `'use client'` / Zustand / `useMotionValue` | 无 React |
| `taste-skill` §2.A、附录 A | 设计系统 npm 包安装 | 单文件 HTML 不装包 |
| `taste-skill` §12 | Block Library | **上游只定义了 schema,目录为空**,没有可用块 |
| `impeccable` 上下文协议 | `teach-impeccable` 命令 | **该命令不存在于本仓库**。page-forge Phase 1 的访谈替代了它 |
| `ui-ux-pro-max` §4 | `python3 design_system.py` | Windows 上要用 `python`;单文件 HTML 通常不需要 |
| `react-performance.csv` | 44 行 | 无 React |
| `stacks/react*.csv` 等 | 非目标栈 | 单文件 HTML 只看 `html-tailwind.csv` |

`impeccable` 那条"必须先跑 teach-impeccable,不许从代码库推断上下文"值得单独说明:它的理由是**代码告诉你建了什么,不告诉你给谁用、该是什么感觉**。这条精神应当保留 —— 目标受众、使用场景、品牌语气**只能由人提供**。page-forge Phase 1 的访谈就是干这个的,不要跳过它然后从文件名猜业态。

---

## 6. 缺陷记录

分两类:**6.A 是 page-forge 自己的转述缺陷**(可以修),**6.B 是上游包本身的断链**(修不了,只能绕)。

### 6.A page-forge 自身缺陷(均已实测确认)

按发现顺序:

1. ~~Phase 4 的 `grep -c '[—–]'` 在中文页面整体失效~~ —— 已修,改 Python 按字符判定
2. ~~Phase 2 "筛 Severity=Critical 全部行" 会漏掉两张表~~ —— 已修,按表分派最高档
3. ~~区块主题翻转只有条目、没有检查手段~~ —— 已补 `getComputedStyle` 遍历命令
4. ~~7 / 24 张数据表被引用~~ —— 已修,24 张全部接入 Phase 2,`products.csv` 提为入口表,`stacks/` 已列出
5. ~~taste-skill §4.1 衬线禁令完全未收录~~ —— 已修。REFERENCE.md §2.1 记裁决,SKILL.md §2.B 在"填字体那两栏之前"设了衬线闸门。这条最值得记:它自称是生产测试中最常命中的 AI tell,且与 impeccable / mindstudio 的字体推荐**直接冲突**
6. ~~§9.F 生产测试禁项只收录约一半~~ —— 已补(滚动提示禁令、中点配额、装饰状态点、区块编号眉标等,见 §3.9,38 行)
7. ~~§4.8 图像优先级未强调~~ —— 已按用户约束改为"本环境不探测生图工具,Picsum 是合法首选"
8. ~~§4.9 文案自审未设为交付闸门~~ —— 已补,见 §3.6
9. ~~Pre-Flight 未区分"机械可验 / 需浏览器 / 只能人工"~~ —— 已修,拆成 §4.A / §4.B / §4.C

**新增(本轮实测发现,已补进 SKILL.md Phase 4):**

10. **横向劫持的轨道可能窄于视口** —— `Math.max(0, ...)` 把负距离夹成 0,`end:'+=0'`,pin 了零距离,动效是死的而静态检查全绿
11. **声称改过的地方可能没落地** —— 工具返回 success 只保证"某处发生了替换",不保证在你以为的那条规则上
12. **计数脚本可能测错对象** —— 眉标配额把 CSS 定义和 HTML 用法相加,报假违规
13. **改 DOM 后动效选择器静默失配** —— 匹配数归零,GSAP 不报错,grep 仍能数到关键字
14. **检查命令自身第一版坏掉的比例超过一半** —— 已升级为 Phase 4 的元规则(§0),要求正向跑通 + 反向注入双向验证

### 6.B 上游包的断链(实测确认不存在,不要假设可用)

这些是**上游文档承诺了但包里没有实现**的东西。照着上游正文执行会卡住。

| 上游 | 声明 | 实际 | 绕法 |
|---|---|---|---|
| `impeccable-uxui` | `reference/typography.md` 等 7 个独立参考文件 | **目录不存在**,7 份内联在单个 SKILL.md 里 | 按行号读:152 / 290 / 427 / 532 / 636 / 836 / 955(已实测全部准确) |
| `impeccable-uxui` | `teach-impeccable`,标为 **REQUIRED**、"Do NOT skip" | **无实现**。而且第 26 行的 `{{command_prefix}}teach-impeccable` 里**占位符打包时未渲染**,连命令名都拼不出来 | 用 page-forge Phase 1 访谈顶替。单独用 impeccable 时手工问齐受众 / 使用场景 / 品牌调性三件事 |
| `impeccable-uxui` | frontmatter 宣称 **20 个 steering 命令**(`/audit` `/critique` `/polish` `/distill` `/animate` 等) | **无实现**。仓库内无 `commands/` 目录,全局 `~/.claude/commands/` 也不存在,六个命令名全仓库搜索均无定义文件 | 引用条款,不敲命令。"按 impeccable 的 typography 章节审这个页面"有效,`/audit` 无效 |
| `taste-skill` | §12 Block Library,`blocks/<category>/<name>.md` 存 8 类版式实现 | **目录不存在**,taste-skill 下只有 SKILL.md + skill-card.md | §10 Reference Vocabulary 只是词汇表(60+ 模式名),可用于沟通,没有实现代码。要实现自己写 |

**四条的共同点**:文档承诺了入口,包里只有内容。

`impeccable-uxui` 尤其明显 —— 它是**一份可以引用的规则书,不是一套可以调用的工具**。内容全是真的(7 份参考约 920 行,主干只 150 行),入口全是假的。

**推论**:上游标为 REQUIRED / mandatory 的动作,执行前先确认它有实现。`skill-card.md` 的 Known Risks 一节还在提醒"允许 `teach-impeccable` 仅当它来自可信来源",说明发布方自己也认为这命令是可执行的 —— 但它不是。
