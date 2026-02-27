"use client";
import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FaStar, FaRegStar } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";


const products = [
    {
        id: 1,
        title: "Osbert 3 Seater Curved Sofa (Cotton, Jade Ivory)",
        brand: "Wooden Street",
        rating: 4,
        reviews: 345,
        price: 40959,
        oldPrice: 65573,
        discount: 38,
        image: "/images/p1.jpg",
    },
    {
        id: 2,
        title: "Oasis L-Shape Left Aligned Sectional Sofa",
        brand: "Wooden Street",
        rating: 4,
        reviews: 152,
        price: 71669,
        oldPrice: 114737,
        discount: 38,
        image: "/images/p2.jpg",
    },
    {
        id: 3,
        title: "Feltro Sheesham Wood Sofa Bed With Storage",
        brand: "Wooden Street",
        rating: 4,
        reviews: 1201,
        price: 36019,
        oldPrice: 59321,
        discount: 39,
        image: "/images/p3.jpg",
    },
    {
        id: 4,
        title: "Kesarth Luxe Fabric Bed with High Rise Headboard",
        brand: "Wooden Street",
        rating: 5,
        reviews: 35,
        price: 63229,
        oldPrice: 95368,
        discount: 34,
        image: "/images/p4.jpg",
    },
    {
        id: 5,
        title: "Kesarth Luxe Fabric Bed with High Rise Headboard",
        brand: "Wooden Street",
        rating: 5,
        reviews: 35,
        price: 63229,
        oldPrice: 95368,
        discount: 34,
        image: "/images/p5.jpg",
    },
    {
        id: 6,
        title: "Kesarth Luxe Fabric Bed with High Rise Headboard",
        brand: "Wooden Street",
        rating: 5,
        reviews: 35,
        price: 63229,
        oldPrice: 95368,
        discount: 34,
        image: "/images/p6.jpg",
    },
    {
        id: 7,
        title: "Kesarth Luxe Fabric Bed with High Rise Headboard",
        brand: "Wooden Street",
        rating: 5,
        reviews: 35,
        price: 63229,
        oldPrice: 95368,
        discount: 34,
        image: "/images/p7.jpg",
    },
    {
        id: 8,
        title: "Kesarth Luxe Fabric Bed with High Rise Headboard",
        brand: "Wooden Street",
        rating: 5,
        reviews: 35,
        price: 63229,
        oldPrice: 95368,
        discount: 34,
        image: "/images/p8.jpg",
    },
];

function RecentlyViewed() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    return (
        <section className="py-10 px-4">
            <div className="max-w-7xl mx-auto relative">
                <h2 className="text-2xl font-semibold mb-6">
                    Recently Viewed Products
                </h2>
                <div className="relative">
                    <button
                        ref={prevRef}
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-md w-10 h-8 flex items-center justify-center cursor-pointer">
                        <ChevronLeft size={20} />
                    </button>
                    <button
                        ref={nextRef}
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-md w-10 h-8 flex items-center justify-center cursor-pointer">
                        <ChevronRight size={20} />
                    </button>
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={20}
                        onBeforeInit={(swiper) => {
                            swiper.params.navigation.prevEl = prevRef.current;
                            swiper.params.navigation.nextEl = nextRef.current;
                        }}
                        navigation={{
                            prevEl: prevRef.current,
                            nextEl: nextRef.current,
                        }}
                        breakpoints={{
                            0: { slidesPerView: 1.1 },
                            640: { slidesPerView: 2 },
                            768: { slidesPerView: 3 },
                            1024: { slidesPerView: 4 },
                        }}
                    >
                        {products.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div className="bg-white overflow-hidden mb-10 transition cursor-pointer">
                                    <div className="relative w-full h-72">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            className="object-cover rounded-lg"
                                        />
                                        <div className="absolute top-3 right-3 bg-white/80 p-2 rounded-full cursor-pointer">
                                            <CiHeart className="text-lg" />
                                        </div>
                                    </div>
                                    <div className="p-4 space-y-2">
                                        <h3 className="text-sm font-medium line-clamp-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs text-gray-500">
                                            By {item.brand}
                                        </p>
                                        <div className="flex items-center gap-1 text-[#f36f21] text-sm">
                                            {[...Array(5)].map((_, i) =>
                                                i < item.rating ? (
                                                    <FaStar key={i} />
                                                ) : (
                                                    <FaRegStar key={i} />
                                                )
                                            )}
                                            <span className="text-gray-500 text-xs ml-1">
                                                ({item.reviews})
                                            </span>
                                        </div>
                                        <div className="inline-block bg-red-100 text-red-600 text-xs px-2 py-1 rounded">
                                            Limited-Time Deal
                                        </div>
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <span className="text-lg font-semibold">
                                                ₹{item.price.toLocaleString()}
                                            </span>
                                            <span className="text-sm text-gray-400 line-through">
                                                ₹{item.oldPrice.toLocaleString()}
                                            </span>
                                            <span className="text-green-600 text-sm font-medium">
                                                {item.discount}% Off
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
}

export default RecentlyViewed;