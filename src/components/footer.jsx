import React from "react";
import { IoLocationOutline, IoCallOutline } from "react-icons/io5";
import { TfiInstagram } from "react-icons/tfi";
import { FaFacebookF } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaPinterestP } from "react-icons/fa6";
import { TfiYoutube } from "react-icons/tfi";
import { FaLinkedinIn } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

function Footer() {
    return (
        <>
            <footer className="w-full bg-gray-200 text-gray-700 px-6 py-10 ">
                <div className="mx-auto max-w-7xl grid border-b border-gray-300 pb-5 gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
                    <div className="relative space-y-4">
                        <h1 className="text-lg font-semibold border-b inline-block pb-0.5 cursor-pointer">Our Company</h1>
                        <ul className="space-y-2 text-md text-gray-300">
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">
                                <Link href="/">Home</Link>
                            </li>
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">
                                <Link href="/aboutus">About Us</Link>
                            </li>
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">
                                <Link href="/products">Products</Link>
                            </li>
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">
                                <Link href="/quality">Quality</Link>
                            </li>
                            <li className="text-gray-500 hover:text-amber-500 transition duration-300 cursor-pointer">
                                <Link href="/contact">Contact Us</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h1 className="text-lg font-semibold border-b inline-block pb-0.5 cursor-pointer">Useful Links</h1>
                        <ul className="space-y-2 text-md text-gray-300">
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">Custom Shoe Rack</li>
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">Location</li>
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">Sitemap</li>
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">For a Hotel</li>
                            <li className="text-gray-500 hover:text-amber-500 transition duration-300 cursor-pointer">For a Home</li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h1 className="text-lg font-semibold border-b inline-block pb-0.5 cursor-pointer">Become our partner</h1>
                        <ul className="space-y-2 text-md text-gray-300">
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">Become a Franchise</li>
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">Open a Showroom</li>
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">Sell on Nandini</li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h1 className="text-lg font-semibold border-b inline-block pb-0.5 cursor-pointer">Our Mission</h1>
                        <ul className="space-y-2 text-md text-gray-300">
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">Mission & Vision</li>
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">Why Choose Us</li>
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">Privacy Policy</li>
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">Terms & Condition</li>
                            <li className="text-gray-500 hover:text-amber-500 transition duration-300 cursor-pointer">Disclaimer</li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h1 className="text-lg font-semibold border-b inline-block pb-0.5 cursor-pointer">Need Help</h1>
                        <ul className="space-y-2 text-md text-gray-300">
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">Help Center</li>
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">Contact Us</li>
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">Track your Order</li>
                            <li className="text-gray-500 pb-2 hover:text-amber-500 transition duration-300 cursor-pointer">Ask An Expert</li>
                        </ul>
                        <div className="space-y-4">
                            <div className="flex gap-4 text-2xl">
                                <TfiInstagram className="hover:text-[#C13584] cursor-pointer transition duration-300" />
                                <FaFacebookF className="cursor-pointer hover:text-blue-700 transition duration-300" />
                                <BsTwitterX className="cursor-pointer hover:text-blue-800 transition duration-300" />
                                <FaPinterestP className="cursor-pointer hover:text-red-700 transition duration-300" />
                                <TfiYoutube className="cursor-pointer hover:text-red-800 transition duration-300" />
                                <FaLinkedinIn className="cursor-pointer hover:text-blue-800 transition duration-300" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mx-auto max-w-7xl border-b border-gray-300 pt-10 pb-6">
                    <div className="flex flex-wrap gap-4 text-left">
                        <div className="space-y-4 w-full sm:w-1/2 lg:w-125">
                            <p className="text-lg">
                                <span className="border-b inline-block pb-0.5 text-black">
                                    Delivery Across India :
                                </span>{"  "}
                                <span className="text-[16px]">
                                    Ahmedabad, Bangalore, Bhopal, Chandigarh,
                                    Chennai, Coimbatore, Faridabad, Ghaziabad, Goa, Gurgaon,
                                    Hyderabad, Indore, Jaipur and More Cities
                                </span>
                            </p>
                        </div>
                        <div className="space-y-4 w-full sm:w-1/2 lg:w-100">
                            <h3 className="mb-0 border-b inline-block pb-0.5 cursor-pointer text-black">We accept</h3>
                            <Image src="/images/footer-cards.webp" alt="footer-image" width={500} height={500} />
                        </div>
                        <div className="space-y-4 w-full sm:w-1/2 lg:w-80">
                            <h3 className="mb-2 border-b inline-block pb-0.5 cursor-pointer text-black">Download App</h3>
                            <div className="flex gap-2">
                                <Image src="/images/app-icon.webp" alt="footer-image" width={120} height={120} />
                                <Image src="/images/ios-icon.png" alt="footer-image" width={120} height={120} />
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
            <div className="w-full bg-gray-200 text-md px-2 py-4">
                <div className="mx-auto max-w-7xl grid gap-2 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="flex flex-col justify-center items-left">
                        <Image src="/images/logoc.jpg" alt="Logo" width={80} height={40} />
                        <h1 className="flex flex-col text-xl cursor-pointer font-extrabold md:text-3xl bg-linear-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] bg-clip-text text-transparent">
                            <span>Nandini Shoe Cave</span>
                            <span className="text-black text-sm text-left font-light normal-case">
                                a wallmount shoe rack with locking system
                            </span>
                        </h1>
                    </div>
                    <div className="flex justify-center flex-col text-black">
                        <p className="text-left hover:text-amber-500 transition duration-300">
                            All Rights Reserved @ Nandani Shoe Cave.
                        </p>
                        <p className="text-left ">
                            Designed & Developed By{" "}
                            <span className="cursor-pointer hover:text-amber-500 transition duration-300">
                                Pixel Genix pvt. Ltd.
                            </span>
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h1 className="text-lg font-semibold border-b inline-block text-black">Registered Office</h1>
                        <div className="flex items-start gap-2 pb-2 text-sm text-gray-600">
                            <IoLocationOutline className="text-4xl mt-1" />
                            <p className="text-[16px] font-normal text-gray-600 hover:text-amber-800 transition duration-300 ">
                                A-37, Opp. Metro Pole No.-98 & Reliance Fresh, New Sanganer Road,
                                Sodala, Jaipur - 302019, INDIA
                            </p>
                        </div>
                        <div className="space-y-1 text-sm pt-2 text-gray-600">
                            <div className="flex items-center gap-2">
                                <IoCallOutline className="text-xl" />
                                <span className="hover:text-amber-600 transition duration-300">+91-97854-88888</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <IoCallOutline className="text-xl" />
                                <span className="hover:text-amber-600 transition duration-300">+91-98280-44089</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Footer;
