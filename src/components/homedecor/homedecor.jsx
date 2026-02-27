"use client";
import Image from "next/image";

function HomeDecor() {
    const categories = [
        {
            id: 1,
            title: "Mirrors",
            image: "/images/mirrors.png",
            price: "989",
        },
        {
            id: 2,
            title: "Wall Paintings",
            image: "/images/wall-paintings.png",
            price: "975",
        },
        {
            id: 3,
            title: "Serving Trays",
            image: "/images/serving-tray.png ",
            price: "630",
        },
        {
            id: 4,
            title: "Vases",
            image: "/images/vases.png",
            price: "299",
        },
        {
            id: 5,
            title: "Figurines",
            image: "/images/figurines.png",
            price: "375",
        },
        {
            id: 6,
            title: "Artificial Flowers",
            image: "/images/artificial-flowers.png",
            price: "169",
        },
        {
            id: 7,
            title: "Clocks",
            image: "/images/clocks.png",
            price: "945",
        },
        {
            id: 8,
            title: "Dinner Sets",
            image: "/images/dinner-sets.png",
            price: "795",
        },
    ];

    return (
        <div className="md:px-10 md:py-6 px-2 py-2">
            <div className="px-8 py-10 bg-[#eee7e7e8] rounded-xl">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 md:mb-4">
                        <div>
                            <h2 className="text-[24px] font-normal text-gray-800">
                                Home Decor
                            </h2>
                            <p className="text-gray-600 mt-0.5">
                                Because every detail matters
                            </p>
                        </div>
                        <button className="bg-white border px-4 py-1 text-sm sm:text-base rounded-full cursor-pointer w-fit">
                            View All →
                        </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 md:gap-6 gap-2 cursor-pointer">
                        {categories.map((item) => (
                            <div key={item.id} className="bg-white rounded-2xl p-2 overflow-hidden shadow-sm hover:shadow-md transition">
                                <div className="relative md:w-full md:h-60 h-40">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover rounded-xl cursor-pointer"
                                    />
                                </div>
                                <div className="p-4 text-center">
                                    <h3 className="text-lg font-medium text-gray-800">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-600 mt-1">
                                        From ₹{item.price}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HomeDecor;