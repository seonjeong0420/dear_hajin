import Image from "next/image";
import { invitation } from "@/data/invitation";
import Location from "./Location";
import styles from "@/style/invitation/invitation.module.scss";
import Greeting from "./Greeting";
import EventInfo from "./EventInfo";
import Story from "./Story";
import Closing from "./Closing";
import GrowthSection from "./Growth";
import { publicPath } from "@/utils/path";

export default function InvitationPage() {
  return (
    <main className={styles.invitation}>
      <section className={styles.visual}>
        <div className={styles.visual_info}>
          <div className={styles.box_visual}>
            <h1 className="font_maru_200">{invitation.title}</h1>
            <div className={styles.imgarea}>
              <Image
                src={publicPath("/images/img_main.jpg")}
                alt="하진이 첫 번째 생일 대표 사진"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 720px"
                className={styles.coverImage}
              />
            </div>
          </div>
          <p className="font_maru_300">
            {invitation.dateLabel}
            <br />
            {invitation.venue}
          </p>
        </div>
      </section>

      <Greeting />

      <GrowthSection
        birthWeight={3.08}
        currentWeight={9.0}
        birthHeight={49}
        currentHeight={71}
        birthTeeth={0}
        currentTeeth={3}
      />

      <Story />

      <EventInfo />

      <Location />

      <Closing />
    </main>
  );
}
