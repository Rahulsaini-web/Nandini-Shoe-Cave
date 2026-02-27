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
        name: "Osbert 3 Seater Curved Sofa (Cotton, Jade Ivory)",
        image: "/images/toprated1.jpg",
        price: "40,959",
        oldPrice: "65,573",
        discount: "38% OFF",
        reviews: 345,
    },
    {
        id: 2,
        name: "Mcbeth Sheesham Wood 6 Seater Dining Set with Drawer Storage (Honey Finish)",
        image: "/images/toprated2.jpg",
        price: "51,299",
        oldPrice: "80,644",
        discount: "36% OFF",
        reviews: 415,
    },
    {
        id: 3,
        name: "Lorenz 3 Seater Sofa (Cotton, Jade Ivory)",
        image: "/images/toprated3.jpg",
        price: "40,959",
        oldPrice: "65,556",
        discount: "38% OFF",
        reviews: 162,
    },
    {
        id: 4,
        name: "Feltro Sheesham Wood Sofa Bed With Storage (King Size, Honey Irish Cream)",
        image: "/images/toprated4.jpg",
        price: "30,019",
        oldPrice: "59,321",
        discount: "39% OFF",
        reviews: 1176,
    },
    {
        id: 5,
        name: "Oasis L-Shape Left Aligned Sectional Sofa (Cotton, Jade Ivory)",
        image: "/images/toprated5.jpg",
        price: "71,669",
        oldPrice: "1,14,737",
        discount: "38% OFF",
        reviews: 152,
    },
    {
        id: 6,
        name: "Amitava Home Temple (Walnut Finish)",
        image: "/images/toprated6.jpg",
        price: "37,859",
        oldPrice: "58,315",
        discount: "35% OFF",
        reviews: 427,
    },
    {
        id: 7,
        name: "Wildon Premium Sheesham Wood Bed with Cushioned Headboard and Drawer Storage (King Size, Teak Finish)",
        image: "/images/toprated7.jpg",
        price: "58,199",
        oldPrice: "94,982",
        discount: "39% OFF",
        reviews: 27,
    },
];

// function Toprated() {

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
//         <div className="py-6 px-4 sm:px-6 md:px-10 lg:px-16">
//             <div className="p-4 sm:p-6 md:p-8">
//                 <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 md:mb-8">
//                     <div>
//                         <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold">
//                             Top-Rated by Indian Homes
//                         </h2>
//                         <span className="text-xs sm:text-sm text-gray-500">
//                             Crafted to complement Indian lifestyles
//                         </span>
//                     </div>
//                     <button className="bg-white border px-4 py-2 text-sm sm:text-base rounded-full cursor-pointer w-fit">
//                         View All →
//                     </button>
//                 </div>

//                 <div className="relative">
//                     <button
//                         onClick={() => scroll("left")}
//                         className="hidden sm:flex absolute top-1/2 left-0 -translate-y-1/2 bg-white/80 w-10 h-8 cursor-pointer items-center justify-center z-20 shadow"
//                     >
//                         <MdOutlineKeyboardArrowLeft />
//                     </button>

//                     <div
//                         ref={sliderRef}
//                         className="flex gap-4 overflow-x-auto pb-4 scroll-smooth hide-scrollbar"
//                     >
//                         {products.map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="min-w-[220px] sm:min-w-[250px] md:min-w-[280px] lg:min-w-[300px] 
//                                 overflow-hidden rounded-xl bg-white p-2 shadow-md flex-shrink-0"
//                             >
//                                 <div className="relative w-full h-40 sm:h-48 md:h-52">
//                                     <Image
//                                         src={item.image}
//                                         alt={item.name}
//                                         fill
//                                         className="object-cover rounded-md"
//                                     />
//                                 </div>

//                                 <div className="p-3 sm:p-4 space-y-2">
//                                     <h3 className="text-xs sm:text-sm font-medium text-gray-700 line-clamp-2">
//                                         {item.name}
//                                     </h3>

//                                     <div className="flex items-center gap-1 text-orange-500">
//                                         {[...Array(5)].map((_, i) => (
//                                             <Star key={i} size={14} fill="currentColor" />
//                                         ))}
//                                         <span className="text-gray-500 text-xs sm:text-sm ml-1">
//                                             ({item.reviews})
//                                         </span>
//                                     </div>

//                                     <div className="flex flex-wrap items-center gap-2">
//                                         <span className="text-base sm:text-lg font-semibold">
//                                             ₹{item.price}
//                                         </span>
//                                         <span className="text-xs sm:text-sm text-gray-400 line-through">
//                                             ₹{item.oldPrice}
//                                         </span>
//                                         <span className="text-green-600 text-xs sm:text-sm font-medium">
//                                             {item.discount}
//                                         </span>
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>

//                     <button
//                         onClick={() => scroll("right")}
//                         className="hidden sm:flex absolute top-1/2 right-0 -translate-y-1/2 bg-white/80 w-10 h-8 cursor-pointer items-center justify-center z-20 shadow"
//                     >
//                         <MdOutlineKeyboardArrowRight />
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default Toprated;

function Toprated() {
    const sliderRef = useRef(null);
    return (
        <div className="py-6 px-4 sm:px-6 md:px-10 lg:px-1">
            <div className="p-4 sm:p-6 md:p-8">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 md:mb-4">
                    <div>
                        <h2 className="text-xl sm:text-2xl font-semibold">
                            Top-Rated by Indian Homes
                        </h2>
                        <span className="text-xs sm:text-sm text-gray-500">
                            Crafted to complement Indian lifestyles
                        </span>
                    </div>
                    <button className="bg-white border px-4 py-1 text-sm sm:text-base rounded-full cursor-pointer w-fit">
                        View All →
                    </button>
                </div>
                <div className="relative">
                    <button className="swiper-button-prev-custom absolute top-1/2 left-0 -translate-y-1/2 bg-white/90 w-10 h-8 cursor-pointer flex items-center justify-center z-20">
                        <MdOutlineKeyboardArrowLeft />
                    </button>
                    <div className="">
                        <Swiper
                            modules={[Navigation]}
                            spaceBetween={16}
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
                            className="pb-6 cursor-pointer"
                        >
                            {products.map((item, index) => (
                                <SwiperSlide key={index}>
                                    <div className="overflow-hidden rounded-xl bg-white mb-1 p-2 shadow-md">
                                        <div className="relative w-full h-40 sm:h-48 md:h-52">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover rounded-md"
                                            />
                                        </div>
                                        <div className="p-3 sm:p-4 space-y-2">
                                            <h3 className="text-md font-medium text-gray-700 line-clamp-2">
                                                {item.name}
                                            </h3>
                                            <div className="flex items-center gap-1 text-orange-500">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={14} fill="currentColor" />
                                                ))}
                                                <span className="text-gray-500 text-xs sm:text-sm ml-1">
                                                    ({item.reviews})
                                                </span>
                                            </div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="text-base sm:text-lg font-semibold">
                                                    ₹{item.price}
                                                </span>
                                                <span className="text-xs sm:text-sm text-gray-400 line-through">
                                                    ₹{item.oldPrice}
                                                </span>
                                                <span className="text-green-600 text-xs sm:text-sm font-medium">
                                                    {item.discount}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                    <button className="swiper-button-next-custom absolute top-1/2 right-0 -translate-y-1/2 bg-white/90 w-10 h-8 cursor-pointer flex items-center justify-center z-20">
                        <MdOutlineKeyboardArrowRight />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Toprated;