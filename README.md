# Hark Vazirmatn (Hark فارسی)

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

افزونه مرورگر (Chrome، Edge و Brave) برای نمایش خوانای متن‌های فارسی در سایت `hark.com` با فونت محلی **وزیرمتن (Vazirmatn)** و راست‌چین هوشمند (RTL) بدون برهم زدن چیدمان صفحه.

<p dir="ltr"><em>Browser extension (Manifest V3) for Chrome, Edge, and Brave that renders Persian text on <code>hark.com</code> with a bundled Vazirmatn font and per-block RTL direction while keeping code blocks, icons, and page layout intact.</em></p>

![مقایسهٔ صفحهٔ نمونه قبل و بعد از فعال‌سازی وزیرمتن و راست‌چین شدن متن فارسی](docs/images/before-and-after.png)

*در صفحهٔ نمونه، متن فارسی بعد از فعال‌سازی افزونه راست‌چین می‌شود. متن انگلیسی و دستورهای کد چپ‌چین می‌مانند.*

## ویژگی‌ها

- **فونت محلی بدون وابستگی به CDN:** فایل `Vazirmatn.woff2` داخل خود افزونه قرار دارد.
- **تشخیص هوشمند جهت متن (RTL / LTR):** هر پاراگراف و بلوک متنی بر اساس اولین کاراکتر قوی، جهت مناسب (`dir="rtl"` یا `dir="ltr"`) می‌گیرد.
- **حفظ چیدمان و عناصر فنی:** کدها (`pre`، `code`)، آیکون‌ها و `svg` دست‌نخورده می‌مانند.

## نصب دستی (Chrome / Edge / Brave)

1. مخزن را دانلود و از حالت فشرده خارج کنید (یا `git clone` بگیرید).
2. در مرورگر وارد `chrome://extensions` شوید و گزینه **Developer mode** را فعال کنید.
3. روی **Load unpacked** بزنید و پوشه `hark-vazirmatn` (حاوی `manifest.json`) را انتخاب کنید.
4. صفحه `hark.com` را یک بار رفرش کنید.

اگر نشانی سایت متفاوت است، بخش `matches` در فایل `manifest.json` را ویرایش کنید.

## مجوز

[MIT](LICENSE)
