import ActivityItem from "./ActivityItem";

export default function ActivityList({ activities, onDelete, onToggle }) {
  // ingat wincarlinnnn inii tampilkan pesan jika daftar kosong
  if (activities.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🗒️</div>
        <p className="empty-text">Belum ada aktivitas</p>
        <p className="empty-sub">Tambahkan aktivitas pertamamu di atas!</p>
      </div>
    );
  }

  return (
    <div className="list-section">
      <div className="list-header">
        <h2 className="list-title">Daftar Aktivitas</h2>
        <span className="list-count">{activities.length} aktivitas</span>
      </div>
      <ul className="activity-list">
      
        {activities.map((activity) => (
          <ActivityItem
            key={activity.id}
            activity={activity}
            onDelete={onDelete}
            onToggle={onToggle}
          />
        ))}
      </ul>
    </div>
  );
}
