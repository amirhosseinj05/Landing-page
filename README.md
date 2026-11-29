# Amir — Clothing Store Landing Page

A simple, responsive single-page landing site for **Amir**, a clothing store
with everyday and casual fashion for men and women (target audience: ages 18–35).
The goal of the page is to get visitors to contact the store and place an order.

Built with React 18 + Vite, styled with Bootstrap 5 (via react-bootstrap) and a
small custom stylesheet. All texts, prices, images and links live in data files
so they can be changed without touching any component.

## How to run it

```bash
npm install    # install the dependencies (first time only)
npm run dev    # start the dev server -> http://localhost:5173
npm run lint   # check the code with ESLint
npm run build  # create the production build in dist/
npm run preview# preview the production build locally
```

## Project structure

```
src/
  components/   one file per section (Navbar, Hero, Categories, ...)
  data/         all the editable content (see below)
  styles/       custom.css (accent color, fonts, small tweaks)
  assets/       for your own local images if you prefer
```

## Where to edit the content

Everything is in `src/data/`. Look for `// TODO: replace` comments — those are
the placeholders you must personalize:

| File                | What it contains                                              |
| ------------------- | ------------------------------------------------------------- |
| `storeInfo.js`      | Name, phone, email, address, hours, social links, order link  |
| `categories.js`     | The 4 category cards (title, image, alt text)                 |
| `products.js`       | The 6 best sellers (name, price, badge, image, alt text)      |
| `reasons.js`        | The "Why choose us" items (icon, title, text)                 |
| `testimonials.js`   | The 3 customer reviews (name, text, avatar)                   |
| `faq.js`            | The FAQ questions and answers                                 |

### How to replace the images

The images are placeholder URLs from `picsum.photos` (and `i.pravatar.cc` for
the avatars). To use real photos:

1. Put your photos in `src/assets/` (or anywhere in `public/`).
2. Import them in the data file, for example:
   ```js
   import menPhoto from '../assets/men.jpg'

   const categories = [{ title: 'Men', image: menPhoto, ... }]
   ```
3. Always keep the `alt` text meaningful for accessibility.

The category and product images are cropped with `object-fit: cover`, so any
reasonably large photo (around 600×750) will look right without distortion.

### Contact form

There is no backend. The form only validates the inputs and shows a success
alert. There is a clear `TODO` comment inside `src/components/Contact.jsx`
where you can plug in [Formspree](https://formspree.io) or
[EmailJS](https://www.emailjs.com) to actually receive the messages.

## Deployment

### Vercel

1. Push the project to GitHub.
2. Go to [vercel.com](https://vercel.com), import the repo and click Deploy.
   Vercel detects Vite automatically — no extra settings needed.

### Netlify

1. Push the project to GitHub.
2. On [netlify.com](https://netlify.com): Add new site → Import an existing project.
3. Build command: `npm run build`, publish directory: `dist`.

### GitHub Pages

1. Open `vite.config.js` and uncomment the `base` line, setting it to your
   repository name, e.g. `base: '/amir-landing-page/'`.
2. Build and publish the `dist/` folder, for example with the
   [`gh-pages`](https://www.npmjs.com/package/gh-pages) package:
   ```bash
   npm install -D gh-pages
   npm run build
   npx gh-pages -d dist
   ```

## Personalization checklist

- [ ] Replace the phone, email, address and working hours in `storeInfo.js`
- [ ] Replace the Instagram / Telegram / WhatsApp links in `storeInfo.js`
- [ ] Replace the placeholder images with real store photos
- [ ] Replace the product names, prices and badges in `products.js`
- [ ] Replace the customer reviews in `testimonials.js`
- [ ] Update the discount text in `OfferBanner.jsx` when the sale changes
- [ ] Replace the `og:url` / `og:image` tags in `index.html` with the real domain
- [ ] Connect the contact form to Formspree or EmailJS
