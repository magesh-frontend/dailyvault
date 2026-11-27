import { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (title.trim() === "" || amount === "" || numericAmount <= 0) {
      setError("Enter an expense name and an amount greater than zero.");
      return;
    }

    onAddExpense({
      title: title.trim(),
      amount: numericAmount,
      category: category
    });

    setTitle("");
    setAmount("");
    setCategory("Food");
    setError("");
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <label>
        Expense name
        <input
          type="text"
          value={title}
          onChange={function (event) {
            setTitle(event.target.value);
          }}
          placeholder="Example: Lunch"
        />
      </label>

      <label>
        Amount (₹)
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={function (event) {
            setAmount(event.target.value);
          }}
          placeholder="Example: 150"
        />
      </label>

      <label>
        Category
        <select
          value={category}
          onChange={function (event) {
            setCategory(event.target.value);
          }}
        >
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Other">Other</option>
        </select>
      </label>

      {error && <p className="error-message">{error}</p>}

      <button className="primary-button" type="submit">
        Add expense
      </button>
    </form>
  );
}

export default ExpenseForm;
