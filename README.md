# PLOTO 网站完整交接包

更新日期：2026-12-05。包含当前全部网站代码、14 组作品图片、Banner、About 图片及 Contact 联系表单（参考图素材板 + 邮件）。本包为可编辑源代码，尚未部署到 plotodesign.com。

## 本地运行

安装 Node.js 20.9 或更新版本，然后在此文件夹运行：

```bash
npm ci
npm run dev -- --port 3000
```

打开 http://localhost:3000，联系表单在首页 Contact 区（http://localhost:3000/#contact）。

生产环境验证：

```bash
npm run build
npm run start -- --port 3000
```

构建需要联网获取 Google 字体。当前构建输出目录是 `.next-preview`（见 next.config.ts）。部署需支持 Next.js 服务端路由；联系表单的邮件 API 不能仅靠静态文件托管运行。

## 已整合内容

- 14 组真实作品、对应 Instagram 链接和多标签筛选。
- Campaign 7、Beauty 2、Editorial 3、Concept 7、Lifestyle 2；同一作品可以有多个标签。
- 更新后的 Banner、About 图片及精简介绍、五项服务；Contact 标题为 Let’s Work Together，无页脚 logo。
- Banner 到 Work 的可逆滚动动画、直角交界、PLOTO 缩放、首卡飞入；已移除交界渐变和模糊。
- 每组作品一个取色色块，优先鲜明色，否则主色；已移除 Date 显示。
- 图组弹层已修复顶部重叠和关闭按钮遮挡。
- Contact 区：全宽参考图素材板（拖放、摆放、缩放）+ 姓名、邮箱、留言，发送到 contact@plotodesign.com；Contact 跟随系统深浅色（同 Work），About 保持深灰。报价系统已撤下，旧的 /quote 链接跳到 #contact。
- 已有基础响应式布局；进一步的手机端全面适配尚未开展。

## 邮件配置（尚未完成）

复制 `.env.example` 为 `.env.local`，填写 RESEND_API_KEY、CONTACT_FROM、CONTACT_TO。生产部署时在托管平台设置同名变量。需在 Resend 验证发信域名；默认收件人为 contact@plotodesign.com。没有 API Key 时不能实际发送邮件。详见 CONTACT_SETUP.md。

参考图会压缩后发送，最多 12 张，并附素材板排版截图。页面目前承诺 48 小时回复。未发送真实测试邮件。

## 编辑位置

- app/content.ts：14 组作品顺序、标题、tags、Instagram、描述。
- public/works/：作品图片；文件名排序决定顺序，第一张为封面。
- app/ui/Sections.tsx：Banner、About、Contact。
- app/globals.css：全站样式、动画、响应式布局。
- app/ui/work/：作品筛选、卡片、详情、图组弹层。
- app/lib/palettes.json：各封面选出的一个主色；换封面后需同步更新。
- app/ui/contact/：联系表单、素材板、图片压缩、邮件内容。
- app/api/contact/route.ts：联系邮件入口。

部分作品标题为暂定标题（Airport、After Hours、Wool & Company、Ivory Reverie、Featherlight、Under Wraps），相应描述目前留空。

## 验证与交付

近期生产构建通过；联系表单已测试参考图添加、无效输入校验和发送（本地模拟邮件服务）。没有包含 node_modules、构建缓存、Git 历史或私密环境变量；同事需先运行 npm ci。

FILES-SHA256.json 为文件校验清单。所有网站图片已随包附带，无需依赖原电脑 Downloads 路径。
