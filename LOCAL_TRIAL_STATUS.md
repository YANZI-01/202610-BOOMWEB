# BOOM WordPress 试验副本

- 来源仓库：`YANZI-01/202610-BOOMWEB`，下载压缩包中的版本与 GitHub `main` 树 SHA `4182e286c2f87b54a6e77fbf862214629570c515` 一致。
- 本目录仅用于独立试验；未连接原仓库的推送地址，也未连接原 Sites 项目。
- 已从 `C:\Users\Administrator\Downloads\202610-BOOMWEB-main.zip` 提取全部 90 个文件，包括 `public/` 中的 40 个素材。逐文件 SHA-256 校验：90 个一致、0 个异常。
- 已安装 Node.js 26.13.0（含 npm 11.20.0）、PHP 8.4.27 和 MariaDB 11.4.3。PHP 试验配置位于 `wordpress-local/php.ini`，含 WordPress 常用扩展；MariaDB 数据位于 `wordpress-local/db/`，仅监听本机 `127.0.0.1:3307`，已创建 `boom_wp_trial` 数据库。
- 已运行 `npm ci`、`npm run typecheck` 和 `npm run build`，均通过。构建有一个资源体积提示，不影响成功。
- 已从 WordPress 官方安装包建立本机 WordPress 7.1.4 站点，并安装独立的 `BOOM Trial` 主题。主题源码在 `wordpress-theme/boom-trial/`；运行副本在 `wordpress-local/wordpress/`。
- 本机访问地址：`http://127.0.0.1:8088/`，后台地址：`http://127.0.0.1:8088/wp-admin/`。本地管理员凭据保存在被 Git 忽略的 `wordpress-local/admin-credentials.txt`。
- 首页、`/brand/`、`/without-boom/` 和后台登录页均返回 HTTP 200；抽查图片、CSS、JavaScript 资源也均返回 HTTP 200。
- WordPress 后台“页面”中三个页面的标题和摘要已接入前台对应内容位置；摘要还生成页面的 `meta description`。在 WordPress 修改“关于 BOOM”摘要后，前台返回了新内容，测试结束后已恢复原文。
- 2026-11-05 文案核对：将 ZIP 原始 90 个文件与试验副本逐一比较，只有 `.gitignore`、三个已接入 WordPress 的组件和 `vite.config.ts` 有预期改动。修正 Why BOOM 试验时额外加入的句子，改用原页面的“真正的进步，发生在恢复之后。”；首页与关于页的初始标题、简介也与原文一致。中文初始文案保留原有显示形式，英文切换继续使用原代码文案。
- 较长的章节正文、图片和英文文案仍由 React 源码管理，尚不能在 WordPress 后台逐段编辑；这部分是后续正式迁移的主要工作。

下一步：将章节正文、图片和英文文案逐步改为从 WordPress 读取，再做浏览器视觉与交互验收。当前 WordPress 仅绑定本机地址，不用于公开抓取测试。
