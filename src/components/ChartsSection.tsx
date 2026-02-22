import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  Tooltip,
  Legend,
} from "recharts";
import { useMemo } from "react";
import type { Transaction } from "../types/types";

interface Props {
  transactions: Transaction[];
  income: number;
  expense: number;
  balance: number;
}

export default function ChartsSection({
  transactions,
  income,
  expense,
}: Props) {
  /* ================= FORMATTER ================= */

  const formatCurrency = (value: number) =>
    `₹ ${value.toLocaleString("en-IN")}`;

  /* ================= GROUP EXPENSES (Optimized) ================= */

  const donutData = useMemo(() => {
    const grouped = transactions
      .filter((t) => t.type === "expense")
      .reduce<Record<string, number>>((acc, curr) => {
        acc[curr.title] = (acc[curr.title] || 0) + curr.amount;
        return acc;
      }, {});

    return Object.entries(grouped).map(([name, value]) => ({
      name,
      value,
    }));
  }, [transactions]);

  const COLORS = [
    "#6366f1",
    "#22c55e",
    "#f97316",
    "#ef4444",
    "#06b6d4",
    "#a855f7",
  ];

  /* ================= SMART BUDGET CALCULATION ================= */

  const budget = income > 0 ? income : 0;
  const percentage =
    budget === 0 ? 0 : Math.min((expense / budget) * 100, 100);

  const remaining = income - expense;

  const gaugeData = [
    {
      name: "Usage",
      value: percentage,
      fill:
        percentage >= 100
          ? "#dc2626" // red (over budget)
          : percentage > 70
          ? "#f97316" // orange (warning)
          : "#22c55e", // green (safe)
    },
  ];

  return (
    <div className="charts-container">
      {/* ================= DONUT CHART ================= */}
      <div className="chart-card modern-card">
        <div className="chart-header">
          <h3>Expense Breakdown</h3>
        </div>

        {donutData.length === 0 ? (
          <p className="empty-text">No expense data available</p>
        ) : (
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={donutData}
                dataKey="value"
                nameKey="name"
                innerRadius={70}
                outerRadius={120}
                paddingAngle={4}
              >
                {donutData.map((_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* ================= BUDGET GAUGE ================= */}
      <div className="chart-card modern-card">
        <div className="chart-header">
          <h3>Income vs Expense</h3>
        </div>

        <ResponsiveContainer width="100%" height={220}>
          <RadialBarChart
            cx="50%"
            cy="100%"
            innerRadius="75%"
            outerRadius="110%"
            barSize={25}
            data={gaugeData}
            startAngle={180}
            endAngle={0}
          >
            <RadialBar
              minAngle={15}
              background
              clockWise
              dataKey="value"
              cornerRadius={20}
            />
            <Tooltip formatter={(value: number) => `${value.toFixed(0)}%`} />
          </RadialBarChart>
        </ResponsiveContainer>

        <div className="budget-info">
          <p className="percent">{percentage.toFixed(0)}% Used</p>

          <p className="amounts">
            Income: {formatCurrency(income)} | Expense:{" "}
            {formatCurrency(expense)}
          </p>

          <span
            className={
              remaining < 0 ? "negative remaining" : "positive remaining"
            }
          >
            Remaining: {formatCurrency(remaining)}
          </span>
        </div>
      </div>
    </div>
  );
}
