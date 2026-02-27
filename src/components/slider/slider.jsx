"use client";
import { useEffect, useState } from "react";
import { MdOutlineKeyboardArrowRight, MdOutlineKeyboardArrowLeft } from "react-icons/md";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";

const Slider = () => {
  const slides = [
    "/images/slider1.jpg",
    "/images/slider2.jpg",
    "/images/slider3.jpg",
    "/images/slider4.jpg",
    "/images/slider5.jpg",
    "/images/slider6.jpg",
    "/images/slider7.jpg",
    "/images/slider8.jpg",
    "/images/slider9.jpg",
    "/images/slider10.jpg",
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container pt-60 pb-10 lg:pt-34 flex flex-col lg:flex-row gap-6 items-center mx-auto">
      <div className="relative w-90 h-70 lg:w-200 lg:h-124">
        <Swiper
          modules={[Navigation,Autoplay]}
          loop={true}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          className="h-full rounded-xl"
        >
          {slides.map((src, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-full">
                <Image
                  src={src}
                  alt={`slide-${index}`}
                  fill
                  className="object-cover rounded-xl cursor-pointer"
                  priority
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <button className="custom-prev absolute text-xl font-light top-1/2 left-2 -translate-y-1/2 bg-white/60 hover:bg-white/70 text-black/50 w-10 h-10 cursor-pointer rounded-full flex items-center justify-center transition z-10">
          <MdOutlineKeyboardArrowLeft />
        </button>
        <button className="custom-next absolute text-xl font-light top-1/2 right-2 -translate-y-1/2 bg-white/60 hover:bg-white/70 text-black/50 w-10 h-10 cursor-pointer rounded-full flex items-center justify-center transition z-10">
          <MdOutlineKeyboardArrowRight />
        </button>
      </div>
      <div className="flex flex-col gap-4 w-90 lg:w-190">
        <div className="relative h-40 md:h-60">
          <Image src="/images/right1.jpg" alt="right1" fill className="rounded-xl object-cover cursor-pointer" />
        </div>
        <div className="relative h-40 md:h-60">
          <Image src="/images/right2.jpg" alt="right2" fill className="rounded-xl object-cover cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

export default Slider;
