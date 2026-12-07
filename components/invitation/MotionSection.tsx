"use client";

import { ReactNode, useLayoutEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type MotionSectionProps = {
  children: ReactNode;
  className?: string;
  selector?: string;
  triggerEach?: boolean;
  once?: boolean;
  start?: string;
  scroller?: string;
  stagger?: number;
  duration?: number;
};

const MotionSection = ({
  children,
  className = "",
  selector = "[data-motion]",
  triggerEach = false,
  once = true,
  start = "top 60%",
  scroller,
  stagger = 0.15,
  duration = 1.2,
}: MotionSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    let refreshId = 0;
    const triggers: ReturnType<typeof ScrollTrigger.create>[] = [];
    const scheduleRefresh = () => {
      cancelAnimationFrame(refreshId);
      refreshId = requestAnimationFrame(() => {
        triggers.forEach((trigger) => trigger.refresh());
        refreshId = 0;
      });
    };

    const ctx = gsap.context(() => {
      const targets = section.querySelectorAll<HTMLElement>(selector);

      if (!targets.length) {
        console.warn("MotionSection: 애니메이션 대상이 없습니다.", selector);
        return;
      }

      if (triggerEach) {
        targets.forEach((target) => {
          const animation = gsap.fromTo(
            target,
            {
              yPercent: 60,
              autoAlpha: 0,
            },
            {
              yPercent: 0,
              autoAlpha: 1,
              duration,
              ease: "power4.out",
              paused: true,
            },
          );

          triggers.push(
            ScrollTrigger.create({
              trigger: target,
              animation,
              start: "top 75%",
              scroller,
              once,
              toggleActions: once
                ? "play none none none"
                : "play reverse play reverse",
            }),
          );
        });
      } else {
        const animation = gsap.fromTo(
          targets,
          {
            yPercent: 100,
            autoAlpha: 0,
          },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration,
            ease: "power4.out",
            stagger,
            paused: true,
          },
        );

        triggers.push(
          ScrollTrigger.create({
            trigger: section,
            animation,
            start,
            scroller,
            once,
            toggleActions: once
              ? "play none none none"
              : "play reverse play reverse",
          }),
        );
      }
    }, section);

    if (!triggers.length) {
      return () => ctx.revert();
    }

    window.visualViewport?.addEventListener("resize", scheduleRefresh);
    window.addEventListener("orientationchange", scheduleRefresh);
    scheduleRefresh();

    return () => {
      cancelAnimationFrame(refreshId);
      window.visualViewport?.removeEventListener("resize", scheduleRefresh);
      window.removeEventListener("orientationchange", scheduleRefresh);
      ctx.revert();
    };
  }, [selector, triggerEach, once, start, scroller, stagger, duration]);

  return (
    <section ref={sectionRef} className={`motion-section ${className}`}>
      {children}
    </section>
  );
};

export default MotionSection;
