"use client";
import Image from "next/image";
import { MdOutlineKeyboardArrowRight, MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const categories = [
    { name: "tv-units", image: "/images/tv-units-main.jpg" },
    { name: "Bedroom", image: "/images/office-chairs.jpg" },
    { name: "Dining Room", image: "/images/home-temple.jpg" },
    { name: "Study", image: "/images/all-study-tables.jpg" },
    { name: "Outdoor", image: "/images/pillow.jpg" },
];

function ImageSlider() {
    return (
        <div className="relative w-full py-4">
            <div className="relative max-w-322 mx-auto">
                <button className="custom-prev absolute left-0.5 top-1/2 -translate-y-1/2 z-20 bg-gray-50 shadow w-10 h-8 flex items-center justify-center cursor-pointer">
                    <MdOutlineKeyboardArrowLeft size={22} />
                </button>
                <div className="px-0.5">
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={10}
                        slidesPerView={1}
                        navigation={{
                            nextEl: ".custom-next",
                            prevEl: ".custom-prev",
                        }}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            768: { slidesPerView: 3 },  
                            1024: { slidesPerView: 3 },
                        }}>
                        {categories.map((item, index) => (
                            <SwiperSlide key={index}>
                                <div className="p-0.5">
                                    <div className="relative w-full h-60 rounded-xl overflow-hidden">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-contain object-center rounded-xl cursor-pointer"
                                        />
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <button className="custom-next absolute right-0.5 top-1/2 -translate-y-1/2 z-20 bg-gray-50 shadow w-10 h-8 flex items-center justify-center cursor-pointer">
                    <MdOutlineKeyboardArrowRight size={22} />
                </button>
            </div>
        </div>
    );
}

export default ImageSlider;