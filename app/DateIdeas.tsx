
"use client";

import { useEffect, useState } from "react";
import {
  getDateIdeas,
  addDateIdea,
  toggleDateIdea,
  deleteDateIdea,
} from "../lib/dateIdeas";

type DateIdea = {
  id: string;
  title: string;
  is_done: boolean;
};

export default function DateIdeas() {
  const [ideas, setIdeas] = useState<DateIdea[]>([]);
  const [title, setTitle] = useState("");
  const [roomId, setRoomId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadIdeas(id: string) {
    try {
      const data = await getDateIdeas(id);
      setIdeas(data as DateIdea[]);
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
      loadIdeas(savedRoomId);
    }
  }, []);

  async function handleAdd() {
    if (!title.trim() || !roomId) return;

    try {
      setLoading(true);
      setMessage("");

      await addDateIdea(roomId, title);
      setTitle("");

      await loadIdeas(roomId);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Не вдалося додати ідею"
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleToggle(idea: DateIdea) {
    try {
      await toggleDateIdea(idea.id, idea.is_done);
      await loadIdeas(roomId);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Не вдалося оновити ідею"
      );
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteDateIdea(id);
      await loadIdeas(roomId);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Не вдалося видалити ідею"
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
      <h2 style={{ textAlign: "center" }}>💕 Наші побачення</h2>

      <p style={{ textAlign: "center", color: "#927f9d" }}>
        Мрії, які ми перетворимо на спогади ❤️
      </p>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Наприклад, романтична вечеря..."
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: 13,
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
        {loading ? "Зачекайте..." : "💕 Додати ідею"}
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

      {ideas.map((idea) => (
        <div
          key={idea.id}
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
            checked={idea.is_done}
            onChange={() => handleToggle(idea)}
          />

          <div
            style={{
              flex: 1,
              textDecoration: idea.is_done ? "line-through" : "none",
              color: idea.is_done ? "#a18da9" : "#493c53",
            }}
          >
            {idea.title}

            {idea.is_done && (
              <small style={{ display: "block", color: "#927f9d" }}>
                Уже здійснили! 🥰
              </small>
            )}
          </div>

          <button
            onClick={() => handleDelete(idea.id)}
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

      {roomId && ideas.length === 0 && (
        <p style={{ textAlign: "center", color: "#927f9d" }}>
          Поки немає ідей. Додамо першу? 🥹
        </p>
      )}
    </section>
  );
}
