"use client";
import { useEffect, useState } from "react";
import { FaRegFaceSmile } from "react-icons/fa6";
import { CiDeliveryTruck } from "react-icons/ci";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { VscTools } from "react-icons/vsc";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
const sliderMessages = [
    "NO COST EMI on leading banks",
    "ICICI, HDFC, YES Bank Available",
    "Extra 10% Cashback Offer",
];
function SaleBanner() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % sliderMessages.length);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full pb-10">
            <div className="max-w-7xl bg-gray-100 mx-auto flex flex-col lg:flex-row gap-4 py-6 px-4 rounded-md">
                <div className="flex flex-col sm:flex-row items-center justify-between bg-white rounded-md shadow-md px-4 py-2 flex-1">
                    <div className="flex items-center gap-4">
                        <div>
                            <h2 className="text-red-600 font-normal text-2xl">SALE</h2>
                            <p className="text-md text-gray-500">Ends In</p>
                        </div>
                        <div className="flex items-end gap-3 text-center">
                            <div>
                                <span className="text-2xl font-semibold block">05</span>
                                <span className="text-md text-gray-500">Days</span>
                            </div>
                            <span className="text-2xl font-bold pb-6">:</span>
                            <div>
                                <span className="text-2xl font-semibold block">00</span>
                                <span className="text-md text-gray-500">Hrs</span>
                            </div>
                            <span className="text-2xl font-bold pb-6">:</span>
                            <div>
                                <span className="text-2xl font-semibold block">04</span>
                                <span className="text-md text-gray-500">Mins</span>
                            </div>
                            <span className="text-2xl font-bold pb-6">:</span>
                            <div>
                                <span className="text-2xl font-semibold block">57</span>
                                <span className="text-md text-gray-500">Secs</span>
                            </div>
                        </div>
                    </div>
                    <div className="h-10 overflow-hidden">
                        <Swiper
                            direction="vertical"
                            slidesPerView={1}
                            loop={true}
                            autoplay={{
                                delay: 2000,
                                disableOnInteraction: false,
                            }}
                            modules={[Autoplay]} className="h-10">
                            {sliderMessages.map((msg, index) => (
                                <SwiperSlide key={index}>
                                    <div className="flex items-center h-10 text-lg text-amber-600">
                                        {msg}
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
                <div className="bg-white rounded-md shadow-md px-4 py-4 flex-1">
                    <div className="flex flex-wrap justify-between gap-x-4 gap-y-4 text-sm text-gray-700">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-amber-500 shrink-0">
                                <FaRegFaceSmile className="text-white text-2xl" />
                            </div>
                            <p className="leading-tight">
                                <span className="block">20 Lakh+</span>
                                <span className="block">Customers</span>
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500 shrink-0">
                                <CiDeliveryTruck className="text-white text-2xl" />
                            </div>
                            <p className="leading-tight">
                                <span className="block">Free</span>
                                <span className="block">Delivery</span>
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-500 shrink-0">
                                <IoShieldCheckmarkOutline className="text-white text-2xl" />
                            </div>
                            <p className="leading-tight">
                                <span className="block">Best</span>
                                <span className="block">Warranty*</span>
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-purple-500 shrink-0">
                                <VscTools className="text-white text-2xl" />
                            </div>
                            <p className="leading-tight">
                                <span className="block">15 Lakh sq. ft.</span>
                                <span className="block">Mfg. unit</span>
                            </p>
                        </div>

                    </div>
                </div>


            </div>
        </div>
    );
}

export default SaleBanner;