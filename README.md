# Xiaohang (Joshua) Yang

[线上主页](https://xiaohangyang829.github.io/) · [Pages 设置](https://github.com/XiaohangYang829/XiaohangYang829.github.io/settings/pages) · [部署记录](https://github.com/XiaohangYang829/XiaohangYang829.github.io/actions)

## 本地预览

在仓库根目录运行以下命令，然后打开 [本地主页](http://127.0.0.1:4173/)。保存文件后刷新浏览器，按 Ctrl+C 停止服务。

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

## 修改内容

- 在 `index.html` 中修改简介、论文、项目和经历。论文按年份倒序排列，每篇使用一个 `article`。设置 `class="extra"` 可让论文仅出现在 All 中。
- 在 `style.css` 中修改排版，在 `main.js` 中调整论文筛选、图片放大、导航和深色模式。
- 将图片和动图放在 `media/`。使用类似 `media/example.webp` 的相对路径，确保线上和本地预览都能显示。
- `XiaohangYang.github.io/index.html` 将改名前的长网址跳转到根域名，保留查询参数和页面锚点。
- `publications/`、`projects/` 和 `others/` 为旧链接提供跳转。请保留对应的主页锚点。

## 部署

GitHub Pages 直接发布静态文件。`.nojekyll` 关闭 Jekyll 处理。首次配置或迁移仓库时，打开 **Settings → Pages → Build and deployment**，选择 **Deploy from a branch**，分支选 **gh-pages**，目录选 **/ (root)**，保存。已正常发布时无需重复设置。

日常更新前先切换到 master 并同步远程最新内容。

```sh
git switch master
git pull --ff-only origin master
```

修改并预览后，检查即将公开的文件，再提交和发布。

```sh
git status --short
git add index.html style.css main.js media/
git diff --cached --stat
git commit -m "Update homepage"
git push --atomic origin master master:gh-pages
```

如修改了 README 或其他文件，请按需加入提交。最后一条命令让 master 和 gh-pages 指向同一提交。若任一分支拒绝更新，两个分支都会保持原样。此时用 `git fetch origin` 检查远程改动后再同步，避免强制推送。

在 Actions 中查看 **pages build and deployment**。部署完成后访问上方线上主页，必要时强制刷新。只要 Pages 仍从 gh-pages 发布，单独推送 master 就不会更新线上主页。

## 素材

论文插图包括 STaR 图 6、SGDiffHead 图 1，以及 [SegMo](https://arxiv.org/html/2512.21237v1)、[SAGE](https://arxiv.org/html/2606.05912v1) 和 [DanceChat](https://arxiv.org/html/2506.10574v1) 的图 1。旧版模板的许可证保留在 LICENSE 中。
