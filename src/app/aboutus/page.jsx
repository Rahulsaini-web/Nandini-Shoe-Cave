import HappyCustomer from "@ /components/happycustomer/happycustomers";
import HomeDecor from "@ /components/homedecor/homedecor";
import ImageSlider from "@ /components/imageslider/imageslider";
import RecentlyViewed from "@ /components/recentlyviewed/recentlyviewed";
import Slidervideo from "@ /components/slidervideo/slidervideo";
import React from "react";


function AboutUs() {
    return (
        <>
            <section className="relative w-full h-100 sm:h-100 md:h-126 pt-40">
                <div className="absolute inset-0 bg-[url('/images/aboutimage.webp')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/40 to-transparent"></div>
                <div className="relative z-10 flex items-center h-full px-5 sm:px-10 md:px-20">
                    <div className="max-w-xl text-white">
                        <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold mb-4 leading-tight">
                            About Us
                        </h2>
                        <p className="text-xs sm:text-sm md:text-lg text-gray-200">
                            By implementing zero waste policy in our factory units and
                            sourcing our raw material sustainably, we are working for the
                            betterment of our mother nature. Our various initiatives like
                            more in less help us make the difference.
                        </p>
                    </div>
                </div>
            </section>
            <section className="bg-gray-100 py-10 sm:py-16 px-5 sm:px-10 md:px-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">
                        <img
                            src="/images/about-stories1.jpg"
                            alt="About 1"
                            className="w-full h-56 object-cover"
                        />
                    </div>
                    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">
                        <img
                            src="/images/about-stories2.jpg"
                            alt="About 2"
                            className="w-full h-56 object-cover"
                        />
                    </div>
                    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">
                        <img
                            src="/images/about-stories3.jpg"
                            alt="About 3"
                            className="w-full h-56 object-cover"
                        />
                    </div>
                </div>
            </section>
            <ImageSlider />
            <HomeDecor />
            <Slidervideo />
            <HappyCustomer />
            <RecentlyViewed />
        </>
    )
}

export default AboutUs;