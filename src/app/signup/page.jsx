"use client";
import Link from "next/link";
import React, { useState } from "react";

function SignUp() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        password: "",
        confirmpassword:"",
    });

    const [errors, setErrors] = useState({});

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
        if (!formData.password.trim()) newErrors.password = "Password is required";
        if (!formData.confirmpassword.trim()) newErrors.confirmpassword = "Confirm Password is required";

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
            <section className="md:pt-4 md:pb-4 pt-1 pb-1 min-h-screen flex items-center justify-center md:px-40 px-6 bg-linear-to-r from-red-500 to-purple-800">
                <div className="flex flex-col md:flex-row w-full max-w-6xl shadow-lg rounded-xl overflow-hidden">
                    <div className="flex items-start justify-center min-h-40 md:min-h-125 w-full md:w-1/2 md:p-10 p-4 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: "url('/images/signup.jpg')" }}>
                    </div>
                    <div className="w-full md:w-1/2 md:p-10 p-4 bg-linear-to-r from-red-300 to-purple-600">
                        <h2 className="text-3xl md:text-4xl font-semibold text-white pb-2 md:pb-4 text-center">
                            Sign Up
                        </h2>
                        <form onSubmit={handleSubmit} className="flex flex-col md:gap-6">
                            <div>
                                <label className="block text-sm font-medium text-white mb-1">
                                    Full Name*
                                </label>
                                <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full cursor-pointer px-4 py-2 border border-white rounded-lg outline-none" />
                                {errors.name && (
                                    <p className="text-green-500 text-sm mt-1">{errors.name}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-white mb-1">
                                    Email Address*
                                </label>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full cursor-pointer px-4 py-2 border border-white rounded-lg outline-none" />
                                {errors.email && (
                                    <p className="text-green-500 text-sm mt-1">{errors.email}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-white mb-1">
                                    Mobile Number*
                                </label>
                                <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} className="w-full cursor-pointer px-4 py-2 border border-white rounded-lg outline-none" />
                                {errors.mobile && (
                                    <p className="text-green-500 text-sm mt-1">{errors.mobile}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-white mb-1">
                                    Password*
                                </label>
                                <input type="pass" name="password" value={formData.password} onChange={handleChange} className="w-full cursor-pointer px-4 py-2 border border-white rounded-lg outline-none" />
                                {errors.password && (
                                    <p className="text-green-500 text-sm mt-1">{errors.password}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-white mb-1">
                                    Confirm Password*
                                </label>
                                <input type="confirm" name="confirmpassword" value={formData.confirmpassword} onChange={handleChange} className="w-full cursor-pointer px-4 py-2 border border-white rounded-lg outline-none" />
                                {errors.confirmpassword && (
                                    <p className="text-green-500 text-sm mt-1">{errors.confirmpassword}</p>
                                )}
                            </div>
                            <div className="flex flex-col items-center pt-4">

                                <button type="submit" className="bg-linear-to-r from-red-500 to-purple-600 cursor-pointer text-white text-lg px-10 py-3 rounded-lg hover:bg-gray-600 transition duration-300">
                                    SignUp
                                </button>
                                <p className="mt-4 text-sm text-gray-600">
                                    Already have an account?{" "}
                                    <Link href="/profile">
                                        <span className="text-white cursor-pointer hover:underline">
                                            Login
                                        </span>
                                    </Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
}

export default SignUp;