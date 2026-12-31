# Hark Vazirmatn (Hark فارسی)

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

افزونه مرورگر (Chrome، Edge و Brave) برای نمایش خوانای متن‌های فارسی در سایت `hark.com` با فونت محلی **وزیرمتن (Vazirmatn)** و راست‌چین هوشمند (RTL) بدون برهم زدن چیدمان صفحه.

<p dir="ltr"><em>Browser extension (Manifest V3) for Chrome, Edge, and Brave that renders Persian text on <code>hark.com</code> with a bundled Vazirmatn font and per-block RTL direction while keeping code blocks, icons, and page layout intact.</em></p>

## ویژگی‌ها

- **فونت محلی بدون وابستگی به CDN:** فایل `fonts/Vazirmatn.woff2` داخل خود افزونه قرار دارد و به اینترنت یا CDN نیاز ندارد.
- **تشخیص هوشمند جهت متن (RTL / LTR):** هر پاراگراف، فهرست، عنوان و بلوک متنی بر اساس اولین کاراکتر قوی، جهت مناسب (`dir="rtl"` یا `dir="ltr"`) می‌گیرد و متن‌های تازه یا استریم‌شده با `MutationObserver` به‌روز می‌شوند.
- **ورودی‌های متنی هوشمند:** روی `textarea`، فیلدهای متنی `input` و عناصر `contenteditable="true"` ویژگی `dir="auto"` اعمال می‌شود.
- **حفظ چیدمان و عناصر فنی:** بلوک‌های کد (`pre`، `code`، `kbd`، `samp`) همیشه چپ‌به‌راست می‌مانند و `svg`، آیکون‌ها و ظرف‌های `flex`/`grid` دست‌نخورده حفظ می‌شوند.

## نصب دستی (Chrome / Edge / Brave)

1. مخزن را دانلود و از حالت فشرده خارج کنید (یا با `git clone https://github.com/rezamxs/hark-vazirmatn.git` دریافت کنید).
2. در مرورگر وارد `chrome://extensions` شوید و گزینه **Developer mode** را فعال کنید.
3. روی **Load unpacked** بزنید و پوشه `hark-vazirmatn` (حاوی `manifest.json`) را انتخاب کنید.
4. صفحه `hark.com` را یک بار رفرش کنید.

## نحوهٔ استفاده و سفارشی‌سازی

پس از نصب، افزونه به‌صورت خودکار روی `https://hark.com/*` و زیردامنه‌های آن اجرا می‌شود و نیاز به تنظیم دستی ندارد:

- پاراگراف یا پیام فارسی: خودکار `dir="rtl"`، فونت `Vazirmatn` و فاصلهٔ خط `1.9` می‌گیرد.
- پاراگراف انگلیسی یا بلوک کد: خودکار `dir="ltr"` می‌ماند.
- اگر می‌خواهید افزونه روی دامنهٔ دیگری هم کار کند، آرایهٔ `matches` را در هر دو بخش `content_scripts` و `web_accessible_resources` فایل `manifest.json` ویرایش کنید و افزونه را در `chrome://extensions` دوباره بارگذاری کنید.

## اسکرین‌شات‌ها

تصاویر نمونه از اجرای افزونه روی `hark.com` در مسیر `docs/screenshots/` قرار می‌گیرند (مثلاً `docs/screenshots/before-after.png`).

<!-- پس از اضافه کردن تصویر واقعی در docs/screenshots/before-after.png خط زیر را فعال کنید:
![نمای متن فارسی با فونت وزیرمتن و راست‌چین در hark.com](docs/screenshots/before-after.png)
-->

## مشارکت در توسعه

این افزونه بدون مرحلهٔ build است و کد آن در `content.js`، `style.css` و `manifest.json` قرار دارد. برای راهنمای تست محلی و ارسال Pull Request، فایل [CONTRIBUTING.md](CONTRIBUTING.md) را ببینید.

## منابع شخص ثالث (Third-party notices)

- فونت **Vazirmatn** اثر صابر راستی‌کردار و مشارکت‌کنندگان پروژهٔ Vazirmatn ([github.com/rastikerdar/vazirmatn](https://github.com/rastikerdar/vazirmatn)) تحت مجوز **SIL Open Font License 1.1** در مسیر `fonts/Vazirmatn.woff2` قرار دارد. متن کامل مجوز در [`fonts/Vazirmatn-OFL.txt`](fonts/Vazirmatn-OFL.txt) و جزئیات بیشتر در [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) آمده است.

## مجوز

کد منبع این پروژه تحت مجوز [MIT](LICENSE) منتشر شده است. فونت همراه آن تابع مجوز [SIL OFL 1.1](fonts/Vazirmatn-OFL.txt) است.
