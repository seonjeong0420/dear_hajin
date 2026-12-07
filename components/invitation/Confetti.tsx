import styles from "@/style/invitation/confetti.module.scss";

const pieces = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 100}%`,
  delay: `${(i % 9) * 0.65}s`,
  duration: `${8 + (i % 6) * 1.2}s`,
  drift: `${((i * 17) % 80) - 40}px`,
  size: `${5 + (i % 4) * 2}px`,
}));

export default function Confetti() {
  return (
    <div className={styles.confetti} aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className={styles.piece}
          style={
            {
              left: piece.left,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              width: piece.size,
              height: piece.size,
              "--drift": piece.drift,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
