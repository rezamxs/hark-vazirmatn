# Contributing to hark-vazirmatn

Bug reports and pull requests are welcome.

## Local testing

This extension has no build step. To test changes locally:

1. Validate `manifest.json` and check script syntax:

   ```bash
   node --check content.js
   ```

2. Open `chrome://extensions`, turn on **Developer mode**, and load this repository folder with **Load unpacked**.
3. Open or refresh `https://hark.com` and verify that Persian blocks render in Vazirmatn with `dir="rtl"`, English blocks stay `dir="ltr"`, and code blocks (`pre`, `code`) and icons remain intact.

## Guidelines

- Keep `fonts/Vazirmatn-OFL.txt` and attribution intact whenever the bundled Vazirmatn font is present.
- Do not add external tracking, network calls, or non-redistributable fonts.
- Open a separate branch and pull request for each change.
