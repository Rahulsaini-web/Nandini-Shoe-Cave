"use client";
import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { IoIosStar } from "react-icons/io";

import "swiper/css";
import "swiper/css/navigation";

const testimonials = [
    {
        id: 1,
        name: "Mr. Manish Gadhvi",
        city: "Bengaluru",
        rating: 4,
        desc: "Mr. Manish Gadhvi, CEO of Funds India in B2B Design, was looking for office furniture that doesn’t give the traditional boring vibes. And here, he got the desired fun-filled, vibrant office furniture. Impressed by the modern appeal and comfort of every piece, he also liked the coordination, delivery, and overall services of our team.",
        image: "/images/test1.jpg",
    },
    {
        id: 2,
        name: "Ms. Aarti Rajendra Shetty",
        city: "Bengaluru",
        rating: 5,
        desc: "Ms. Aarti Rajendra Shetty furnished the model flat of ‘Disha Pursuit of Elements’. From living room to master bedroom, green room to guest bedroom, every room was decorated and styled with our exclusive furniture collection. She was impressed by the design elements and the overall comfort of every piece.",
        image: "/images/test2.jpg",
    },
    {
        id: 3,
        name: "Mr. Sudheer KK and Sreedevi Madhavan",
        city: "Bengaluru",
        rating: 4,
        desc: "Mr. Sudheer Kumar KK and Sreedevi Madhavan, after visiting our showroom, liked our collection in just one glance. Since they chose to buy from us, they were delighted with their entire shopping experience. The services of our team and their assistance in home decor were loved by them.",
        image: "/images/test3.jpg",
    },
    {
        id: 4,
        name: "Mr. and Mrs. Karlekar",
        city: "Bengaluru",
        rating: 4,
        desc: "The moment Mr. and Mrs. Karlekar walked into the store, they instantly fell in love with the sofa set. To furnish their living room, they also bought an accent chair and bench, which they loved due to their design and functionality. Moreover, the extendable dining table set was the perfect space-savvy purchase for them.",
        image: "/images/test4.jpg",
    },
    {
        id: 5,
        name: "Mr. Prashant Joseph and Mrs. Clara Kurian",
        city: "Bengaluru",
        rating: 4,
        desc: "Mr. Prashant Joseph and Mrs. Clara Kurian enjoyed shopping with us due to our exclusive and trendy furniture. What they loved the most is our functional and space-efficient furniture that created a whole complementary look in the dining room, living room, and bedroom. From finish to material, every element made their purchase exceptional.",
        image: "/images/test5.jpg",
    },
    {
        id: 6,
        name: "Mr. Vivek and Mrs. Jigyasa Agrawal",
        city: "Bengaluru",
        rating: 5,
        desc: "With our interior design services, Mr. and Mrs. Agrawal were mesmerized; right from the entrance, you can see how beautifully we transformed their living room, master bedroom, modular kitchen, and kids bedroom. Be it lighting, color grading, functionality, and design, each element came together to create a space they truly adored.",
        image: "/images/test6.jpg",
    },
    {
        id: 7,
        name: "Mr. Shravanth and Mrs. Swarnlata",
        city: "Bengaluru",
        rating: 5,
        desc: "For Mr. Shravanth and Mrs. Swarnlata, each item was thoughtfully designed with child-friendly, rounded edges, ensuring safety for everyone while maintaining a classy look. According to them, every single detail was perfect, and they were thrilled with the seamless blend of style and safety in their home.",
        image: "/images/test7.jpg",
    },
];

function HappyCustomer() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    return (
        <section className="bg-[#f7f7f7] py-6 px-4">
            <div className="max-w-7xl mx-auto relative">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
                    <div>
                        <h2 className="text-xl md:text-2xl font-normal text-gray-800">
                            Their Words, Our Pride
                        </h2>
                        <p className="text-gray-500 text-sm">
                            Hear It From Our Happy Customers
                        </p>
                    </div>
                    <button className="px-5 py-2 border rounded-full text-sm hover:bg-gray-100 transition cursor-pointer">
                        View All →
                    </button>
                </div>
                <div className="flex gap-3">
                    <button
                        ref={prevRef}
                        className="absolute z-10 w-10 h-8 top-70 left-0 bg-gray-50 shadow flex items-center justify-center hover:bg-gray-100 transition"
                    >
                        <ChevronLeft size={18} />
                    </button>

                    <button
                        ref={nextRef}
                        className="absolute z-10 w-10 h-8 top-70 right-0 bg-gray-50 shadow flex items-center justify-center hover:bg-gray-100 transition"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>
                <div className="mb-10">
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
                            0: { slidesPerView: 1 },
                            640: { slidesPerView: 1.2 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                            1280: { slidesPerView: 4 },
                        }}
                    >
                        {testimonials.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div className="bg-white rounded-xl transition overflow-hidden flex flex-col cursor-pointer">
                                    <div className="relative h-46 w-full">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                        />
                                        <div className="absolute top-16 right-28 flex items-center justify-between">
                                            <div className="text-white duration-300 w-11 h-11 border-2 rounded-full flex items-center justify-center shadow cursor-pointer hover:scale-105 transition">
                                                <Play size={20} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-5 flex flex-col flex-1 text-center justify-center">
                                        <p className="text-sm text-gray-600 h-28 overflow-y-auto scrollbar-hide mb-4 pr-1">
                                            {item.desc}
                                        </p>
                                        <div className="flex items-center justify-center text-xl mb-2 mt-2">
                                            {[...Array(5)].map((_, i) => (
                                                <IoIosStar
                                                    key={i}
                                                    className={i < item.rating ? "text-[#f36f21]" : "text-gray-300"}
                                                />
                                            ))}
                                        </div>
                                        <h4 className="font-light text-sm text-gray-800">
                                            {item.name}
                                        </h4>
                                        <span className="text-sm text-gray-500">
                                            {item.city}
                                        </span>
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

export default HappyCustomer;