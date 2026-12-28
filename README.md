# 期末刷题宝

[打开在线版](https://augenstern798-dot.github.io/exam-quiz-app/) · [查看 Android 构建](https://github.com/augenstern798-dot/exam-quiz-app/actions/workflows/build-apk.yml)

在手机上复习数据库原理及应用、财务会计和大数据治理。专题练习支持章节、题型和难度筛选。模考与小测单独计时，交卷后可以逐题核对答案。

## iPhone 安装与离线刷题

用 iPhone 相机扫描下方二维码，或用 Safari [打开期末刷题宝](https://augenstern798-dot.github.io/exam-quiz-app/index.html)。

<img src="docs/iphone-qr.png" width="180" height="180" alt="扫码打开期末刷题宝">

1. 点 Safari 的**共享 → 添加到主屏幕**。如果找不到该选项，可以在共享菜单底部点**编辑操作**。详见 [Apple 的安装说明](https://support.apple.com/zh-cn/guide/iphone/iphea86e5236/ios)。
2. 如果看到**作为网页 App 打开**，请保持开启，点**添加**。
3. **从主屏幕图标打开**，首次保持联网，直到首页右上角显示**离线已就绪**。点它可以查看已保存的科目。看到**离线未就绪**时，检查网络和剩余空间，再点**重新保存**。

Safari、主屏幕应用与 Android 的答题记录各自保存在本机。需要迁移时，先在原应用首页使用**备份与恢复**，再从主屏幕图标打开应用并恢复。移除应用或清理网站数据前请备份。

## 在手机上使用

- 左上角**返回**回到上一层。底部**上一题**只切换题目。打开右上角的**答题卡**，可以切换深浅色和题目字号，按未答、草稿、错误或待自评筛选并跳题。
- 专题练习会保存当前位置和未提交的草稿。已判分的题目才计入正确率。
- 离开模考、计时小测或切到后台时自动暂停。多套试卷分别保存，回到原试卷点**继续作答**。计时结束会提醒，交卷前可点**检查未答题**补答。
- 首页可以直接恢复最近的专题练习或未交试卷。科目页底栏的小蓝点表示该类试卷还有未交的进度。
- 大数据治理的案例表格可以左右滑动。点表格上方的**逐条查看**，可以按行阅读各字段，点关闭或按返回键即可回到原题。
- 写错的客观题和标记为错题的主观题可在本科的**错题本**重练。答题记录保存在当前设备，浏览器与 APK 各自独立。

## 换机、重装与更新

APK 从 GitHub Pages 加载最新界面和题库，首次打开需要网络。网页支持在缓存就绪后离线练习。Android 的原生插件、桌面图标和启动画面随安装包更新。

GitHub Actions 生成调试版 APK。不同构建的签名可能不同，旧包无法覆盖安装时，请先在旧版联网打开首页，点**备份与恢复 → 复制备份**，将内容保存在应用外的私人笔记中。确认备份完整后再重装。新版可以粘贴备份或选择 JSON 文件，预览后确认恢复。恢复只补充缺少的记录，保留本机已有作答。

## 开发与检查

使用 Node.js 24、JDK 17 和 Android SDK 34。网页资源在仓库根目录，用本地 HTTP 服务即可预览。安装依赖后可运行以下命令。

```sh
npm ci
npm test
npm run build:android
```

- `npm run prepare:android` 会生成 `www/` 和 `android/`，同步题库、原生插件、启动画面和各密度的图标。这两个目录是构建产物。首页插画的源文件为 `books.svg`，界面加载由它导出的 636 × 510 像素无损 `books.webp`。
- `npm run build:android` 输出 `android/app/build/outputs/apk/debug/app-debug.apk`。分发到应用商店前请配置自己的持久签名。
- 推送到 `main` 后，工作流会运行回归测试、构建 APK、核对签名和打包内容。手动运行时可勾选 `test_apk`，或在推送的提交信息中加入 `[test-apk]`，在临时 Android 14 模拟器中安装 APK、检查系统返回和暂停流程。该项需要线上页面可用。
- 添加题库时，在 `index.html` 中于 `courses.js` 之前加载脚本，将科目注册到 `COURSES`，同步更新 `sw.js` 的离线资源和缓存版本、构建校验及相应测试。已有科目和题目 ID 应保持稳定。

## 设计参考

界面沿用现有原生 JavaScript 和 Capacitor。蓝白主题、日夜配色和不同屏宽的导航参考了 [Now in Android](https://github.com/android/nowinandroid) 与 [Reply](https://github.com/android/compose-samples/tree/main/Reply)。返回行为参考了 [Android 导航原则](https://developer.android.com/guide/navigation/principles)、[Ionic 的返回按钮](https://github.com/ionic-team/ionic-framework/tree/main/core/src/components/back-button) 和 [Capacitor App](https://capacitorjs.com/docs/v6/apis/app)。图标和插画随应用本地加载。
