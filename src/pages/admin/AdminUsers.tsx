import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers, saveUsers } from "../../utils/localStorage";
import type { User } from "../../utils/localStorage";
import "./AdminUsers.css";
import ConfirmModal from "../../components/ConfirmModal";

const USERS_PER_PAGE = 3;

export default function AdminUsers() {
  const navigate = useNavigate();

  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    const storedUsers = getUsers();
    setUsers(storedUsers);
  };

  /* ================= Delete Logic ================= */

  const handleDeleteClick = (id: string) => {
    setSelectedUserId(id);
    setShowModal(true);
  };

  const confirmDelete = () => {
    if (!selectedUserId) return;

    const updatedUsers = users.filter(
      (user) => user.id !== selectedUserId
    );

    saveUsers(updatedUsers);
    setUsers(updatedUsers);

    const newTotalPages = Math.ceil(
      updatedUsers.length / USERS_PER_PAGE
    );

    if (currentPage > newTotalPages) {
      setCurrentPage(newTotalPages || 1);
    }

    setShowModal(false);
    setSelectedUserId(null);
  };

  const cancelDelete = () => {
    setShowModal(false);
    setSelectedUserId(null);
  };

  /* ================= Search + Sort ================= */

  const filteredUsers = users
    .filter((user) =>
      (user.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (user.email || "").toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return dateB - dateA; // newest first
    });

  /* ================= Pagination ================= */

  const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE);
  const startIndex = (currentPage - 1) * USERS_PER_PAGE;

  const paginatedUsers = filteredUsers.slice(
    startIndex,
    startIndex + USERS_PER_PAGE
  );

  const formatDate = (date?: string) => {
    if (!date) return "—";
    return new Date(date).toLocaleString();
  };

  return (
    <div className="admin-users">
      <h2>Users Management</h2>

      <div className="users-summary">
        <h3>Total Users</h3>
        <h1>{users.length}</h1>
      </div>

      <div className="users-search">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {paginatedUsers.length === 0 ? (
        <div className="empty-state">No users found.</div>
      ) : (
        <>
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Registered At</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginatedUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{formatDate(user.createdAt)}</td>
                  <td style={{ textAlign: "center" }}>
                    <button
                      className="view-btn"
                      onClick={() =>
                        navigate(`/admin/users/${user.id}`)
                      }
                    >
                      View
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteClick(user.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {totalPages > 1 && (
            <div className="pagination">
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  className={
                    currentPage === index + 1
                      ? "page-btn active-page"
                      : "page-btn"
                  }
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {showModal && (
        <ConfirmModal
          title="Delete User"
          message="Are you sure you want to delete this user? This action cannot be undone."
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </div>
  );
}
