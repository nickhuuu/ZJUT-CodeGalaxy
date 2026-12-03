<div align="center">
  <img src="./docs/readme-assets/banner.png" alt="ZJUT Code Teaching Platform — Learn by exploring. Build by doing." width="100%" />
  <h1>ZJUT CodeGalaxy — 交互式编程学习平台</h1>
  <p><strong>一个以交互式编程实践、可视化学习路径和游戏化体验为核心的 Web 前端教学平台。</strong></p>
  <p>Learn · Practice · Explore · Connect</p>
  <p>
    <img src="./docs/readme-assets/html5.svg" alt="HTML5" />
    <img src="./docs/readme-assets/css3.svg" alt="CSS3" />
    <img src="./docs/readme-assets/javascript.svg" alt="JavaScript ES6+" />
    <img src="./docs/readme-assets/bootstrap.svg" alt="Bootstrap 5" />
    <img src="./docs/readme-assets/threejs.svg" alt="Three.js" />
    <img src="./docs/readme-assets/gsap.svg" alt="GSAP" />
  </p>
  <p>
    <a href="#overview">项目介绍</a> ·
    <a href="#showcase">界面预览</a> ·
    <a href="#features">核心功能</a> ·
    <a href="#quick-start">快速启动</a> ·
    <a href="#architecture">技术架构</a>
  </p>
