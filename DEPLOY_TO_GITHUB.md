# 将博客部署到 GitHub Pages

本指南将帮助你将这个静态博客部署到 GitHub Pages 上。

## 步骤 1: 在 GitHub 上创建仓库

1. 登录你的 GitHub 账户
2. 点击右上角的 "+", 选择 "New repository"
3. 为仓库命名（例如：`my-personal-blog` 或 `<你的用户名>.github.io`）
4. 添加描述（可选）
5. 选择仓库可见性（Public 或 Private）
6. 点击 "Create repository"

## 步骤 2: 初始化本地仓库并推送

在你的本地博客目录中执行以下命令：

```bash
# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交更改
git commit -m "Initial commit"

# 添加远程仓库（将 <your-username> 和 <repository-name> 替换为实际值）
git remote add origin https://github.com/<your-username>/<repository-name>.git

# 推送文件到 GitHub
git push -u origin master
```

## 步骤 3: 启用 GitHub Pages

1. 进入你的 GitHub 仓库页面
2. 点击顶部的 "Settings"
3. 在左侧菜单中点击 "Pages"
4. 在 "Build and deployment" 部分：
   - Source: 选择 "Deploy from a branch"
   - Branch: 选择 "master" 或 "main"，然后选择 "/ (root)"
   - 点击 "Save"

## 步骤 4: 等待部署完成

GitHub Pages 会自动构建和部署你的网站。通常需要几分钟时间。完成后，你将在 GitHub Pages 设置页面看到一个绿色的成功消息和你的网站 URL。

## 自定义域名（可选）

如果你有自定义域名，可以在 GitHub Pages 设置页面的 "Custom domain" 部分添加它，并按照 GitHub 的指南在你的 DNS 提供商处进行配置。

## 后续更新

当你对博客进行更改后，可以使用以下命令更新 GitHub Pages 上的网站：

```bash
# 添加更改的文件
git add .

# 提交更改
git commit -m "Update blog content"

# 推送到 GitHub
git push
```

## 注意事项

1. 确保你的网站所有链接都使用相对路径，这样在不同域名下也能正常工作
2. 图片资源应该放在网站目录中，或使用可靠的 CDN
3. GitHub Pages 有每月带宽限制（100GB）和文件大小限制（1GB）
4. 某些功能（如服务器端代码）在 GitHub Pages 上不受支持，因为它只托管静态内容

祝你使用愉快！