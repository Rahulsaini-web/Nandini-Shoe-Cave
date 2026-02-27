"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import RecentlyViewed from "@ /components/recentlyviewed/recentlyviewed";

function ContactUs() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        reason: "",
        message: "",
        fileName: "",
    });

    const [errors, setErrors] = useState({});

    const options = [
        { value: "support", label: "Support" },
        { value: "feedback", label: "Feedback" },
        { value: "business", label: "Business Inquiry" },
    ];

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        if (files) {
            setFormData({
                ...formData,
                [name]: files[0]?.name || "",
            });
        } else {
            setFormData({
                ...formData,
                [name]: value,
            });
        }

        setErrors({
            ...errors,
            [name]: "",
        });
    };

    const validate = () => {
        let newErrors = {};

        if (!formData.name.trim()) newErrors.name = "Full Name is required";
        if (!formData.email.trim()) newErrors.email = "Email is required";
        if (!formData.mobile.trim()) newErrors.mobile = "Mobile Number is required";
        if (!formData.reason.trim()) newErrors.reason = "Reason is required";
        if (!formData.message.trim()) newErrors.message = "Message is required";

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        const isValid = validate();

        if (!isValid) {
            setTimeout(() => {
                window.location.reload();
            }, 5000);
            return;
        }

        const existingData =
            JSON.parse(localStorage.getItem("contactData")) || [];
        const updatedData = [...existingData, formData];
        localStorage.setItem(
            "contactData",
            JSON.stringify(updatedData)
        );
        alert("Form data saved successfully!");

        setTimeout(() => {
            window.location.reload();
        }, 3000);
    };

    return (
        <>
            <section className="pt-54 pb-8 md:pt-28 xl:pt-30 px-8 py-4">
                <div className="text-center max-w-3xl mx-auto mt-5 mb-2">
                    <h2 className="text-xl md:text-3xl font-normal text-gray-800">
                        Need Help or Want to Share Feedback?
                    </h2>
                    <p className="text-gray-600 text-md">
                        We appreciate your thoughts and are here to assist you anytime.
                    </p>
                </div>
                <div className="w-full lg:px-8 px-4 py-2 lg:py-2">
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Full Name*
                            </label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg outline-none" />
                            {errors.name && (
                                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email Address*
                            </label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg outline-none" />
                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Mobile Number*
                            </label>
                            <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg outline-none" />
                            {errors.mobile && (
                                <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>
                            )}
                        </div>
                        <div className="relative w-full">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Reason*
                            </label>
                            <div className="relative">
                                <select name="reason" value={formData.reason} onChange={handleChange} className="w-full appearance-none border px-4 py-2 rounded-lg shadow-sm outline-none">
                                    <option value="">Select Reason</option>
                                    {options.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                            </div>
                            {errors.reason && (
                                <p className="text-red-500 text-sm mt-1">{errors.reason}</p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Message*
                            </label>
                            <textarea rows="4" name="message" value={formData.message} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg">
                            </textarea>
                            {errors.message && (
                                <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Choose File*
                            </label>
                            <input type="file" name="fileName" onChange={handleChange} className="w-50 px-4 py-2 border rounded-lg bg-gray-100" />
                        </div>
                        <div className="md:col-span-2 flex justify-center pt-2 pb-6">
                            <button type="submit" className="bg-gray-400 text-white text-lg cursor-pointer tracking-wider px-10 py-3 rounded-lg hover:bg-gray-500 transition duration-300">
                                Submit Your Request
                            </button>
                        </div>
                    </form>
                </div>
            </section>
            <RecentlyViewed />
        </>
    );
}

export default ContactUs;