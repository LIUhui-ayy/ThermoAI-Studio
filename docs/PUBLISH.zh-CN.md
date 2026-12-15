# 发布步骤

目标账号：`LIUhui-ayy`。拟用仓库名：`ThermoAI-Studio`。

1. 在 GitHub 新建 Public 仓库 `ThermoAI-Studio`，不自动添加 README、.gitignore 或 LICENSE。本地已准备好文件，项目许可证尚待作者选择。
2. 将本项目中未被 `.gitignore` 排除的文件提交到 `main` 分支。不要上传 `.env.local`、`node_modules`、Python 缓存或 `public/sgte.tdb`。
3. 在 **Settings → Pages → Build and deployment** 中将 **Source** 设为 **GitHub Actions**。
4. 查看 **Actions → Deploy frontend demonstration**。如首次运行早于 Pages 设置完成，可在设置后重新运行。
5. 成功后用未登录的浏览器检查源码和网页地址，再用于论文。

预期源码地址：https://github.com/LIUhui-ayy/ThermoAI-Studio

预期网页地址：https://liuhui-ayy.github.io/ThermoAI-Studio/

创建仓库不会自动产生网页，必须启用 Pages 并成功部署。上线前不要把预期地址当作已发布链接。

本地检查：`npm ci` → `npm run lint` → `npm run build:demo`。公开演示不需要 Gemini 密钥；完整计算功能需要按 README 配置本地前后端。
