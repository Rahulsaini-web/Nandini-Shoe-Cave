"use client";
import { useState } from "react";
import Image from "next/image";

const categories = [
    { name: "SOFAS", image: "/images/sofa.png" },
    { name: "BEDS", image: "/images/beds.png" },
    { name: "DINING", image: "/images/dining.jpg" },
    { name: "TV UNITS", image: "/images/tv-units.jpg" },
    { name: "COFFEE TABLES", image: "/images/coffee.png" },
    { name: "KITCHEN CABINETS", image: "/images/kitchen.png" },
    { name: "MATTRESS", image: "/images/mattress.png" },
    { name: "WARDROBES", image: "/images/wardrobes.jpg" },
    { name: "SOFA CUM BED", image: "/images/cumbeds.jpg" },
    { name: "All STUDY TABLES", image: "/images/studytables.jpg" },
    { name: "BOOK SHELVES", image: "/images/bookshelves.jpg" },
    { name: "CABINET SIDEBOARDS", image: "/images/cabinet.jpg" },
];

function CategorySection() {
    const [activeTab, setActiveTab] = useState("All");

    const tabs = ["All", "Living", "Bedroom", "Dining", "Mattress", "Decor"];

    const tabMapping = {
        Living: ["SOFAS", "TV UNITS", "COFFEE TABLES", "BOOK SHELVES"],
        Bedroom: ["BEDS", "WARDROBES", "SOFA CUM BED"],
        Dining: ["DINING", "CABINET SIDEBOARDS"],
        Mattress: ["MATTRESS"],
        Decor: ["KITCHEN CABINETS", "All STUDY TABLES"],
    };

    const filteredCategories =
        activeTab === "All" ? categories : categories.filter((item) =>
                tabMapping[activeTab]?.includes(item.name)
            );

    return (
        <section className="max-w-7xl mx-auto pt-6 pb-10 px-4 py-4">
            <h2 className="text-3xl font-semibold text-center mb-6">
                Shop By Categories
            </h2>
            <div className="flex justify-center gap-4 mb-10 flex-wrap">
                {tabs.map((tab) => (
                    <button key={tab} onClick={() => setActiveTab(tab)}
                        className={`px-8 py-1 rounded-full cursor-pointer border transition-all duration-300 
                            ${activeTab === tab ? "border-orange-500 text-orange-500": "border-gray-300 text-gray-600 hover:border-orange-400"}`}>
                        {tab}
                    </button>
                ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-1 md:gap-4">
                {filteredCategories.map((item, index) => (
                    <div key={index}>
                        <div className="relative w-90 md:w-full h-40 md:h-56 overflow-hidden rounded-2xl">
                            <Image src={item.image} alt={item.name} fill className="object-cover cursor-pointer hover:scale-105 transition duration-300"/>
                        </div>
                        <div className="md:py-4 py-1 text-center">
                            <p className="text-sm tracking-wide font-medium">
                                {item.name}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default CategorySection;
