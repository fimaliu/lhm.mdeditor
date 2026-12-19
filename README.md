# Markdown 阅读与编辑器

一个 Chrome 扩展（Manifest V3），让你在浏览器中直接打开 `.md` 文件进行阅读与编辑：侧边目录 + 渲染视图、分屏编辑实时预览、一键保存回原文件。

中文 | [English](./README.en.md)

**[下载最新版 v1.4.1（zip）](./dist/lhm-mdeditor-v1.4.1.zip)** — 解压后按下方「安装」步骤加载即可使用。

markdown 文件在 chrome 中查看编辑的效果界面：

<img width="1146" height="758" alt="image" src="https://github.com/user-attachments/assets/f07b49a5-d170-4541-939c-eba9a2759b08" />

## 功能特性

- **直接阅读**：在地址栏打开本地或在线的 `.md` / `.markdown` / `.mdown` 文件，自动将 Chrome 的纯文本展示替换为渲染视图
- **侧边目录**：根据标题自动生成，支持折叠 / 展开、关键词搜索、滚动时自动高亮当前章节
- **在线编辑**：分屏编辑器 + 实时预览（120ms 防抖），编辑区与预览区按比例同步滚动
- **Markdown 工具栏**：标题层级循环、加粗 / 斜体 / 删除线、引用、无序 / 有序 / 任务列表、链接、图片、行内代码、代码块、Mermaid 图表、表格、分隔线
- **Mermaid 图表**：` ```mermaid ` 代码块自动渲染为流程图 / 时序图等（本地内置 mermaid，编辑时实时重绘，语法错误时保留原代码块）
- **保存回原文件**：基于 File System Access API，`Ctrl/⌘+S` 直接写回原文件；不支持时自动降级为下载副本
- **演示模式**：全屏放大正文、隐藏目录与工具栏，附红色激光笔光标，适合投屏讲解
- **拖拽打开**：将 `.md` 文件直接拖入页面即可打开
- **安全渲染**：marked（GFM）解析后经 DOMPurify 消毒；UI 挂载在 Shadow DOM 中，不污染宿主页面样式
- **多语言界面**：支持简体中文、繁體中文、English、日本語、한국어、Deutsch、Français、ไทย 共 8 种语言，自动跟随浏览器语言，文案集中在 `_locales/` 维护
- **权限引导**：弹窗检测到未开启「允许访问文件网址」时显示提示，可一键跳转扩展详情页开启（安装时不再自动打开页面，以符合 Chrome 商店自动安装测试要求）
- **纯本地运行**：无构建步骤、无网络请求、不收集任何数据

## 安装

### 方式一：下载发行包（推荐）

1. 下载 [lhm-mdeditor-v1.4.1.zip](./dist/lhm-mdeditor-v1.4.1.zip)（位于 `dist/` 目录），解压到任意文件夹；
2. 打开 `chrome://extensions`，开启右上角「开发者模式」；
3. 点击「加载已解压的扩展程序」，选择刚才解压出的文件夹；
4. 在扩展卡片上点击「详细信息」，开启「允许访问文件网址」（阅读本地文件必需）。

### 方式二：从源码加载

1. 克隆或下载本仓库到本地；
2. 打开 `chrome://extensions`，开启右上角「开发者模式」；
3. 点击「加载已解压的扩展程序」，选择本项目目录；
4. 同样需要开启「允许访问文件网址」。

> 提示：Chrome 不支持双击直接安装第三方扩展，请按上述「加载已解压的扩展程序」方式安装；安装后请保留解压出的文件夹，不要删除或移动。

## 使用方法

### 阅读

- 开启「允许访问文件网址」后，在地址栏直接打开本地文件，例如 `file:///Users/you/docs/readme.md`；
- 或点击扩展图标 →「打开 Markdown 文件…」，在独立查看器中选择文件，或将文件拖拽进页面；
- 在线的 `.md` 链接（`http://` / `https://`）同样会自动渲染。

### 编辑与保存

- 点击右上角「编辑」进入分屏编辑模式，预览随输入实时更新；
- 使用工具栏快速插入 Markdown 语法；编辑器中 `Tab` 插入两个空格；
- `Ctrl/⌘+S` 或点击「保存」：首次保存需在系统对话框中选中原文件以授权写入，之后即可直接写回；
- 有未保存修改时顶栏显示「● 未保存」，关闭页面会弹出确认提示；
- 不支持 File System Access API 的环境会降级为下载副本到下载目录。

### 演示模式

- 点击「播放」：进入全屏、隐藏目录与顶栏、正文放大，并切换为激光笔光标；
- 按 `Esc` 或点击右上角「停止播放」退出。

### 快捷键

| 快捷键 | 作用 |
| --- | --- |
| `Ctrl/⌘ + S` | 保存（编辑模式下） |
| `Tab` | 编辑器中插入两个空格 |
| `Esc` | 退出演示模式 / 清空目录搜索 |
| `Enter` | 目录搜索中跳转到第一个匹配项 |

## 项目结构

