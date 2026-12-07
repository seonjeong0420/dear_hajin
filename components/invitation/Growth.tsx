import Image from "next/image";
import styles from "@/style/invitation/invitation.module.scss";
import MotionSection from "./MotionSection";
import { publicPath } from "@/utils/path";

interface GrowthSectionProps {
  birthWeight: number;
  currentWeight: number;
  birthHeight: number;
  currentHeight: number;
  birthTeeth?: number;
  currentTeeth: number;
}

export default function GrowthSection({
  birthWeight,
  currentWeight,
  birthHeight,
  currentHeight,
  birthTeeth = 0,
  currentTeeth,
}: GrowthSectionProps) {
  const metrics = [
    {
      label: "몸무게",
      birth: `${birthWeight} kg`,
      current: `${currentWeight} kg`,
      increase: `+${currentWeight - birthWeight} kg`,
    },
    {
      label: "키",
      birth: `${birthHeight} cm`,
      current: `${currentHeight} cm`,
      increase: `+${currentHeight - birthHeight} cm`,
    },
    {
      label: "치아",
      birth: `${birthTeeth}개`,
      current: `${currentTeeth}개`,
      increase: `+${currentTeeth - birthTeeth}개`,
    },
  ];

  return (
    <MotionSection className={styles.growth_section}>
      <div className={styles.section_heading}>
        <span className={styles.section_label}>INTRODUCE</span>
        <h2 className={styles.section_title}>숫자로 보는 첫 1년</h2>
        <p className={styles.section_subtitle}>열두 달 동안 이만큼 자랐어요</p>
      </div>
      <div data-motion className={`box ${styles.introduce_img}`}>
        <ul className={styles.list}>
          <li>
            <figure>
              <span>
                <Image
                  src={publicPath("/images/img_0310.jpg")}
                  fill
                  alt="하진이 태어났을 때"
                />
              </span>
              <figcaption>태어난 날</figcaption>
            </figure>
          </li>
          <li>
            <figure>
              <span>
                <Image
                  src={publicPath("/images/img_1129.jpg")}
                  fill
                  alt="하진이 현재"
                />
              </span>
              <figcaption>첫 생일</figcaption>
            </figure>
          </li>
        </ul>
      </div>
      <div data-motion className={styles.growth_detail}>
        <div className={styles.growth_table}>
          <div className={styles.table_header}>
            <span />
            <span>BIRTH</span>
            <span>NOW</span>
          </div>

          {metrics.map((item) => (
            <div className={styles.metric_row} key={item.label}>
              <span className={`font_heejoy_400 ${styles.metric_label}`}>
                {item.label}
              </span>
              <span className={styles.birth_value}>{item.birth}</span>
              <span className={styles.current_value}>{item.current}</span>
            </div>
          ))}
        </div>

        <div className={styles.growth_footer}>
          <span className="font_heejoy_400">출생 당시와 비교</span>
          <span>{metrics.map((item) => item.increase).join(" · ")}</span>
        </div>
      </div>
    </MotionSection>
  );
}
