"use client";
import React, { useRef, useState } from "react";
import { GoSearch } from "react-icons/go";
import { IoPersonOutline, IoStorefrontOutline } from "react-icons/io5";
import { BsHeart } from "react-icons/bs";
import { SlBasket } from "react-icons/sl";
import { HiMiniBars3CenterLeft } from "react-icons/hi2";
import { IoClose, IoChevronDown } from "react-icons/io5"
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Header() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [activeDesktop, setActiveDesktop] = useState(null)
    const [activeMobile, setActiveMobile] = useState(null)
    const timeoutRef = useRef(null)
    const pathname = usePathname()

    const menuItems = [
        {
            name: "Sofas",
            path: "/sofas",
            submenu: [
                {
                    title: "Sofa",
                    links: [
                        { name: "All Sofas", path: "/sofas/all" },
                        { name: "Fabric Sofas", path: "/sofas/fabric" },
                        { name: "Wooden Sofas", path: "/sofas/wooden" },
                        { name: "3 Seater Sofas", path: "/sofas/3-seater" },
                        { name: "L Shaped Sofas", path: "/sofas/l-shaped" }
                    ]
                },
                {
                    title: "Sofa Cum Bed",
                    links: [
                        { name: "All Sofa Cum Beds", path: "/sofas/cumbed" },
                        { name: "Wooden Sofa Cum Beds", path: "/sofas/cumbed/wooden" },
                        { name: "Fabric Sofa Cum Beds", path: "/sofas/cumbed/fabric" }
                    ]
                },
                {
                    title: "Seating",
                    links: [
                        { name: "Lounge Chairs", path: "/sofas/lounge" },
                        { name: "Arm Chairs", path: "/sofas/arm" },
                        { name: "Ottomans", path: "/sofas/ottomans" },
                        { name: "Benches", path: "/sofas/benches" }
                    ]
                }
            ],
        },
        {
            name: "Living",
            path: "/living",
            submenu: [
                {
                    title: "Tables",
                    links: [
                        { name: "Coffee Tables", path: "/living/coffee" },
                        { name: "Side Tables", path: "/living/side" },
                        { name: "Console Tables", path: "/living/console" }
                    ]
                },
                {
                    title: "TV Units",
                    links: [
                        { name: "Wall Mounted", path: "/living/tv/wall" },
                        { name: "Floor Standing", path: "/living/tv/floor" }
                    ]
                }
            ],
        },
        {
            name: "Bedroom",
            path: "/bedroom",
            submenu: [
                {
                    title: "Beds",
                    links: [
                        { name: "King Size Beds", path: "/bedroom/king" },
                        { name: "Queen Size Beds", path: "/bedroom/queen" },
                        { name: "Single Beds", path: "/bedroom/single" }
                    ]
                },
                {
                    title: "Storage",
                    links: [
                        { name: "Wardrobes", path: "/bedroom/wardrobes" },
                        { name: "Bedside Tables", path: "/bedroom/bedside" }
                    ]
                }
            ],
        },
        {
            name: "Dining",
            path: "/dining",
            submenu: [
                {
                    title: "Dining Sets",
                    links: [
                        { name: "4 Seater Sets", path: "/dining/4-seater" },
                        { name: "6 Seater Sets", path: "/dining/6-seater" }
                    ]
                },
                {
                    title: "Chairs",
                    links: [
                        { name: "Wooden Chairs", path: "/dining/wooden-chairs" },
                        { name: "Metal Chairs", path: "/dining/metal-chairs" }
                    ]
                }
            ],
        },
        {
            name: "Storage",
            path: "/storage",
            submenu: [
                {
                    title: "Cabinets",
                    links: [
                        { name: "Shoe Cabinets", path: "/storage/shoe" },
                        { name: "Book Shelves", path: "/storage/books" }
                    ]
                }
            ],
        },
        {
            name: "Study & Office",
            path: "/study",
            submenu: [
                {
                    title: "Study Tables",
                    links: [
                        { name: "Computer Tables", path: "/study/computer" },
                        { name: "Writing Tables", path: "/study/writing" }
                    ]
                }
            ],
        },
        {
            name: "Outdoor",
            path: "/outdoor",
            submenu: [
                {
                    title: "Outdoor Furniture",
                    links: [
                        { name: "Outdoor Chairs", path: "/outdoor/chairs" },
                        { name: "Garden Tables", path: "/outdoor/tables" }
                    ]
                }
            ],
        },
        {
            name: "Decor & Furnishing",
            path: "/decor",
            submenu: [
                {
                    title: "Decor",
                    links: [
                        { name: "Wall Art", path: "/decor/wall-art" },
                        { name: "Clocks", path: "/decor/clocks" }
                    ]
                }
            ],
        },
        {
            name: "Modular Kitchen & Wardrobe",
            path: "/modular",
            submenu: [
                {
                    title: "Kitchen",
                    links: [
                        { name: "Modular Kitchens", path: "/modular/kitchen" }
                    ]
                },
                {
                    title: "Wardrobe",
                    links: [
                        { name: "Sliding Wardrobes", path: "/modular/sliding" }
                    ]
                }
            ],
        }
    ]
    const handleMouseEnter = (name) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        setActiveDesktop(name)
    }

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setActiveDesktop(null)
        }, 100)
    }
    return (
        <>
            <header className="fixed top-0 z-50 w-full border-b border-gray-300 bg-white px-1 py-2">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row lg:items-center lg:justify-between">
                    <div className="flex gap-1 justify-center items-center">
                        <Image src="/images/logoc.jpg" alt="Logo" width={80} height={40} />
                        <h1 className="flex flex-col text-xl cursor-pointer font-extrabold xl:text-3xl bg-linear-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] bg-clip-text text-transparent">
                            <span>Nandini Shoe Cave</span>
                            <span className="text-black text-sm text-center font-light normal-case">
                                a wallmount shoe rack with locking system
                            </span>
                        </h1>
                    </div>
                    <div className="relative flex items-center border border-gray-300 xl:w-1/3 bg-gray-50 rounded-md px-3 py-2">
                        <input type="text" placeholder="Search here" className="w-full bg-transparent text-black outline-none pr-8" />
                        <GoSearch className="absolute right-3 text-xl text-gray-700 cursor-pointer" />
                    </div>
                    <div className="flex items-center justify-between gap-6 xl:w-1/4 xl:justify-end">
                        <div className="flex flex-col items-center cursor-pointer gap-1">
                            <IoStorefrontOutline className="text-xl hover:text-red-600" />
                            <span className="text-sm">Stores</span>
                        </div>
                        <div className="flex flex-col items-center cursor-pointer gap-1">
                            <Link href="/profile" className="flex flex-col items-center cursor-pointer gap-1">
                                <IoPersonOutline className="text-xl" />
                                <span className="text-sm">Profile</span>
                            </Link>
                        </div>
                        <div className="flex flex-col items-center cursor-pointer gap-1">
                            <BsHeart className="text-xl hover:text-red-600" />
                            <span className="text-sm">Wishlist</span>
                        </div>
                        <div className="flex flex-col items-center cursor-pointer gap-1">
                            <SlBasket className="text-xl hover:text-red-600" />
                            <span className="text-sm">Cart</span>
                        </div>
                        <div className="xl:hidden mb-4">
                            <button onClick={() => setMobileOpen(!mobileOpen)} className="text-black text-2xl">
                                {mobileOpen ? <IoClose /> : <HiMiniBars3CenterLeft />}
                            </button>
                        </div>
                    </div>
                </div>
                <nav className="relative bg-white px-8 pt-4">
                    <div className="hidden xl:block relative" onMouseLeave={handleMouseLeave} onMouseEnter={() => { if (timeoutRef.current) clearTimeout(timeoutRef.current) }}>
                        <div className="flex gap-10">
                            {menuItems.map((item) => (
                                <div key={item.name} onMouseEnter={() => handleMouseEnter(item.name)}>
                                    <button className="hidden xl:block cursor-pointer relative text-gray-700 font-medium hover:text-black transition duration-300 group">
                                        {item.name}
                                        <span className={`absolute left-0 -bottom-2 h-0.5 bg-amber-500 transition-all duration-300 ${activeDesktop === item.name ? "w-full" : "w-0 group-hover:w-full"}`}>
                                        </span>
                                    </button>
                                </div>
                            ))}
                        </div>
                        <div className={`absolute left-0 top-8 w-1/2 bg-gray-200 p-4 z-50 transition-all duration-300 ease-out origin-top ${activeDesktop ? "opacity-100 translate-y-0 scale-y-100 pointer-events-auto" : "opacity-0 -translate-y-2 scale-y-95 pointer-events-none"}`}>
                            {activeDesktop && (
                                <div className="flex gap-16">
                                    {menuItems.find((item) => item.name === activeDesktop)
                                        ?.submenu.map((section) => (
                                            <div key={section.title}>
                                                <h3 className="font-semibold mb-4 text-black cursor-pointer">
                                                    {section.title}
                                                </h3>
                                                <ul className="space-y-3">
                                                    {section.links.map((link) => (
                                                        <li key={link.name}>
                                                            <Link href={link.path} className="relative inline-block text-gray-600 hover:text-black text-sm transition duration-300 group">
                                                                {link.name}
                                                                <span className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-black transition-all duration-300 group-hover:w-full"></span>
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className={`${mobileOpen ? "flex flex-col gap-6" : "hidden"} md:hidden`}>
                        {menuItems.map((item) => (
                            <div key={item.name}>
                                <button onClick={() => setActiveMobile(activeMobile === item.name ? null : item.name)} className="flex justify-between items-center w-full text-gray-700 font-medium">
                                    {item.name}
                                    <IoChevronDown
                                        className={`transition-transform duration-300 ${activeMobile === item.name ? "rotate-180" : ""}`} />
                                </button>
                                <div className={`overflow-hidden transition-all duration-300 ${activeMobile === item.name ? "max-h-96 mt-3" : "max-h-0"}`}>
                                    {item.submenu.map((section) =>
                                        section.links.map((link) => (
                                            <Link key={link.name} href={link.path} className="block text-sm text-gray-600 py-1">
                                                {link.name}
                                            </Link>
                                        ))
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </nav>
            </header>
        </>
    );
}
export default Header;