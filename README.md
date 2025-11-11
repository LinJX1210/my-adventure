# 我的冒险 (My Adventure)

🎮 基于 AI 的互动式文字冒险游戏

使用 Vue 3 + Vite 构建的文字冒险游戏，通过 AI 驱动的对话系统，为玩家创造独特的冒险体验。

## ✨ 特性

- 🎭 **角色自定义** - 选择时代背景、性别和性取向，创建独特的角色
- 🤖 **AI 驱动** - 使用 Kimi AI 生成动态剧情和对话
- 💾 **自动保存** - 游戏进度自动保存到本地存储
- 📱 **响应式设计** - 完美支持桌面端和移动设备
- 🎨 **精美 UI** - 简洁现代的界面设计
- ⚡ **快速响应** - 优化的性能，流畅的用户体验

## 🚀 快速开始

### 本地开发

#### 环境要求

- Node.js 16+
- npm 或 yarn

#### 安装依赖

```bash
npm install
```

#### 配置 API 密钥

创建 `.env` 文件：

```env
VITE_API_BASE_URL=https://api.moonshot.cn/v1
VITE_API_KEY=your-kimi-api-key-here
```

#### 开发模式

```bash
npm run dev
```

应用将在 `http://localhost:5173` 启动

#### 构建生产版本

```bash
npm run build
```

#### 运行测试

```bash
npm test
```

### 在线体验

访问：`https://你的用户名.github.io/my-adventure/`

（部署后自动更新）

## 🎮 如何游玩

1. **创建角色** - 选择时代背景（中世纪奇幻、现代都市、赛博朋克）
2. **设定属性** - 选择性别和性取向
3. **开始冒险** - AI 为你生成独特的开场剧情
4. **互动对话** - 输入你的行动，AI 根据你的选择推进剧情
5. **自动保存** - 游戏进度自动保存，可随时继续

## 🛠️ 技术栈

- **前端框架**: Vue 3 (Composition API)
- **构建工具**: Vite 5
- **状态管理**: Composables
- **HTTP 客户端**: Axios
- **测试框架**: Vitest + Vue Test Utils
- **样式**: CSS3
- **AI 服务**: Kimi (Moonshot AI)
- **部署**: GitHub Pages

## 📁 项目结构

```
my-adventure/
├── src/
│   ├── assets/          # 静态资源
│   │   └── styles/      # 全局样式
│   ├── components/      # Vue组件
│   │   ├── CharacterCreation.vue
│   │   ├── GameDialogue.vue
│   │   ├── MessageList.vue
│   │   ├── MessageItem.vue
│   │   ├── InputBox.vue
│   │   └── LoadingSpinner.vue
│   ├── composables/     # 组合式函数
│   │   └── useGameState.js
│   ├── services/        # API服务
│   │   └── aiApi.js
│   ├── utils/           # 工具函数
│   │   ├── storage.js
│   │   └── promptTemplate.js
│   ├── App.vue          # 根组件
│   └── main.js          # 入口文件
├── .kiro/               # Kiro配置
│   └── specs/           # 功能规格文档
└── tests/               # 测试文件
```

## 📦 部署到 GitHub Pages

### 1. 修改配置

在 `vite.config.js` 中修改 `base` 路径为你的仓库名：

```javascript
base: process.env.NODE_ENV === 'production' ? '/你的仓库名/' : '/',
```

### 2. 推送到 GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/你的用户名/仓库名.git
git branch -M main
git push -u origin main
```

### 3. 启用 GitHub Pages

- 进入仓库 Settings → Pages
- Source 选择：GitHub Actions
- 等待部署完成

### 4. 访问

`https://你的用户名.github.io/仓库名/`

## ⚙️ 配置

### API 密钥

**本地开发**：创建 `.env` 文件

```env
VITE_API_BASE_URL=https://api.moonshot.cn/v1
VITE_API_KEY=your-kimi-api-key-here
```

**生产环境**：修改 `public/config.js`

```javascript
window.GAME_CONFIG = {
  apiBaseUrl: 'https://api.moonshot.cn/v1',
  apiKey: 'your-api-key-here',
  port: 8080
};
```

⚠️ **注意**：前端代码中的 API 密钥会暴露，建议使用限额较小的测试密钥

## 🧪 测试

```bash
npm test
```

测试覆盖：
- ✅ 工具函数
- ✅ API 服务
- ✅ 状态管理
- ✅ 组件单元测试

## 🎨 特色

- 简洁现代的界面设计
- 流畅的动画效果
- 响应式布局
- 自动保存游戏进度
- 支持自由输入和选项选择

## 📄 许可证

MIT License

---

Made with ❤️ using Vue 3 + Vite + Kimi AI
