# 创建并推送到 GitHub

## 目标仓库

建议你在 GitHub 新建空仓库：

```text
Jahnav-00.github.io
```

这样最终域名就是：

```text
https://jahnav-00.github.io/
```

## 你只需要做的事

1. 登录 GitHub
2. 新建一个公开仓库：

```text
Jahnav-00.github.io
```

3. 不要勾选初始化 README、`.gitignore` 或 License

## 然后在本地运行

先配置 Git 身份：

```powershell
git config --global user.name "Jahnav-00"
git config --global user.email "你的邮箱"
```

再运行：

```powershell
.\publish_github_pages.ps1
```

## 如果你用的是别的仓库名

例如：

```powershell
.\publish_github_pages.ps1 -RepoUrl "https://github.com/Jahnav-00/science-history-site.git"
```

那最终地址会变成：

```text
https://jahnav-00.github.io/science-history-site/
```
