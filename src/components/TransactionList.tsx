import { useMemo, useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getUserTransactions,
  deleteUserTransaction,
  updateUserTransaction,
} from "../utils/localStorage";
import type { Transaction } from "../types/types";
import "./TransactionList.css";
import ConfirmModal from "../components/ConfirmModal";

export default function TransactionList() {
  const { user } = useAuth();

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] =
    useState<"all" | "income" | "expense">("all");

  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);

  const [deleteId, setDeleteId] = useState<number | null>(null);

  /* ================= PAGINATION ================= */
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  /* ================= LOAD ================= */
  useEffect(() => {
    if (!user) return;

    const clean = getUserTransactions(user.id || user.email).filter(
      (t) =>
        t &&
        t.title &&
        t.date &&
        t.type &&
        t.amount !== undefined
    );

    setTransactions(clean);
  }, [user]);

  /* ================= DELETE ================= */
  const confirmDelete = () => {
    if (!user || deleteId === null) return;

    const updated = deleteUserTransaction(
      user.id!,
      user.email,
      deleteId
    );

    setTransactions(updated.filter((t) => t && t.title));
    setDeleteId(null);
  };

  /* ================= UPDATE ================= */
  const handleUpdate = () => {
    if (!user || !editingTransaction) return;

    const updated = updateUserTransaction(
      user.id!,
      user.email,
      editingTransaction
    );

    setTransactions(updated.filter((t) => t && t.title));
    setEditingTransaction(null);
  };

  /* ================= FILTER ================= */
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((t) => {
        if (!t || !t.title) return false;

        const matchSearch = t.title
          .toLowerCase()
          .includes(search.toLowerCase());

        const matchFilter =
          filter === "all" ? true : t.type === filter;

        return matchSearch && matchFilter;
      })
      .sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime()
      );
  }, [transactions, search, filter]);

  /* ================= PAGINATION ================= */
  const totalPages = Math.ceil(
    filteredTransactions.length / itemsPerPage
  );

  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => setCurrentPage(1), [search, filter]);

  return (
    <div className="transactions-page">
      <h2 className="page-title">Transactions History</h2>

      {/* FILTER BAR */}
      <div className="filter-bar">
        <select
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value as any)
          }
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <span className="records-count">
          {filteredTransactions.length} records
        </span>
      </div>

      {/* LIST */}
      {paginatedTransactions.length === 0 && (
        <p className="empty">No transactions found</p>
      )}

      {paginatedTransactions.map((t) => (
        <div key={t.id} className="transaction-card">
          <div className="card-left">
            <h4>{t.title}</h4>
            <small>{t.date}</small>
          </div>

          <div className="card-right">
            <span className={`amount-badge ${t.type}`}>
              {t.type === "income" ? "+" : "-"} ₹{t.amount}
            </span>

            <div className="actions">
              <button
                className="edit-btn"
                onClick={() => setEditingTransaction(t)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => setDeleteId(t.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* PAGINATION */}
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
              className={currentPage === i + 1 ? "active-page" : ""}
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

      {/* ================= EDIT MODAL ================= */}
      {editingTransaction && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Transaction</h3>

            {/* TYPE */}
            <select
              value={editingTransaction.type}
              onChange={(e) =>
                setEditingTransaction({
                  ...editingTransaction,
                  type: e.target.value as "income" | "expense",
                })
              }
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            {/* TITLE */}
            <input
              type="text"
              placeholder="Title"
              value={editingTransaction.title}
              onChange={(e) =>
                setEditingTransaction({
                  ...editingTransaction,
                  title: e.target.value,
                })
              }
            />

            {/* DESCRIPTION */}
            <textarea
              placeholder="Description"
              value={editingTransaction.description || ""}
              onChange={(e) =>
                setEditingTransaction({
                  ...editingTransaction,
                  description: e.target.value,
                })
              }
            />

            {/* AMOUNT */}
            <input
              type="number"
              placeholder="Amount"
              value={editingTransaction.amount}
              onChange={(e) =>
                setEditingTransaction({
                  ...editingTransaction,
                  amount: Number(e.target.value),
                })
              }
            />

            {/* ACCOUNT */}
            <select
              value={editingTransaction.account}
              onChange={(e) =>
                setEditingTransaction({
                  ...editingTransaction,
                  account: e.target.value as
                    | "Cash"
                    | "Bank"
                    | "Credit Card",
                })
              }
            >
              <option value="Cash">Cash</option>
              <option value="Bank">Bank</option>
              <option value="Credit Card">Credit Card</option>
            </select>

            {/* DATE */}
            <input
              type="date"
              value={editingTransaction.date}
              onChange={(e) =>
                setEditingTransaction({
                  ...editingTransaction,
                  date: e.target.value,
                })
              }
            />

            {/* ACTIONS */}
            <div className="modal-actions">
              <button className="save-btn" onClick={handleUpdate}>
                Save
              </button>

              <button
                className="cancel-btn"
                onClick={() => setEditingTransaction(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM */}
      {deleteId !== null && (
        <ConfirmModal
          message="Delete this transaction?"
          onConfirm={confirmDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}