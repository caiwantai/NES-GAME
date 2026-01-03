# NES-GAME

一个基于 React 和 Tauri 构建的现代化 NES（任天堂娱乐系统）模拟器 Web 应用程序，拥有精美的用户界面和桌面应用支持。

## 功能特性

- 🎮 在浏览器或桌面应用中玩经典 NES 游戏
- 🎨 现代化、响应式的 React 用户界面
- 🔍 **强大的搜索功能** - 快速查找游戏
- 📄 **游戏列表分页** - 优化浏览体验
- �🇳 **中文游戏优先排序** - 中文游戏名称优先显示
- �🎹 完整的键盘和手柄控制器支持
- 📦 通过 Tauri 支持桌面应用（Windows、macOS、Linux）
- 🎯 **内置大量热门游戏 ROM 库** - 包含数百款经典游戏
- ⚙️ 可自定义的控制器映射
- 🔊 Web Audio API 音频支持
- 🛡️ **完善的错误处理** - 友好的错误提示和返回主页功能
- 🏷️ **规范化的游戏名称** - 统一的命名格式

## 截图

即将推出...

## 安装

### Web 版本

```bash
# 克隆仓库
git clone https://github.com/yourusername/NES-GAME.git
cd NES-GAME

# 安装依赖
npm install

# 启动开发服务器
npm start
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 即可开始游戏。

### 桌面应用

#### 前置要求

- **Node.js**（v20 或更高版本）
- **Rust**（最新稳定版本）
- **平台特定的构建工具**：
  - **Windows**: Visual Studio Build Tools 2022 或更高版本，包含 C++ 工作负载
  - **macOS**: Xcode Command Line Tools
  - **Linux**: libwebkit2gtk-4.0-dev, libgtk-3-dev, libappindicator3-dev

#### 从源码构建

```bash
# 安装依赖
npm install

# 构建桌面应用
npm run tauri:build
```

构建的应用程序位于 `src-tauri/target/release/bundle/`：

- **Windows**: `nsis/NES-GAME_1.0.0_x64-setup.exe`
- **macOS**: `dmg/NES-GAME_1.0.0_x64.dmg`
- **Linux**: `deb/NES-GAME_1.0.0_amd64.deb` 或 `appimage/NES-GAME_1.0.0_amd64.AppImage`

#### 开发模式

```bash
# 以开发模式运行 Tauri
npm run tauri:dev
```

这将同时启动 React 开发服务器和 Tauri 窗口。

## 开发

### 可用脚本

```bash
# 启动 React 开发服务器
npm start

# 构建 React 生产版本
npm run build

# 运行测试
npm test

# 使用 Prettier 格式化代码
npm run format

# Tauri 开发模式
npm run tauri:dev

