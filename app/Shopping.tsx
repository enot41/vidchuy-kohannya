
"use client";

import { useEffect, useState } from "react";
import {
  getShoppingItems,
  addShoppingItem,
  toggleShoppingItem,
  deleteShoppingItem,
} from "../lib/shopping";

type ShoppingItem = {
  id: string;
  title: string;
  is_done: boolean;
};

export default function Shopping() {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [title, setTitle] = useState("");
  const [roomId, setRoomId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadItems(id: string) {
    try {
      const data = await getShoppingItems(id);
      setItems(data as ShoppingItem[]);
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
      loadItems(savedRoomId);
    }
  }, []);

  async function handleAdd() {
    if (!title.trim() || !roomId) return;

    try {
      setLoading(true);
      setMessage("");

      await addShoppingItem(roomId, title);
      setTitle("");

      await loadItems(roomId);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Не вдалося додати товар"
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleToggle(item: ShoppingItem) {
    try {
      await toggleShoppingItem(item.id, item.is_done);
      await loadItems(roomId);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Не вдалося оновити товар"
      );
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteShoppingItem(id);
      await loadItems(roomId);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Не вдалося видалити товар"
      );
    }
  }

  const remaining = items.filter((item) => !item.is_done).length;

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
      <h2 style={{ textAlign: "center" }}>🛒 Наш список покупок</h2>

      <p style={{ textAlign: "center", color: "#927f9d" }}>
        Купуємо все необхідне разом 💜
      </p>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleAdd();
        }}
        placeholder="Наприклад, молоко..."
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
        {loading ? "Зачекайте..." : "🛒 Додати до списку"}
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

      {roomId && items.length > 0 && (
        <p style={{ textAlign: "center", color: "#927f9d" }}>
          Залишилося купити: {remaining} 🛍️
        </p>
      )}

      {items.map((item) => (
        <div
          key={item.id}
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
            checked={item.is_done}
            onChange={() => handleToggle(item)}
          />

          <div
            style={{
              flex: 1,
              textDecoration: item.is_done ? "line-through" : "none",
              color: item.is_done ? "#a18da9" : "#493c53",
            }}
          >
            {item.title}
            {item.is_done && (
              <small style={{ display: "block", color: "#927f9d" }}>
                Уже куплено! 🥰
              </small>
            )}
          </div>

          <button
            onClick={() => handleDelete(item.id)}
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

      {roomId && items.length === 0 && (
        <p style={{ textAlign: "center", color: "#927f9d" }}>
          Список поки порожній. Додамо щось смачненьке? 🥹
        </p>
      )}
    </section>
  );
}
