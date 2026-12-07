import styles from "@/style/invitation/invitation.module.scss";

const Closing = () => {
  return (
    <section className={styles.closing}>
      <div className={styles.section_heading}>
        <span className={styles.section_label}>WITH LOVE</span>
        <h2 className={styles.section_title}>
          함께해 주시는 마음,
          <br />
          오래도록 간직하겠습니다.
        </h2>
        <p className={styles.section_subtitle}>
          하진이의 첫 번째 생일을
          <br />
          함께 축하해 주셔서 감사합니다.
        </p>
      </div>
    </section>
  );
};

export default Closing;
