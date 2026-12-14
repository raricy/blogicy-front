"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Navigation } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/a11y";
import styles from "./Carousel.module.css";

export type CarouselProps = {
  slides: { id: number; src: string; alt: string }[];
};

export default function Carousel(props: CarouselProps) {
  return (
    <Swiper navigation modules={[Navigation, A11y]} className={styles.carousel}>
      {props.slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div className={styles.slide}>
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(max-width: 700px) 90vw, 1088px"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
