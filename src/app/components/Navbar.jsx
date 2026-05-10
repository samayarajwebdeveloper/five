"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import useCartStore from "../store/cartstore";

export default function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    // Zustand Cart State
    const cartItems = useCartStore(
        (state) => state.cartItems
    );

    // Safe Total Count
    const totalItems = cartItems.reduce(
        (total, item) => total + (item.quantity || 1),
        0
    );

    return (

        <nav className="bg-sky-500 text-white shadow-md sticky top-0 z-50">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex justify-between items-center h-16">

                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-2"
                    >

                        <Image
                            src="/vercel.svg"
                            alt="logo"
                            width={30}
                            height={30}
                            priority
                        />

                        <h1 className="font-bold text-xl">
                            Next-App
                        </h1>

                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8 font-semibold">

                        <Link
                            href="/"
                            className="hover:text-black transition duration-300"
                        >
                            Home
                        </Link>

                        <Link
                            href="/about"
                            className="hover:text-black transition duration-300"
                        >
                            About
                        </Link>

                        <Link
                            href="/product"
                            className="hover:text-black transition duration-300"
                        >
                            Product
                        </Link>

                        {/* Cart */}
                        <Link href="/cart">

                            <div className="bg-white text-sky-500 px-4 py-1 rounded-full font-bold cursor-pointer hover:scale-105 transition duration-300">

                                Cart ({totalItems})

                            </div>

                        </Link>

                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden text-3xl"
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>

                </div>

                {/* Mobile Menu */}
                {menuOpen && (

                    <div className="md:hidden flex flex-col gap-4 pb-5 pt-2 font-semibold border-t border-sky-400">

                        <Link
                            href="/"
                            onClick={() => setMenuOpen(false)}
                            className="hover:text-black transition duration-300"
                        >
                            Home
                        </Link>

                        <Link
                            href="/about"
                            onClick={() => setMenuOpen(false)}
                            className="hover:text-black transition duration-300"
                        >
                            About
                        </Link>

                        <Link
                            href="/product"
                            onClick={() => setMenuOpen(false)}
                            className="hover:text-black transition duration-300"
                        >
                            Product
                        </Link>

                        {/* Mobile Cart */}
                        <Link
                            href="/cart"
                            onClick={() => setMenuOpen(false)}
                        >

                            <div className="bg-white text-sky-500 px-4 py-2 rounded-full w-fit font-bold cursor-pointer hover:scale-105 transition duration-300">

                                Cart ({totalItems})

                            </div>

                        </Link>

                    </div>
                )}

            </div>
        </nav>
    );
}