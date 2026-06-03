# 研究汇总站点

## 打开方式

推荐直接启动本地 HTTP 服务：

```powershell
.\site\open_site.ps1
```

脚本会：

- 在 `127.0.0.1` 上启动一个本地静态站点
- 自动选择 `8766-8775` 之间的空闲端口
- 自动打开浏览器访问 `index.html`

停止服务：

```powershell
.\site\stop_site.ps1
```

## 临时公开分享

生成一个可发给老师的临时公网链接：

```powershell
.\site\share_site.ps1
```

停止公开分享：

```powershell
.\site\stop_share_site.ps1
```

说明：公开链接依赖当前电脑保持开机和联网。`localtunnel` 首次访问可能要求输入密码，脚本会提示如何获取密码。

## 站点内容

- 主论文与研究框架
- 四个主案例对比
- AI 生物学文献提取结果
- 图表、数据表与分析脚本入口

## 数据来源

- 主论文与综述：根目录下的 `重大科学与技术领域形成演化与社会影响研究_*`
- 四个主案例数据：`data/`
- AI 生物学文献提取结果：`ai_bio_extracted/`

## 重新生成站点数据

```powershell
python .\tools\build_site_data.py
```
