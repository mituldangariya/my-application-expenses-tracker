import { useParams, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import {
  getUsers,
  getUserTransactions,
} from "../../utils/localStorage";
import type { Transaction } from "../../types/types";
import "./AdminUserDetails.css";

export default function AdminUserDetails() {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();

  if (!userId) return <div>Invalid User</div>;

  const users = getUsers();
  const user = users.find((u) => u.id === userId);

  if (!user) return <div>User not found</div>;

  /* 🔥 LOAD BY EMAIL (your data is stored by email) */
  const allTransactions: Transaction[] =
    getUserTransactions(user.email);

  /* FILTER */
  const [typeFilter, setTypeFilter] = useState<
    "all" | "income" | "expense"
  >("all");

  const filtered = useMemo(() => {
    return allTransactions.filter((t) =>
      typeFilter === "all" ? true : t.type === typeFilter
    );
  }, [allTransactions, typeFilter]);

  /* TOTALS */
  const totalIncome = filtered
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);

  const totalExpense = filtered
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);

  return (
    <div className="page-wrapper">
      <button onClick={() => navigate("/admin/users")}>
        ← Back
      </button>

      <h2>{user.name} - Transactions</h2>

      {/* <div className="summary-cards">
        <div className="card income">₹ {totalIncome}</div>
        <div className="card expense">₹ {totalExpense}</div>
        <div className="card balance">
          ₹ {totalIncome - totalExpense}
        </div>
      </div> */}

      <div className="summary-cards">
        <div className="card income">
          <h3>₹ {totalIncome}</h3>
          <span>Income</span>
        </div>

        <div className="card expense">
          <h3>₹ {totalExpense}</h3>
          <span>Expense</span>
        </div>

        <div className="card balance">
          <h3>₹ {totalIncome - totalExpense}</h3>
          <span>Balance</span>
        </div>
      </div>
      <select
        value={typeFilter}
        onChange={(e) =>
          setTypeFilter(e.target.value as any)
        }
      >
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan={4}>No transactions</td>
            </tr>
          ) : (
            filtered.map((t) => (
              <tr key={t.id}>
                <td>{t.title}</td>
                <td>₹ {t.amount}</td>
                <td>{t.type}</td>
                <td>
                  {new Date(t.date).toLocaleDateString()}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}