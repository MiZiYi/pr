# 个人名片网页项目

一个现代化的个人名片展示网页，采用响应式设计，具有美观的UI和丰富的交互效果。

## 🚀 功能特性

### 核心功能
- **个人信息展示** - 头像、姓名、职位、公司等基本信息
- **技能专长展示** - 分类展示各种技术技能
- **工作经验时间线** - 清晰展示职业发展历程
- **项目作品展示** - 展示个人项目作品和技术栈
- **教育背景** - 学历信息展示
- **联系方式** - 邮箱、电话、地址等联系信息

### 交互特性
- **响应式设计** - 完美适配各种设备尺寸
- **动画效果** - 页面加载动画、悬停效果、滚动动画
- **交互反馈** - 点击波纹效果、技能标签交互
- **复制功能** - 一键复制联系信息
- **键盘导航** - 支持键盘操作和快捷键
- **性能优化** - 防抖处理、懒加载等优化

### 技术特性
- **现代CSS** - CSS变量、Grid布局、Flexbox
- **原生JavaScript** - 无依赖，轻量级
- **字体图标** - Font Awesome图标库
- **Google Fonts** - Inter字体，提升阅读体验

## 🛠️ 技术栈

- **HTML5** - 语义化标签，无障碍访问
- **CSS3** - 现代CSS特性，响应式设计
- **JavaScript ES6+** - 现代JavaScript语法
- **Font Awesome** - 图标库
- **Google Fonts** - 字体服务

## 📁 项目结构

```
personal-card/
├── index.html          # 主页面
├── styles.css          # 样式文件
├── script.js           # 交互脚本
├── README.md           # 项目说明
└── 个人名片.pdf        # 原始需求文档
```

## 🚀 快速开始

### 1. 克隆项目
```bash
git clone <repository-url>
cd personal-card
```

### 2. 直接打开
由于是纯前端项目，无需构建步骤，直接在浏览器中打开 `index.html` 文件即可。

### 3. 本地服务器（推荐）
为了更好的开发体验，建议使用本地服务器：

```bash
# 使用Python
python -m http.server 8000

# 使用Node.js
npx serve .

# 使用Live Server (VS Code扩展)
# 右键index.html -> Open with Live Server
```

然后在浏览器中访问 `http://localhost:8000`

## 🎨 自定义配置

### 修改个人信息
编辑 `index.html` 文件中的相应部分：

```html
<!-- 修改姓名 -->
<h1 class="name">你的姓名</h1>

<!-- 修改职位 -->
<p class="title">你的职位</p>

<!-- 修改公司 -->
<p class="company">你的公司</p>

<!-- 修改联系信息 -->
<span>your.email@example.com</span>
<span>+86 138-0000-0000</span>
<span>你的地址</span>
```

### 修改技能标签
在 `index.html` 中找到技能部分，添加或修改技能标签：

```html
<div class="skill-items">
    <span class="skill-tag">你的技能1</span>
    <span class="skill-tag">你的技能2</span>
    <!-- 添加更多技能 -->
</div>
```

### 修改项目展示
在项目展示部分添加你的项目：

```html
<div class="project-card">
    <div class="project-image">
        <img src="项目截图URL" alt="项目名称">
    </div>
    <div class="project-info">
        <h3>项目名称</h3>
        <p>项目描述</p>
        <div class="project-tech">
            <span>技术栈1</span>
            <span>技术栈2</span>
        </div>
    </div>
</div>
```

### 修改颜色主题
在 `styles.css` 中修改CSS变量：

```css
:root {
    --primary-color: #你的主色调;
    --secondary-color: #你的次色调;
    --accent-color: #你的强调色;
    /* 更多颜色变量 */
}
```

## 📱 响应式设计

项目采用移动优先的响应式设计，支持以下断点：

- **移动设备** - 480px以下
- **平板设备** - 768px以下
- **桌面设备** - 768px以上

## 🌟 浏览器支持

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🔧 开发说明

### 添加新功能
1. 在HTML中添加新的结构
2. 在CSS中添加相应的样式
3. 在JavaScript中添加交互逻辑

### 性能优化
- 使用CSS变量减少重复代码
- 防抖处理滚动事件
- 懒加载图片（可扩展）
- 优化动画性能

### 无障碍访问
- 语义化HTML标签
- 键盘导航支持
- 适当的颜色对比度
- 屏幕阅读器友好

## 📝 更新日志

### v1.0.0 (2024-01-XX)
- 初始版本发布
- 基础个人信息展示
- 响应式设计
- 交互动画效果

## 🤝 贡献指南

欢迎提交Issue和Pull Request来改进这个项目！

## 📄 许可证

本项目采用MIT许可证，详见LICENSE文件。

## 📞 联系方式

如有问题或建议，请通过以下方式联系：

- 邮箱：your.email@example.com
- GitHub：[你的GitHub用户名](https://github.com/yourusername)

---

**注意**: 这是一个示例项目，请根据你的实际需求修改内容和样式。



