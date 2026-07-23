"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";

export type CarouselProps = {
  slides: { id: number; src: string; alt: string }[];
};

export default function Carousel(props: CarouselProps) {
  return (
    <Swiper navigation={true} modules={[Navigation]} className="carousel">
      {props.slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <Image src={slide.src} alt={slide.alt} objectFit="contain" fill />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
