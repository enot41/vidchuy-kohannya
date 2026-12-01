
"use client";

import { useEffect, useState } from "react";
import {
  getReminders,
  addReminder,
  deleteReminder,
} from "../lib/reminders";

type Reminder = {
  id: string;
  title: string;
  remind_at: string;
};

export default function Reminders() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [title, setTitle] = useState("");
  const [remindAt, setRemindAt] = useState("");
  const [roomId, setRoomId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadReminders(id: string) {
    try {
      const data = await getReminders(id);
      setReminders(data as Reminder[]);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Помилка завантаження"
      );
    }
  }

  useEffect(() => {
    const savedRoomId = localStorage.getItem("couple_room_id");

    if (savedRoomId) {
      setRoomId(savedRoomId);
      loadReminders(savedRoomId);
    }
  }, []);

  async function handleAdd() {
    if (!title.trim() || !remindAt || !roomId) return;

    try {
      setLoading(true);
      setMessage("");

      await addReminder(
        roomId,
        title,
        new Date(remindAt).toISOString()
      );

      setTitle("");
      setRemindAt("");

      await loadReminders(roomId);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Не вдалося додати нагадування"
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteReminder(id);
      await loadReminders(roomId);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Не вдалося видалити нагадування"
      );
    }
  }

  return (
    <section
      style={{
        background: "#fff",
        border: "1px solid #eee3f3",
        borderRadius: 22,
        padding: 20,
        marginTop: 23,
        color: "#493c53",
      }}
    >
      <h2 style={{ textAlign: "center" }}>🔔 Наші нагадування</h2>

      <p style={{ textAlign: "center", color: "#927f9d" }}>
        Щоб не забувати про важливе ❤️
      </p>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Наприклад, купити квіти..."
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: 13,
          borderRadius: 12,
          border: "1px solid #ddd",
        }}
      />

      <label
        style={{
          display: "block",
          marginTop: 14,
          marginBottom: 7,
          color: "#927f9d",
        }}
      >
        Дата та час нагадування
      </label>

      <input
        type="datetime-local"
        value={remindAt}
        onChange={(e) => setRemindAt(e.target.value)}
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: 12,
          borderRadius: 12,
          border: "1px solid #ddd",
        }}
      />

      <button
        onClick={handleAdd}
        disabled={loading || !roomId || !title.trim() || !remindAt}
        style={{
          width: "100%",
          marginTop: 12,
          padding: 14,
          border: 0,
          borderRadius: 12,
          background: "#a981c3",
          color: "white",
          fontWeight: "bold",
        }}
      >
        {loading ? "Зачекайте..." : "🔔 Додати нагадування"}
      </button>

      {message && (
        <p style={{ textAlign: "center", overflowWrap: "anywhere" }}>
          {message}
        </p>
      )}

      {!roomId && (
        <p style={{ textAlign: "center" }}>
          Спочатку увійдіть у вашу кімнату ❤️
        </p>
      )}

      {reminders.map((reminder) => (
        <div
          key={reminder.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: 12,
            marginTop: 12,
            borderRadius: 14,
            background: "#fbf7ff",
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: "bold" }}>
              🔔 {reminder.title}
            </div>

            <small style={{ color: "#927f9d" }}>
              {new Date(reminder.remind_at).toLocaleString("uk-UA", {
                day: "2-digit",
                month: "long",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </small>
          </div>

          <button
            onClick={() => handleDelete(reminder.id)}
            style={{
              border: 0,
              background: "transparent",
              fontSize: 18,
            }}
          >
            🗑️
          </button>
        </div>
      ))}

      {roomId && reminders.length === 0 && (
        <p style={{ textAlign: "center", color: "#927f9d" }}>
          Нагадувань поки немає 🥹
        </p>
      )}
    </section>
  );
}
