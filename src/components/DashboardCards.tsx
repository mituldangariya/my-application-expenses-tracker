interface Props {
  income: number;
  expense: number;
  balance: number;
  total: number;
}

export default function DashboardCards({
  income,
  expense,
  balance,
  total,
}: Props) {
  return (
    <div className="cards-container">
      <div className="card income-card">
        <h3>₹ {income}</h3>
        <p>Income</p>
      </div>

      <div className="card expense-card">
        <h3>₹ {expense}</h3>
        <p>Expense</p>
      </div>

      <div className="card balance-card">
        <h3>₹ {balance}</h3>
        <p>Balance</p>
      </div>

      {/* <div className="card total-card">
        <h3>{total}</h3>
        <p>No. of Transactions</p>
      </div> */}
    </div>
  );
}
