
"use client";

import { useEffect, useState } from "react";
import {
  getChores,
  addChore,
  toggleChore,
  deleteChore,
} from "../lib/chores";

type Chore = {
  id: string;
  title: string;
  assigned_to: string | null;
  due_date: string | null;
  is_done: boolean;
};

export default function Chores() {
  const [chores, setChores] = useState<Chore[]>([]);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [roomId, setRoomId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadChores(id: string) {
    try {
      const data = await getChores(id);
      setChores(data as Chore[]);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : (error as { message?: string })?.message;

      setMessage(errorMessage || "Помилка завантаження");
    }
  }

  useEffect(() => {
    const savedRoomId = localStorage.getItem("couple_room_id");

    if (savedRoomId) {
      setRoomId(savedRoomId);
      loadChores(savedRoomId);
    }
  }, []);

  async function handleAdd() {
    if (!title.trim() || !roomId) return;

    try {
      setLoading(true);
      setMessage("");

      await addChore(roomId, title, null, dueDate || null);

      setTitle("");
      setDueDate("");

      await loadChores(roomId);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : (error as { message?: string })?.message;

      setMessage(errorMessage || "Не вдалося додати завдання");
    } finally {
      setLoading(false);
    }
  }

  async function handleToggle(chore: Chore) {
    try {
      await toggleChore(chore.id, chore.is_done);
      await loadChores(roomId);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Не вдалося оновити завдання"
      );
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteChore(id);
      await loadChores(roomId);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Не вдалося видалити завдання"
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
      <h2 style={{ textAlign: "center" }}>🏡 Домашні справи</h2>

      <p style={{ textAlign: "center", color: "#927f9d" }}>
        Маленькі справи — разом легше ❤️
      </p>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Наприклад, помити посуд..."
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
        Коли виконати?
      </label>

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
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
        disabled={loading || !roomId || !title.trim()}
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
        {loading ? "Зачекайте..." : "🏡 Додати завдання"}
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

      {chores.map((chore) => (
        <div
          key={chore.id}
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
          <input
            type="checkbox"
            checked={chore.is_done}
            onChange={() => handleToggle(chore)}
          />

          <div style={{ flex: 1 }}>
            <div
              style={{
                textDecoration: chore.is_done ? "line-through" : "none",
                color: chore.is_done ? "#a18da9" : "#493c53",
              }}
            >
              {chore.title}
            </div>

            {chore.due_date && (
              <small style={{ color: "#927f9d" }}>
                До: {new Date(chore.due_date + "T00:00:00").toLocaleDateString("uk-UA")}
              </small>
            )}
          </div>

          <button
            onClick={() => handleDelete(chore.id)}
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

      {roomId && chores.length === 0 && (
        <p style={{ textAlign: "center", color: "#927f9d" }}>
          Завдань поки немає. Додамо перше? 🥰
        </p>
      )}
    </section>
  );
}
