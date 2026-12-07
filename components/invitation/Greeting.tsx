import Image from "next/image";
import MotionSection from "./MotionSection";
import styles from "@/style/invitation/invitation.module.scss";
import { invitation } from "@/data/invitation";
import { publicPath } from "@/utils/path";

const Greeting = () => {
  return (
    <MotionSection className={styles.greeting}>
      <div className={styles.section_heading}>
        <span className={styles.section_label}>INVITATION</span>
        <h2 className={`motion-line ${styles.section_title}`}>
          <span>초대합니다</span>
        </h2>
      </div>
      <div className={styles.greeting_txt}>
        {invitation.greeting.map((line) => (
          <span key={line} data-motion className={`motion-line ${styles.text}`}>
            <span>{line}</span>
          </span>
        ))}
        <p data-motion className={`motion-line ${styles.message}`}>
          <span>{invitation.message}</span>
        </p>
        <span data-motion className={`motion-line ${styles.parents}`}>
          <span>아빠 · 엄마 드림</span>
        </span>
      </div>
      <div className={styles.imgarea}>
        <Image
          src={publicPath("/images/img_hajin.jpg")}
          fill
          alt="하진이 백일 사진"
        />
      </div>
    </MotionSection>
  );
};

export default Greeting;
