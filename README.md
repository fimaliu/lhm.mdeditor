# Markdown 阅读与编辑器

一个 Chrome 扩展（Manifest V3），让你在浏览器中直接打开 `.md` 文件进行阅读与编辑：侧边目录 + 渲染视图、分屏编辑实时预览、一键保存回原文件。

中文 | [English](./README.en.md)

**[下载最新版 v1.3.0（zip）](./release/lhm-mdeditor-v1.3.0.zip)** — 解压后按下方「安装」步骤加载即可使用。

markdown 文件在 chrome 中查看编辑的效果界面：

<img width="1146" height="758" alt="image" src="https://github.com/user-attachments/assets/f07b49a5-d170-4541-939c-eba9a2759b08" />

## 功能特性

- **直接阅读**：在地址栏打开本地或在线的 `.md` / `.markdown` / `.mdown` 文件，自动将 Chrome 的纯文本展示替换为渲染视图
- **侧边目录**：根据标题自动生成，支持折叠 / 展开、关键词搜索、滚动时自动高亮当前章节
- **在线编辑**：分屏编辑器 + 实时预览（120ms 防抖），编辑区与预览区按比例同步滚动
- **Markdown 工具栏**：标题层级循环、加粗 / 斜体 / 删除线、引用、无序 / 有序 / 任务列表、链接、图片、行内代码、代码块、表格、分隔线
- **保存回原文件**：基于 File System Access API，`Ctrl/⌘+S` 直接写回原文件；不支持时自动降级为下载副本
- **演示模式**：全屏放大正文、隐藏目录与工具栏，附红色激光笔光标，适合投屏讲解
- **拖拽打开**：将 `.md` 文件直接拖入页面即可打开
- **安全渲染**：marked（GFM）解析后经 DOMPurify 消毒；UI 挂载在 Shadow DOM 中，不污染宿主页面样式
- **中英双语**：界面自动跟随浏览器语言（中文 / English），文案集中在 `_locales/` 维护
- **纯本地运行**：无构建步骤、无网络请求、不收集任何数据

## 安装

### 方式一：下载发行包（推荐）

1. 下载 [lhm-mdeditor-v1.3.0.zip](./release/lhm-mdeditor-v1.3.0.zip)（位于 `release/` 目录），解压到任意文件夹；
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
├── _locales/
│   ├── en/messages.json      # 英文文案
│   └── zh_CN/messages.json   # 中文文案
├── manifest.json      # MV3 配置：popup 与 content script 注入规则
├── content.js         # 拦截纯文本展示的 .md 页面，挂载阅读/编辑视图
├── viewer-core.js     # 核心 UI（MDViewer.mount），content script 与独立页面共用
├── viewer.html        # 独立查看器页面（由 popup 打开）
├── viewer.js          # 独立查看器入口
├── popup.html         # 扩展图标弹窗
├── popup.js           # 弹窗逻辑：打开独立查看器
├── lib/
│   ├── marked.min.js  # Markdown 解析器（GFM）
│   └── purify.min.js  # DOMPurify HTML 消毒
└── release/           # 发行包（lhm-mdeditor-v<版本号>.zip）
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

无构建步骤、无需安装依赖（marked 与 DOMPurify 已内置于 `lib/`）。修改代码后在 `chrome://extensions` 点击本扩展的「重新加载」即可生效。

界面文案通过 `chrome.i18n` 从 `_locales/` 读取，默认语言为 `zh_CN`；新增语言只需添加对应的 `_locales/<locale>/messages.json` 目录。

打包发行：更新 `manifest.json` 中的 `version` 后，将扩展文件压缩为带版本号的 zip 放入 `release/`：

```bash
zip -r release/lhm-mdeditor-v1.3.0.zip manifest.json content.js viewer-core.js viewer.html viewer.js popup.html popup.js lib _locales -x "*.DS_Store"
```
