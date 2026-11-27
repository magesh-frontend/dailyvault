function ExpenseItem({ expense, onDeleteExpense }) {
  return (
    <li className="expense-item">
      <div>
        <h3>{expense.title}</h3>
        <p>{expense.category}</p>
      </div>

      <div className="expense-actions">
        <strong>₹{expense.amount.toFixed(2)}</strong>
        <button
          className="delete-button"
          type="button"
          onClick={function () {
            onDeleteExpense(expense.id);
          }}
          aria-label={"Delete " + expense.title}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default ExpenseItem;
