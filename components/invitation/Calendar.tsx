"use client";

import styles from "@/style/invitation/calendar.module.scss";

const WEEK_DAYS = ["일", "월", "화", "수", "목", "금", "토"];
const YEAR = 2027;
const MONTH = 1; // 0부터 시작하므로 1 = 2월

export default function Calendar() {
  const firstDay = new Date(YEAR, MONTH, 1).getDay();
  const lastDate = new Date(YEAR, MONTH + 1, 0).getDate();

  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: lastDate }, (_, i) => i + 1),
  ];

  return (
    <div className={styles.calendar}>
      <div className={styles.header}>
        <h2>2027년 2월</h2>
      </div>

      <div className={styles.grid}>
        {WEEK_DAYS.map((day, index) => (
          <div
            key={day}
            className={`${styles.weekday} ${
              index === 0 ? styles.sunday : ""
            } ${index === 6 ? styles.saturday : ""}`}
          >
            {day}
          </div>
        ))}

        {calendarDays.map((date, index) => (
          <div
            key={index}
            className={`${styles.day} ${
              date === null ? styles.empty : ""
            } ${index % 7 === 0 ? styles.sunday : ""} ${
              index % 7 === 6 ? styles.saturday : ""
            } ${index === 27 ? styles.today : ""}`}
          >
            {date && <span>{date}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
