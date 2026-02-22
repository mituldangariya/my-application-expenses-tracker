import "./ConfirmModal.css";

interface Props {
  title?: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({
  title = "Confirm Action",
  message,
  onConfirm,
  onCancel,
}: Props) {
  return (
    <div className="confirm-overlay">
      <div className="confirm-modal">

        <h3>{title}</h3>
        <p>{message}</p>

        <div className="confirm-actions">
          <button
            className="confirm-btn"
            onClick={onConfirm}
          >
            Yes, Delete
          </button>

          <button
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}
