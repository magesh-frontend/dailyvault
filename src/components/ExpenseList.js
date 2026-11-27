import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses, onDeleteExpense }) {
  if (expenses.length === 0) {
    return <p className="empty-message">No expenses to show.</p>;
  }

  return (
    <ul className="expense-list">
      {expenses.map(function (expense) {
        return (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onDeleteExpense={onDeleteExpense}
          />
        );
      })}
    </ul>
  );
}

export default ExpenseList;
