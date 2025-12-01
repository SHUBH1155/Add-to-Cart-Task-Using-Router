# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# React Fake Store with Cart Modal

This is a simple React application that fetches product data from the [Fake Store API](https://fakestoreapi.com/) and allows users to add products to a shopping cart. The cart is displayed in a modal popup when the user clicks on the cart summary in the header.

---

## Features

- Fetches product list from Fake Store API  
- Displays product details including image, title, price, and description  
- Add or remove products from the cart  
- View cart in a modal popup (not shown directly on the page)  
- Adjust product quantity in cart  
- Shows total price, 10% discount, and final price in the cart modal  
- Responsive design for desktop and mobile

---

Technologies Used

React.js

CSS for styling

Fetch API for product data
