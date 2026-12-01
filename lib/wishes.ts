
"use client";

import { useEffect, useState } from "react";
import {
  getWishes,
  addWish,
  toggleWish,
  deleteWish,
} from "../lib/wishes";
import { getRoomProfiles } from "../lib/profiles";

type Wish = {
  id: string;
  title: string;
  is_done: boolean;
  owner_id: string;
};

type ProfileData = {
  id: string;
  display_name: string;
  avatar_url: string | null;
};

export default function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [profiles, setProfiles] = useState<ProfileData[]>([]);
  const [title, setTitle] = useState("");
  const [roomId, setRoomId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadWishes(id: string) {
    try {
      const [wishesData, profilesData] = await Promise.all([
        getWishes(id),
        getRoomProfiles(id),
      ]);

      setWishes(wishesData as Wish[]);
      setProfiles(profilesData as ProfileData[]);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : (error as { message?: string })?.message;

      setMessage(errorMessage || "Помилка завантаження бажань");
    }
  }

  useEffect(() => {
    const savedRoomId = localStorage.getItem("couple_room_id");

    if (savedRoomId) {
      setRoomId(savedRoomId);
      loadWishes(savedRoomId);
    }
  }, []);

  async function handleAdd() {
    if (!title.trim() || !roomId) return;

    try {
      setLoading(true);
      setMessage("");

      await addWish(roomId, title);
      setTitle("");

      await loadWishes(roomId);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : (error as { message?: string })?.message;

      setMessage(errorMessage || "Невідома помилка додавання");
    } finally {
      setLoading(false);
    }
  }

  async function handleToggle(wish: Wish) {
    try {
      setMessage("");
      await toggleWish(wish.id, wish.is_done);
      await loadWishes(roomId);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : (error as { message?: string })?.message;

      setMessage(errorMessage || "Не вдалося оновити бажання");
    }
  }

  async function handleDelete(id: string) {
    try {
      setMessage("");
      await deleteWish(id);
      await loadWishes(roomId);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : (error as { message?: string })?.message;

      setMessage(errorMessage || "Не вдалося видалити бажання");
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
      <h2 style={{ textAlign: "center" }}>
        💌 Наші бажання
      </h2>

      <p style={{ textAlign: "center", color: "#927f9d" }}>
        Маленькі мрії, які ми здійснимо разом ❤️
      </p>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Напишіть своє бажання..."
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
          marginTop: 10,
          padding: 14,
          border: 0,
          borderRadius: 12,
          background: "#a981c3",
          color: "white",
          fontWeight: "bold",
        }}
      >
        {loading ? "Зачекайте..." : "💜 Додати бажання"}
      </button>

      {message && (
        <p style={{ textAlign: "center", overflowWrap: "anywhere", color: "#b34b66" }}>
          {message}
        </p>
      )}

      {!roomId && (
        <p style={{ textAlign: "center" }}>
          Спочатку увійдіть у вашу кімнату ❤️
        </p>
      )}

      {wishes.map((wish) => {
        const author = profiles.find(
          (profile) => profile.id === wish.owner_id
        );

        return (
          <div
            key={wish.id}
            style={{
              padding: 12,
              marginTop: 12,
              borderRadius: 14,
              background: "#fbf7ff",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <input
                type="checkbox"
                checked={wish.is_done}
                onChange={() => handleToggle(wish)}
              />

              <span
                style={{
                  flex: 1,
                  textDecoration: wish.is_done ? "line-through" : "none",
                  color: wish.is_done ? "#a18da9" : "#493c53",
                }}
              >
                {wish.title}
              </span>

              <button
                onClick={() => handleDelete(wish.id)}
                style={{
                  border: 0,
                  background: "transparent",
                  fontSize: 18,
                }}
              >
                🗑️
              </button>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginTop: 9,
                marginLeft: 29,
                color: "#927f9d",
                fontSize: 13,
              }}
            >
              <span>{author?.avatar_url || "💜"}</span>
              <span>{author?.display_name || "Учасник"}</span>
            </div>
          </div>
        );
      })}

      {roomId && wishes.length === 0 && (
        <p style={{ textAlign: "center", color: "#927f9d" }}>
          Тут поки немає бажань. Додамо перше? 🥰
        </p>
      )}
    </section>
  );
}

