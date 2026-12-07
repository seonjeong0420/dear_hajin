"use client";

import { useEffect, useState } from "react";
import styles from "@/style/invitation/invitation.module.scss";

interface CountdownProps {
  targetDate: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetDate: string): TimeLeft | null {
  const target = new Date(targetDate).getTime();

  if (!targetDate || Number.isNaN(target)) {
    return null;
  }

  const difference = target - Date.now();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export default function Countdown({ targetDate }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    if (!targetDate) return;

    const update = () => {
      setTimeLeft(calculateTimeLeft(targetDate));
    };

    update();

    const timer = window.setInterval(update, 1000);

    return () => window.clearInterval(timer);
  }, [targetDate]);

  if (!targetDate) {
    return (
      <p className={styles.countdownMessage}>돌잔치 날짜를 입력해 주세요.</p>
    );
  }

  if (!timeLeft) {
    return null;
  }

  if (
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0 &&
    timeLeft.seconds === 0
  ) {
    return <p className={styles.txt_countdown}></p>;
  }

  const items = [
    { label: "일", value: timeLeft.days },
    { label: "시", value: timeLeft.hours },
    { label: "분", value: timeLeft.minutes },
    { label: "초", value: timeLeft.seconds },
  ];

  return (
    <div className={styles.countdown}>
      <div className={styles.countdown_data}>
        {items.map((item) => (
          <div key={item.label} className={styles.countdown_item}>
            <span>{String(item.value).padStart(2, "0")}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
      <p className={styles.countdown_desc}>
        하진이 첫 생일파티까지 <b>{timeLeft.days}일</b> 남았어요
      </p>
    </div>
  );
}
