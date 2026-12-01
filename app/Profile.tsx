

"use client";

import { useEffect, useState } from "react";
import {
  getMyProfile,
  saveMyProfile,
} from "../lib/profiles";

const avatars = [
  "🥰", "😍", "🐻", "🐼", "🐱",
  "🐰", "🦊", "🐸", "🌸", "💜",
];

export default function Profile() {
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("🥰");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadProfile() {
      try {
        const profile = await getMyProfile();

        if (profile) {
          setName(profile.display_name || "");
          setAvatar(profile.avatar_url || "🥰");
        }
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
            .join(" | ") || "Помилка завантаження профілю"
        );
      }
    }

    loadProfile();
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
      <h2 style={{ textAlign: "center" }}>👤 Мій профіль</h2>

      <p style={{ textAlign: "center", color: "#927f9d" }}>
        Розкажи трохи про себе 💜
      </p>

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
