# hexo-theme-school

一个将校园 / 班级纪念站点（原静态 HTML 站点）还原为 [Hexo](https://hexo.io/) 的主题。
在保留原主题视觉风格（顶部导航、首页轮播、公告喇叭、推荐分类、文章列表、侧边栏、文章页打赏与相关文章等）的基础上，增强了响应式体验，并加入了原生分页、深色 / 浅色模式、文字 Logo、人物档案样式、分类聚合页、可配置的首页分类过滤（`home_exclude_categories`）与本地搜索等能力。

> 原项目来源：基于 WordPress "Grace" 主题移植的静态纪念站点。
> 本仓库主题代码与示例配置已做脱敏处理，不包含真实站点信息、个人账号或人物照片。
> 主题配置以本仓库 [`_config.yml`](./_config.yml) 为准；本文只给配置节选，完整内容请直接查看该文件。
>
> **注意**：默认配置与 README 示例均为通用占位内容，实际使用时请按自己的站点填写信息并替换图片。

---

## 特性

- **高度还原原站**：沿用原主题的 `style.css` 与 Fontello 图标字体，保留顶部固定导航、首页轮播、公告喇叭、推荐分类、文章列表、侧边栏、文章页打赏、上一篇 / 下一篇、猜你喜欢等模块。
- **响应式布局**：桌面端固定顶部导航；≤991px 使用左侧抽屉菜单（汉堡按钮、二级菜单展开、遮罩与 ESC 关闭）；≤359px 缩小文字 Logo、收紧右栏按钮，320px 宽度下不与主题切换按钮重叠（详见「响应式与窄屏顶栏」）。
- **首页模块化**：轮播图、公告卡（`hot_articles`）、推荐分类图、文章列表、原生分页与侧边栏。
- **原生分页**：首页、归档、分类、标签页使用 Hexo / `hexo-pagination` 原生分页（`layout/_partial/pagination.ejs`）；首页第 2 页为 `/page/2/`。
- **深色 / 浅色模式**：首次访问跟随系统 `prefers-color-scheme`；用户手动切换后写入 `localStorage`（键名 `school-theme`）并在后续访问记忆；顶栏提供切换按钮。
- **文字 Logo**：`logo` 为纯文本，同时用于顶栏 Logo 与首页公告大卡片，不再作为图片路径使用。
- **人物档案**：通过 front matter 的 `rw_profile` / `rw_sideways` 与 `source/css/rw-profile.css`，提供档案卡、性格标签、事实列表、喜好表格、故事卡片、手写原图等样式，并适配深色模式。
- **分类聚合页**：`layout/category-page.ejs` 读取页面的 `category` 字段，把某个 Hexo 分类下的全部文章聚合到自定义路径（如 `/renwu/`、`/active/`），不分页。
- **可配置的首页分类过滤**：主题配置 `home_exclude_categories` 默认为 `['人物']`，同时作用于首页文章列表与 `slider.items` 为空时的自动轮播；设为 `[]` 可关闭过滤。被排除的文章仍可在分类聚合页、分类页、归档、搜索和猜你喜欢中访问。
- **本地搜索**：构建时生成 `/search.json`，搜索页在前端按标题、摘要、分类、标签、日期过滤（无需后端）；封面保留原始地址（站内路径或外链均可），分类链接使用真实层级路径（支持「活动 / 考试」等子分类）；站点未手动创建搜索页时会自动生成 `/search/`。
- **猜你喜欢**：内置 `related_posts` 助手，按共同标签（5 分）、共同分类（3 分）评分，再按时间邻近度与日期排序，不需要额外插件。
- **文章页增强**：分类、作者、日期、点赞数展示，微信打赏弹窗，上一篇 / 下一篇，猜你喜欢，以及可选的 giscus / Valine 评论。
- **性能优化**：图标字体 `preload` + `font-display: swap`、图片原生懒加载、`app.js` `defer`、滚动监听 `passive` + `requestAnimationFrame`、长列表 `content-visibility` 按需渲染等（详见「性能优化说明」）。

---

## 目录结构

```
hexo-theme-school/
├── _config.yml                    # 主题配置（全部字段）
├── README.md
├── languages/                     # 预留的多语言目录（当前为空，未接入 i18n）
├── layout/
│   ├── index.ejs                  # 首页（轮播、推荐分类、文章列表 + 分页、侧边栏）
│   ├── post.ejs                   # 文章页（打赏、上下篇、猜你喜欢、评论）
│   ├── page.ejs                   # 独立页面（关于我们、隐私说明、公告等）
│   ├── category-page.ejs          # 分类聚合页（读取 page.category）
│   ├── archive.ejs                # 归档
│   ├── category.ejs               # Hexo 自动分类页
│   ├── tag.ejs                    # 标签页
│   ├── search.ejs                 # 搜索页
│   └── _partial/
│       ├── head.ejs               # <head>、深色模式首屏脚本、预加载与样式
│       ├── header.ejs             # 文字 Logo、导航、主题切换、公告、搜索入口
│       ├── footer.ejs             # 页脚、全屏搜索、SCHOOL_CONFIG 与脚本
│       ├── sidebar.ejs            # 侧边栏（图片推荐 / 人物标签 / 关注我们）
│       ├── slider.ejs             # 首页轮播 + 首页公告卡区域
│       ├── hot-articles.ejs       # 首页右侧「公告」块
│       ├── recommend.ejs          # 首页推荐分类图
│       ├── post-item.ejs          # 文章列表项（缩略图、摘要、likes）
│       ├── list-page.ejs          # 归档 / 分类 / 标签 / 分类聚合页通用列表
│       ├── pagination.ejs         # Hexo 原生分页
│       ├── related.ejs            # 猜你喜欢
│       ├── comments.ejs           # giscus / Valine 评论
│       ├── analytics.ejs          # 第三方统计脚本
│       └── load-more.ejs          # 遗留文件：当前未被任何模板引用
├── scripts/
│   ├── home-index.js              # 首页生成器：按 home_exclude_categories 过滤、sticky、原生分页
│   └── theme-helpers.js           # post_image / post_excerpt / related_posts / 搜索页与 search.json（含 categoryLinks）
└── source/
    ├── css/
    │   ├── style.css              # 原主题样式
    │   ├── optimize.css           # 性能优化与交互补充
    │   ├── dark-mode.css          # 深色模式
    │   ├── rw-profile.css         # 人物档案样式（按需加载）
    │   ├── bootstrap.min.css
    │   ├── animate.css
    │   ├── fontello.css
    │   └── owl.carousel.css
    ├── js/
    │   ├── app.js                 # 重写的主脚本（原生 JS）
    │   ├── jquery.js              # 仅用于轮播初始化
    │   └── owl.carousel.min.js
    ├── font/                      # fontello.eot / .woff / .ttf
    └── img/                       # favicon、默认头像、缩略图、社交图标等
```

`languages/` 当前为空；`_partial/load-more.ejs` 是旧版遗留文件，没有任何模板引用（分页见「原生分页」）。

---

## 安装与构建

### 前置要求

- **Node.js**：Hexo 8.1.2 要求 `>= 20.19.0`。
- **Hexo**：8.x；来源项目使用 `hexo@^8.1.2`。
- **渲染器与生成器**：`hexo-renderer-ejs`（模板必需）、`hexo-renderer-marked`（Markdown 正文）、`hexo-generator-index`（为 `index_generator` 提供默认值与首页生成基础）、`hexo-generator-archive` / `hexo-generator-category` / `hexo-generator-tag`（归档 / 分类 / 标签页）、`hexo-pagination`（首页与列表分页，主题脚本直接 `require`）、`hexo-server`（本地预览）。
- **站点内容**：`menu`、`notice`、`sidebar`、`footer` 里的站内链接需要对应的页面或文章实际存在。例如 `/renwu/` 来自 `source/renwu/index.md`，`/guanyu/` 来自 `source/guanyu/index.md`；主题不会自动创建这些页面。
- **无构建步骤**：本仓库只是主题目录，不需要单独 `npm install` 或编译；依赖都安装在 Hexo 站点根目录。打包工具、CSS 预处理器都不是必需的。

### 1. 放置主题

在 Hexo 站点根目录执行（也可以手动复制目录）：

```bash
# 如果主题已托管到 Git 仓库
git clone https://example.com/your-name/hexo-theme-school.git themes/school
# 或者直接把本目录复制为 your-hexo-site/themes/school
```

目录名应与站点 `_config.yml` 的 `theme` 值一致；来源项目使用 `themes/school` + `theme: school`。

### 2. 安装依赖

下表版本与来源项目的 `package.json` 对齐（只列本主题及首页 / 预览 / 部署相关项，来源项目里用于默认主题的 `hexo-renderer-stylus`、`hexo-theme-landscape` 不是本主题所需）：

| 依赖 | 来源项目版本 | 用途 |
| --- | --- | --- |
| `hexo` | `^8.1.2` | 站点框架（Node.js `>=20.19.0`） |
| `hexo-renderer-ejs` | `^2.0.0` | 渲染 `layout/*.ejs`，必需 |
| `hexo-renderer-marked` | `^7.0.0` | 渲染 Markdown 正文 |
| `hexo-generator-index` | `^4.0.0` | 为 `index_generator` 提供默认值与首页生成基础；来源项目保留，首页内容由主题 `scripts/home-index.js` 注册的同名 `index` 生成器接管 |
| `hexo-generator-archive` | `^2.0.0` | `/archives/` 归档页 |
| `hexo-generator-category` | `^2.0.0` | `/categories/<分类>/` 分类页 |
| `hexo-generator-tag` | `^2.0.0` | `/tags/<标签>/` 标签页 |
| `hexo-pagination` | `^3.0.0` | `scripts/home-index.js` 直接 `require`，不要漏装 |
| `hexo-server` | `^3.0.0` | `hexo server` 本地预览 |
| `hexo-deployer-git` | `^4.0.0` | 可选：`hexo deploy` / `npm run deploy` |

```bash
npm install --save \
  hexo@^8.1.2 \
  hexo-renderer-ejs@^2.0.0 hexo-renderer-marked@^7.0.0 \
  hexo-generator-index@^4.0.0 hexo-generator-archive@^2.0.0 \
  hexo-generator-category@^2.0.0 hexo-generator-tag@^2.0.0 \
  hexo-pagination@^3.0.0 hexo-server@^3.0.0
# 需要 git 部署时再装：npm install --save hexo-deployer-git@^4.0.0
```

> Windows PowerShell 不支持 `\` 续行，请把上面的命令写成一行。

`hexo-pagination` 与 `hexo-generator-index` 请都保留：`scripts/home-index.js` 直接 `require('hexo-pagination')`；`hexo-generator-index` 负责在加载时补全 `index_generator` 的默认值并注册首页生成器，其 `index` 注册随后会被主题 `scripts/home-index.js` 的同名生成器接管（主题脚本也内置了缺省回退）。

### 3. 配置站点根 `_config.yml`

站点根配置示例如下（`url` 请换成自己的站点地址）：

```yaml
title: 示例站点-纪念网站
subtitle: 记忆中的青春
author: 示例作者
language: zh-CN
timezone: Asia/Shanghai
url: https://example.com         # 部署到自己的域名时请替换
root: /
permalink: :year/:month/:day/:title/

theme: school

# 首页生成器读取；缺省时主题有回退，这里显式配置
index_generator:
  path: ''
  per_page: 10
  order_by: -date

# 归档 / 分类 / 标签页的分页
per_page: 10
pagination_dir: page

# 分类目录可按需调整（搜索页使用 search.json 中的真实分类路径）
category_dir: categories
tag_dir: tags
```

要点：

- `theme: school` 指向主题目录（`themes/school`）；目录改名时同步改这里。
- `index_generator` 建议显式配置：`path: ''` 表示首页在 `/`；`per_page` 是首页每页文章数；`order_by: -date` 按日期倒序。若缺少该配置块，`scripts/home-index.js` 会回退为 `order_by: -date`、`per_page` 取站点 `per_page`（再缺省为 10）、`path: ''`。
- 首页分页地址由 `index_generator.pagination_dir` 或站点 `pagination_dir` 决定（当前为 `page`，所以是 `/page/2/`）。
- 站点 `per_page` 控制归档、分类、标签页每页文章数；设为 `0` 会关闭对应分页（只生成单页）。
- 搜索页的分类链接使用 `search.json` 中每个分类的真实 `path`（`categoryLinks`），因此 `category_dir` 可以按需修改，不再依赖固定的 `categories/` 前缀。
- 首页 `<title>` 的副标题以站点根 `_config.yml` 的 `subtitle` 为准；站点没有设置时回退到主题配置的 `subtitle`。
- 文章的 `/posts/example.html` 等自定义地址由文章 front matter 的 `permalink` 指定，不是由站点 `permalink` 规则生成；菜单、侧边栏、通知链接依赖对应页面的实际路径（见「文章 front matter」）。

### 4. 生成与预览

```bash
# 通用 Hexo 站点
npx hexo clean
npx hexo generate
npx hexo server        # 默认 http://localhost:4000

# 若站点已把命令封装为 npm scripts
npm run clean          # hexo clean
npm run build          # hexo generate
npm run server         # hexo server
```

若已全局安装 `hexo`，可把 `npx hexo` 换成 `hexo`。构建后可检查：

- `/` 与 `/page/2/`：首页列表与原生分页；
- `/renwu/`、`/active/`：`category-page` 聚合页；
- `/search/` 与 `/search.json`：搜索页与搜索数据；
- `/archives/`、`/categories/人物/`：归档与 Hexo 自动分类页。

### 5. 部署（可选）

可通过 `hexo-deployer-git` 部署到 GitHub Pages 的 `gh-pages` 分支，并封装 `npm run deploy`。在站点根 `_config.yml` 配置好 `deploy` 后执行：

```bash
npm install --save hexo-deployer-git@^4.0.0
npx hexo clean && npx hexo deploy
# 或使用 npm scripts：npm run clean && npm run deploy
```

---

## 主题配置（`themes/school/_config.yml`）

完整配置以 [`_config.yml`](./_config.yml) 为准；下面是与当前文件一致的**节选**，仅省略重复条目。

```yaml
# ===== 以下为节选，完整内容以 _config.yml 为准 =====
subtitle: 记忆中的青春
logo: 示例站点             # 纯文本，不是图片路径
favicon: /img/favicon.ico
avatar: /img/admin.png

# 首页列表与自动轮播排除的分类（[] 关闭；未配置时默认 ['人物']）
home_exclude_categories:
  - 人物

menu:
  - { name: 首页, url: / }
  - { name: 人物, url: /renwu/ }
  - { name: 活动, url: /active/ }
  - { name: 致谢人名单, url: /thanks/ }
  - name: 关于
    url: /guanyu/
    children:
      - { name: 关于我们, url: /guanyu/ }
      - { name: 隐私说明, url: /yinsi/ }
  - { name: 公告, url: /gg/ }

notice:
  enable: true
  more_url: /gg/
  more_text: 更多
  items: []

slider:
  enable: true
  items: []

hot_articles:
  enable: true
  headline: 公告
  item: { title: 站点公告, url: /gg/ }
  titles: []

recommend:
  enable: true
  items: []

sidebar:
  music:
    enable: true
    title: 图片推荐
    tips: 点击封面可查看更多
    items: []
  tags:
    enable: true
    title: 人物标签
    items: []
  social:
    enable: true
    title: 关注我们！
    items: []

post:
  reward:
    enable: false
    title: 打赏站长
    image: ''
    text: 赞赏码
    tips: 感谢您的支持！
  related:
    enable: true
    title: 猜你喜欢
    count: 5
  prev_text: 上一篇
  next_text: 下一篇

comments:
  type: ''
  giscus:
    repo: ''
    repo_id: ''
    category: ''
    category_id: ''
    mapping: pathname
    theme: light
  valine:
    app_id: ''
    app_key: ''
    server_url: ''

footer:
  social: []
  nav:
    - { name: 首页, url: / }
    - { name: 人物, url: /renwu/ }
  copyright: © 2026 示例站点 All Copyright Reserved
  links:
    title: 友情链接：
    items: []

excerpt_length: 120
lazyload: true
back_to_top: true

analytics:
  enable: false
  script: ''
```

### 基础字段

| 配置项 | 当前值 | 说明 |
| --- | --- | --- |
| `logo` | `示例站点` | **纯文本** Logo，显示在顶栏；也用作首页公告大卡片的文字。不再接受图片路径作 Logo。 |
| `favicon` | `/img/favicon.ico` | 站点图标；缺省回退 `/img/favicon.ico`。 |
| `avatar` | `/img/admin.png` | 文章列表作者头像；缺省回退 `/img/admin.png`。 |
| `home_exclude_categories` | `['人物']` | 首页列表与自动轮播（`slider.items` 为空时）排除的分类名数组，按分类名精确匹配；未配置时默认 `['人物']`，设为 `[]` 关闭过滤。不影响手动 `slider.items`、分类页、归档、搜索与猜你喜欢。 |
| `subtitle` | `记忆中的青春` | 首页 `<title>` 的副标题回退项：站点根 `_config.yml` 设置了 `subtitle` 时以站点为准，未设置时使用这里的值；子页面标题不使用它。 |
| `excerpt_length` | `120` | 文章列表摘要的最大字符数（会先去掉 `<script>` / `<style>` 与 HTML 标签）；`search.json` 的摘要固定截取 200 字，不受此项影响。 |
| `back_to_top` | `true` | 是否启用「回到顶部」按钮；滚动超过 420px 后出现，`false` 时禁用。 |
| `lazyload` | `true` | 仅写入前端 `window.SCHOOL_CONFIG`，当前 `app.js` 没有读取它；模板始终输出 `loading="lazy"`、`decoding="async"`，关闭此开关不会关闭懒加载。 |
| `analytics` | `enable: false`、`script: ''` | 两项都满足时在 `<head>` 注入 `<script async src="...">`；只负责引入脚本，不绑定具体统计服务。 |

### 导航 `menu` 与顶部公告 `notice`

| 配置块 | 字段 | 说明 |
| --- | --- | --- |
| `menu` | `name`、`url`、`children[]` | `name` 为文字，`url` 为站内路径或完整 URL；有 `children` 时桌面端显示下拉二级菜单、移动端显示可展开子菜单。当前路径匹配时高亮。 |
| `notice` | `enable`、`items[]`、`more_url`、`more_text` | 只有 `enable` 为真且 `items` 非空时才显示喇叭。`items` 每项为 `{ date, title, url }`，`date` 原样输出；`more_url` 决定是否显示底部「更多」链接，`more_text` 缺省为「更多」。 |

- `menu` / `notice` 的链接经 `url_for` 处理，可适配 `root` 子路径；链接目标需要由站点内容提供（如 `/guanyu/` 页面、`/gg/` 页面）。
- 文章的自定义 `permalink`（如 `/posts/example.html`）可作为人物和图片推荐入口。

### 首页 `slider`、`hot_articles`、`recommend`

- **`slider`**：`enable` 为 `false` 时关闭；`items[]` 每项为 `{ image, category, title, url }`，可写站内或远程图片。
  - `items` 为空（或未配置）时自动取文章：先按 `home_exclude_categories` 排除分类（默认 `['人物']`；为 `[]` 时不过滤），取**最新 4 篇**，再跳过其中 `post_image` 取不到图的；因此最多 4 项、可能少于 4 项，按日期倒序，标题 / 分类 / 链接 / 首图自动填充。
  - 手写的 `slider.items` 不受 `home_exclude_categories` 影响，需要自行控制内容。
- **`hot_articles`**：`enable: true` 且提供 `item` 时才显示右侧公告卡。`headline` 缺省为「公告」；`item` 为 `{ title, url }`，卡片上方文字使用 `logo`；`titles[]` 为下方 `{ title, url }` 小标题列表。
- **`recommend`**：`enable !== false` 且 `items` 非空时显示；每项为 `{ image, category, title, url }`，模板按 `items` 数量循环输出（当前配置为 3 张）。
- **注意**：`slider` 与 `hot_articles` 同处 `_partial/slider.ejs` 的顶部区域。当 `slider.enable: false`，或最终没有任何轮播项（例如排除后最新 4 篇都取不到图）时，右侧公告卡也不会渲染。

### 侧边栏 `sidebar`

| 子块 | 字段 | 说明 |
| --- | --- | --- |
| `music` | `enable`、`title`、`tips`、`items[]` | 图片推荐（历史键名 `music`，当前标题为「图片推荐」）。`items` 每项为 `{ title, image, url, date }`；第一项显示为大图卡片，其余显示为右侧小图列表。`tips` 显示在标题下方；`title` 缺省「每日一曲」。 |
| `tags` | `enable`、`title`、`items[]` | **手动维护**的人物 / 关键词列表，不是自动标签云。每项 `{ name, url }`；当前标题为「人物标签」。 |
| `social` | `enable`、`title`、`items[]` | 关注我们。每项 `{ icon, image, text, label, url }`：`icon` 为 Fontello 类名，`image` 为图片路径，二者任选其一；`text` 为显示文字，`label` 用于提示 / 无障碍文本。 |

侧边栏各个子块分别在 `enable` 为真且 `items` 非空时显示。`music.items` 与 `social.items` 里的 `url` 是原样输出（不经过 `url_for`），站内链接请写成以 `/` 开头的站点路径（站点部署在子路径时需带 `root` 前缀）或完整 URL。

### 文章页 `post`

- `reward`：`enable: true` 时显示打赏按钮和弹窗。`image` 为赞赏码图片（经 `url_for`）；`text` 为弹窗标题，缺省「微信赞赏码」；`tips` 为底部提示，缺省「感谢您的支持！」；`title` 是打赏链接的 `title` 属性，缺省「打赏站长」。
- `related`：`enable` 控制是否输出「猜你喜欢」；`title` 为标题（缺省「猜你喜欢」），`count` 为条数（缺省 5）。算法见「猜你喜欢」。
- `prev_text` / `next_text`：上一篇 / 下一篇的文案，缺省分别为「上一篇」「下一篇」。

### 评论 `comments`

```yaml
comments:
  type: ''            # 'giscus'、'valine'，其余值或留空 = 不显示评论
  giscus:
    repo: ''          # 必填：owner/repo
    repo_id: ''
    category: ''
    category_id: ''
    mapping: pathname # 缺省 pathname
    theme: light      # 缺省 light
  valine:
    app_id: ''        # 必填
    app_key: ''
    server_url: ''
```

- 评论只在**文章页**（`layout/post.ejs`）输出，独立页面没有评论。
- 当前 `layout/_partial/comments.ejs` 只实现了 **giscus** 与 **Valine** 两种：`type: giscus` 需要 `giscus.repo`，`type: valine` 需要 `valine.app_id`；`type` 留空或为其它值时不会输出评论区。
- giscus 的 `theme` 是固定配置，不随本站深色 / 浅色模式自动切换；Valine 的 `placeholder` 文案在模板中固定为「留下你的足迹...」。

### 页脚 `footer`

- `social[]`：每项 `{ icon, image, label, url }`，`icon` 为 Fontello 类名、`image` 为图片路径，二者任选；`label` 用作 `title` / `alt`。`url` 原样输出。
- `nav[]`：每项 `{ name, url }`，经 `url_for` 输出。
- `copyright`：版权文字，原样输出。
- `links`：`title` 为前缀（缺省「友情链接：」），`items[]` 每项 `{ name, url }`；`url` 原样输出，为空或 `items` 为空时不显示。

---

## 内容与功能约定

### 文章 front matter

普通文章示例：

```markdown
---
title: 示例文章
date: 2025-07-11 12:00:00
author: 示例作者
categories: [活动, 考试]
permalink: posts/example.html
---
```

支持的 front matter 字段：

| 字段 | 说明 |
| --- | --- |
| `title` | 标题；用于页面 `<title>`、列表、自动轮播、猜你喜欢、搜索与归档。 |
| `date` | 日期时间；决定排序与展示（列表与文章页显示 `YYYY-MM-DD`）。 |
| `author` | 文章作者；缺省回退站点 `config.author`。作者头像统一取主题 `avatar`，不按文章区分。 |
| `categories` | 分类，字符串或数组；决定 `/categories/...` 分类页、列表与文章页的分类标签，并参与猜你喜欢评分；首页会按 `home_exclude_categories` 排除对应分类（默认排除「人物」）。 |
| `tags` | 标签数组；用于标签页与猜你喜欢评分（权重 5）。当前站点文章未使用标签。 |
| `permalink` | 可选，自定义文章 URL；例如 `/posts/example.html`。不写则按站点 `permalink` 规则生成。 |
| `cover` | 可选，封面图；取图优先级最高。 |
| `thumbnail` | 可选，缩略图；优先级第二。 |
| `photos` | 可选，图集数组；取第一项（字符串或数组形式均可），优先级第三。 |
| `likes` | 可选，点赞数展示值；文章列表与文章页显示它，未填写显示 `999+`。只是静态展示，主题不提供点赞统计后端。 |
| `sticky` | 可选，首页置顶权重（数字，默认 0）；值越大越靠前，只影响首页列表，不影响分类页、归档与猜你喜欢。 |
| `rw_profile` | 可选布尔；为真时给该页面额外加载 `rw-profile.css`，详见「人物档案」。 |
| `rw_sideways` | 可选布尔；为真时列表缩略图按 9:16 竖版旋转展示，详见「人物档案」。 |
| `description` / `keywords` | 可选，覆盖该页面 `<meta name="description">` / `keywords`。 |

### 图片选择顺序

文章列表缩略图、轮播自动取图、猜你喜欢配图、`search.json` 的 `image` 都走 `theme-helpers.js` 的 `post_image` / `extractImage`，优先级为：

```
front-matter.cover > front-matter.thumbnail > front-matter.photos 第一项 > 正文第一张 <img>
```

- 首页 / 列表的 `post_excerpt` 使用 `post.excerpt || post.content`（有 `<!-- more -->` 时摘要为标记之前的内容）；但 `extractImage` 在 `post.more` 存在时从 `post.more` 中找首图。按 Hexo 的语义，`post.more` 是 `<!-- more -->` **之后**的内容，没有该标记时才是完整正文。当前站点文章都没有使用 `<!-- more -->`，因此取到的就是正文首图；如果文章用了 `<!-- more -->` 且首图在标记之前，可能取不到，建议改用 `cover` 显式指定。
- 列表、轮播、猜你喜欢等模板通过 `post_image` 输出（内部经 `url_for`）；`search.json` 保留原始 `image` 值，由搜索页前端按外链 / 站内路径处理（见「搜索页与 `search.json`」）。
- 当前站点文章**没有**设置 `cover` / `thumbnail` / `photos`，列表缩略图实际来自正文第一张图片。

### 首页分类过滤（`home_exclude_categories`）与 `/renwu/` 聚合页

主题配置 `home_exclude_categories` 控制首页排除哪些分类：当前 `_config.yml` 中为 `- 人物`，未配置时默认也是 `['人物']`。匹配规则是分类名精确匹配——文章只要被归入数组中的任一分类名（`post.categories` 同时包含父级与子级分类，例如 `[人物, 学生]`）就会被排除，不做通配或子串匹配。

- 同时作用于首页文章列表（`scripts/home-index.js`，在分页之前过滤）与 `slider.items` 为空时的自动轮播（`layout/_partial/slider.ejs`）；两处都支持设为 `[]` 取消过滤。
- 只影响这两处；手动配置的 `slider.items` 不受影响。被排除的文章仍会出现在 `/renwu/` 这类聚合页、自动生成的 `/categories/...` 分类页（及其子分类页）、归档、搜索与猜你喜欢候选集中；如果文章设置了 `tags`，也会进入对应标签页。
- 排除生效时，首页文章数量会少于站点全部文章数，分页按过滤后的数量计算。修改配置后需要重新生成站点。

一种常见的分类约定是：人物文章使用 `categories: [人物, 学生]`（教师用 `[人物, 教师]`，人物公告用 `[人物, 公告]`），Hexo 会生成「人物 → 学生」这样的父子分类。因此 `home_exclude_categories: [人物]` 会把所有这些人物文章挡在首页与自动轮播之外，而「活动」等分类照常展示。

例如 `/renwu/` 聚合页可由 `source/renwu/index.md` 提供：

```markdown
---
title: 人物
layout: category-page
category: 人物
---
```

### 分类聚合页（`layout: category-page`）

- 模板 `layout/category-page.ejs` 用 `page.category || page.title` 作为分类名，在 `site.categories` 中查找并输出该分类全部文章，按日期倒序；**不分页**，一次列出全部（包含其子分类下的文章）。
- `title` 用于面包屑与 `<title>`；**页面正文不会被渲染**（模板不输出 `page.content`）。需要正文的页面请改用 `layout: page`。
- 可用 `source/renwu/index.md`（人物）与 `source/active/index.md`（活动）提供两个聚合页。
- Hexo 的 `hexo-generator-category` 仍会自动生成 `/categories/<分类名>/` 分类页（有分页）；`category-page` 只是额外提供 `/renwu/`、`/active/` 这类更友好的固定入口。

### 人物档案（`rw_profile` / `rw_sideways`）

人物档案文章在 front matter 中开启 `rw_profile: true`，正文用 `.rw-profile` 结构。示例 front matter：

```markdown
---
title: "示例人物——人物档案"
date: 2021-09-01 12:00:00
author: "示例人物"
categories: [人物, 学生]
permalink: posts/example-profile.html
rw_profile: true
rw_sideways: true
---
```

正文结构的精简示例：

```html
<div class="rw-profile">
  <div class="rw-hero">
    <span class="rw-kicker">FRIENDSHIP ARCHIVES · 示例站点</span>
    <h2>某某的人物档案</h2>
    <div class="rw-traits">
      <span class="rw-trait">开朗大方</span>
    </div>
  </div>

  <h2>个人小档案</h2>
  <ul class="rw-facts">
    <li><span class="rw-fact-label">星座</span><strong>双鱼座</strong></li>
  </ul>

  <h2>我的喜好</h2>
  <table class="table rw-table">
    <thead><tr><th>项目</th><th>档案内容</th></tr></thead>
    <tbody><tr><td>喜欢的颜色</td><td>绿</td></tr></tbody>
  </table>

  <h2>梦想与难忘回忆</h2>
  <div class="rw-stories">
    <div class="rw-story"><span class="rw-story-label">我的梦想</span><p>……</p></div>
  </div>

  <h2>手写档案原图</h2>
  <figure class="rw-card rw-card--sideways">
    <a class="rw-card-frame" href="原图地址" target="_blank" rel="noopener">
      <img src="原图地址" alt="手写档案原图" loading="lazy" decoding="async">
    </a>
    <figcaption>点击图片可查看原图</figcaption>
  </figure>

  <p class="rw-note">说明文字……</p>
</div>
```

两个 front matter 开关各管一件事：

- **`rw_profile: true`**：`head.ejs` 仅为该页面额外加载 `source/css/rw-profile.css`。它只负责加载样式，**不会自动生成结构**，正文必须自己写 `<div class="rw-profile">…</div>`；不开启时这些类没有对应样式。
- **`rw_sideways: true`**：文章进入列表（首页、归档、分类、标签、`category-page`）时，`post-item.ejs` 给缩略图加 `rw-thumb-sideways`，容器变为 9:16 并将图片旋转 -90°，用于把横向扫描的手写档案正向显示。**它只影响列表缩略图**，不会改变正文内的大图。
- 正文内手写原图卡片的旋转是另一个独立开关：在 `<figure>` 上手动使用 `rw-card--sideways`（可与 `rw_sideways: true` 同时使用）。不要混淆两者。
- 深色模式下 `dark-mode.css` 的「人物档案页」一节为这些组件提供配色，切换主题即可生效。
- 手写原图 `<img>` 的 `width` / `height` 应填写图片文件真实的像素尺寸（横向原图就写宽 > 高）；不要为了竖版展示而手动对调宽高。旋转与 9:16 裁切由 `.rw-card--sideways` / `rw-thumb-sideways` 的 CSS 完成，错误的尺寸声明会影响占位比例。

样式类一览（均来自 `source/css/rw-profile.css`）：

| 类名 / 结构 | 作用 |
| --- | --- |
| `.rw-profile` | 最外层容器，定义 `--rw-*` 变量；必须搭配 `rw_profile: true`。 |
| `.rw-hero`、`.rw-kicker`、`.rw-traits`、`.rw-trait`、`.rw-no-traits` | 顶部档案卡、英文小标题、性格标签；没有标签时用 `.rw-no-traits` 显示提示文字。 |
| `.rw-facts` + `li`（`.rw-fact-label`、`strong`） | 两列事实网格（移动端单列）。 |
| `.rw-table` | 喜好表格（与 Bootstrap 的 `.table` 一起使用）。 |
| `.rw-stories`、`.rw-story`、`.rw-story-label` | 「梦想与难忘回忆」卡片。 |
| `.rw-card`、`.rw-card-frame`、`.rw-card--sideways`、`figcaption` | 手写档案原图卡片；`rw-card--sideways` 会把图片旋转 90°。 |
| `.rw-note` | 底部说明文字（左侧竖线）。 |
| `.rw-quote`、`.rw-quote-caption` | 可选的引言样式；当前站点文章未使用，深色模式也没有专门覆盖。 |

### 独立页面

在站点 `source/` 下新建目录，front matter 指定 `layout: page`：

```markdown
---
title: 关于我们
layout: page
---
你好！这里是示例站点……
```

`source/guanyu/index.md` → `/guanyu/`；例如 `guanyu`、`thanks`、`yinsi`、`gg` 都可使用 `layout: page`。与文章页不同，独立页面只渲染标题与正文（带侧边栏），不显示打赏、上下篇、猜你喜欢与评论。

### 搜索页与 `search.json`

`scripts/theme-helpers.js` 注册了两个生成器：

- `school_search_json`：总是生成 `/search.json`，包含站点全部文章（**不经过 `home_exclude_categories` 过滤**），按日期倒序。每条字段为 `title`、`url`、`date`（`YYYY-MM-DD`）、`categories[]`（分类名，用于关键词匹配）、`categoryLinks[]`（`{ name, path }`，Hexo 中的真实层级分类路径，如 `categories/活动/考试/`）、`tags[]`、`image`（保留原始地址：可能是 `https://...` 外链、`/img/...` 或相对路径）、`excerpt`（纯文本前 200 字）。
- `school_search_page`：如果站点没有手动创建 `search/` 页面，就自动生成使用 `layout/search` 的 `/search/` 页；若你已在 `source/search/index.md` 自建页面（建议 `layout: search`），则保留你的页面，`search.json` 仍然会生成。

搜索完全在前端（`source/js/app.js` 的 `initSearchPage`）：

- 读取 `root + 'search.json'`（按 `config.root` 拼接，支持子路径部署）；对 `keywords` 做大小写不敏感的子串匹配，范围是标题、摘要、分类、标签、日期。
- 空关键词显示全部文章；搜索时用 `history.replaceState` 更新为 `/search/?keywords=...`（带 `root` 前缀），刷新或分享链接后能还原关键词。
- 顶栏搜索按钮打开全屏搜索框，提交后跳转 `/search/?keywords=...`；搜索页内也有搜索框。
- 搜索页不分页，匹配结果一次全部输出。
- 分类链接：优先使用 `categoryLinks` 中每个分类真实的 `path`（编码后按 `root` 拼接），因此「活动 / 考试」「人物 / 公告」等子分类链接可用；若旧数据没有 `categoryLinks`，前端会回退为 `categories/<分类名>/`（此时依赖默认的 `category_dir`）。
- 封面图：`image` 保留原值；前端 `assetUrl` 对 `https://...`、`//...` 等外链地址原样输出，对 `/img/...` 或相对路径按 `root` 拼接，因此外链封面和站内封面都能正常显示。
- 搜索结果里的点赞数固定显示 `999+`，不读取文章的 `likes`。

### 原生分页

- `layout/_partial/pagination.ejs` 使用 Hexo 内置的 `paginator()` 输出「上一页 / 下一页」与页码；只有 `page.total > 1` 时显示。
- 使用位置：`layout/index.ejs`（首页）与 `layout/_partial/list-page.ejs`（归档、Hexo 分类页、标签页、`category-page` 共用）。
- 每页数量：首页取 `index_generator.per_page`（未设置时回退站点 `per_page`，再缺省为 10）；归档 / 分类 / 标签取站点 `per_page`。`category-page` 虽然复用 `list-page.ejs`（内含分页 partial），但该页面的 `page.total` 不是分类文章总数，实际不会渲染分页栏，始终一次列出全部分类文章。
- 分页目录由 `index_generator.pagination_dir`（首页）或站点 `pagination_dir` 决定；当前为 `page`，首页分页地址是 `/page/2/`。
- 将对应的 `per_page` 设为 `0` 会关闭分页（只生成单页）。
- 旧版的「点击加载更多」已废弃：没有任何模板引用 `_partial/load-more.ejs`，`_config.yml` 中也没有 `load_more` 配置项，`app.js` 不包含追加加载逻辑。

### 深色 / 浅色模式

- 顶栏右侧的太阳 / 月亮按钮（`.js-toggle-theme`）始终渲染，无需配置；点击在深色、浅色之间切换。
- 读取与记忆顺序：
  1. 如果 `localStorage` 中有 `school-theme`（值为 `'dark'` 或 `'light'`），使用它；
  2. 否则读取系统 `prefers-color-scheme`；
  3. `head.ejs` 的内联脚本在 CSS 之前设置 `<html data-theme="dark|light">`，避免首屏闪烁；
  4. 用户手动切换后把选择写入 `school-theme`，此后不再跟随系统变化；没有本地记录时，系统主题改变会实时跟随。
- 想恢复「跟随系统」，在浏览器控制台执行 `localStorage.removeItem('school-theme')` 后刷新即可。
- 深色配色都写在 `source/css/dark-mode.css`，通过 `html[data-theme="dark"]` 生效，覆盖顶栏、导航、搜索、文章列表、文章正文、分页、侧边栏、页脚与人物档案等组件。
- giscus 评论有自己的 `theme` 配置（默认 `light`），不会跟随本站点的深浅色切换；如需深色评论请自行把 `comments.giscus.theme` 设为 giscus 支持的值。

### 响应式与窄屏顶栏

- 顶栏断点：≤991px 时桌面导航切换为左侧抽屉（汉堡按钮），同时 `style.css`（原主题样式）隐藏公告（喇叭）按钮；`360px` 也在该范围内，**不会显示公告按钮**，顶栏保留 Logo、汉堡、主题切换与搜索。
- `source/css/optimize.css` 针对 `@media screen and (max-width: 359px)` 额外调整：文字 Logo 字号降为 17px、字距归零；`.right-nav` 的 `right` 收紧为 6px；搜索按钮宽度收紧为 44px。这样在 320px 宽度下文字 Logo 不再与主题切换按钮重叠。

### 猜你喜欢

`scripts/theme-helpers.js` 的 `related_posts(current, count)` 助手在构建时计算相关文章：

1. 候选集为 `site.posts` 中除当前文章外的全部文章（不受 `home_exclude_categories` 影响，也不考虑 `sticky`）。
2. 相关性得分 = 共同标签数 × 5 + 共同分类数 × 3。
3. 按得分降序排列；得分相同，按与当前文章 `date` 的时间差升序（越接近越优先）；仍相同，按日期倒序（更新的优先）。
4. 取前 `post.related.count` 篇，由 `layout/_partial/related.ejs` 输出；每篇配图使用 `post_image`。

由 `post.related` 控制：`enable` 为真时启用，`title` 缺省「猜你喜欢」，`count` 缺省 5。即使没有任何共同分类或标签，候选文章仍会按时间邻近度补足数量；站点只有当前一篇文章时结果为空、不显示该区块。

---

## 性能优化说明

| 优化项 | 实现方式 |
| --- | --- |
| 字体 | `fontello.woff` 通过 `<link rel="preload">` 预加载，`@font-face` 带 `font-display: swap`，且只引用实际存在的 `eot / woff / ttf`（不再引用缺失的 `woff2 / svg`）。 |
| 脚本 | `app.js` 使用 `defer` 加载；主逻辑用原生 JS 编写，只有轮播初始化依赖 jQuery（`jquery.js` + `owl.carousel.min.js` 在页脚加载）。 |
| 图片 | 列表项、猜你喜欢、侧边栏、搜索结果的图片输出 `loading="lazy"` + `decoding="async"`；轮播图使用内联背景图，不参与懒加载。 |
| 滚动 | 「回到顶部」与顶栏自动隐藏的 `scroll` 监听使用 `{ passive: true }`，并通过 `requestAnimationFrame` 节流。 |
| 渲染 | 列表项 `.ajax-load-con` 使用 `content-visibility: auto` + `contain-intrinsic-size`；`img[loading="lazy"]` 也启用 `content-visibility: auto`。**例外**：`.thumbnail .thumb-span.rw-thumb-sideways img.thumb` 显式设为 `content-visibility: visible`，避免依赖绝对定位与 `height: auto` 的侧向旋转缩略图高度塌陷为 0。`prefers-reduced-motion` 下会关闭平滑滚动、动画并恢复列表可见性。 |
| 交互 | 顶栏在向下滚动超过 120px 后隐藏、向上滚动恢复（`navbar-hidden` 类）；移动端抽屉菜单用 class 切换 + `transform` 显示，避免阻塞主线程。 |
| 资源引用 | `bootstrap.min.css` 已移除失效的外部 Glyphicons `@font-face`（`glyphicon` 类保留，但不再触发该字体请求），避免相关字体 404。 |
| 深色模式 | 独立 `dark-mode.css` 通过 `html[data-theme]` 切换，无需额外 JS 重绘布局；首屏主题判断内联在 `<head>`。 |

---

## 与原站的差异

- 移除原站点中的 WordPress / AJAX 依赖（如 `suxingme.js`、`tag_arcpagelist.js`），改为构建时静态生成 + 原生 JS 渐进增强。
- 原「加载更多」依赖服务端 / AJAX；现改为 Hexo 原生分页（`pagination.ejs` + `hexo-pagination`），不再提供「点击加载更多」按钮。
- 搜索由抓取多个静态页面改为读取构建产物 `search.json`，在浏览器内过滤，更快且不依赖后端。
- 新增可选的评论系统（原站无；当前实现 giscus / Valine）与第三方统计脚本位。
- 新增深色 / 浅色模式（跟随系统、本地记忆、顶栏切换）、纯文本 Logo、可配置的首页 / 自动轮播分类过滤（`home_exclude_categories`，默认排除「人物」）、`category-page` 分类聚合页以及人物档案样式。
- 「猜你喜欢」由主题内置的 `related_posts` 助手计算（标签 / 分类评分 + 时间邻近度），不依赖相关文章插件。
- 做了上表所列的字体、脚本、图片、滚动、渲染、资源引用与深色模式样式优化。

---

## 已知限制与注意事项

- **评论实现范围**：`layout/_partial/comments.ejs` 只实现 giscus 与 Valine 两种；`type` 留空或为其它值都不会输出评论区。评论只出现在文章页，giscus 的 `theme` 也不会随深色模式切换。
- **`lazyload` 配置目前不生效**：`footer.ejs` 只把它写入 `window.SCHOOL_CONFIG`，`app.js` 未读取；模板始终输出 `loading="lazy"` / `decoding="async"`，无法通过该开关关闭原生懒加载。
- **`rw_sideways` 与 `.rw-card--sideways` 是两个开关**：前者只控制列表缩略图的横向图旋转，后者写在正文 HTML 中控制档案原图卡片；两者互不替代。`.rw-quote` / `.rw-quote-caption` 可选类当前站点未使用，深色模式也未单独覆盖。
- **部分链接原样输出**：`sidebar.music`、`sidebar.social`、`footer.social`、`footer.links` 的 `url` 不经过 `url_for`；站点部署在子路径或更换 `root` 时请写成带子路径的地址或完整 URL（`menu`、`notice`、`slider`、`recommend`、`footer.nav`、`sidebar.tags` 等使用 `url_for`）。
- **主题不包含文章与独立页面内容**：`/renwu/`、`/active/` 等页面、人物档案正文、文章与线上图片来自站点内容（`source/` 与 `source/_posts/`），本仓库不包含这些站点源文件；默认 `_config.yml` 与 README 示例均为通用占位内容，请按自己的站点填写并替换图片。

---

## 许可

- 本主题自有代码采用 [MIT License](./LICENSE)，可自由使用、修改与分发。
- 随附的第三方库与素材（Bootstrap、animate.css、Owl Carousel、jQuery、Fontello 图标字体等）版权归各自原作者所有，仍按其原始许可（多为 MIT）使用；`source/css/style.css` 等移植样式未附明确许可声明，商业化或再分发前请先核实授权。
- 若相关素材或内容涉及侵权，请通过仓库 Issue 告知，我们会及时处理。
