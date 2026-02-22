import { getUsers } from "../../utils/localStorage";

export default function AdminDashboard() {

  const users = getUsers();

  return (
    <div>
      {/* <h2>Admin Dashboard</h2> */}
      <h2 style={{ color: "black" }}>Admin Dashboard</h2>

      <div style={{
        marginTop: "20px",
        padding: "20px",
        background: "#93abc4",
        borderRadius: "10px",
        width: "250px"
      }}>
        <h3>Total Users</h3>
        <h1>{users.length}</h1>
      </div>
    </div>
  );
}
