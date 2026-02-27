# 我的简单网站

这是一个使用 **HTML + CSS + JavaScript** 搭建的简洁单页网站示例，适合作为个人主页 / 简历 / 作品集的起点。

## 目录结构

- `index.html`：页面结构
- `styles.css`：全站样式（深色、现代风格）
- `script.js`：基础交互逻辑（年份、表单提示等）
- `package.json`：可选，方便用本地静态服务器预览

## 本地预览

在 `e:\\myweb` 目录下：

1. 安装 Node.js（如果尚未安装）
2. 终端运行：

```bash
cd e:\myweb
npx serve .
```

终端会提示一个本地地址（如 `http://localhost:3000`），在浏览器打开即可预览。

你也可以直接双击 `index.html` 用浏览器打开，只是部分本地脚本在某些浏览器下可能受安全策略限制。

## 自定义

- 修改文案：编辑 `index.html` 中各个 `section` 的标题和内容
- 修改颜色/风格：在 `styles.css` 顶部调整 CSS 变量（如 `--accent`、`--bg`）
- 修改联系方式：在 `index.html` 最下面的“联系我”区域替换邮箱、GitHub、博客链接

