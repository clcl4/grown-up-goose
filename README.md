# 未来鹅 FutureGo

> 大学生职业成长陪伴 · 腾讯雇主品牌

从考场毕业，步入职场。未来鹅陪你了解腾讯职业地图、实习机会与入职权益。

---

## 项目技术栈

- **框架**: Next.js 14 (App Router)
- **样式**: Tailwind CSS
- **语言**: TypeScript
- **AI**: DeepSeek Chat API
- **包管理器**: pnpm / npm

---

## 本地启动

```bash
# 安装依赖
pnpm install
# 或
npm install

# 启动开发服务器
pnpm dev
# 或
npm run dev
```

访问 http://localhost:3000

---

## 环境变量

在项目根目录创建 `.env` 文件（已提供 `.env.example` 模板）：

```env
DEEPSEEK_API_KEY=sk-your-api-key-here
DEEPSEEK_BASE_URL=https://api.deepseek.com
```

| 字段 | 说明 | 必填 |
|------|------|------|
| `DEEPSEEK_API_KEY` | DeepSeek API Key | ✅ |
| `DEEPSEEK_BASE_URL` | DeepSeek API 地址 | 可选，默认 `https://api.deepseek.com` |

---

## 一键部署

### EdgeOne Pages

1. 将代码推送到 GitHub / GitLab 仓库
2. 在 EdgeOne Pages 控制台导入仓库
3. 构建配置：
   - **框架预设**: Next.js
   - **构建命令**: `npm run build`
   - **输出目录**: `.next`
4. 在环境变量中配置 `DEEPSEEK_API_KEY` 和 `DEEPSEEK_BASE_URL`
5. 点击部署

### Vercel

1. 将代码推送到 GitHub 仓库
2. 在 [vercel.com](https://vercel.com) 导入仓库
3. Vercel 会自动识别 Next.js 项目，无需额外配置
4. 在 Settings → Environment Variables 中添加：
   - `DEEPSEEK_API_KEY`
   - `DEEPSEEK_BASE_URL`（可选）
5. 部署即可

---

## 项目结构

```
futurego/
├── src/
│   ├── app/
│   │   ├── api/chat/route.ts    # DeepSeek API 代理
│   │   ├── chat/page.tsx         # 聊天页面
│   │   ├── page.tsx              # 首页 (Landing Page)
│   │   ├── layout.tsx            # 根布局
│   │   └── globals.css           # 全局样式
│   ├── components/
│   │   ├── TypewriterText.tsx    # 打字机效果
│   │   ├── StageCards.tsx        # 阶段选择卡片
│   │   ├── ChatWindow.tsx        # 聊天主窗口
│   │   ├── ChatSidebar.tsx       # 侧边栏
│   │   ├── ChatMessage.tsx       # 聊天气泡
│   │   └── ChatInput.tsx         # 输入框
│   └── lib/
│       ├── systemPrompt.ts       # AI System Prompt
│       ├── deepseek.ts           # DeepSeek API 封装
│       └── stage.ts              # 阶段配置
├── .env                          # 环境变量
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 页面说明

### 首页 `/`

- 深色模式 + 腾讯蓝渐变背景
- 中央逐字打印（Typewriter Effect）文案
- 打字完成后淡入三个阶段卡片按钮

### 聊天页 `/chat?stage={freshman|junior|senior}`

- 左侧侧边栏：展示当前阶段信息和阶段切换入口
- 右侧聊天窗口：IM 风格气泡对话
- 进入页面自动发送初始化消息并获取 AI 回复
