import { useState } from "react";
import { addUserTransaction } from "../utils/localStorage";
import type { Transaction } from "../types/types";


import { useAuth } from "../context/AuthContext";

interface Props {
  refresh: () => void;
}

export default function TransactionForm({ refresh }: Props) {
  const { user } = useAuth();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState(0);
  const [type, setType] = useState<"income" | "expense">("income");
  const [account, setAccount] = useState<
  "Cash" | "Bank" | "Credit Card"
>("Cash");

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  if (!user) return;

  if (!title || !amount) {
    alert("All fields are required");
    return;
  }

  const newTransaction: Transaction = {
    id: Date.now(),
    title,
    amount: Number(amount),
    type,
    date: new Date().toISOString(),
    description: "",
    account,
  };

  addUserTransaction(user.email, newTransaction);

  setTitle("");
  setAmount(0);
  setType("income");

  refresh();
};

  // return (
  //   <form onSubmit={handleSubmit}>
  //     <input
  //       type="text"
  //       placeholder="Title"
  //       value={title}
  //       onChange={(e) => setTitle(e.target.value)}
  //       required
  //     />

  //     <input
  //       type="number"
  //       placeholder="Amount"
  //       value={amount}
  //       onChange={(e) => setAmount(Number(e.target.value))}
  //       required
  //     />

  //     <select
  //       value={type}
  //       onChange={(e) =>
  //         setType(e.target.value as "income" | "expense")
  //       }
  //     >
  //       <option value="income">Income</option>
  //       <option value="expense">Expense</option>
  //     </select>

  //     <button type="submit">Add</button>
  //   </form>
  // );
}
