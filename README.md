# Chrome DevTools MCP Server Workshop

这是一个为 Google DevFest 2024 创建的 Workshop 网站，展示 Chrome DevTools MCP Server 技术。

## 项目特点

- 🎯 现代化响应式设计
- ⚡ 流畅的页面切换动画
- 📱 移动端友好
- 🌈 渐变文字效果
- 🚀 快速部署到 GitHub Pages

## 本地开发

```bash
# 启动本地服务器
npm run dev
# 或直接使用 Python
python3 -m http.server 8000
```

访问 http://localhost:8000 查看网站。

## 部署到 GitHub Pages

### 方法一：自动部署（推荐）

1. 在 GitHub 上创建新仓库
2. 将代码推送到仓库
3. 在仓库设置中启用 GitHub Pages：
   - 进入 Settings → Pages
   - Source 选择 "GitHub Actions"

### 方法二：手动部署

1. 创建 `gh-pages` 分支
2. 将构建后的文件推送到该分支
3. 在仓库设置中设置 GitHub Pages 源为 `gh-pages` 分支

## 文件结构

```
├── index.html          # 主页面
├── styles.css          # 样式文件
├── script.js           # JavaScript 功能
├── .github/workflows/  # GitHub Actions 工作流
│   └── deploy.yml      # 自动部署配置
├── package.json        # 项目配置
└── README.md           # 项目说明
```

## 技术栈

- **HTML5** - 语义化标记
- **CSS3** - 现代样式和动画
- **JavaScript** - 交互功能
- **GitHub Actions** - 自动化部署

## 功能特性

### 页面结构
- 首页：Workshop 介绍和快速导航
- GDG & DevFest：开发者社区介绍
- DevTools MCP：核心技术详解
- 关于我：个人简介

### 交互功能
- 平滑页面切换
- 响应式导航菜单
- 滚动动画效果
- 移动端适配

## 许可证

MIT License

## 联系方式

- 邮箱：wesliecoding@gmail.com
- GitHub: [your-username](https://github.com/your-username)

---

**Made with ❤️ for Google DevFest 2024**