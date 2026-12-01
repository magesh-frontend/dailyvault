# DailyVault

A beginner-friendly expense tracker built with React.

## Features

- Add an expense with a name, amount and category
- View all added expenses
- Delete an expense
- Filter expenses by category
- View the total amount spent
- Save expenses in the browser using localStorage

## Built with

- React
- JavaScript
- CSS
- HTML
- Browser localStorage

## Run locally

1. Install Node.js.
2. Clone or download this repository.
3. Open the project folder in VS Code.
4. Open the terminal.
5. Run:

```bash
npm install
npm start
```

The app will open at `http://localhost:3000`.

## What I practised

- Creating React function components
- Using `useState` to manage expense data
- Using `useEffect` to save data in localStorage
- Passing data between components using props
- Using array methods like `map`, `filter` and `reduce`
- Handling forms and basic input validation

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

👉 https://dailyvault-khaki.vercel.app/

## Note

This is a learning project created while practising React. Expense data is stored in the current browser's localStorage and is not connected to any online database.
