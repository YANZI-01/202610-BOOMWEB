# BOOM WordPress 试验副本：换电脑继续编辑

这份迁移包只包含独立试验副本，不会连接或修改 BOOM 目前的正式网页。

## 这份包里有什么

- 网站源代码、图片、WordPress 主题源码。
- 当前三个页面的 WordPress 数据库导出：`migration/boom_wp_trial.sql`。
- WordPress 7.1.4 安装包：`wordpress-local/wordpress-7.1.4.zip`。
- 另一台 Windows 电脑上的恢复脚本：`migration/restore-on-new-pc.ps1`。

打包时没有放入旧电脑的管理员明文密码、数据库运行目录、`node_modules`、构建缓存和旧电脑的 `wp-config.php`。恢复脚本会在新电脑生成新的后台密码。

## 在另一台 Windows 电脑上

1. 将整个 ZIP 复制到另一台电脑，解压到一个普通文件夹，例如 `D:\BOOM-WordPress-Transfer`。不要直接在压缩包内运行脚本。
2. 安装 Node.js（含 npm）、PHP 8.4 和 MariaDB 11。可在 PowerShell 中分别运行：

   ```powershell
   winget install OpenJS.NodeJS
   winget install PHP.PHP.8.4
   winget install MariaDB.Server
   ```

   安装后关闭并重新打开 PowerShell。MariaDB 安装过程如果要求设置 root 密码，请自己保存，恢复时会用到。
3. 确认 MariaDB 已启动。打开解压目录，在文件资源管理器地址栏输入 `powershell` 并回车。执行：

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\migration\restore-on-new-pc.ps1
   ```

4. 脚本会询问 MariaDB 的 root 密码（输入时不会显示）。默认连接本机 `3306` 端口；如果安装时改过端口，可在脚本命令末尾加 `-DbPort 你的端口`；如果 root 没设密码，可加 `-EmptyDbPassword`。脚本会创建**新的** `boom_wp_trial_transfer` 数据库；如果同名库已存在，脚本会停止，不会覆盖。
5. 脚本成功后，会显示如何启动本地网站。浏览器打开 `http://127.0.0.1:8088/`；后台是 `http://127.0.0.1:8088/wp-admin/`。新管理员密码保存在解压目录的 `wordpress-local/admin-credentials.txt`，请勿上传或转发。

如果电脑上已有一个网站占用了 8088 端口，先关闭那个本地网站；这份迁移包按 8088 端口恢复。

## 后续两台电脑如何保持一致

这个 ZIP 是**一次性快照**，解压之后不会自动同步。继续编辑前，先选定一台电脑作为当前工作电脑。每次换电脑，需要传递新代码和新的 WordPress 数据库导出。GitHub 可以同步代码和图片，但 WordPress 后台修改的页面文字保存在数据库里，单独上传代码不会同步这些文字。

当前 WordPress 只接入三个页面的标题和简介；长篇正文、图片和英文文本仍在源代码中。详细进度见 `LOCAL_TRIAL_STATUS.md`。
