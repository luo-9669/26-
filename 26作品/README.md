# cartridge-room 作品集

## 本地启动

在 `cartridge-room` 目录运行以下命令。已验证的环境为 Node.js 24 和 pnpm 11。

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium --only-shell
pnpm dev
```

前两条用于首次安装。之后运行 `pnpm dev` 即可生成页面所需的脚本、案例数据和封面，并启动本地服务。打开终端打印的网址，按 Ctrl+C 停止服务。

## 目录

| 位置 | 用途 |
| --- | --- |
| 根目录的 HTML | 首页、简历、案例和工作流页面的入口 |
| `src/app/` | 首页布局、导航与页面间的交互 |
| `src/features/` | 各功能自己的脚本和样式，包括项目目录、案例展示、工作流和挂绳 |
| `src/shared/image-preview/` | 多个页面共用的图片预览 |
| `src/styles/` | 全站字体和主题 |
| `assets/`、`cases/` | 图片、视频、字体，以及案例内容和配置 |
| `scripts/`、`tests/` | 构建与预览工具，以及浏览器回归测试 |

修改普通页面脚本或样式后，刷新浏览器即可查看。编辑案例数据、挂绳组件或 Jogg 活动页的打包脚本时，可在另一个终端运行 `pnpm watch:covers` 自动重建。

## 构建和验证

| 命令 | 结果 |
| --- | --- |
| `pnpm build` | 生成 `dist/` 中的页面依赖，并导出根目录的 `portfolio-single.html`，可复制到其他目录离线打开 |
| `pnpm preview` | 启动静态服务，查看已经生成的页面 |
| `pnpm test` | 运行浏览器回归测试，首次运行前先执行 `pnpm build` 或 `pnpm dev` |

页面中的脚本和样式按 HTML 的引用顺序加载。CSS 中的图片与字体地址相对于各自的样式表，离线打包也使用这个规则。
