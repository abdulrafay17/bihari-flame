# Bihari Flame

Frontend website for Bihari Flame, a Pakistani Bihari Kabab brand. Built with React, Vite, Tailwind CSS v4, and React Router.

## Run locally

npm install
npm run dev

## Build for production

npm run build

## Structure

- src/components — reusable UI pieces (Navbar, Footer, FoodCard, CartDrawer, Button, SectionTitle, Testimonials, SmokeWisp)
- src/pages — Home, Menu, About, Gallery, Contact
- src/data/menu.js — menu items and categories (swap this for an API call when a backend is ready)
- src/context/CartContext.jsx — cart state, used across Menu, CartDrawer, and Contact/Order

## Connecting a backend later

Replace src/data/menu.js with a fetch call to your Express/Node API, and replace the handleSubmit function in src/pages/Contact.jsx with a POST request to your orders endpoint.
