# GitHub Pages 个人静态博客

这是一个专为GitHub Pages打造的现代化个人静态博客网站。使用HTML、CSS和JavaScript构建，采用Tailwind CSS框架实现响应式设计，结合Font Awesome图标库和Chart.js图表库，打造了一个美观、功能完整且易于部署的博客系统。

## 项目结构

```
personal_blog/
├── index.html          # 博客主页
├── articles.html       # 文章列表页
├── article-detail.html # 文章详情页
├── categories.html     # 分类页面
├── tags.html           # 标签页面
├── about.html          # 关于页面
├── contact.html        # 联系页面
├── 404.html            # 错误页面
├── js/
│   └── main.js         # JavaScript交互功能
└── README.md           # 项目说明文档
```

## 功能特点

1. **现代化UI设计**：采用Tailwind CSS实现的清爽、美观的界面设计
2. **响应式布局**：适配桌面端、平板和移动设备
3. **完整的博客功能**：文章展示、分类、标签、搜索等
4. **交互效果**：平滑滚动、悬停动画、导航栏滚动效果等
5. **数据可视化**：使用Chart.js展示阅读统计数据
6. **用户友好**：清晰的导航结构、404错误页面等

## 技术栈

- HTML5
- CSS3 (Tailwind CSS v3)
- JavaScript
- Font Awesome 图标库
- Chart.js 图表库
- Google Fonts 字体

## 使用方法

### 本地预览

1. 确保您的计算机上安装了浏览器（推荐Chrome、Firefox、Edge等现代浏览器）
2. 双击打开`index.html`文件，即可在浏览器中查看博客主页
3. 使用页面导航栏可以访问博客的其他页面

### 部署到GitHub Pages

### 方法一：直接使用主分支（推荐新手）

1. **创建GitHub仓库**
   - 登录您的GitHub账户
   - 点击右上角的"+"图标，选择"New repository"
   - 仓库名称可以是 `username.github.io`（替换为您的GitHub用户名），这样可以创建个人主页
   - 选择公开仓库，并勾选"Add a README file"
   - 点击"Create repository"

2. **上传文件**
   - 进入创建的仓库，点击"Add file" → "Upload files"
   - 上传本博客的所有HTML、CSS、JavaScript文件以及其他资源文件
   - 完成后点击"Commit changes"

3. **开启GitHub Pages**
   - 进入仓库设置（Settings）
   - 找到"Pages"选项卡
   - 在"Source"部分，选择"main"分支
   - 路径选择"/(root)"
   - 点击"Save"
   - 等待几分钟后，您的博客将会在 `https://username.github.io` 上可用

### 方法二：使用gh-pages分支（推荐进阶用户）

1. **创建GitHub仓库**（与方法一相同）

2. **克隆仓库到本地**
   ```bash
   git clone https://github.com/username/username.github.io.git
   cd username.github.io
   ```

3. **添加博客文件**
   - 将本博客的所有文件复制到克隆的仓库中

4. **提交并推送更改**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

5. **创建并推送gh-pages分支**
   ```bash
   git checkout -b gh-pages
   git push origin gh-pages
   ```

6. **开启GitHub Pages**（与方法一相同，但选择gh-pages分支）

### 自定义域名设置（可选）

1. **在GitHub Pages设置中添加自定义域名**
   - 在仓库的Pages设置中，找到"Custom domain"选项
   - 输入您的自定义域名，如 `blog.example.com`
   - 点击"Save"

2. **配置DNS记录**
   - 登录您的域名注册商后台
   - 添加CNAME记录，将您的自定义域名指向 `username.github.io`
   - 等待DNS生效（通常需要几分钟到几小时）

### 自动化部署（可选）

您可以使用GitHub Actions自动化部署过程，每次推送到主分支时自动更新博客。

1. 在仓库中创建 `.github/workflows/deploy.yml` 文件
2. 添加适当的部署配置，例如：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./
```

## 自定义修改

### 修改内容

您可以根据自己的需求修改以下内容：

1. **网站信息**：在各页面的`<title>`标签和页脚中修改网站名称和版权信息
2. **文章内容**：编辑`articles.html`和`article-detail.html`中的文章内容
3. **个人信息**：在`about.html`中修改个人介绍、技能和经历等信息
4. **联系方式**：在`contact.html`中更新联系信息和社交媒体链接

### 修改样式

1. **颜色方案**：可以在各HTML文件头部的Tailwind CSS配置中修改`theme.extend.colors`部分来自定义颜色
2. **字体**：可以修改`theme.extend.fontFamily`部分来更换字体
3. **自定义工具类**：在`<style type="text/tailwindcss">`标签内添加或修改自定义工具类

### 添加新文章

要添加新文章，您需要：

1. 在`articles.html`中添加新的文章卡片
2. 为新文章创建一个新的详情页HTML文件（可以复制`article-detail.html`并修改内容）
3. 更新相关的分类和标签页面

## 注意事项

1. 本博客网站是纯静态的，不包含后端功能。如果需要评论、用户登录等动态功能，需要配合后端服务使用
2. 图片资源使用了[picsum.photos](https://picsum.photos/)提供的示例图片，在实际使用时应替换为您自己的图片
3. 联系表单目前只是前端模拟，实际使用时需要连接到后端服务来处理表单提交

## 更新日志

- v1.0 (2023-XX-XX)：初始版本，包含所有基本功能

## 作者信息

这个静态博客模板可以自由使用和修改。如果您有任何问题或建议，欢迎通过以下方式联系：

- 邮箱：contact@example.com
- GitHub：[访问我的GitHub](https://github.com/username)

## 许可证

本项目采用MIT许可证 - 详情请查看LICENSE文件
- GitHub：github.com/username

## License

本项目采用MIT许可证。您可以自由使用、修改和分发本项目的代码。