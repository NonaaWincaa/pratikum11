export default function ActivityItem({ activity, onDelete, onToggle }) {
  return (
    <li className={`activity-item ${activity.done ? "done" : ""}`}>
      <button
        className="btn-check"
        onClick={() => onToggle(activity.id)}
        title={activity.done ? "Tandai belum selesai" : "Tandai selesai"}
      >
        {activity.done ? "✓" : ""}
      </button>
      <span className="activity-name">{activity.name}</span>
      <button
        className="btn-delete"
        onClick={() => onDelete(activity.id)}
        title="Hapus aktivitas"
      >
        ✕
      </button>
    </li>
  );
}
