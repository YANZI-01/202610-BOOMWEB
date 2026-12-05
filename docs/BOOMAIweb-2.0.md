# 2.0 BOOMAIweb

- 优化官网主题色、蓝色背景、玻璃材质与部分文字对比度。
- 更新佩戴体验、精度卡片、品牌页和用户旅程图片。新增手腕佩戴展示，部分新图使用 WebP。
- 完善 App 展示，加入 AI 建议解读和主推、备选方案。
- 优化六个「BOOM体验」节点的内容、图片、图注和响应式布局。

## 开发位置

- React、TypeScript 和页面样式位于 `src/`，站点素材位于 `public/`。
- WordPress 主题位于 `wordpress-theme/boom-trial/`，首页、Why BOOM 和关于我们的标题与简介从 WordPress 读取。
- 已配置的 Windows 本地站可通过 `start-local.cmd` 启动。源码修改后，运行 `rebuild-local.cmd` 将新构建同步到本地主题。
- 独立预览前端可运行 `npm ci` 后执行 `npm run dev`。WordPress 完整恢复需要对应版本的本地备份。备份中的恢复说明记录了 PHP、MariaDB 和数据库导入方式。

## 找回旧版

`v2.0.0` 指向本次版本，`pre-boomaiweb-2.0` 指向发布前 GitHub `main` 的代码。查看旧版时可用 `git worktree add --detach ../BOOMAIweb-review-v2 v2.0.0` 在旁边打开一份独立目录。如果要从旧版继续开发，可用 `git switch -c codex/restore-v2 v2.0.0` 新建分支。

WordPress 后台修改保存在数据库，媒体库的本地文件位于 `wp-content/uploads/`。恢复整站时使用与 Git 标签同版本的私有数据库导出及媒体备份。先在独立数据库或测试站恢复并核对三页，再决定是否替换现用站点。
