"use client";
import Image from "next/image";
import { Star } from "lucide-react";
import { useRef } from "react";
import { MdOutlineKeyboardArrowRight, MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const products = [
    {
        id: 1,
        name: "Ayaana Sheesham Wood 3 Seater Sofa Cum Bed with Cane Weaving & Premium Upholstery (Teak Finish, Jade Ivory)",
        image: "/images/discover1.jpg",
        price: "64,329",
        oldPrice: "1,06,762",
        discount: "40% OFF",
        reviews: 36,
    },
    {
        id: 2,
        name: "Albus 3 Seater Fabric Sofa (Cotton, Jade Ivory)",
        image: "/images/discover2.jpg",
        price: "35,689",
        oldPrice: "51,455",
        discount: "31% OFF",
        reviews: 14,
    },
    {
        id: 3,
        name: "Calmora Engineered Wood Bed with Upholstered Headboard",
        image: "/images/discover3.jpg",
        price: "20,469",
        oldPrice: "24,589",
        discount: "17% OFF",
        reviews: 33,
    },
    {
        id: 4,
        name: "Avira Premium Upholstery Lounge Chair (Salmon Pink)",
        image: "/images/discover4.jpg",
        price: "10,179",
        oldPrice: "16,499",
        discount: "38% OFF",
        reviews: 15,
    },
    {
        id: 5,
        name: "Eka Mango Wood and Cane TV Unit (Teak Finish)",
        image: "/images/discover5.jpg",
        price: "30,589",
        oldPrice: "44,760",
        discount: "32% OFF",
        reviews: 13,
    },
    {
        id: 6,
        name: "Kesarth Luxe Fabric Bed with High Rise Headboard & Storage (King Size, Red Upholstery)",
        image: "/images/discover6.jpg",
        price: "63,229",
        oldPrice: "95,368",
        discount: "34% OFF",
        reviews: 35,
    },
];

// function Discover() {

//     const sliderRef = useRef(null);

//     const scroll = (direction) => {
//         const { current } = sliderRef;
//         if (!current) return;

//         if (direction === "left") {
//             current.scrollBy({ left: -300, behavior: "smooth" });
//         } else {
//             current.scrollBy({ left: 300, behavior: "smooth" });
//         }
//     };

//     return (
//         <div className="py-4 px-10">
//             <div className="bg-gray-100 rounded-2xl p-8 shadow-md">
//                 <div className="flex justify-between items-center mb-8">
//                     <div>
//                         <h2 className="text-2xl font-semibold">
//                             Discover what's new
//                         </h2>
//                         <span className="text-sm ">Designed to refresh your everyday life</span>
//                     </div>
//                     <button className="bg-white border px-4 py-1 rounded-full cursor-pointer">
//                         View All →
//                     </button>
//                 </div>
//                 <div className="relative">
//                     <button onClick={() => scroll("left")} className="absolute top-1/2 left-0 -translate-y-1/2 bg-white/80 w-10 h-8 cursor-pointer flex items-center justify-center z-20">
//                         <MdOutlineKeyboardArrowLeft />
//                     </button>
//                     <div ref={sliderRef} className="flex gap-4 overflow-x-scroll pb-4 scroll-smooth hide-scrollbar">
//                         {products.map((item, index) => (
//                             <div key={index} className="min-w-68 overflow-hidden rounded-xl bg-white p-2 shadow-md">
//                                 <div className="relative w-full h-50 ">
//                                     <Image src={item.image} alt={item.name} fill className="object-cover rounded-md"/>
//                                 </div>
//                                 <div className="p-4 space-y-2">
//                                     <h3 className="text-sm font-medium text-gray-700 line-clamp-2">
//                                         {item.name}
//                                     </h3>
//                                     <div className="flex items-center gap-1 text-orange-500">
//                                         {[...Array(5)].map((_, i) => (
//                                             <Star key={i} size={14} fill="currentColor" />
//                                         ))}
//                                         <span className="text-gray-500 text-sm ml-1">
//                                             ({item.reviews})
//                                         </span>
//                                     </div>
//                                     <div className="flex items-center gap-2">
//                                         <span className="text-lg font-semibold">
//                                             ₹{item.price}
//                                         </span>
//                                         <span className="text-sm text-gray-400 line-through">
//                                             ₹{item.oldPrice}
//                                         </span>
//                                         <span className="text-green-600 text-sm font-medium">
//                                             {item.discount}
//                                         </span>
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                     <button onClick={() => scroll("right")} className="absolute top-1/2 right-0 -translate-y-1/2 bg-white/80 w-10 h-8 cursor-pointer flex items-center justify-center z-20">
//                         <MdOutlineKeyboardArrowRight />
//                     </button>
//                 </div>
//             </div>
//         </div >
//     );
// }

// export default Discover;

function Discover() {

    return (
        <div className="py-2 px-10">
            <div className="bg-gray-100 rounded-2xl p-8 shadow-md">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 md:mb-4">
                    <div>
                        <h2 className="text-2xl font-semibold">
                            Discover what's new
                        </h2>
                        <span className="text-sm ">
                            Designed to refresh your everyday life
                        </span>
                    </div>
                    <button className="bg-white border px-4 py-1 text-sm sm:text-base rounded-full cursor-pointer w-fit">
                        View All →
                    </button>
                </div>
                <div className="relative">
                    <button className="swiper-button-prev-custom absolute top-1/2 left-0 -translate-y-1/2 bg-white/80 w-10 h-8 cursor-pointer flex items-center justify-center z-20">
                        <MdOutlineKeyboardArrowLeft />
                    </button>
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={18}
                        navigation={{
                            nextEl: ".swiper-button-next-custom",
                            prevEl: ".swiper-button-prev-custom",
                        }}
                        breakpoints={{
                            320: { slidesPerView: 1 },
                            480: { slidesPerView: 1 },
                            640: { slidesPerView: 2 },
                            768: { slidesPerView: 3 },
                            1024: { slidesPerView: 4 },
                        }}
                        className="pb-4"
                    >
                        {products.map((item, index) => (
                            <SwiperSlide key={index}>
                                <div className="md:min-w-68 overflow-hidden rounded-xl bg-white mb-2 p-2 shadow-md">
                                    <div className="relative w-full h-50">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover rounded-md cursor-pointer"
                                        />
                                    </div>
                                    <div className="p-4 space-y-2">
                                        <h3 className="text-sm font-medium text-gray-700 line-clamp-2">
                                            {item.name}
                                        </h3>
                                        <div className="flex items-center gap-1 text-orange-500">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={14} fill="currentColor" />
                                            ))}
                                            <span className="text-gray-500 text-sm ml-1">
                                                ({item.reviews})
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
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
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    <button className="swiper-button-next-custom absolute top-1/2 right-0 -translate-y-1/2 bg-white/80 w-10 h-8 cursor-pointer flex items-center justify-center z-20">
                        <MdOutlineKeyboardArrowRight />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Discover;