```
.
├── _locales/          # 界面文案（en / zh_CN / zh_TW / ja / ko / de / fr / th）
├── manifest.json      # MV3 配置：popup、background 与 content script 注入规则
├── background.js      # Service Worker：记录「允许访问文件网址」引导标记，由 popup 展示提示
├── content.js         # 拦截纯文本展示的 .md 页面，挂载阅读/编辑视图
├── viewer-core.js     # 核心 UI（MDViewer.mount），content script 与独立页面共用
├── viewer.html        # 独立查看器页面（由 popup 打开）
├── viewer.js          # 独立查看器入口
├── popup.html         # 扩展图标弹窗
├── popup.js           # 弹窗逻辑：打开独立查看器、检测文件访问权限
├── icons/             # 扩展图标（16 / 48 / 128）
├── lib/
│   ├── marked.min.js  # Markdown 解析器（GFM）
│   ├── purify.min.js  # DOMPurify HTML 消毒
│   └── mermaid.min.js # Mermaid 图表渲染
├── STORE_LISTING.md   # Chrome 商店上架资料（简介 / 详细说明 / 权限与隐私声明）
└── dist/              # 发行包（lhm-mdeditor-v<版本号>.zip）与打包脚本 build-zip.ps1
```

## 工作原理

1. `content.js` 在 `document_idle` 时检测当前页面是否为纯文本展示的 Markdown（依据 `contentType` 或页面仅含单个 `<pre>`），提取源码后调用 `MDViewer.mount` 重建页面；解析库缺失等异常时回退为纯文本展示。
2. `viewer-core.js` 在 Shadow DOM 中构建完整 UI：`marked.parse` → `DOMPurify.sanitize` → 渲染，提取标题生成目录并监听滚动高亮。
3. 文件读写使用 File System Access API（`showOpenFilePicker` / `showSaveFilePicker`）：首次保存授权后复用文件句柄，实现免对话框直接写回。

## 兼容性与限制

- 需要支持 File System Access API 的 Chromium 系浏览器（Chrome / Edge 86+）；其他浏览器可阅读与编辑，保存降级为下载副本；
- 阅读本地文件必须开启「允许访问文件网址」；
- 从网络地址打开的文件无法写回服务器，保存时写入你选择的本地文件；
- 代码块为纯文本渲染，暂无语法高亮。

## 开发

无构建步骤、无需安装依赖（marked、DOMPurify 与 mermaid 已内置于 `lib/`）。修改代码后在 `chrome://extensions` 点击本扩展的「重新加载」即可生效。

界面文案通过 `chrome.i18n` 从 `_locales/` 读取，默认语言为 `en`；新增语言只需添加对应的 `_locales/<locale>/messages.json` 目录。

打包发行：更新 `manifest.json` 中的 `version` 后，在 Windows（PowerShell）下运行打包脚本：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File dist\build-zip.ps1
```

脚本会自动从源码同步扩展文件到 `dist/package/`（仅含运行所需文件，排除 README、图标源文件等），并生成 `dist/lhm-mdeditor-v<版本号>.zip`：zip 根目录直接包含 `manifest.json`，内部路径使用正斜杠，符合 Chrome 商店上传要求。

macOS / Linux 下也可直接用 zip：

```bash
zip -r dist/lhm-mdeditor-v1.4.1.zip manifest.json background.js content.js viewer-core.js viewer.html viewer.js popup.html popup.js lib _locales icons/icon16.png icons/icon48.png icons/icon128.png -x "*.DS_Store"
```

发布到 Chrome 应用商店：将该 zip 直接上传至 [Chrome Web Store 开发者控制台](https://chrome.google.com/webstore/devconsole)（无需解压）。商店简介、详细说明、权限用途与隐私声明等上架文案已整理在 [STORE_LISTING.md](./STORE_LISTING.md)，可直接复制粘贴；首次发布还需上传截图。

> 注意：扩展不可在安装时（`onInstalled`）自动打开 `chrome://` 页面，否则会导致商店在 Linux 上的自动安装测试失败（v1.4.1 已修复）；打包请使用 `dist/build-zip.ps1`，勿用 `Compress-Archive`（其 zip 内部路径为反斜杠，同样会导致 Linux 安装失败）。
>
> 另：mermaid 10.9.3 官方产物内含 1 个裸 U+FFFF 码点（Unicode 非字符），Chromium 会拒绝加载并报 “It isn't UTF-8 encoded”（v1.4.1 已将其替换为等价转义序列 `\uFFFF` 修复）；升级或引入 `lib/` 第三方库后建议扫描非字符码点（U+FDD0–FDEF、各平面 xFFFE/xFFFF），避免 content script 注入失败。

## 隐私

本扩展不收集、存储、传输或出售任何用户数据：Markdown 的解析、渲染与编辑全部在浏览器本地完成，无网络请求、无统计埋点；文件读写仅在用户通过系统对话框明确选择文件后经 File System Access API 进行；`chrome.storage.local` 中仅保存一个布尔型引导标记（是否已开启「允许访问文件网址」）。所有第三方库均内置于扩展包，不使用远程代码。
