# Paradise Nursery

Paradise Nursery is a three-page React shopping experience for browsing houseplants, adding them to a cart, and adjusting quantities before checkout. The app is built with Vite, React Router, and Redux Toolkit and is ready for GitHub Pages deployment.

## Features

- Landing page with a styled background image, company story, and a Get Started button.
- Product listing page with three plant categories and six plants in each category.
- Shared header on the Plants and Cart pages with navigation links and a live cart count.
- Shopping cart page with quantity controls, per-item totals, grand total, delete actions, and a checkout placeholder.

## Project Structure

- `src/App.jsx` contains the landing page route and shared layout.
- `src/components/AboutUs.jsx` contains the nursery company details.
- `src/components/ProductList.jsx` renders the categorized plant catalog.
- `src/components/CartItem.jsx` renders the shopping cart page.
- `src/store/CartSlice.jsx` contains the Redux cart slice and selectors.

## Development

```bash
npm install
npm run dev
```

## Deployment

This app uses `HashRouter` plus a relative Vite base so it can be deployed to GitHub Pages without route refresh issues.

```bash
npm run deploy
```

Before deploying, publish the repository to GitHub, enable GitHub Pages for the `gh-pages` branch, and update the repository visibility to public.
