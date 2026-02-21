import { db } from "./db";

export const addExpenseDB = (expense) => {
  db.runSync(
    `INSERT INTO expenses (id, title, amount, category, time)
     VALUES (?, ?, ?, ?, ?)`,
    [
      expense.id,
      expense.title,
      expense.amount,
      expense.category || null,
      expense.time,
    ]
  );
};

export const getExpensesDB = () => {
  return db.getAllSync(
    `SELECT * FROM expenses ORDER BY time DESC`
  );
};

export const deleteExpenseDB = (id) => {
  db.runSync(
    `DELETE FROM expenses WHERE id = ?`,
    [id]
  );
};