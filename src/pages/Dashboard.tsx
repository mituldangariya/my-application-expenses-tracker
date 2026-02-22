import { useEffect, useMemo, useState } from "react";
import DashboardCards from "../components/DashboardCards";
import ChartsSection from "../components/ChartsSection";
import { getUserTransactions } from "../utils/localStorage";
import { useAuth } from "../context/AuthContext";
import type { Transaction } from "../types/types";
import "./Dashboard.css";

export default function Dashboard() {
  const { user } = useAuth();

  /* ================= CURRENT MONTH ================= */

  const getCurrentMonth = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, "0")}`;
  };

  /* ================= STATE ================= */

  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());
  const [selectedAccount, setSelectedAccount] = useState("all");

  /* ================= LOAD DATA ================= */

  useEffect(() => {
    if (!user) return;

    const clean = getUserTransactions(user.id || user.email).filter(
      (t) => t && t.date && t.type && t.amount !== undefined
    );

    setTransactions(clean);
  }, [user]);

  /* ================= FILTER LOGIC ================= */

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      if (!t?.date) return false;

      /* Date has priority */
      if (selectedDate) {
        return (
          t.date === selectedDate &&
          (selectedAccount === "all" || t.account === selectedAccount)
        );
      }

      /* Month + year filter */
      const matchMonth = selectedMonth
        ? t.date.slice(0, 7) === selectedMonth
        : true;

      /* Account filter */
      const matchAccount =
        selectedAccount === "all" || t.account === selectedAccount;

      return matchMonth && matchAccount;
    });
  }, [transactions, selectedDate, selectedMonth, selectedAccount]);

  /* ================= TOTALS ================= */

  const { income, expense, balance } = useMemo(() => {
    let income = 0;
    let expense = 0;

    filteredTransactions.forEach((t) => {
      if (t.type === "income") income += Number(t.amount);
      if (t.type === "expense") expense += Number(t.amount);
    });

    return {
      income,
      expense,
      balance: income - expense,
    };
  }, [filteredTransactions]);

  /* ================= CLEAR ================= */

  const handleClear = () => {
    setSelectedDate("");
    setSelectedMonth(getCurrentMonth());
    setSelectedAccount("all");
  };

  /* ================= UI ================= */

  return (
    <div className="dashboard">

      <h2 className="dashboard-title">
        Welcome {user?.name}
      </h2>

      {/* ================= FILTER BAR ================= */}

      <div className="filters-row dashboard-filters">

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => {
            setSelectedDate(e.target.value);
            setSelectedMonth("");
          }}
        />

        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => {
            setSelectedMonth(e.target.value);
            setSelectedDate("");
          }}
        />

        <select
          value={selectedAccount}
          onChange={(e) => setSelectedAccount(e.target.value)}
        >
          <option value="all">All Accounts</option>
          <option value="Cash">Cash</option>
          <option value="Bank">Bank</option>
          <option value="Credit Card">Credit Card</option>
        </select>

        {(selectedDate ||
          selectedAccount !== "all" ||
          selectedMonth !== getCurrentMonth()) && (
            <button className="clear-btn" onClick={handleClear}>
              Clear
            </button>
          )}

      </div>

      {/* ================= CARDS ================= */}

      <DashboardCards
        income={income}
        expense={expense}
        balance={balance}
        total={filteredTransactions.length}
      />

      {/* ================= CHARTS ================= */}

      <ChartsSection
        transactions={filteredTransactions}
        income={income}
        expense={expense}
        balance={balance}
      />

    </div>
  );
}