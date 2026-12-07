# Beauty & Cosmetic: client prototype

React (JavaScript) + Vite. Uses fictitious mock data. No backend yet.

    npm install
    npm run dev

## Structure (follows doc section 9.4)
- `src/app` router and layout
- `src/features` catalogue, ingredients, routine, compare, cart, orders, admin
- `src/components` shared UI (source badge, notice, product card)
- `src/services` API facade (`api.js`), mock data, pricing stand-in
- `src/dataShapes.js` JSDoc data shapes
- `src/store` cart, compare and orders state
- `src/styles` neutral colour tokens

## Prototype-only stand-ins
- `services/pricing.js` must become server logic (FR-045).
- Checkout "Simulate" buttons replace the verified Daraja callback (FR-051).
- localStorage replaces the database.

## Troubleshooting: page looks unstyled
- Do not open `index.html` by double-clicking. Run `npm install` then `npm run dev` and open the printed address.
- `src/main.jsx` must import `./styles/tokens.css` first, then `./styles/globals.css`.
