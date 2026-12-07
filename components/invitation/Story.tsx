"use client";

import { useEffect, useRef, useState } from "react";
import styles from "@/style/invitation/invitation.module.scss";
import { invitation } from "@/data/invitation";
import Image from "next/image";
import MotionSection from "./MotionSection";
import { publicPath } from "@/utils/path";

const Story = () => {
  const [selectedStory, setSelectedStory] = useState<
    (typeof invitation.story)[number] | null
  >(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !selectedStory) return;

    dialog.showModal();

    return () => {
      if (dialog.open) dialog.close();
    };
  }, [selectedStory]);

  return (
    <MotionSection className={styles.story} triggerEach>
      <div className={styles.section_heading}>
        <span className={styles.section_label}>MOMENTS</span>
        <h2 className={styles.section_title}>차곡차곡, 우리의 일 년</h2>
        <p className={styles.section_subtitle}>하진이와 함께한 소중한 순간들</p>
      </div>

      <ul className={styles.story_list}>
        {invitation.story.map((data, index) => (
          <li
            key={index}
            data-motion
            className={` ${styles.story_item} ${index % 2 === 1 ? styles.reverse : ""}`}
          >
            <div className={styles.story_box}>
              <span className={styles.story_date}>{data.date}</span>
              <strong className={styles.story_title}>{data.title}</strong>
              <span className={styles.story_desc}>{data.desc}</span>
            </div>
            <button
              type="button"
              className={styles.story_img}
              onClick={() => setSelectedStory(data)}
              aria-label={`${data.title} 사진 크게 보기`}
            >
              <Image src={publicPath(data.src)} fill alt={data.desc} />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={styles.story_lightbox}
        onClose={() => setSelectedStory(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
      >
        {selectedStory && (
          <>
            <button
              type="button"
              className={styles.story_lightbox_close}
              onClick={() => dialogRef.current?.close()}
              aria-label="사진 확대 닫기"
            >
              ×
            </button>
            <div className={styles.story_lightbox_area}>
              <div className={styles.story_lightbox_image}>
                <Image
                  src={publicPath(selectedStory.src)}
                  alt={selectedStory.desc}
                  fill
                />
              </div>
              <p className={styles.story_lightbox_caption}>
                {selectedStory.title} · {selectedStory.date}
              </p>
            </div>
          </>
        )}
      </dialog>
    </MotionSection>
  );
};

export default Story;
