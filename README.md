# 我的冒险 (My Adventure)

🎮 基于AI的互动式文字冒险游戏

一个使用 Vue 3 + Vite 构建的文字冒险游戏，通过AI驱动的对话系统，为玩家创造独特的冒险体验。

## ✨ 特性

- 🎭 **角色自定义** - 选择时代背景、性别和性取向，创建独特的角色
- 🤖 **AI驱动** - 使用先进的AI模型生成动态剧情和对话
- 💾 **自动保存** - 游戏进度自动保存到本地存储
- 📱 **响应式设计** - 完美支持桌面端、平板和移动设备
- 🎨 **精美UI** - 现代化的紫色渐变主题，流畅的动画效果
- ⚡ **快速响应** - 优化的性能，流畅的用户体验

## 🚀 快速开始

### 方式一：开发模式（推荐开发者）

#### 环境要求

- Node.js 16+ 
- npm 或 yarn

#### 安装依赖

```bash
npm install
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

#### 预览生产构建

```bash
npm run preview
```

#### 运行测试

```bash
npm test
```

### 方式二：便携版打包（推荐分享）

如果你想把游戏分享给朋友，让他们无需安装任何软件就能玩：

#### 1. 创建便携包

```bash
# Windows 用户直接双击
创建便携包.bat

# 或者在命令行运行
.\创建便携包.bat
```

#### 2. 等待打包完成

- 自动下载 Node.js 便携版（约 50MB）
- 构建生产版本
- 安装运行时依赖
- 生成配置文件和文档
- 整个过程约 5-10 分钟

#### 3. 分享给朋友

打包完成后会生成 `游戏便携版` 文件夹：

1. 将文件夹压缩成 ZIP（约 30-40MB）
2. 通过微信/QQ/网盘发送给朋友
3. 朋友解压后双击 `启动游戏.bat` 即可

**朋友无需安装 Node.js 或任何依赖！**

#### 便携版特点

- ✅ 开箱即用，无需安装
- ✅ 包含完整运行环境
- ✅ 支持 Windows 10/11 64位
- ✅ 文件大小合理（压缩后 30-40MB）
- ✅ 配置简单，易于修改

#### 便携版配置

API 密钥配置文件位于：`游戏便携版/dist/config.js`

```javascript
window.GAME_CONFIG = {
  apiBaseUrl: 'https://api.moonshot.cn/v1',
  apiKey: 'your-api-key-here',
  port: 8080
};
```

## 🎮 如何游玩

1. **创建角色** - 选择你的时代背景（中世纪奇幻、现代都市、赛博朋克）
2. **设定属性** - 选择性别和性取向
3. **开始冒险** - AI将为你生成独特的开场剧情
4. **互动对话** - 输入你的行动，AI会根据你的选择推进剧情
5. **随时保存** - 游戏进度自动保存，可随时继续

## 🛠️ 技术栈

- **前端框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **状态管理**: Composables (useGameState)
- **HTTP客户端**: Axios
- **测试框架**: Vitest + Vue Test Utils
- **样式**: CSS3 (CSS Variables)
- **AI服务**: SiliconFlow API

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

## ⚙️ 配置

### API密钥配置

创建 `.env` 文件并配置你的API密钥：

```env
VITE_API_BASE_URL=https://api.siliconflow.cn/v1
VITE_API_KEY=your-api-key-here
```

## 🧪 测试

项目包含完整的单元测试和组件测试：

```bash
# 运行所有测试
npm test

# 监听模式
npm run test:watch
```

测试覆盖：
- ✅ 工具函数测试
- ✅ API服务测试
- ✅ 状态管理测试
- ✅ 组件单元测试
- ✅ 集成测试

## 📝 开发规范

- 使用 Vue 3 Composition API
- 遵循单一职责原则
- 组件化开发
- 响应式设计优先
- 完整的错误处理
- 代码注释清晰

## 🎨 设计系统

- **主色调**: 紫色渐变 (#667eea → #764ba2)
- **字体**: 系统默认字体栈
- **圆角**: 4个级别 (sm, md, lg, xl)
- **阴影**: 4个级别 (sm, md, lg, xl)
- **间距**: 统一的间距系统

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📮 联系方式

如有问题或建议，请提交 Issue。

---

Made with ❤️ using Vue 3 + Vite
