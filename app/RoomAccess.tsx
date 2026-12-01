
"use client";

import { useState, useEffect } from "react";
import { createRoom, joinRoom, getMyRoom } from "../lib/rooms";

export default function RoomAccess() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [roomId, setRoomId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
  async function restoreRoom() {
    try {
      const savedRoomId = localStorage.getItem("couple_room_id");

      if (savedRoomId) {
        setRoomId(savedRoomId);
        return;
      }

      const roomId = await getMyRoom();

      if (roomId) {
        setRoomId(roomId);
        localStorage.setItem("couple_room_id", roomId);
      }
    } catch (error) {
      console.error("Помилка відновлення кімнати:", error);
    }
  }

  restoreRoom();
}, []);

  async function handleCreate() {
    if (!name.trim()) {
      setMessage("Введіть назву вашої кімнати ❤️");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const room = await createRoom(name.trim());

      setRoomId(room.roomId);
      setInviteCode(room.inviteCode);
      localStorage.setItem("couple_room_id", room.roomId);
      setMessage("Ваша кімната створена! 💜");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Сталася помилка"
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleJoin() {
    if (!code.trim()) {
      setMessage("Введіть код запрошення");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const id = await joinRoom(code.trim());

      setRoomId(id);
      localStorage.setItem("couple_room_id", id);
      setMessage("Ви успішно приєдналися! 💜");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Сталася помилка"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section style={{
      background: "#fff",
      border: "1px solid #eee3f3",
      borderRadius: 22,
      padding: 20,
      marginTop: 24,
      color: "#493c53"
    }}>
      <h2 style={{ textAlign: "center" }}>
        💜 Наша кімната
      </h2>

      {roomId ? (
        <div style={{ textAlign: "center" }}>
          <p>Ви у спільній кімнаті! ❤️</p>
          {inviteCode && (
            <>
              <p>Ваш код запрошення:</p>
              <strong style={{ fontSize: 26, letterSpacing: 3 }}>
                {inviteCode}
              </strong>
              <button
                onClick={() => navigator.clipboard.writeText(inviteCode)}
                style={{
                  display: "block",
                  margin: "12px auto",
                  padding: "10px 18px",
                  border: 0,
                  borderRadius: 12,
                  background: "#a981c3",
                  color: "white"
                }}
              >
                Скопіювати код
              </button>
            </>
          )}
        </div>
      ) : (
        <>
          <h3>Створити кімнату</h3>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Наприклад, Наш світ"
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: 13,
              borderRadius: 12,
              border: "1px solid #ddd"
            }}
          />
          <button
            onClick={handleCreate}
            disabled={loading}
            style={{
              width: "100%",
              marginTop: 10,
              padding: 14,
              border: 0,
              borderRadius: 12,
              background: "#a981c3",
              color: "white",
              fontWeight: "bold"
            }}
          >
            {loading ? "Зачекайте..." : "💜 Створити кімнату"}
          </button>

          <h3 style={{ marginTop: 25 }}>Приєднатися за кодом</h3>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Введіть код кімнати"
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: 13,
              borderRadius: 12,
              border: "1px solid #ddd"
            }}
          />
          <button
            onClick={handleJoin}
            disabled={loading}
            style={{
              width: "100%",
              marginTop: 10,
              padding: 14,
              border: 0,
              borderRadius: 12,
              background: "#e9d9f7",
              color: "#493c53",
              fontWeight: "bold"
            }}
          >
            {loading ? "Зачекайте..." : "🔑 Приєднатися"}
          </button>
        </>
      )}

      {message && (
        <p style={{ textAlign: "center", overflowWrap: "anywhere" }}>
          {message}
        </p>
      )}
    </section>
  );
}
