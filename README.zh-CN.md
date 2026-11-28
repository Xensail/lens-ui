# Lens UI（澄镜 · 液态玻璃前沿工作台设计系统）

> **Liquid Glass 极简亮色 UI 语言 · 6 套 WCAG 验真主题色 · 6 大强制共享 React 原语 · 跨平台 Coding Agent `SKILL.md` · 5 道样式防退化硬门禁。**

[English README](./README.md) · [在线交互式展示台](https://xensail.github.io/lens-ui/) · [便携 Agent Skill](./skills/lens-ui/SKILL.md)

---

## 为什么做 Lens UI

用 AI（Vibe Coding）生成的 B 端工作台、管理后台与数据看板，通常会在迭代 3 轮后迅速陷入同一套视觉与工程崩坏：

- **空心大数字卡片**：大块空白白卡里孤零零放一个数字，没有单位、分母、比较基线，也无法 Hover 拆解或点击下钻。
- **原生控件破功**：满屏混用丑陋的浏览器原生 `<select>` 和 `<input type="date">`，一秒击碎页面精致度。
- **不诚实的数据态**：加载时闪现 `0`、单期快照硬造折线、缺数填满假波形或把“无记录”写成“效果为零”。
- **Agent 越改越烂**：全局塞入裸 `svg { width: 16px }` 把图表压塌、疯狂堆 `!important`、改新模块时顺手把昨天验收好的页面改坏。

**Lens UI** 将整套多项目实战沉淀的 UI 语言进行 **100% 去品牌化洁净重构**，以 **「四合一开源仓库」** 形态交付：

1. **多主题光学 Token 引擎（`tokens/` → `dist/`）**：93 个基础光学/排版/间距 Token + **6 套通过 WCAG 2.1 自动对比度门禁的精选主题色**，一行 `data-accent` 即时切换。
2. **便携跨平台 Coding Agent Skill（`skills/lens-ui/`）**：标准 `SKILL.md` + 渐进式披露 `references/` + `plugin.json` 与 `rules/AGENTS.md`，一套目录直接适配 Antigravity / Claude Code / Codex / Cursor。
3. **洁净版 React + TypeScript 原语与场景模式库（`packages/react/`）**：`100dvh` 视口分屏壳层、6 大强制共享原语、5 类高频业务场景模式（个人工作台、高管全景、排期甘特水位条、双轴工作流、等高画廊卡）。
4. **零依赖 5 道工程防退化硬门禁（`guard/ui-guard.mjs`）**：让 CI 替审美站岗，彻底杜绝样式污染与原生控件回潮。

---

## 6 套精选主题色（100% 去除公司品牌要素）

全部 6 套配色共享同一套 **极简亮色珠光天际三层液态玻璃基底** 与 **深炭黑主按钮（`#181c22`）**，品牌强调色仅克制用于图标、进度轨道、焦点环与轻柔选中态，并自动通过 **23 组前景/背景 WCAG 对比度检验**：

| `data-accent` | 主题名 | 主强调色 | 可读文字/图标色 | 适用场景 |
|---|---|---|---|---|
| `citrus-lime` *（默认）* | **柠檬绿 · Citrus Lime** | `#84cc16` | `#46730c` | 原始工作室版本回归——活力清透的 AI 工作台与互动实验站 |
| `solar-orange` | **暖阳橙 · Solar Orange** | `#ff5a1f` | `#c2410c` | 暖色高管看板——运营指挥台、交付进度与高频业务后台 |
| `glacier-blue` | **冰川蓝 · Glacier Blue** | `#2563eb` | `#1d4ed8` | 清透蓝宝石质感——企业级 SaaS 与数据分析控制台 |
| `emerald-mint` | **翡翠青 · Emerald Mint** | `#10b981` | `#047857` | 冷静精准——财务度量、健康度监测与质量审计平台 |
| `royal-indigo` | **星云靛 · Royal Indigo** | `#4f46e5` | `#4338ca` | 克制前沿——AI Agent 实验室、模型评测与知识工程台 |
| `graphite-mono` | **石墨极简 · Graphite Mono** | `#181c22` | `#181c22` | 瑞士单色出版风——董事会简报、法务合规与极简文档工作台 |

---

## 快速上手

### 1. 本地一键体验 6 主题交互式展示台（零第三方依赖）

```bash
npm run showcase
# 浏览器打开 http://127.0.0.1:4173/showcase/index.html
```

仓库根目录已内置 `index.html` 跳转，后续若转为公开仓库并开启 **GitHub Pages** 即可直接在线预览。

### 2. 作为 Coding Agent Skill 安装使用

直接将完全自包含的 Skill 目录复制到你的 Agent 技能目录：

```bash
# Antigravity / 通用 (.agents)
cp -r skills/lens-ui .agents/skills/

# Claude Code / Codex / Cursor
cp -r skills/lens-ui .claude/skills/
```

### 3. 运行全套验证与 5 道防退化门禁

```bash
npm run check
```

## 开源协议

[MIT License](./LICENSE)