</div>
**在线体验：[https://zjut-code-teaching-platform.vercel.app/](https://zjut-code-teaching-platform.vercel.app/)**

## Overview

**ZJUT CodeGalaxy** 是面向编程学习场景开发的独立前端项目，将「规划学习 → 交互实践 → 问答交流 → 成就反馈」融入完整的学习体验。

项目采用原生 JavaScript 与 Bootstrap 构建多页应用，通过 SVG 知识图谱、Three.js 三维粒子背景、Canvas 绘图和浏览器本地存储，将编程学习过程可视化。仓库包含 17 个 HTML 页面，无需安装前端框架或执行构建步骤即可启动。

## Showcase

<table>
  <tr>
    <td width="50%" align="center"><a href="./docs/readme-assets/interactive-demo.jpg"><img src="./docs/readme-assets/interactive-demo.jpg" alt="交互式代码演示与实时效果预览" width="100%" /></a></td>
    <td width="50%" align="center"><a href="./docs/readme-assets/learning-path.jpg"><img src="./docs/readme-assets/learning-path.jpg" alt="星座式学习路径与知识节点" width="100%" /></a></td>
  </tr>
  <tr>
    <td align="center"><strong>Interactive Lab</strong><br/>交互式代码实验与实时预览</td>
    <td align="center"><strong>Learning Roadmap</strong><br/>星座式学习路径与知识依赖关系</td>
  </tr>
  <tr>
    <td align="center"><a href="./docs/readme-assets/ai-teacher.jpg"><img src="./docs/readme-assets/ai-teacher.jpg" alt="AI 教师对话和代码问答演示" width="100%" /></a></td>
    <td align="center"><a href="./docs/readme-assets/community.jpg"><img src="./docs/readme-assets/community.jpg" alt="CyberTech 赛博朋克风格编程社区" width="100%" /></a></td>
  </tr>
  <tr>
    <td align="center"><strong>AI Teacher</strong><br/>对话式编程辅导（本地模拟响应）</td>
    <td align="center"><strong>CyberTech Community</strong><br/>赛博朋克风格的技术交流社区</td>
  </tr>
</table>

<sub>以上为项目实际界面截图，点击可查看大图；顶部 Banner 为项目主题设计图。</sub>

## Features

| 模块 | 功能与交互 |
| --- | --- |
| [交互式编程实验](./pages/interactive-demos.html) | 内置编程示例，支持代码编辑、切换示例和 iframe 实时效果预览，将抽象概念转化为可观察的页面行为。 |
| [可视化学习路径](./pages/learning-path.html) | 星座式知识图谱、前置依赖连线、节点状态、拖拽缩放与学习节点详情。 |
| [AI 教师](./pages/ai-teacher.html) | 聊天式编程问答、课程推荐、会话侧栏、收藏和代码复制；当前采用预设响应模拟对话体验。 |
| [课程中心](./pages/courses.html) | 课程分类、筛选和分页展示，衔接课程详情、讲师信息与学习资源。 |
| [视频学习](./pages/video-player.html) | 视频学习界面、播放进度记录、Canvas 手绘笔记与笔记保存交互。 |
| [技术社区](./pages/community.html) | 主题分类、讨论卡片、问答与贡献激励的社区交互界面。 |
| [游戏化成就](./pages/achievement.html) | 等级、徽章、挑战任务与学习记录，将学习进度转化为直观反馈。 |
| [个人中心](./pages/personal-center.html) | 课程记录、学习进度、数据图表与个性化设置界面。 |

此外，项目实现了登录注册表单验证、跨页面登录状态展示、课程拖拽加入购物车、收藏与本地持久化、浮动入口、轮播以及移动端响应式布局等基础交互。

## Quick Start

### 本地运行

环境要求：现代浏览器（推荐 Chrome / Edge）、Git（用于克隆）及 Python 3（用于启动静态服务器）。

```bash
# 克隆仓库
git clone https://github.com/nickhuuu/ZJUT-Code-Teaching-Platform.git
cd ZJUT-Code-Teaching-Platform

# 启动静态 HTTP 服务
python -m http.server 8000
```

在浏览器打开 **http://localhost:8000/** 即可访问首页。如果系统使用 `python3` 或 Windows Python Launcher，则将最后一条命令替换为 `python3 -m http.server 8000` 或 `py -m http.server 8000`。

也可以使用 VS Code 的 Live Server 扩展打开根目录下的 `index.html`。推荐通过 HTTP 服务访问，以保持跨页面资源路径及浏览器存储行为一致。无需 `npm install`，无需配置数据库或 API Key。

### GitHub Pages 部署（可选）

项目为静态多页网站，可尝试直接部署至 GitHub Pages：在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，将发布源设置为 `main` / `(root)`，保存后使用 GitHub 提供的站点地址访问。

## Architecture

项目采用 **MPA（Multi-Page Application）+ 原生 JavaScript** 架构。各页面负责独立的业务场景，公共样式、导航、交互逻辑与静态资源集中维护；部分页面特有的逻辑直接内嵌于 HTML 中。

### 技术选型

| 技术 | 在项目中的用途 |
| --- | --- |
| HTML5 / CSS3 | 语义化页面、Flexbox / Grid 布局、CSS 变量、渐变与过渡动画。 |
| JavaScript (ES6+) | DOM 交互、表单验证、事件处理、页面状态与业务逻辑。 |
| Bootstrap 5 | 响应式栅格、导航、模态框等基础组件。 |
| Three.js / Particles.js | 动态粒子、三维场景及沉浸式背景。 |
| GSAP / AOS / Animate.css | 高级动效、滚动触发动画与页面过渡。 |
| SVG / Canvas / Chart.js | 学习路径连线、交互绘图、学习数据可视化。 |
| localStorage / HTML5 Drag & Drop | 跨页面演示状态、课程收藏、购物车与拖放交互。 |

### 实现亮点

- **知识路径可视化：** 以节点及前置依赖关系组织学习内容，使用 SVG 绘制连接线并结合 DOM 节点实现拖拽、缩放、路径高亮和详情展示；Three.js 负责动态背景。
- **即时反馈的编程实验：** 将示例代码写入 iframe 文档以更新预览，让学习者通过修改示例观察实际渲染效果，不依赖远程代码执行服务。
- **跨页面状态与公共交互：** 将导航状态检查、表单校验、课程拖拽等逻辑拆分为可复用脚本，通过 localStorage 保存演示登录状态及购物车数据。
- **差异化视觉设计：** 在统一的深色科技风基础上，为 CyberTech 社区、讲师资料和个人中心设计不同的主题表现，结合粒子、发光、渐变和动画丰富交互层次。

### 项目结构

```text
ZJUT-Code-Teaching-Platform/
├── index.html                 # 平台首页
├── pages/
│   ├── courses.html           # 课程中心
│   ├── detail.html            # 课程详情
│   ├── video-player.html      # 视频学习与笔记
│   ├── interactive-demos.html # 交互式编程实验
│   ├── learning-path.html     # 学习路径
│   ├── ai-teacher.html        # AI 教师演示
│   ├── community.html         # 技术社区
│   ├── achievement.html       # 成就中心
│   ├── personal-center.html   # 个人中心
│   ├── instructor.html        # 讲师介绍
│   ├── login.html             # 登录
│   ├── register.html          # 注册
│   ├── help-center.html       # 帮助中心
│   ├── faq.html               # 常见问题
│   ├── contact.html           # 联系页面
│   └── feedback.html          # 意见反馈
├── assets/
│   ├── css/                   # 公共样式与页面样式
│   ├── js/                    # 交互脚本与业务模块
│   └── images/                # 网站图片资源
├── docs/readme-assets/        # README 头图、截图与徽章
└── README.md
```

## Project Notes

本项目是独立开发的教学平台原型，并非学校官方运营服务。现阶段以客户端体验和交互原型为主：AI 教师使用本地模拟响应，用户认证、社区内容、学习统计及购物流程不代表真实后端服务；演示登录使用浏览器本地存储，请勿输入真实账号密码。部分字体、第三方库、图片和视频引用依赖网络，外部资源不可用时可能影响对应展示或播放功能。交互实验仅建议运行可信的示例代码。

欢迎通过 [Issues](https://github.com/nickhuuu/ZJUT-Code-Teaching-Platform/issues) 提出建议或反馈问题。

## License

本项目采用 [MIT 协议](./LICENSE) 开源。

---

<div align="center">
  <sub>Designed &amp; developed by <a href="https://github.com/nickhuuu">nickhuuu</a> · 2025</sub>
  <br/>
  <sub>If you find this project useful, consider giving it a ⭐.</sub>
</div>
