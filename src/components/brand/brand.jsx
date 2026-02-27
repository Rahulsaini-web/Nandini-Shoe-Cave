"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { MdOutlineKeyboardArrowRight, MdOutlineKeyboardArrowLeft } from "react-icons/md";

const categories = [
    { name: "Living Room", image: "/images/living-room-furniture.png" },
    { name: "Bedroom", image: "/images/bedroom-furniture.png" },
    { name: "Dining Room", image: "/images/dining-room-furniture.png" },
    { name: "Study", image: "/images/study-room-furniture.png" },
    { name: "Outdoor", image: "/images/outdoor-furniture.png" },
    { name: "Kitchen", image: "/images/kitchen-furniture.png" },
];

function BrandSlider() {
    const [isExpanded, setIsExpanded] = useState(false);

    const sliderRef = useRef(null);

    const scroll = (direction) => {
        const { current } = sliderRef;
        if (!current) return;

        if (direction === "left") {
            current.scrollBy({ left: -300, behavior: "smooth" });
        } else {
            current.scrollBy({ left: 300, behavior: "smooth" });
        }
    };

    return (
        <div className="relative w-full py-8 overflow-hidden">
            <div className="max-w-325 mx-auto px-4">
                <h2 className="text-2xl font-medium mb-2">
                    India's Finest Online Furniture Brand
                </h2>
                <div className="flex items-start max-w-6xl gap-3">
                    <p className={`text-gray-600 text-[15px] font-light transition-all duration-300 ${isExpanded ? "" : "line-clamp-1"}`}>
                        Buy Furniture Online from our extensive collection of wooden furniture
                        units to give your home an elegant touch at affordable prices. We offer
                        a wide range of wooden furniture online to suit your home interiors.
                        You can either buy furniture carved out of solid wood material from our
                        offerings or get it customized to match your requirements. Buy furniture
                        online and find the features, functionality, dimensions of the products,
                        all with great ease. You can also avail the exciting deals and discount
                        offers on our online furniture store.
                    </p>
                    <button onClick={() => setIsExpanded(!isExpanded)} className="text-amber-600 text-sm font-medium shrink-0 cursor-pointer">
                        {isExpanded ? "Less" : "More"}
                    </button>
                </div>
                <div className="relative overflow-hidden pt-10">
                    <button onClick={() => scroll("left")} className="custom-next absolute text-xl font-light top-1/2 left-0 -translate-y-1/2 bg-white/60 hover:bg-white/70 text-black/50 w-10 h-8 cursor-pointer flex items-center justify-center transition z-10">
                        <MdOutlineKeyboardArrowLeft />
                    </button>
                    <div ref={sliderRef} className="flex gap-4 overflow-x-scroll scroll-smooth hide-scrollbar">
                        {categories.map((item, index) => (
                            <div key={index} className="min-w-60">
                                <div className="relative w-full h-50 overflow-hidden rounded-2xl group">
                                    <Image src={item.image} alt={item.name} fill className="object-cover cursor-pointer transition-transform duration-300 group-hover:scale-105"/>
                                </div>
                                <div className="py-4 text-center font-medium">
                                    {item.name}
                                </div>
                            </div>
                        ))}
                    </div>
                    <button onClick={() => scroll("right")} className="custom-next absolute text-xl font-light top-1/2 right-0 -translate-y-1/2 bg-white/60 hover:bg-white/70 text-black/50 w-10 h-8 cursor-pointer flex items-center justify-center transition z-10">
                        <MdOutlineKeyboardArrowRight />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default BrandSlider;
