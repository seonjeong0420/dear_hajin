import styles from "@/style/invitation/invitation.module.scss";
import { invitation } from "@/data/invitation";
import Calendar from "./Calendar";
import Countdown from "./Countdown";

const EventInfo = () => {
  return (
    <section className={styles.event}>
      <div className={styles.section_heading}>
        <span className={styles.section_label}>CELEBRATION</span>
        <h2 className={styles.section_title}>하진이의 첫 생일파티</h2>
        <span className={styles.section_subtitle}>{invitation.dateLabel}</span>
      </div>
      <div className={styles.event_card}>
        <div className={styles.event_calendar}>
          <Calendar />
        </div>
      </div>
      <Countdown targetDate={invitation.eventDate} />
    </section>
  );
};

export default EventInfo;
