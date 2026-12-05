# PLOTO 联系表单 · 说明

首页 Contact 区（`#contact`）：邮箱和社交链接下面，左边三分之二是参考图素材板，右边一栏 Your brief 是姓名、邮箱、留言和 Send（手机上素材板在上、表单在下）。

客户可以把参考图拖进素材板，自由摆放、拖角缩放、拖空白处移动画布（可选）。点 Send 后，姓名、邮箱、留言、参考图原图和一张素材板排版图，一起发到 contact@plotodesign.com；客户的邮箱设为回复地址，直接回复邮件就是回复客户。

报价系统已撤下；以前的 `/quote` 链接会跳到 `#contact`。

## 文件

```
app/ui/contact/ContactForm.tsx     表单：素材板 + 姓名、邮箱、留言 + Send
app/ui/contact/Moodboard.tsx       素材板
app/ui/contact/compress.ts         图片在浏览器里压缩，保证不超过上传限制
app/ui/contact/mail.ts             检查字段、邮件内容和发送（Resend）
app/ui/contact/contact.module.css  样式
app/ui/Sections.tsx                <Contact> 区块
app/api/contact/route.ts           接收表单、发邮件
.env.example                       需要设置的环境变量
```

## 让它真的发邮件

1. 注册 [Resend](https://resend.com)（免费额度每月 3,000 封），在 Domains 里添加 `plotodesign.com`，按提示到域名后台加 DNS 记录，等它显示 Verified。
2. 在 Resend 的 API Keys 里新建一个 key。
3. 在部署平台（例如 Vercel → Project → Settings → Environment Variables）加三个变量，见 `.env.example`：
   - `RESEND_API_KEY`：上一步的 key
   - `CONTACT_FROM`：`PLOTO <hello@plotodesign.com>`（域名验证后才能用这个地址）
   - `CONTACT_TO`：`contact@plotodesign.com`（不设时默认也是这个地址）
   本地测试就写进项目根目录的 `.env.local`。
4. 重新部署。

域名还没验证时，可以先不设 `CONTACT_FROM`，会用 Resend 的测试地址发信，但这时只能发到注册 Resend 用的那个邮箱，所以 `CONTACT_TO` 要临时改成那个邮箱。

## 颜色

About 一直是 #1E1E1E 深灰；Contact 和 Work 一样跟随系统：白天 #ECECEC 浅灰底黑字，夜间 #252525 深灰底浅字（`app/globals.css` 里的 `.contact` 和 `prefers-color-scheme: dark` 两处）。表单所有线条和底色都从文字颜色推算，自动跟着变。

## 限制和保护

- 参考图最多 12 张，浏览器里先压缩到长边 1600 像素，总共约 4 MB 以内（Vercel 单次上传上限 4.5 MB）。视频请客户在留言里贴链接。
- 有一个隐藏的防机器人字段，机器人填了就直接丢弃。
