export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string; // 👈 add this
};

// export type Transaction = {
//   id: string;
//   title: string;
//   amount: number;
//   type: "income" | "expense";
//   date: string;
// };

export interface Transaction {
  id: number;
  title: string;
  type: "income" | "expense";
  // category: string;
  description: string;
  amount: number;
  date: string;
  account: "Cash" | "Bank" | "Credit Card"; // ✅ ADD THIS

}

