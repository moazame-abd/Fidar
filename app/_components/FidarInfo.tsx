"use client";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Pagination } from "swiper/modules";
import "swiper/css/pagination";
import type { SwiperRef } from "swiper/react";
import Image from "next/image";

const items = [
  {
    id: 0,
    title: "در فیدار چه اتفاقی می‌افتد؟",

    full: "این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیدار است .این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیداراست.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیداراست.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.",
    image: "/Group 8653.png",
  },
  {
    id: 1,
    title: "در فیدار چه اتفاقی می‌افتد؟",

    full: "این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیدار است .این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیداراست.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیداراست.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.",
    image: "/Group 8653.png",
  },
  {
    id: 2,
    title: "در فیدار چه اتفاقی می‌افتد؟",

    full: "این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیدار است .این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیداراست.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیداراست.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.این یک متن برای توضیح سامانه فیدار است.",
    image: "/Group 8653.png",
  },
];

const FidarInfo = () => {
  const [activeId, setActiveId] = useState(0);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperRef | null>(null);

  const slidePrev = () => swiperRef.current?.swiper?.slidePrev();
  const slideNext = () => swiperRef.current?.swiper?.slideNext();

  return (
    <div className="px-5 md:px-8">
      <div className="max-w-344 md:h-130.5 h-186.25 xl:h-186.25 flex justify-between gap-3 mx-auto mt-12.5">
        <div className="relative fidar-swiper w-full overflow-visible xl:hidden h-full">
          <Swiper
            modules={[Navigation, Pagination]}
            ref={swiperRef}
            slidesPerView={1}
            spaceBetween={14}
            initialSlide={activeId}
            onSlideChange={(swiper) => {
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
              setActiveIndex(swiper.realIndex);
            }}
            pagination={{
              clickable: true,
              el: ".fidar-pagination",

              renderBullet: (_index, className) =>
                `<span class="${className} custom-bullet"></span>`,
            }}
            className="h-full  "
          >
            {items.map((item) => (
              <SwiperSlide key={item.id} className="h-full">
                <div className=" overflow-visible w-full h-full bg-[#F9F9F9] rounded-[45px] flex flex-col items-center z-0">
                  <div className=" flex items-center gap-4 mt-14.25">
                    <span className=" whitespace-nowrap text-[18px] md:text-[20px] xl:text-[24px] text-[#003264] ">
                      {item.title}
                    </span>
                    <img
                      src="/Group 8486.png"
                      alt="image"
                      className="rotate-270 "
                    />
                  </div>

                  <div className="flex flex-col md:flex-row md:justify-between xl:justify-center items-center md:-mt-10 xl:mt-0">
                    <img
                      src={item.image}
                      alt="image"
                      className="xl:w-[405.2996826171875px] xl:h-[405.2996826171875px] w-46.75 h-46.75 md:w-59.5 md:h-59.5 "
                    />

                    <div className="w-[calc(100%-4rem)] h-99 md:w-[calc(100%-2rem)] xl:w-132 px-10 md:h-99 xl:h-123.75 bg-[#FEFEFE] rounded-[45px] flex flex-col pt-11.25 mt-5 md:mt-12.5 md:mr-5 md:mb-10 ">
                      <p
                        className="xl:text-[18px] md:text-[16px] text-[14px] md:line-clamp-11 line-clamp-13 xl:line-clamp-13 text-right text-[#7E7E7E]"
                        dir="rtl"
                      >
                        {item.full}
                      </p>

                      <div className="flex justify-center xl:justify-start group md:mt-5 mt-5">
                        <button className="md:w-12 w-10 h-10 md:h-12  cursor-pointer bg-[#0054A6] group-hover:bg-[#0A7EEE] text-[#FFFFFF] text-[18px] rounded-[36.68px] flex items-center justify-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="#fff"
                            className="-rotate-[43.13deg]"
                          >
                            <path
                              d="M18.0701 10.3204C17.8801 10.3204 17.6901 10.2504 17.5401 10.1004L12.0001 4.56043L6.46012 10.1004C6.17012 10.3904 5.69012 10.3904 5.40012 10.1004C5.11012 9.81043 5.11012 9.33043 5.40012 9.04043L11.4701 2.97043C11.7601 2.68043 12.2401 2.68043 12.5301 2.97043L18.6001 9.04043C18.8901 9.33043 18.8901 9.81043 18.6001 10.1004C18.4601 10.2504 18.2601 10.3204 18.0701 10.3204Z"
                              fill="white"
                            />
                            <path
                              d="M12 21.2499C11.59 21.2499 11.25 20.9099 11.25 20.4999V3.66992C11.25 3.25992 11.59 2.91992 12 2.91992C12.41 2.91992 12.75 3.25992 12.75 3.66992V20.4999C12.75 20.9099 12.41 21.2499 12 21.2499Z"
                              fill="white"
                            />
                          </svg>
                        </button>

                        <button className="w-45.25 md:h-11 h-10 xl:h-[47.673316955566406px] bg-[#0054A6] group-hover:bg-[#0A7EEE] cursor-pointer text-[#FFFFFF] text-[18px] rounded-[36.68px]">
                          خواندن کامل خبر
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="swiper-pagination fidar-pagination absolute "></div>

          <svg
            onClick={(e) => {
              if (isEnd) return;
              e.stopPropagation();
              slideNext();
            }}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className={`
                        xl:hidden absolute z-50 md:-right-4 -right-3
                         rounded-full
                         p-1
                        top-1/2 -translate-y-1/2
                        transition-all duration-200
                        ${
                          isEnd
                            ? "bg-transparent border border-[#0054A6] cursor-not-allowed "
                            : "bg-[#0054A6] border border-[#0054A6] cursor-pointer"
                        }
                    `}
          >
            <path
              d="M8.90991 19.9201L15.4299 13.4001C16.1999 12.6301 16.1999 11.3701 15.4299 10.6001L8.90991 4.08008"
              stroke={isEnd ? "#0054A6" : "#FEFEFE"}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <svg
            onClick={(e) => {
              if (isBeginning) return;
              e.stopPropagation();
              slidePrev();
            }}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className={`
                       xl:hidden absolute z-40 rotate-180 md:-left-4 -left-3
                        rounded-full
                        p-1
                        top-1/2 -translate-y-1/2
                        transition-all duration-200
                        ${
                          isBeginning
                            ? "bg-transparent border border-[#0054A6] cursor-not-allowed"
                            : "bg-[#0054A6] border-[#0054A6] cursor-pointer"
                        }
                    `}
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

        <div className="hidden xl:flex w-full h-full justify-between gap-3">
          {items.map((item) => {
            const isActive = item.id === activeId;

            if (isActive) {
              return (
                <div
                  key={item.id}
                  className="relative w-264 h-full bg-[#F9F9F9] rounded-[45px] flex flex-col items-center"
                >
                  <div className=" flex items-center gap-4 mt-14.25  ">
                    <span className=" whitespace-nowrap text-[18px] md:text-[20px] xl:text-[24px] text-[#003264] ">
                      {item.title}
                    </span>
                    <img
                      src="/Group 8486.png"
                      alt="image"
                      className="rotate-270 "
                    />
                  </div>

                  <div className="flex flex-col md:flex-row md:justify-between xl:justify-center items-center md:-mt-10 xl:mt-0">
                    <img
                      src={item.image}
                      alt="image"
                      className="xl:w-[405.2996826171875px] xl:h-[405.2996826171875px] w-46.75 h-46.75 md:w-59.5 md:h-59.5 "
                    />

                    <div className="w-[calc(100%-4rem)] h-99 md:w-[calc(100%-2rem)] xl:w-132 px-10 md:h-99 xl:h-123.75 bg-[#FEFEFE] rounded-[45px] flex flex-col pt-11.25 mt-5 md:mt-12.5 md:mr-5 md:mb-10 ">
                      <p
                        className="xl:text-[18px] md:text-[16px] text-[14px] md:line-clamp-11 line-clamp-13 xl:line-clamp-13 text-right  text-[#7E7E7E]"
                        dir="rtl"
                      >
                        {item.full}
                      </p>

                      <div className="flex justify-center xl:justify-start group md:mt-5 mt-5">
                        <button className="w-12 h-12 cursor-pointer bg-[#0054A6] group-hover:bg-[#0A7EEE] text-[#FFFFFF] text-[18px] rounded-[36.68px] flex items-center justify-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="#fff"
                            className="-rotate-[43.13deg]"
                          >
                            <path
                              d="M18.0701 10.3204C17.8801 10.3204 17.6901 10.2504 17.5401 10.1004L12.0001 4.56043L6.46012 10.1004C6.17012 10.3904 5.69012 10.3904 5.40012 10.1004C5.11012 9.81043 5.11012 9.33043 5.40012 9.04043L11.4701 2.97043C11.7601 2.68043 12.2401 2.68043 12.5301 2.97043L18.6001 9.04043C18.8901 9.33043 18.8901 9.81043 18.6001 10.1004C18.4601 10.2504 18.2601 10.3204 18.0701 10.3204Z"
                              fill="white"
                            />
                            <path
                              d="M12 21.2499C11.59 21.2499 11.25 20.9099 11.25 20.4999V3.66992C11.25 3.25992 11.59 2.91992 12 2.91992C12.41 2.91992 12.75 3.25992 12.75 3.66992V20.4999C12.75 20.9099 12.41 21.2499 12 21.2499Z"
                              fill="white"
                            />
                          </svg>
                        </button>
                        <button className="w-45.25 md:h-11 h-10 xl:h-[47.673316955566406px] bg-[#0054A6] group-hover:bg-[#0A7EEE] cursor-pointer text-[#FFFFFF] text-[18px] rounded-[36.68px]">
                          خواندن کامل خبر
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={item.id}
                onClick={() => setActiveId(item.id)}
                className="hidden relative w-34 h-full group bg-[#F9F9F9] hover:bg-linear-to-b hover:from-[#1F3B3D] hover:to-[#55C4CB] rounded-[45px] xl:flex flex-col items-center justify-between py-11 cursor-pointer transition-all duration-500"
              >
                <div className="group p-3 bg-[#FEFEFE] outline outline-dashed outline-[#003264] group-hover:outline-[#29ABE2] -outline-offset-8 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    className="rotate-270 text-[#003264] group-hover:text-[#29ABE2] transition-colors duration-300"
                  >
                    <path
                      d="M18.0701 10.3204C17.8801 10.3204 17.6901 10.2504 17.5401 10.1004L12.0001 4.56043L6.46012 10.1004C6.17012 10.3904 5.69012 10.3904 5.40012 10.1004C5.11012 9.81043 5.11012 9.33043 5.40012 9.04043L11.4701 2.97043C11.7601 2.68043 12.2401 2.68043 12.5301 2.97043L18.6001 9.04043C18.8901 9.33043 18.8901 9.81043 18.6001 10.1004C18.4601 10.2504 18.2601 10.3204 18.0701 10.3204Z"
                      fill="currentColor"
                    />
                    <path
                      d="M12 21.2499C11.59 21.2499 11.25 20.9099 11.25 20.4999V3.66992C11.25 3.25992 11.59 2.91992 12 2.91992C12.41 2.91992 12.75 3.25992 12.75 3.66992V20.4999C12.75 20.9099 12.41 21.2499 12 21.2499Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div className="absolute top-80 flex flex-col items-center gap-28 ">
                  <span className="rotate-90 whitespace-nowrap text-[24px] text-[#003264] group-hover:text-[#FEFEFE]">
                    {item.title}
                  </span>
                  <img src="/Group 8486.png" alt="image" className=" " />
                </div>
                <Image
                  src={item.image}
                  alt="image"
                  width={12}
                  height={12}
                  className="w-12.5 h-12.5 "
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FidarInfo;
