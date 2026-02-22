import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getUserTransactions,
  deleteUserTransaction,
} from "../utils/localStorage";
import type { Transaction } from "../types/types";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function Transactions() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const loadData = () => {
    if (!user) return;
    const data = getUserTransactions(user.email);
    setTransactions(data);
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const handleDelete = (id: number) => {
    if (!user) return;

    deleteUserTransaction(user.email, id);
    loadData();
  };

  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        <Topbar />

        <div style={{ padding: "40px", color: "white" }}>
          <h2>Transactions History</h2>

          {transactions.length === 0 ? (
            <p>No transactions found.</p>
          ) : (
            <table style={{ width: "100%", marginTop: "20px" }}>
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {transactions.map((t) => (
                  <tr key={t.id}>
                    <td>{t.type}</td>
                    {/* <td>{t.category}</td> */}
                    <td>{t.description}</td>
                    <td
                      style={{
                        color:
                          t.type === "income"
                            ? "#22c55e"
                            : "#ef4444",
                      }}
                    >
                      ₹{t.amount}
                    </td>
                    <td>{t.date}</td>
                    <td>
                      <button
                        onClick={() =>
                          navigate(`/edit/${t.id}`)
                        }
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(t.id)}
                        style={{ marginLeft: "10px" }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
