# DailyVault

A beginner-friendly expense tracker built with React.

## Features

- Add an expense with a name, amount and category
- View all expenses
- Delete an expense
- Filter expenses by category
- View the total amount spent
- Save expenses in the browser using localStorage

## Built with

- React
- JavaScript
- CSS
- Browser localStorage

## Run locally

1. Install Node.js.
2. Download or clone this repository.
3. Open the project folder in a terminal.
4. Run:

```bash
npm install
npm start
```

The app will open at `http://localhost:3000`.

## What I practised

- React function components
- `useState` for managing form and expense data
- `useEffect` for saving data to localStorage
- Props for passing data and functions between components
- Array methods: `map`, `filter` and `reduce`
- Form handling and basic input validation

## Project structure

```text
DailyVault/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ExpenseForm.js
│   │   ├── ExpenseItem.js
│   │   └── ExpenseList.js
│   ├── App.js
│   ├── App.css
│   ├── index.css
│   └── index.js
├── package.json
└── README.md
```
## 🌐 Live Demo

👉 [https://dailyvault-khaki.vercel.app/](https://dailyvault-khaki.vercel.app/)

## Note

This is a learning project. Expense data is stored only in the current browser's localStorage; it is not synced to an online account or database.
