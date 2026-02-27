"use client";

import { Star } from "lucide-react";
import { MdOutlineKeyboardArrowRight, MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const products = [
    {
        id: 1,
        name: "Arvana Motorized Recliner Sofa (Grey)",
        video: "/videos/video1.mp4",
        price: "30,659",
        oldPrice: "48,386",
        discount: "37% OFF",
        reviews: 27,
    },
    {
        id: 2,
        name: "Hammond Sheesham Wood Coffee Table with Drawers & Open Storage (Honey Finish)",
        video: "/videos/video2.mp4",
        price: "20,189",
        oldPrice: "30,448",
        discount: "34% OFF",
        reviews: 207,
    },
    {
        id: 3,
        name: "Iriana Sheesham wood Cabinets and Sideboard (Walnut Finish)",
        video: "/videos/video3.mp4",
        price: "42,829",
        oldPrice: "63,629",
        discount: "33% OFF",
        reviews: 29,
    },
    {
        id: 4,
        name: "Feltro Sheesham Wood Sofa Bed With Storage (King Size, Honey Irish Cream)",
        video: "/videos/video4.mp4",
        price: "36,019",
        oldPrice: "59.321",
        discount: "39% OFF",
        reviews: 1206,
    },
    {
        id: 5,
        name: "Aranyam Sheesham Wood 3 Seater Sofa with Cane Detailing (Sage Green)",
        video: "/videos/video5.mp4",
        price: "74,449",
        oldPrice: "1,08,939",
        discount: "32% OFF",
    },
];

function Slidervideo() {
    return (
        // <div className="py-4 px-6">
        //     <div className="bg-gray-100 rounded-2xl p-8 shadow-md">
        //         <div className="flex justify-between items-center mb-8">
        //             <h2 className="text-2xl font-semibold">
        //                 Stories Behind the Style
        //             </h2>
        //         </div>
        //         <div className="relative">
        //             <button
        //                 onClick={() => scroll("left")}
        //                 className="absolute top-1/2 -left-8 -translate-y-1/2 bg-white shadow w-10 h-10 flex items-center justify-center z-20">
        //                 <MdOutlineKeyboardArrowLeft />
        //             </button>
        //             <div
        //                 ref={sliderRef}
        //                 className="flex gap-6 overflow-x-auto pb-4 scroll-smooth hide-scrollbar">
        //                 {products.map((item) => (
        //                     <div
        //                         key={item.id}
        //                         className="min-w-70 bg-white rounded-2xl shadow-md overflow-hidden">
        //                         <div className="relative w-full h-120 overflow-hidden">
        //                             <video
        //                                 autoPlay
        //                                 loop
        //                                 muted
        //                                 playsInline
        //                                 className="w-full h-full object-cover">
        //                                 <source src={item.video} type="video/mp4" />
        //                             </video>
        //                         </div>
        //                         <div className="p-4 space-y-2">
        //                             <h3 className="text-sm font-medium text-gray-700 line-clamp-2">
        //                                 {item.name}
        //                             </h3>
        //                             <div className="flex items-center gap-1 text-orange-500">
        //                                 {[...Array(5)].map((_, i) => (
        //                                     <Star key={i} size={14} fill="currentColor" />
        //                                 ))}
        //                                 <span className="text-gray-500 text-sm ml-1">
        //                                     ({item.reviews})
        //                                 </span>
        //                             </div>
        //                             <div className="flex items-center gap-2">
        //                                 <span className="text-lg font-semibold">
        //                                     ₹{item.price}
        //                                 </span>
        //                                 <span className="text-sm text-gray-400 line-through">
        //                                     ₹{item.oldPrice}
        //                                 </span>
        //                                 <span className="text-green-600 text-sm font-medium">
        //                                     {item.discount}
        //                                 </span>
        //                             </div>
        //                         </div>
        //                     </div>
        //                 ))}
        //             </div>
        //             <button
        //                 onClick={() => scroll("right")}
        //                 className="absolute top-1/2 -right-8 -translate-y-1/2 bg-white shadow w-10 h-10 flex items-center justify-center z-20"
        //             >
        //                 <MdOutlineKeyboardArrowRight />
        //             </button>
        //         </div>
        //     </div>
        // </div>

        <div className="md:py-6 md:px-10">
            <div className="bg-gray-100 rounded-2xl p-8 shadow-md">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-semibold">
                        Stories Behind the Style
                    </h2>
                </div>
                <div className="relative">
                    <button className="swiper-button-prev-custom absolute top-1/2 left-0 -translate-y-1/2 bg-white shadow w-10 h-10 flex items-center justify-center z-20 cursor-pointer">
                        <MdOutlineKeyboardArrowLeft />
                    </button>
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={24}
                        navigation={{
                            nextEl: ".swiper-button-next-custom",
                            prevEl: ".swiper-button-prev-custom",
                        }}
                        breakpoints={{
                            320: { slidesPerView: 1 },
                            480: { slidesPerView: 1.5 },
                            640: { slidesPerView: 2 },
                            768: { slidesPerView: 3 },
                            1024: { slidesPerView: 4 },
                        }}
                        className="pb-4"
                    >
                        {products.map((item) => (
                            <SwiperSlide>
                                <div className="min-w-75 bg-white rounded-md shadow-md mb-2 p-1 overflow-hidden flex flex-col h-full">
                                    <div className="relative w-full h-140 overflow-hidden">
                                        <video
                                            autoPlay
                                            loop
                                            muted
                                            playsInline
                                            className="w-full h-full object-cover rounded-md cursor-pointer"
                                        >
                                            <source src={item.video} type="video/mp4" />
                                        </video>
                                    </div>
                                    <div className="p-4 flex flex-col justify-between flex-1">
                                        <h3 className="text-lg font-extralight text-gray-700 line-clamp-2">
                                            {item.name}
                                        </h3>
                                        <div>
                                            <div className="flex items-center gap-1 text-orange-500">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={14} fill="currentColor" />
                                                ))}
                                                <span className="text-gray-500 text-sm ml-1">
                                                    ({item.reviews})
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-lg font-semibold">
                                                    ₹{item.price}
                                                </span>
                                                <span className="text-sm text-gray-400 line-through">
                                                    ₹{item.oldPrice}
                                                </span>
                                                <span className="text-green-600 text-sm font-medium">
                                                    {item.discount}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    <button className="swiper-button-next-custom absolute top-1/2 right-0 -translate-y-1/2 bg-white shadow w-10 h-10 flex items-center justify-center z-20 cursor-pointer">
                        <MdOutlineKeyboardArrowRight />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Slidervideo;