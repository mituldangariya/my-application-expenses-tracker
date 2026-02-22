import { useEffect, useMemo, useState } from "react";
import DashboardCards from "../components/DashboardCards";
import ChartsSection from "../components/ChartsSection";
import { getUserTransactions } from "../utils/localStorage";
import { useAuth } from "../context/AuthContext";
import type { Transaction } from "../types/types";
import "./Dashboard.css";

export default function Dashboard() {
  const { user } = useAuth();

  const getCurrentMonth = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(
      d.getMonth() + 1
    ).padStart(2, "0")}`;
  };

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedMonth, setSelectedMonth] =
    useState(getCurrentMonth());
  const [selectedAccount, setSelectedAccount] =
    useState("all");

  /* ===== LOAD + CLEAN ===== */
  useEffect(() => {
    if (!user) return;

    const clean = getUserTransactions(user.id || user.email).filter(
      (t) =>
        t &&
        t.date &&
        t.type &&
        t.amount !== undefined
    );

    setTransactions(clean);
  }, [user]);

  /* ===== FILTER ===== */
  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      if (!t || !t.date) return false;

      if (selectedDate) {
        return (
          t.date === selectedDate &&
          (selectedAccount === "all" ||
            t.account === selectedAccount)
        );
      }

      const monthMatch = selectedMonth
        ? t.date.startsWith(selectedMonth)
        : true;

      const accountMatch =
        selectedAccount === "all"
          ? true
          : t.account === selectedAccount;

      return monthMatch && accountMatch;
    });
  }, [transactions, selectedDate, selectedMonth, selectedAccount]);

  /* ===== TOTALS ===== */
  const { income, expense, balance } = useMemo(() => {
    let i = 0;
    let e = 0;

    filteredTransactions.forEach((t) => {
      if (t.type === "income") i += Number(t.amount);
      if (t.type === "expense") e += Number(t.amount);
    });

    return { income: i, expense: e, balance: i - e };
  }, [filteredTransactions]);

  return (
    <div className="dashboard">
      <h2>Welcome {user?.name}</h2>

      <DashboardCards
        income={income}
        expense={expense}
        balance={balance}
        total={filteredTransactions.length}
      />

      <ChartsSection
        transactions={filteredTransactions}
        income={income}
        expense={expense}
        balance={balance}
      />
    </div>
  );
}