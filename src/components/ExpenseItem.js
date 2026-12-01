function ExpenseItem({ expense, onDeleteExpense }) {
  const formattedDate = expense.date
    ? new Date(`${expense.date}T00:00:00`).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      })
    : "Date not available";

  return (
    <li className="expense-item">
      <div>
        <h3>{expense.title}</h3>
        <p>{expense.category}</p>
        <p className="expense-date">{formattedDate}</p>
      </div>

      <div className="expense-actions">
        <strong>₹{expense.amount.toFixed(2)}</strong>

        <button
          className="delete-button"
          type="button"
          onClick={() => onDeleteExpense(expense.id)}
          aria-label={"Delete " + expense.title}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default ExpenseItem;