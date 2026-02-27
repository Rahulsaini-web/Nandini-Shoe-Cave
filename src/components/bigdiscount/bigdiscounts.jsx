"use client";
import Image from "next/image";

function Bigdiscount() {
    const cards = [
        { id: 1, title: "Floor Lamps", image: "/images/floor-lamps.png" },
        { id: 2, title: "Hanging Lights", image: "/images/hanging-lights.png" },
        { id: 3, title: "Kitchen Organiser", image: "/images/kitchen-organiser.png" },
        { id: 4, title: "Serving Trays", image: "/images/serving-trays.png" },
        { id: 5, title: "Chandeliers", image: "/images/chandeliers.png" },
        { id: 6, title: "Kitchen Racks", image: "/images/kitchen-racks.png" },
        { id: 7, title: "Chopping Board", image: "/images/chopping-board.png" },
        { id: 8, title: "Artificial Plants", image: "/images/artificial-plants.png" },
        { id: 9, title: "Laptop Tables", image: "/images/laptop-tables.png" },
    ];


    return (
        <div className="py-4 px-4 md:px-10">
            <div className="bg-[#e8dede] py-10 md:py-12 px-4 md:px-8 rounded-xl">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
                        <div className="col-span-3 lg:col-span-1 text-center lg:text-left mb-6 lg:mb-0">
                            <h2 className="text-xl lg:text-2xl font-semibold leading-tight mb-4">
                                Big Discounts <br />
                                That <br /> Transform <br />
                                Your Space
                            </h2>
                            <p className="text-gray-700 text-sm mb-4">
                                Find the perfect decor for every corner
                            </p>
                            <div className="w-20 border-t border-gray-500 mb-4 mx-auto md:mx-0"></div>
                            <h3 className="text-lg md:text-xl font-medium">
                                UPTO 60% OFF
                            </h3>
                        </div>
                        {cards.map((item) => (
                            <div key={item.id} className="bg-white rounded-2xl overflow-hidden">
                                <div className="relative md:w-full h-20 md:h-48">
                                    <Image src={item.image} alt={item.title} fill className="object-cover cursor-pointer"/>
                                </div>
                                <div className="py-3 text-center text-sm font-medium">
                                    {item.title}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Bigdiscount;
