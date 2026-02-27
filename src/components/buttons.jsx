"use client";

import Link from "next/link";
import { FaWhatsapp, FaPhone } from "react-icons/fa";

function Buttons() {
    return (
        <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-4">
            <Link href="https://api.whatsapp.com/send/?phone=9079001762&text=Hello%2C+I+visited+your+site+and+want+to+know+more%21&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center w-14 h-14 bg-green-500 rounded-full shadow-lg hover:bg-green-600 transition">
                <span className="absolute inline-flex h-14 w-14 rounded-full bg-green-400 opacity-40 animate-ping group-hover:opacity-0"></span>
                <FaWhatsapp className="text-white text-2xl relative z-10" />
            </Link>
            <Link href="tel:+91 97854888888"
                className="group relative flex items-center justify-center w-14 h-14 bg-blue-500 rounded-full shadow-lg hover:bg-blue-600 transition">
                <span className="absolute inline-flex h-14 w-14 rounded-full bg-blue-400 opacity-40 animate-ping group-hover:opacity-0"></span>
                <FaPhone className="text-white text-xl relative z-10" />
            </Link>
        </div>
    );
}

export default Buttons;