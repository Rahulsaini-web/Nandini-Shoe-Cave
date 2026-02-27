"use client";
import Image from "next/image";
import { LuVideo } from "react-icons/lu";
import { CiCalendar } from "react-icons/ci";

const cities = [
    { name: "Bangalore", stores: "15 Stores", image: "/images/Bangalore.png" },
    { name: "Hyderabad", stores: "10 Stores", image: "/images/Hyderabad.png" },
    { name: "Mumbai", stores: "9 Stores", image: "/images/Mumbai.png" },
    { name: "Pune", stores: "9 Stores", image: "/images/Pune.png" },
    { name: "Chennai", stores: "7 Stores", image: "/images/Chennai.png" },
    { name: "Delhi", stores: "4 Stores", image: "/images/Delhi.png" },
    { name: "Noida", stores: "4 Stores", image: "/images/Noida.png" },
    { name: "Kolkata", stores: "3 Stores", image: "/images/Kolkata.png" },
    { name: "Gurugram", stores: "3 Stores", image: "/images/Gurugram.png" },
    { name: "Jaipur", stores: "2 Stores", image: "/images/Jaipur.png" },
    { name: "Udaipur", stores: "2 Stores", image: "/images/Udaipur.png" },
];

function ExperienceStores() {
    return (
        <div className="py-6 px-4 sm:px-6 lg:px-10">
            <div className="bg-gray-100 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-md">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
                    <h2 className="text-xl sm:text-2xl font-semibold text-center sm:text-left">
                        92+ Experience Stores Across India
                    </h2>
                    <button className="bg-white border px-4 py-1 rounded-full cursor-pointer self-center sm:self-auto">
                        View All Stores →
                    </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white px-4 sm:px-6 lg:px-10 py-6 rounded-2xl">
                    <div>
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                            {cities.map((city, index) => (
                                <div key={index} className="text-center cursor-pointer">
                                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto flex items-center justify-center overflow-hidden">
                                        <Image
                                            src={city.image}
                                            alt={city.name}
                                            width={80}
                                            height={80}
                                            className="object-contain"
                                        />
                                    </div>
                                    <p className="mt-3 text-xs sm:text-sm font-medium">
                                        {city.name}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {city.stores}
                                    </p>
                                </div>
                            ))}
                            <div className="text-center cursor-pointer">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto flex items-center justify-center rounded-full bg-gray-100">
                                    <p className="flex flex-col items-center leading-tight text-xs sm:text-sm">
                                        <span className="font-normal text-gray-700">23+</span>
                                        <span>Cities</span>
                                    </p>
                                </div>
                                <p className="mt-3 text-xs sm:text-sm font-light">
                                    View More
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-8">
                            <button className="flex items-center justify-center gap-2 border border-orange-500 text-orange-500 cursor-pointer px-6 py-1 rounded-full w-full sm:w-auto">
                                <LuVideo className="text-lg" />
                                <span>Live Video Call</span>
                            </button>

                            <button className="flex items-center justify-center gap-2 border border-orange-500 text-orange-500 cursor-pointer px-6 py-1 rounded-full hover:text-black transition duration-500 w-full sm:w-auto">
                                <CiCalendar className="text-lg" />
                                <span>Book an Appointment</span>
                            </button>
                        </div>
                    </div>
                    <div className="relative w-full h-60 sm:h-72 lg:h-80 rounded-2xl overflow-hidden">
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                        >
                            <source
                                src="https://d2emch4msrhe87.cloudfront.net/image/data/ws-nextjs/homenew-production/experience-stores/store.mp4"
                                type="video/mp4"
                            />
                        </video>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ExperienceStores;
