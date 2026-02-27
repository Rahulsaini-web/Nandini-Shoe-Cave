"use client";
import Image from "next/image";

function HomeFurnishing() {
    const categories = [
        {
            id: 1,
            title: "Sofa Covers",
            image: "/images/sofa-covers.png",
            price: "749",
        },
        {
            id: 2,
            title: "Cushion Covers",
            image: "/images/cushion-covers.png",
            price: "299",
        },
        {
            id: 3,
            title: "Chair Covers",
            image: "/images/chair-covers.png ",
            price: "249",
        },
        {
            id: 4,
            title: "Mattress Protectors",
            image: "/images/mattress-protectors.png",
            price: "699",
        },
        {
            id: 5,
            title: "Bed Sheets",
            image: "/images/bed-sheets.png",
            price: "399",
        },
        {
            id: 6,
            title: "Carpets & Rugs",
            image: "/images/rugs-and-carpets.png",
            price: "749",
        },
        {
            id: 7,
            title: "Table Linen",
            image: "/images/table-linen.png",
            price: "399",
        },
        {
            id: 8,
            title: "Sofa Throws",
            image: "/images/sofa-throws.png",
            price: "999",
        },
    ];

    return (
        <div className="md:px-10 md:py-6 px-2 py-2">
            <div className="px-8 py-10 bg-blue-50 rounded-xl">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 md:mb-4">
                        <div>
                            <h2 className="text-[24px] font-normal text-gray-800">
                                Home Furnishing
                            </h2>
                            <p className="text-gray-600 mt-0.5">
                               Looks Luxe, Feels Cozy
                            </p>
                        </div>
                        <button className="bg-white border px-4 py-1 text-sm sm:text-base rounded-full cursor-pointer w-fit">
                            View All →
                        </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 md:gap-6 gap-2 cursor-pointer pt-4">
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

export default HomeFurnishing;