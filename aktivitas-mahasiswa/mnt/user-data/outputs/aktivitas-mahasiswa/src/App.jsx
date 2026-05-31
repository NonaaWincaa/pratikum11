import { useState } from "react";
import ActivityList from "./components/ActivityList";
import "./App.css";

const initialActivities = [
  { id: 1, name: "Mengerjakan tugas pemrograman web", done: false },
  { id: 2, name: "Belajar React dan komponen", done: true },
  { id: 3, name: "Menghadiri kuliah algoritma", done: false },
];

export default function App() {
  const [activities, setActivities] = useState(initialActivities);
  const [inputValue, setInputValue] = useState("");

  const handleAdd = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    const newActivity = {
      id: Date.now(),
      name: trimmed,
      done: false,
    };
    setActivities((prev) => [...prev, newActivity]);
    setInputValue("");
  };

  const handleDelete = (id) => {
    setActivities((prev) => prev.filter((a) => a.id !== id));
  };

  const handleToggleDone = (id) => {
    setActivities((prev) =>
      prev.map((a) => (a.id === id ? { ...a, done: !a.done } : a))
    );
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  const doneCount = activities.filter((a) => a.done).length;

  return (
    <div className="app-wrapper">
      <div className="app-container">
    
        <header className="app-header">
          <div className="header-icon">📚</div>
          <h1 className="app-title">Aktivitas Mahasiswa</h1>
          <p className="app-subtitle">Kelola kegiatan harianmu dengan mudah</p>
          {activities.length > 0 && (
            <div className="progress-bar-wrapper">
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${(doneCount / activities.length) * 100}%`,
                  }}
                />
              </div>
              <span className="progress-label">
                {doneCount}/{activities.length} selesai
              </span>
            </div>
          )}
        </header>

        <div className="input-section">
          <div className="input-group">
            <input
              type="text"
              className="activity-input"
              placeholder="Tambah aktivitas baru..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              className="btn-add"
              onClick={handleAdd}
              disabled={!inputValue.trim()}
            >
              + Tambah
            </button>
          </div>
        </div>

        <ActivityList
          activities={activities}
          onDelete={handleDelete}
          onToggle={handleToggleDone}
        />
      </div>
    </div>
  );
}
