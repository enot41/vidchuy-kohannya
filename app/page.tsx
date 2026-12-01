
"use client";

import { useState } from "react";
import RoomAccess from "./RoomAccess";
import Wishes from "./Wishes";
import Chores from "./Chores";
import Expenses from "./Expenses";
import Events from "./Events";
import DateIdeas from "./DateIdeas";
import Shopping from "./Shopping";
import Reminders from "./Reminders";
import Profile from "./Profile";

const sections = [
  { icon: "💌", title: "Наші бажання", desc: "Мрії та подарунки" },
  { icon: "🏡", title: "Домашні справи", desc: "Розподіляємо обов'язки" },
  { icon: "🍓", title: "Що їмо?", desc: "Обираємо щось смачненьке" },
  { icon: "💰", title: "Наш бюджет", desc: "Спільні витрати" },
  { icon: "📅", title: "Важливі дати", desc: "Наші особливі моменти" },
  { icon: "💕", title: "Побачення", desc: "Ідеї для нас двох" },
  { icon: "🛒", title: "Список покупок", desc: "Що потрібно придбати" },
  { icon: "🔔", title: "Нагадування", desc: "Не забути важливе" }
];

const meals = [
  "🍕 Домашня піца",
  "🍝 Паста з вершковим соусом",
  "🥔 Тушкована картопля",
  "🥞 Млинці",
  "🍗 Курочка з картоплею",
  "🥗 Смачний салат"
];

export default function Home() {
    const startDate = new Date(2023, 4, 21);
  const today = new Date();

  let years = today.getFullYear() - startDate.getFullYear();
  let months = today.getMonth() - startDate.getMonth();
  let days = today.getDate() - startDate.getDate();

  if (days < 0) {
    months--;
    days += new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    ).getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  const totalDays = Math.floor(
    (Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) -
      Date.UTC(2023, 4, 21)) / 86400000
  );
  const [meal, setMeal] = useState("Що сьогодні приготуємо?");
  const [active, setActive] = useState("Головна");

  return (
    <main style={{
      minHeight: "100vh",
      background: "#fbf7ff",
      color: "#493c53",
      padding: "28px 18px",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{ maxWidth: 520, margin: "0 auto" }}>
        <header style={{ textAlign: "center", padding: "20px 0 26px" }}>
          <div style={{ fontSize: 42 }}>💜</div>
          <h1 style={{ fontSize: 30, margin: "8px 0" }}>
            Відчуй кохання
          </h1>
          <p style={{ color: "#927f9d", margin: 0 }}>
            Наш маленький світ на двох
          </p>
        </header>

        <section style={{
          background: "linear-gradient(135deg, #e9d9f7, #f8e5ef)",
          borderRadius: 24,
          padding: 23,
          textAlign: "center",
          marginBottom: 24
        }}>
          <div style={{ fontSize: 30 }}>🫶</div>
          <h2 style={{ fontSize: 21, margin: "10px 0" }}>
            Наша історія кохання
          </h2>
          <p style={{ margin: 0, color: "#725e7d" }}>
            Кожен день разом — особливий
          </p>
          <div style={{
  marginTop: 20,
  display: "flex",
  justifyContent: "center",
  gap: 12,
  flexWrap: "wrap"
}}>
  <div>
    <strong style={{ fontSize: 30 }}>{years}</strong>
    <div>років</div>
  </div>
  <div>
    <strong style={{ fontSize: 30 }}>{months}</strong>
    <div>місяців</div>
  </div>
  <div>
    <strong style={{ fontSize: 30 }}>{days}</strong>
    <div>днів</div>
  </div>
</div>

<p style={{ color: "#725e7d", fontWeight: "bold" }}>
  ❤️ Разом уже {totalDays} днів!
</p>
          <div style={{
            marginTop: 17,
            background: "#ffffffa8",
            padding: 12,
            borderRadius: 15
          }}>
            <strong style={{ fontSize: 17 }}>
              Попереду ще стільки прекрасного ❤️
            </strong>
          </div>
        </section>

       <RoomAccess />
<Wishes />
<Chores />
<Expenses />
<Events />
<DateIdeas />
<Shopping /> 
<Reminders />
<Profile />

<h2 style={{ fontSize: 20, marginBottom: 14 }}>
          Наш спільний простір ✨
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12
        }}>
          {sections.map((item) => (
            <button
              key={item.title}
              onClick={() => setActive(item.title)}
              style={{
                border: active === item.title
                  ? "2px solid #b58bd0"
                  : "1px solid #eee3f3",
                background: "#fff",
                borderRadius: 19,
                padding: "18px 12px",
                textAlign: "left",
                color: "#493c53",
                cursor: "pointer",
                minHeight: 115
              }}
            >
              <div style={{ fontSize: 27 }}>{item.icon}</div>
              <strong style={{ display: "block", marginTop: 9 }}>
                {item.title}
              </strong>
              <small style={{ color: "#9889a0" }}>
                {item.desc}
              </small>
            </button>
          ))}
        </div>

        <section style={{
          background: "#fff",
          border: "1px solid #eee3f3",
          borderRadius: 22,
          padding: 20,
          marginTop: 23,
          textAlign: "center"
        }}>
          <div style={{ fontSize: 30 }}>🍽️</div>
          <h2 style={{ fontSize: 20 }}>Кулінарна рулетка</h2>
          <p style={{ color: "#927f9d" }}>{meal}</p>
          <button
            onClick={() => setMeal(meals[Math.floor(Math.random() * meals.length)])}
            style={{
              background: "#a981c3",
              color: "white",
              border: 0,
              borderRadius: 14,
              padding: "13px 22px",
              fontSize: 15,
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Обрати страву 🎲
          </button>
        </section>

        <footer style={{
          textAlign: "center",
          color: "#a18da9",
          padding: "30px 0 15px",
          fontSize: 13
        }}>
          З любов'ю, тільки для нас двох 💜
        </footer>
      </div>
    </main>
  );
}