# 构建 Tauri 桌面应用
npm run tauri:build
```

### 项目结构

```
NES-GAME/
├── public/              # 静态资源和 ROM 文件
│   ├── roms/           # NES ROM 文件（按类别分类）
│   │   ├── 平台游戏/
│   │   ├── 动作游戏/
│   │   ├── 射击游戏/
│   │   ├── 格斗游戏/
│   │   ├── 体育游戏/
│   │   ├── 益智游戏/
│   │   ├── 赛车游戏/
│   │   ├── 角色扮演/
│   │   └── ...
│   ├── img/            # 图片资源
│   └── games.json      # 游戏元数据
├── src/                # React 源代码
│   ├── Emulator.js     # 核心模拟器组件
│   ├── RunPage.js      # 游戏运行页面（含错误处理）
│   ├── ListPage.js     # 游戏列表页面（含搜索和分页）
│   ├── ControlsModal.js # 控制器映射 UI
│   ├── GamepadController.js # 手柄处理
│   ├── KeyboardController.js # 键盘处理
│   ├── config.js       # ROM 配置（规范化命名）
│   ├── config-all.js   # 完整游戏配置
│   └── ...
├── src-tauri/          # Tauri 桌面应用配置
│   ├── src/            # Rust 后端代码
│   ├── Cargo.toml      # Rust 依赖配置
│   └── tauri.conf.json # Tauri 配置
├── update-config.js    # 更新配置脚本
├── normalize-game-names.js # 游戏名称规范化脚本
└── package.json        # Node.js 依赖
```

## 游戏库

本项目内置了数百款经典 NES 游戏，按类别分类：

- **平台游戏**: 超级玛丽系列、冒险岛系列、彩虹岛等
- **动作游戏**: 魂斗罗系列、忍者龙剑传系列、松鼠大战等
- **射击游戏**: 1942、1943、沙罗曼蛇、兵蜂等
- **格斗游戏**: 双截龙系列、街头霸王系列等
- **体育游戏**: 热血系列、足球、篮球等
- **益智游戏**: 俄罗斯方块、玛丽医生等
- **赛车游戏**: 马里奥赛车等
- **角色扮演**: 勇者斗恶龙系列、最终幻想系列等

### 搜索和浏览

- **搜索功能**: 在游戏列表页面顶部输入关键词即可快速搜索游戏
- **分页浏览**: 每页显示 15 个游戏，可通过页面导航浏览所有游戏
- **智能排序**: 中文游戏名称优先显示，便于中文用户查找

## 添加 ROM

要将新的 ROM 添加到库中：

### 方法一：手动添加

1. 将 `.nes` ROM 文件放入 `public/roms/` 相应的类别目录
2. 编辑 `src/config.js` 并在 `ROMS` 对象中添加新条目：

```javascript
const config = {
  ROMS: {
    // 现有 ROM...
    "1000": {
      name: "我的游戏（中文版）",
      url: "/roms/平台游戏/我的游戏.nes",
      category: "平台游戏",
      year: "1985",
      company: "任天堂",
      players: "1"
    }
  }
}
```

3. 游戏将在游戏列表中自动显示

### 方法二：使用脚本更新

1. 准备 `public/games.json` 文件，包含游戏元数据
2. 运行更新脚本：

```bash
node update-config.js
```

3. 脚本会自动下载 ROM 文件并更新配置

### 游戏名称规范

所有游戏名称遵循以下规范：
- 使用中文括号 `（）` 代替英文括号 `()`
- 删除名称前的数字序号（如 "71.游戏名" → "游戏名"）
- 统一大小写和空格格式
- 中文名称优先显示

如需规范化现有游戏名称，运行：

```bash
node normalize-game-names.js
```

## 控制器配置

模拟器支持键盘和手柄控制器。

### 默认键盘控制

- **方向键**: 十字键
- **Z**: A 按钮
- **X**: B 按钮
- **Enter**: 开始
- **Shift**: 选择

### 自定义控制

1. 打开模拟器
2. 点击控制器图标打开控制面板
3. 点击任意按钮重新映射
4. 按下所需的键或按钮

## 错误处理

当游戏无法正常运行时，系统会显示友好的错误信息：

- **不支持的 Mapper**: "此游戏使用了不支持的mapper芯片，无法在当前模拟器中运行。"
- **无效的 ROM**: "无效的ROM文件，请检查文件是否损坏。"
- **其他错误**: 显示具体的错误信息

所有错误页面都提供"返回主页"按钮，方便用户返回游戏列表。

## 跨平台构建

本项目使用 GitHub Actions 进行自动化跨平台构建，支持 Windows、macOS 和 Linux 平台。

### 自动构建

构建会在以下情况下自动触发：
- 代码推送到 `master` 或 `main` 分支
- 创建新标签（例如 `v1.0.0`）
- 通过 GitHub Actions UI 手动触发

### 支持的平台和架构

| 平台 | 架构 | 构建产物 |
|------|------|----------|
| Windows | x86_64 | `.exe` 安装程序 (NSIS) |
| macOS | x86_64 | `.dmg` 磁盘映像 |
| macOS | aarch64 (Apple Silicon) | `.dmg` 磁盘映像 |
| Linux | x86_64 | `.deb` 包, `.AppImage` |

### 手动构建

1. 转到 GitHub 仓库的 Actions 标签
2. 选择 "Build Tauri App" 工作流
3. 点击 "Run workflow"
4. 选择要构建的分支
5. 点击 "Run workflow" 按钮

### 下载构建产物

构建完成后，可以通过以下方式下载安装包：

#### 方式一：从 GitHub Releases 下载（推荐）

当推送标签（如 `v1.0.0`）时，构建产物会自动发布到 GitHub Releases：

1. 访问 https://github.com/caiwantai/NES-GAME/releases
2. 选择对应的版本
3. 下载适合您系统的安装包：
   - **Windows**: `NES-GAME_1.0.0_x64-setup.exe`
   - **macOS (Intel)**: `NES-GAME_1.0.0_x64.dmg`
   - **macOS (Apple Silicon)**: `NES-GAME_1.0.0_aarch64.dmg`
   - **Linux (Debian/Ubuntu)**: `NES-GAME_1.0.0_amd64.deb`
   - **Linux (通用)**: `NES-GAME_1.0.0_amd64.AppImage`

#### 方式二：从 GitHub Actions 下载

对于非标签构建，可以从 Actions 页面下载：

1. 访问 https://github.com/caiwantai/NES-GAME/actions
2. 选择最近的构建工作流
3. 滚动到页面底部的 "Artifacts" 部分
4. 点击下载对应的平台构建产物

### 本地构建

如果需要在本地构建特定平台的安装包：

```bash
# 克隆仓库
git clone https://github.com/caiwantai/NES-GAME.git
cd NES-GAME

