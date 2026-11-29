# AI FAQ Builder

A complete FAQ page for your small business in one click. Pick a business type, get a ready-made set of 8–12 realistic questions and answers, then copy the embed code onto your own website.

**Live demo:** https://frenkiofficial.github.io/ai-faq-builder/

## What it does

- **One-click FAQ generation** — choose from 4 business templates (Online Store, Beauty Salon, SaaS Product, Restaurant / Café) or type your own business type and product. Answers are personalised with your business name.
- **Working accordion** — click any question to expand or collapse the answer, with a smooth animation.
- **Category filters and live search** — filter by category (Ordering & Shipping, Payments, Returns, Services, General) or type in the search box; matching text is highlighted as you type.
- **Add your own Q&As** — add a question in any category; it appears in the list immediately. Your own entries can be edited or deleted.
- **Help-center preview** — see how the FAQ looks on a real help-center page, with its own search box.
- **Export** — copy a ready-to-paste HTML embed snippet for any website, or download the FAQ data as JSON.
- **Live counters** — total questions, number of categories, and average answer length.

## How to use it

1. Pick a business type (or choose "Your own business" and type any business type).
2. Enter your business name and what you sell or offer.
3. Press **Generate FAQ set**.
4. Click questions to check the answers, add your own, or search and filter.
5. Press **Copy embed code** to paste the FAQ on your website, or **Download JSON** to hand it to a developer.

## Run it locally

No build step and no server needed — just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Everything runs client-side in the browser. There is no API key, no account, and no data leaves your device.

## Files

- `index.html` — page structure
- `styles.css` — styling (light and dark mode)
- `data.js` — business templates and sample FAQ data
- `app.js` — generation, search, accordion, editing, export

Built by [@frenkiofficial](https://github.com/frenkiofficial).
