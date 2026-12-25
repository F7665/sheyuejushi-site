# 字体资产

本目录保存赊月书院网站使用的自托管网页字体。

## 字体与授权

- **Noto Serif SC**：中文主字体，使用 300、400、500、600 四个字重。字体文件来自 Fontsource 的 Google Fonts 字体构建；上游字体项目为 Noto Serif SC，采用 SIL Open Font License 1.1。许可证见本目录下的 `noto-serif-sc/OFL.txt`。
- **IBM Plex Mono**：英文、数字、编号与符号字体，使用 IBM Plex Mono 可变字体的 Latin1 与 Pi 子集。上游来源为 IBM Plex 官方仓库，采用 SIL Open Font License 1.1。许可证见本目录下的 `ibm-plex-mono/OFL.txt`。

## 文件说明

- `noto-serif-sc/`：中文简体字符子集，按实际页面使用的四种字重分别存放。
- `ibm-plex-mono/`：拉丁字符与标点／符号两个子集，覆盖页面中的英文、数字及常用符号。
- `../css/fonts.css`：统一的 `@font-face` 定义。

## 维护约定

1. 不删除或改写随字体分发的许可证。
2. 替换字体版本时，先在独立分支测试字形覆盖、字重、移动端和断网回退。
3. 不把字体文件单独作为商品出售。
4. 网站 CSS 保留系统字体回退；字体资源加载失败不应影响页面内容与功能。

上游来源：
- Noto Serif SC / Google Fonts: https://github.com/google/fonts/tree/main/ofl/notoserifsc
- Fontsource webfont build: https://github.com/fontsource/font-files/tree/main/fonts/google/noto-serif-sc
- IBM Plex: https://github.com/IBM/plex