# 安装依赖
npm install

# 构建当前平台的桌面应用
npm run tauri:build
```

构建产物位于 `src-tauri/target/release/bundle/` 目录。

## 技术栈

- **前端**: React 18, Bootstrap 5
- **模拟器**: JSNES
- **桌面框架**: Tauri 2
- **构建工具**: React Scripts, Tauri CLI
- **代码质量**: Prettier
- **路由**: React Router DOM 6
- **状态管理**: React Hooks

## 浏览器支持

- Chrome/Edge（最新版）
- Firefox（最新版）
- Safari（最新版）
- Opera（最新版）

## 故障排除

### 构建问题

**Windows**: 如果遇到链接器错误，请确保已安装带有 C++ 工作负载的 Visual Studio Build Tools。

**macOS**: 如果看到代码签名警告，可以在 `src-tauri/tauri.conf.json` 中禁用代码签名或获取有效的 Apple 开发者证书。

**Linux**: 确保安装了所有必需的依赖：
```bash
sudo apt-get install libwebkit2gtk-4.0-dev libgtk-3-dev libappindicator3-dev librsvg2-dev patchelf
```

### 音频问题

如果音频无法工作：
- 确保您的浏览器支持 Web Audio API
- 检查系统音频是否静音
- 尝试刷新页面

### 性能问题

- 关闭其他浏览器标签页
- 禁用浏览器扩展
- 使用桌面应用以获得更好的性能

### 游戏无法运行

如果某个游戏无法运行：
- 检查 ROM 文件是否存在且未损坏
- 查看错误信息，可能是使用了不支持的 Mapper 芯片
- 尝试其他版本的同一游戏
- 点击"返回主页"按钮返回游戏列表

## 贡献

欢迎贡献！请遵循以下准则：

1. Fork 仓库
2. 创建功能分支（`git checkout -b feature/amazing-feature`）
3. 进行更改
4. 格式化代码（`npm run format`）
5. 运行测试（`npm test`）
6. 提交更改（`git commit -m '添加很棒的功能'`）
7. 推送到分支（`git push origin feature/amazing-feature`）
8. 打开 Pull Request

### 代码风格

所有代码必须符合 [Prettier](https://prettier.io/) 格式化要求。除非符合要求，否则测试套件将无法通过。

## 许可证

本项目采用 Apache License 2.0 许可 - 详见 [LICENSE](LICENSE) 文件。

## 致谢

- [JSNES](https://github.com/bfirsh/jsnes) - NES 模拟器核心
- [Tauri](https://tauri.app/) - 桌面应用框架
- [React](https://reactjs.org/) - UI 库
- [Bootstrap](https://getbootstrap.com/) - CSS 框架

## 免责声明

本模拟器仅供教育和存档目的使用。请确保您有权使用与此模拟器一起使用的任何 ROM 文件。

## 支持

如果您遇到任何问题或有疑问：
- 在 GitHub 上提交 issue
- 检查现有 issue 寻找解决方案
- 仔细阅读文档

## 路线图

- [x] 添加搜索功能
- [x] 实现游戏列表分页
- [x] 中文游戏名称优先排序
- [x] 规范化游戏名称格式
- [x] 完善错误处理和提示
- [ ] 添加存档状态功能
- [ ] 实现作弊码支持
- [ ] 添加多人游戏支持
- [ ] 改进手柄支持
- [ ] 添加 ROM 管理 UI
- [ ] 实现在线多人游戏的网络对战
- [ ] 添加游戏收藏夹功能
- [ ] 支持自定义游戏封面
- [ ] 添加游戏评分和评论功能

## 版本历史

### v1.0.0 (2026-01-03)
- ✨ 初始版本发布
- ✨ 支持数百款经典 NES 游戏
- ✨ 实现游戏搜索功能
- ✨ 实现游戏列表分页
- ✨ 中文游戏名称优先排序
- ✨ 规范化游戏名称格式
- ✨ 完善错误处理和提示
- ✨ 支持 Windows、macOS、Linux 桌面应用
- ✨ 支持键盘和手柄控制器
- ✨ 响应式用户界面

---

为 NES 爱好者用 ❤️ 制作
