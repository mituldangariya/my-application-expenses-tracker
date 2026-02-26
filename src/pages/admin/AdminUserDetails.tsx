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

  /* ================= LOAD ================= */

  const allTransactions: Transaction[] =
    getUserTransactions(user.email);

  /* ================= FILTER ================= */

  const [typeFilter, setTypeFilter] =
    useState<"all" | "income" | "expense">("all");

  const filtered = useMemo(() => {
    return allTransactions.filter((t) =>
      typeFilter === "all" ? true : t.type === typeFilter
    );
  }, [allTransactions, typeFilter]);

  /* ================= TOTALS ================= */

  const totalIncome = filtered
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);

  const totalExpense = filtered
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);

  /* ================= PAGINATION ================= */

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const totalPages = Math.ceil(
    filtered.length / rowsPerPage
  );

  const paginatedData = filtered.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  /* Reset page when filter changes */
  useState(() => setCurrentPage(1));

  /* ================= UI ================= */

  return (
    <div className="page-wrapper">

      {/* BACK BUTTON */}
      <div className="header-section">
        <button
          className="back-btn"
          onClick={() => navigate("/admin/users")}
        >
          ← Back
        </button>

        <h2>{user.name} - Transactions</h2>
      </div>

      {/* SUMMARY */}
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

      {/* FILTER */}
      <div className="filter-section">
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
      </div>

      {/* TABLE */}
      <div className="table-wrapper">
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
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={4} className="empty">
                  No transactions
                </td>
              </tr>
            ) : (
              paginatedData.map((t) => (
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

      {/* ================= PAGINATION UI ================= */}

      {totalPages > 1 && (
        <div className="pagination">

          <button
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((p) => p - 1)
            }
          >
            Prev
          </button>

          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              className={
                currentPage === i + 1 ? "active-page" : ""
              }
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage((p) => p + 1)
            }
          >
            Next
          </button>

        </div>
      )}

    </div>
  );
}