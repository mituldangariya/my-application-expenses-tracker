import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { addUserTransaction } from "../utils/localStorage";
import type { Transaction } from "../types/types";
import { useNavigate } from "react-router-dom";
import "./NewTransaction.css";

export default function NewTransaction() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  const [account, setAccount] = useState<
    "Cash" | "Bank" | "Credit Card"
  >("Cash");

  const [errors, setErrors] = useState<{
    title?: string;
    amount?: string;
    date?: string;
  }>({});

  /* ================= SUBMIT ================= */

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    let newErrors: typeof errors = {};

    if (!title.trim()) newErrors.title = "Title is required";

    if (!amount) newErrors.amount = "Amount is required";
    else if (Number(amount) <= 0)
      newErrors.amount = "Amount must be greater than 0";

    if (!date) newErrors.date = "Date is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const newTransaction: Transaction = {
      id: Date.now(),
      title,
      amount: Number(amount),
      type,
      date,
      description,
      account,
    };

    // ✅ CORRECT SAVE (ID + EMAIL)
    addUserTransaction(
      user.id!,      // MUST BE ID
      user.email,    // MUST BE EMAIL
      newTransaction
    );

    navigate("/transactions");
  };

  return (
    <div className="page-content">
      <div className="form-card">
        <h2 className="page-title">New Transaction</h2>

        <form onSubmit={handleSubmit} className="transaction-form">

          <div className="form-group">
            <label>Type</label>
            <select
              value={type}
              onChange={(e) =>
                setType(e.target.value as "income" | "expense")
              }
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          <div className="form-group">
            <label>Title</label>
            <input
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setErrors({ ...errors, title: undefined });
              }}
              className={errors.title ? "error-input" : ""}
            />
            {errors.title && (
              <span className="error-text">{errors.title}</span>
            )}
          </div>

          <div className="form-group">
            <label>Description</label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setErrors({ ...errors, amount: undefined });
              }}
              className={errors.amount ? "error-input" : ""}
            />
            {errors.amount && (
              <span className="error-text">{errors.amount}</span>
            )}
          </div>

          <div className="form-group">
            <label>Account</label>
            <select
              value={account}
              onChange={(e) =>
                setAccount(
                  e.target.value as
                  | "Cash"
                  | "Bank"
                  | "Credit Card"
                )
              }
            >
              <option value="Cash">Cash</option>
              <option value="Bank">Bank</option>
              <option value="Credit Card">Credit Card</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setErrors({ ...errors, date: undefined });
              }}
              className={errors.date ? "error-input" : ""}
            />
            {errors.date && (
              <span className="error-text">{errors.date}</span>
            )}
          </div>

          <button type="submit" className="save-btn">
            Save Transaction
          </button>

        </form>
      </div>
    </div>
  );
}