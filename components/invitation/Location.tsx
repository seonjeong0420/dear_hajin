"use client";

import { invitation } from "@/data/invitation";
import styles from "@/style/invitation/invitation.module.scss";
import { publicPath } from "@/utils/path";

export default function Location() {
  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(invitation.address);
      alert("주소가 복사되었습니다.");
    } catch {
      alert("주소 복사에 실패했습니다.");
    }
  };

  return (
    <section className={styles.location}>
      <div className={styles.section_heading}>
        <span className={styles.section_label}>LOCATION</span>
        <h2 className={styles.section_title}>오시는 길</h2>
        <button
          type="button"
          onClick={handleCopyAddress}
          className={styles.location_name}
        >
          {invitation.address}
        </button>
      </div>

      <div className={styles.btnarea}>
        <a
          href={invitation.naverMapUrl}
          className={`${styles.link_map} ${styles.naver}`}
          target="_blank"
          rel="noopener noreferrer"
          style={
            {
              "--story-naverimage": `url("${publicPath("/images/img_navermap.png")}")`,
            } as React.CSSProperties
          }
        >
          네이버 지도
        </a>
        <a
          href={invitation.kakaoMapUrl}
          className={`${styles.link_map} ${styles.kakao}`}
          target="_blank"
          rel="noopener noreferrer"
          style={
            {
              "--story-kakaoimage": `url("${publicPath("/images/img_kakaomap.png")}")`,
            } as React.CSSProperties
          }
        >
          카카오 맵
        </a>
      </div>
    </section>
  );
}
