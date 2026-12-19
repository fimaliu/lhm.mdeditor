# Chrome Web Store 上架资料 / Store Listing Kit

本文件为 v1.4.0 上架 [Chrome Web Store 开发者控制台](https://chrome.google.com/webstore/devconsole) 所需的文案与审核声明，中英双语，可直接复制粘贴到对应表单。

This file contains the listing copy and review declarations for publishing v1.4.0 to the Chrome Web Store Developer Dashboard, in English and Chinese, ready to paste.

---

## 1. 基本信息 / Basics

| 项目 / Field | 值 / Value |
| --- | --- |
| 名称 / Name | Markdown Reader & Editor（中文：Markdown 阅读与编辑器） |
| 类别 / Category | Productivity（效率工具） |
| 语言 / Languages | English（默认）, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, ไทย |
| 版本 / Version | 1.4.0 |
| 发布包 / Package | `dist/lhm-mdeditor-v1.4.0.zip` |

## 2. 简介 / Short description（≤ 132 字符，与 manifest description 一致）

**English**

> Open .md files in Chrome with sidebar TOC and rendered view. Edit in-browser with live preview and save back to the original file.

**简体中文**

> 在 Chrome 中直接打开 .md 文件阅读（侧边目录 + 渲染视图），并支持在线编辑、实时预览同步、保存回原文件。

## 3. 详细说明 / Detailed description

**English**

> Markdown Reader & Editor turns Chrome into a comfortable Markdown reader and editor. Open any local or online `.md` / `.markdown` / `.mdown` file and the plain-text page is instantly replaced with a clean, rendered view.
>
> ■ Reading
> • Sidebar table of contents generated from headings — collapsible, searchable, with scroll-synced highlighting of the current section
> • Mermaid code blocks render as flowcharts / sequence diagrams (mermaid is bundled locally)
> • Safe rendering: parsed with marked (GFM) and sanitized by DOMPurify; the UI lives in a Shadow DOM so page styles stay untouched
>
> ■ Editing
> • Split-pane editor with live preview (120 ms debounce) and proportional scroll sync
> • Markdown toolbar: headings, bold / italic / strikethrough, blockquote, lists (incl. task lists), link, image, inline code, code block, Mermaid, table, horizontal rule
> • Ctrl/⌘+S saves straight back to the original file via the File System Access API (falls back to downloading a copy when unsupported)
>
> ■ Extras
> • Presentation mode: fullscreen zoomed view with a laser-pointer cursor, great for screen sharing
> • Drag & drop a .md file onto the viewer page to open it
> • Multilingual UI in 8 languages, following your browser language automatically
>
> ■ Privacy
> Everything runs locally: no network requests, no analytics, no data collection. To read local files, enable "Allow access to file URLs" on the extension's details page (the extension guides you there after installation).

**简体中文**

> Markdown 阅读与编辑器把 Chrome 变成顺手的 Markdown 阅读器和编辑器。打开本地或在线的 `.md` / `.markdown` / `.mdown` 文件，纯文本页面会立即替换为整洁的渲染视图。
>
> ■ 阅读
> • 根据标题自动生成侧边目录：可折叠、可搜索，滚动时自动高亮当前章节
> • Mermaid 代码块自动渲染为流程图 / 时序图等（mermaid 已本地内置）
> • 安全渲染：marked（GFM）解析后经 DOMPurify 消毒；界面挂载在 Shadow DOM 中，不影响页面原有样式
>
> ■ 编辑
> • 分屏编辑器 + 实时预览（120ms 防抖），编辑区与预览区按比例同步滚动
> • Markdown 工具栏：标题、加粗 / 斜体 / 删除线、引用、无序 / 有序 / 任务列表、链接、图片、行内代码、代码块、Mermaid、表格、分隔线
> • Ctrl/⌘+S 基于 File System Access API 直接保存回原文件（不支持的环境自动降级为下载副本）
>
> ■ 更多
> • 演示模式：全屏放大正文，附激光笔光标，适合投屏讲解
> • 将 .md 文件拖入查看器页面即可打开
> • 8 种语言界面，自动跟随浏览器语言
>
> ■ 隐私
> 一切均在本地运行：无网络请求、无统计埋点、不收集任何数据。阅读本地文件需在扩展详情页开启「允许访问文件网址」（安装后扩展会自动引导）。

## 4. 权限用途声明 / Permission justifications

### 4.1 当前版本（v1.4.0）实际声明的权限 —— 直接粘贴以下内容

v1.4.0 的 manifest 仅声明 `storage`，主机访问范围来自 content_scripts 的匹配规则（仅限 Markdown 文件路径），**未声明** `activeTab`、`scripting` 或 `<all_urls>`。

The v1.4.0 manifest only declares `storage`; host access comes solely from content-script match patterns restricted to Markdown file paths. `activeTab`, `scripting` and `<all_urls>` are NOT declared.

**storage**

> English: The storage permission is used only to keep a single local onboarding flag ("needFileAccess") that records whether the user has enabled "Allow access to file URLs". It lets the popup show a guidance hint until the switch is turned on. No user data, browsing history or file content is ever stored.
>
> 中文：storage 权限仅用于保存一个本地引导标记（needFileAccess），记录用户是否已开启「允许访问文件网址」，以便弹窗在开关开启前显示引导提示。不存储任何用户数据、浏览历史或文件内容。

**Host permission（content_scripts 匹配：`file:///*.md`、`file:///*.markdown`、`file:///*.mdown`、`http://*/*.md`、`https://*/*.md`）**

> English: Host access is limited to URLs whose path ends in .md / .markdown / .mdown. On exactly those pages the content script detects Chrome's plain-text Markdown display and replaces it with the rendered reader/editor UI — this is the extension's single purpose. It never runs on other pages, never reads page content on non-Markdown URLs, and never transmits any data.
>
> 中文：主机访问仅限路径以 .md / .markdown / .mdown 结尾的 URL。内容脚本只在这些页面上检测 Chrome 的纯文本 Markdown 展示并替换为渲染后的阅读/编辑界面——这是扩展的唯一用途。脚本不会在其他页面运行，不读取非 Markdown 页面的内容，也不传输任何数据。

**「允许访问文件网址」/ "Allow access to file URLs"**

> English: Reading local .md files requires the user to manually enable "Allow access to file URLs" in chrome://extensions. The extension cannot toggle this itself; it only detects the state and opens its own details page to guide the user.
>
> 中文：阅读本地 .md 文件需要用户在 chrome://extensions 中手动开启「允许访问文件网址」。扩展无法自行切换该开关，仅检测状态并打开自身详情页进行引导。

### 4.2 备用声明：activeTab / scripting / 全站主机权限（仅在未来版本声明时使用）

> ⚠️ 注意：v1.4.0 **没有**声明这三项权限，请勿将本节内容填入当前版本的审核表单。Chrome 政策要求每项权限都有实际用途，声明未使用的权限会导致审核被拒。以下文本供未来版本（如改为点击图标后按需注入、或支持任意路径的 Markdown 页面）声明对应权限时使用。
>
> ⚠️ Note: v1.4.0 does NOT declare these three permissions. Do not paste this section into the current submission — declaring unused permissions violates Chrome Web Store policy and leads to rejection. Use these texts only in a future version that actually declares and uses them.

**activeTab**

> English: activeTab is used to grant temporary, user-initiated access to the current tab only when the user clicks the extension icon or invokes the extension on a Markdown page. It allows the extension to render/edit the Markdown file the user is actively viewing, without any persistent access to browsing activity. Access expires when the user navigates away or closes the tab.
>
> 中文：activeTab 仅在用户点击扩展图标或对当前 Markdown 页面主动调用扩展时，授予对当前标签页的临时访问权限，用于渲染/编辑用户正在查看的 Markdown 文件。扩展不会持续访问任何浏览活动，权限在用户跳转或关闭标签页后即失效。

**scripting**

> English: The scripting permission is used to inject the bundled Markdown viewer/editor scripts (marked, DOMPurify, mermaid and the viewer UI) into the current Markdown tab on explicit user action, replacing Chrome's plain-text display with the rendered view. Only scripts packaged inside the extension are injected; no remote code is ever fetched or executed.
>
> 中文：scripting 权限用于在用户明确操作时，将扩展内置的 Markdown 查看/编辑脚本（marked、DOMPurify、mermaid 与查看器 UI）注入当前 Markdown 标签页，把 Chrome 的纯文本展示替换为渲染视图。仅注入扩展包内的脚本，绝不加载或执行任何远程代码。

**全站主机权限 / Host permission `<all_urls>`**

> English: Markdown files can be served from any domain and any path (e.g. raw file links on code-hosting sites, wikis and documentation servers), so the extension needs broad host access to detect and render plain-text Markdown pages wherever the user opens them. The content logic only activates on pages that are plain-text Markdown documents; it does not read, collect or transmit content from other pages, and all processing happens locally.
>
> 中文：Markdown 文件可能托管在任意域名与路径下（如代码托管平台的 raw 链接、Wiki 与文档服务器），因此扩展需要较宽的主机访问范围，以便在用户打开的任何位置检测并渲染纯文本 Markdown 页面。内容逻辑仅在纯文本 Markdown 文档页面上激活，不读取、收集或传输其他页面的内容，所有处理均在本地完成。

## 5. 单一用途 / Single purpose

> English: This extension has a single purpose: to let users read and edit Markdown (.md) files in Chrome, with a rendered view, sidebar TOC, live-preview editing and saving back to the original file.
>
> 中文：本扩展的唯一用途是让用户在 Chrome 中阅读与编辑 Markdown（.md）文件，提供渲染视图、侧边目录、实时预览编辑与保存回原文件。

## 6. 隐私与数据使用 / Privacy & data usage

**数据收集声明（勾选"不收集任何数据"）/ Data collection: check "does not collect any data"**

> English: The extension does not collect, store, transmit or sell any user data. All Markdown parsing, rendering and editing happen locally in the browser. File reads/writes occur only through the File System Access API after the user explicitly picks a file in the system dialog. The only value kept in chrome.storage.local is a boolean onboarding flag. There are no analytics, no tracking, no network requests.
>
> 中文：本扩展不收集、存储、传输或出售任何用户数据。Markdown 的解析、渲染与编辑全部在浏览器本地完成。文件读写仅在用户通过系统对话框明确选择文件后，经 File System Access API 进行。chrome.storage.local 中仅保存一个布尔型引导标记。无统计、无追踪、无网络请求。

**远程代码 / Remote code**

> English: No remote code is used. All libraries (marked, DOMPurify, mermaid) are bundled in the extension package under lib/; nothing is downloaded or eval'd from remote sources.
>
> 中文：不使用远程代码。所有第三方库（marked、DOMPurify、mermaid）均内置于扩展包 lib/ 目录，不从远程加载或执行任何代码。

**隐私政策链接 / Privacy policy URL**

不收集数据的扩展通常无需单独的隐私政策页面；如控制台强制要求，可填写仓库地址并在 README 的隐私说明处锚定：
`https://github.com/fimaliu/lhm.mdeditor#隐私`（或上架后补充独立页面）。

## 7. 上架检查清单 / Submission checklist

- [ ] 上传 `dist/lhm-mdeditor-v1.4.0.zip`（zip 根目录直接包含 manifest.json）
- [ ] 商店列表：名称、简介（第 2 节）、详细说明（第 3 节）、类别 Productivity
- [ ] 至少 1 张 1280×800 或 640×400 截图（可用 README 中的效果图）
- [ ] 隐私惯例：权限用途按 4.1 节填写；数据收集勾选"不收集"；远程代码选"否"
- [ ] 勾选三项认证（单一用途、无远程代码、数据使用合规）
- [ ] 如面向本地文件场景，测试账号说明可留空（无登录功能）