# GitHub Pages 发布说明

## 现状

当前已经准备好了可直接发布的静态站点目录：

- `site_publish/`

并已添加 GitHub Pages 工作流：

- `.github/workflows/deploy-pages.yml`

## 推荐做法

### 1. 在 GitHub 新建仓库

建议仓库名：

- `science-history-site`

### 2. 把当前文件夹内容上传到仓库

至少要包含：

- `.github/workflows/deploy-pages.yml`
- `site_publish/`

### 3. 推送到默认分支

GitHub Actions 会自动部署 `site_publish/` 到 GitHub Pages。

### 4. 查看站点地址

如果仓库是普通项目仓库，地址通常是：

```text
https://<你的 GitHub 用户名>.github.io/<仓库名>/
```

例如：

```text
https://yourname.github.io/science-history-site/
```

如果你把仓库名建成：

```text
<你的 GitHub 用户名>.github.io
```

那么地址就是：

```text
https://<你的 GitHub 用户名>.github.io/
```

## GitHub 页面设置

按 GitHub 当前文档，Pages 可以通过 GitHub Actions 发布，自定义工作流会上传站点产物并部署。官方文档：

- GitHub Pages 自定义工作流：https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- 创建 GitHub Pages 站点：https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## 自定义域名

如果后续你买了域名，可以再绑定：

- 在 `site_publish/` 里新增 `CNAME`
- 在 GitHub Pages 设置里填入自定义域名
- 在域名服务商处添加 DNS 解析

## 说明

当前我已经把网站做成相对路径结构，所以适合：

- GitHub Pages 项目站点
- GitHub Pages 用户站点
- 其他任意静态托管
