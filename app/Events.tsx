
"use client";

import { useEffect, useState } from "react";
import {
  getEvents,
  addEvent,
  deleteEvent,
} from "../lib/events";

type CoupleEvent = {
  id: string;
  title: string;
  event_date: string;
};

function daysUntil(date: string) {
  const today = new Date();
  const target = new Date(date + "T00:00:00");

  const todayDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  return Math.round(
    (target.getTime() - todayDate.getTime()) / 86400000
  );
}

export default function Events() {
  const [events, setEvents] = useState<CoupleEvent[]>([]);
  const [title, setTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [roomId, setRoomId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadEvents(id: string) {
    try {
      const data = await getEvents(id);
      setEvents(data as CoupleEvent[]);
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
      loadEvents(savedRoomId);
    }
  }, []);

  async function handleAdd() {
    if (!title.trim() || !eventDate || !roomId) {
      setMessage("Введи назву події та обери дату ❤️");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await addEvent(roomId, title, eventDate);

      setTitle("");
      setEventDate("");

      await loadEvents(roomId);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Не вдалося додати подію"
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      setMessage("");
      await deleteEvent(id);
      await loadEvents(roomId);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Не вдалося видалити подію"
      );
    }
  }

  const sortedEvents = [...events].sort((a, b) =>
    a.event_date.localeCompare(b.event_date)
  );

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
      <h2 style={{ textAlign: "center" }}>📅 Наші важливі дати</h2>

      <p style={{ textAlign: "center", color: "#927f9d" }}>
        Особливі моменти, які хочеться пам'ятати ❤️
      </p>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Наприклад, наша річниця..."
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
        Дата події
      </label>

      <input
        type="date"
        value={eventDate}
        onChange={(e) => setEventDate(e.target.value)}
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
        disabled={loading || !roomId || !title.trim() || !eventDate}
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
        {loading ? "Зачекайте..." : "❤️ Додати важливу дату"}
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

      {sortedEvents.map((event) => {
        const days = daysUntil(event.event_date);

        return (
          <div
            key={event.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: 13,
              marginTop: 12,
              borderRadius: 14,
              background: "#fbf7ff",
            }}
          >
            <div style={{ fontSize: 25 }}>💜</div>

            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: "bold" }}>{event.title}</div>

              <small style={{ color: "#927f9d" }}>
                {new Date(
                  event.event_date + "T00:00:00"
                ).toLocaleDateString("uk-UA")}
              </small>

              <div
                style={{
                  fontSize: 13,
                  color: "#a17ab8",
                  marginTop: 4,
                }}
              >
                {days < 0
                  ? `Минуло ${Math.abs(days)} днів`
                  : days === 0
                  ? "🎉 Це сьогодні!"
                  : `Залишилося ${days} днів`}
              </div>
            </div>

            <button
              onClick={() => handleDelete(event.id)}
              style={{
                border: 0,
                background: "transparent",
                fontSize: 18,
              }}
            >
              🗑️
            </button>
          </div>
        );
      })}

      {roomId && events.length === 0 && (
        <p style={{ textAlign: "center", color: "#927f9d" }}>
          Тут поки немає дат. Додамо першу? 🥰
        </p>
      )}
    </section>
  );
}
