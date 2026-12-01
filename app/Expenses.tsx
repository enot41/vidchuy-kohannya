
"use client";

import { useEffect, useState } from "react";
import {
  getExpenses,
  addExpense,
  deleteExpense,
} from "../lib/expenses";

type Expense = {
  id: string;
  title: string;
  amount: number;
  paid_by: string | null;
  created_at: string;
};

export default function Expenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [roomId, setRoomId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadExpenses(id: string) {
    try {
      const data = await getExpenses(id);
      setExpenses(data as Expense[]);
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
      loadExpenses(savedRoomId);
    }
  }, []);

  async function handleAdd() {
    const numericAmount = Number(amount.replace(",", "."));

    if (!title.trim() || !roomId || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setMessage("Введи назву та правильну суму витрати");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await addExpense(roomId, title, numericAmount);

      setTitle("");
      setAmount("");

      await loadExpenses(roomId);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Не вдалося додати витрату"
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      setMessage("");
      await deleteExpense(id);
      await loadExpenses(roomId);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Не вдалося видалити витрату"
      );
    }
  }

  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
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
      <h2 style={{ textAlign: "center" }}>💰 Наш бюджет</h2>

      <p style={{ textAlign: "center", color: "#927f9d" }}>
        Усі наші витрати в одному місці ❤️
      </p>

      <div
        style={{
          background: "linear-gradient(135deg, #f2e5ff, #ffe8f1)",
          borderRadius: 18,
          padding: 18,
          textAlign: "center",
          marginBottom: 18,
        }}
      >
        <div style={{ color: "#927f9d" }}>Витрати разом</div>
        <div style={{ fontSize: 30, fontWeight: "bold", marginTop: 5 }}>
          {total.toLocaleString("uk-UA", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}{" "}
          грн
        </div>
      </div>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="На що витратили?"
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: 13,
          borderRadius: 12,
          border: "1px solid #ddd",
        }}
      />

      <input
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Сума, грн"
        inputMode="decimal"
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: 13,
          borderRadius: 12,
          border: "1px solid #ddd",
          marginTop: 10,
        }}
      />

      <button
        onClick={handleAdd}
        disabled={loading || !roomId || !title.trim() || !amount.trim()}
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
        {loading ? "Зачекайте..." : "💜 Додати витрату"}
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

      {expenses.map((expense) => (
        <div
          key={expense.id}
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
            <div style={{ fontWeight: "bold" }}>{expense.title}</div>
            <small style={{ color: "#927f9d" }}>
              {new Date(expense.created_at).toLocaleDateString("uk-UA")}
            </small>
          </div>

          <strong>
            {Number(expense.amount).toLocaleString("uk-UA")} грн
          </strong>

          <button
            onClick={() => handleDelete(expense.id)}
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

      {roomId && expenses.length === 0 && (
        <p style={{ textAlign: "center", color: "#927f9d" }}>
          Витрат поки немає. Додамо першу? 🥰
        </p>
      )}
    </section>
  );
}
