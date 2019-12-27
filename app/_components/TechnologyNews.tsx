"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/pagination";
import NewsCardTechnology from "./NewsCardTechnology";

const TechnologyNews = () => {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [, setActiveIndex] = useState(0);

  const swiperRef = useRef<SwiperType | null>(null);

  const slidePrev = () => swiperRef.current?.slidePrev();
  const slideNext = () => swiperRef.current?.slideNext();
  return (
    <div className="px-5 md:px-8 mb-28">
      <div className="flex flex-col items-center mt-37.75 h-auto w-full max-w-344  mx-auto gap-4">
        <div className="flex items-center">
          <h1 className="text-[#020059] md:text-[24px] text-[20px] xl:text-[32px] font-black">جدید ترین اخبار فناوری </h1>
          <img src="/Group 8494.png" alt="image" />
        </div>

        <div className="relative flex gap-4 w-full h-full">
          <Swiper
            modules={[Pagination,Navigation]}
            
             breakpoints={{
                0: {
                slidesPerView: 1, 
                },
                640: {
                slidesPerView: 1, 
                },
                
                1280: {
                slidesPerView: 2, 
                },
            }}
            spaceBetween={14}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;        
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
            }}
            onSlideChange={(swiper) => {
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
              setActiveIndex(swiper.realIndex);
            }}
            pagination={{
              clickable: true,
              el: ".fidar-pagination",
              renderBullet: (_i, className) =>
                `<span class="${className} custom-bullet"></span>`,
            }}
            className="h-full"
          >
            <SwiperSlide><NewsCardTechnology /></SwiperSlide>
            <SwiperSlide><NewsCardTechnology /></SwiperSlide>
            <SwiperSlide><NewsCardTechnology /></SwiperSlide>
            <SwiperSlide><NewsCardTechnology /></SwiperSlide>
          </Swiper>
          <div className="swiper-pagination fidar-pagination absolute "></div>


          {/* NEXT */}
          <svg
            onClick={(e) => {
              e.stopPropagation();
              if (!swiperRef.current || isEnd) return;
              slideNext();
            }}
            className={`
              absolute z-50 md:-right-8 -right-3
              top-1/2 -translate-y-1/2
              rounded-full p-1 transition-all duration-200
              pointer-events-auto
              ${isEnd
                ? "bg-transparent border border-[#0054A6] cursor-not-allowed"
                : "bg-[#0054A6] border border-[#0054A6] cursor-pointer"
              }
            `}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M8.90991 19.9201L15.4299 13.4001C16.1999 12.6301 16.1999 11.3701 15.4299 10.6001L8.90991 4.08008"
              stroke={isEnd ? "#0054A6" : "#FEFEFE"}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* PREV */}
          <svg
            onClick={(e) => {
              e.stopPropagation();
              if (!swiperRef.current || isBeginning) return;
              slidePrev();
            }}
            className={`
              absolute z-50 rotate-180 md:-left-8 -left-3
              top-1/2 -translate-y-1/2
              rounded-full p-1 transition-all duration-200
              pointer-events-auto
              ${isBeginning
                ? "bg-transparent border border-[#0054A6] cursor-not-allowed"
                : "bg-[#0054A6] border border-[#0054A6] cursor-pointer"
              }
            `}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M8.90991 19.9201L15.4299 13.4001C16.1999 12.6301 16.1999 11.3701 15.4299 10.6001L8.90991 4.08008"
              stroke={isBeginning ? "#0054A6" : "#FEFEFE"}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default TechnologyNews