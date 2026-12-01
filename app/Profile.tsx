


"use client";

import { useEffect, useState } from "react";
import {
  getMyProfile,
  saveMyProfile,
  getRoomProfiles,
} from "../lib/profiles";

const avatars = [
  "🥰", "😍", "🐻", "🐼", "🐱",
  "🐰", "🦊", "🐸", "🌸", "💜",
];

type ProfileData = {
  id: string;
  display_name: string;
  avatar_url: string | null;
};

export default function Profile() {
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("🥰");
  const [profiles, setProfiles] = useState<ProfileData[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadProfiles() {
    const roomId = localStorage.getItem("couple_room_id");

    if (!roomId) return;

    const data = await getRoomProfiles(roomId);
    setProfiles(data || []);
  }

  useEffect(() => {
    async function load() {
      try {
        const profile = await getMyProfile();

        if (profile) {
          setName(profile.display_name || "");
          setAvatar(profile.avatar_url || "🥰");
        }

        await loadProfiles();
      } catch (error) {
        const err = error as { message?: string };
        setMessage(err.message || "Помилка завантаження профілю");
      }
    }

    load();
  }, []);

  async function handleSave() {
    if (!name.trim()) {
      setMessage("Введіть своє ім'я ❤️");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await saveMyProfile(name, avatar);
      await loadProfiles();

      setMessage("Профіль збережено! 🥰");
    } catch (error) {
      const err = error as {
        message?: string;
        details?: string;
        hint?: string;
        code?: string;
      };

      setMessage(
        [err.message, err.details, err.hint, err.code]
          .filter(Boolean)
          .join(" | ") || "Невідома помилка"
      );
    } finally {
      setLoading(false);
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
        👤 Наші профілі
      </h2>

      <p style={{ textAlign: "center", color: "#927f9d" }}>
        Наш маленький світ на двох 💜
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 15,
          margin: "20px 0",
        }}
      >
        {profiles.map((profile) => (
          <div
            key={profile.id}
            style={{
              background: "#faf5ff",
              borderRadius: 18,
              padding: 16,
              minWidth: 105,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 48 }}>
              {profile.avatar_url || "🥰"}
            </div>
            <strong>{profile.display_name}</strong>
          </div>
        ))}

        {profiles.length < 2 && (
          <div
            style={{
              background: "#faf5ff",
              borderRadius: 18,
              padding: 16,
              minWidth: 105,
              textAlign: "center",
              color: "#aa96b7",
            }}
          >
            <div style={{ fontSize: 48 }}>💗</div>
            <span>Тут буде друга половинка</span>
          </div>
        )}
      </div>

      <hr style={{ border: 0, borderTop: "1px solid #eee3f3" }} />

      <h3 style={{ textAlign: "center" }}>
        Налаштування мого профілю
      </h3>

      <div style={{ textAlign: "center", margin: "20px 0" }}>
        <div style={{ fontSize: 64 }}>{avatar}</div>
      </div>

      <p style={{ color: "#927f9d" }}>
        Обери свою аватарку:
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 10,
        }}
      >
        {avatars.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setAvatar(item)}
            style={{
              fontSize: 27,
              padding: 8,
              borderRadius: 12,
              border:
                avatar === item
                  ? "2px solid #a981c3"
                  : "1px solid #eee",
              background:
                avatar === item ? "#f5eaff" : "#fff",
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <label
        style={{
          display: "block",
          marginTop: 22,
          marginBottom: 7,
          color: "#927f9d",
        }}
      >
        Твоє ім'я:
      </label>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Наприклад, Вова..."
        maxLength={40}
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: 13,
          borderRadius: 12,
          border: "1px solid #ddd",
        }}
      />

      <button
        type="button"
        onClick={handleSave}
        disabled={loading || !name.trim()}
        style={{
          width: "100%",
          marginTop: 15,
          padding: 14,
          border: 0,
          borderRadius: 12,
          background: "#a981c3",
          color: "white",
          fontWeight: "bold",
        }}
      >
        {loading ? "Зберігаємо..." : "💜 Зберегти профіль"}
      </button>

      {message && (
        <p
          style={{
            textAlign: "center",
            overflowWrap: "anywhere",
            color: message.includes("збережено")
              ? "#38865b"
              : "#b44b5b",
          }}
        >
          {message}
        </p>
      )}
    </section>
  );
}

