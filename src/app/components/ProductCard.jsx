"use client";

import Link from "next/link";
// import Image from "next/image";
import useCartStore from "../store/cartstore";

export default function ProductCard({ product }) {

    // Day-5 Added: Zustand action
    const addItem = useCartStore(
        (state) => state.addItem
    );

    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition duration-300 p-4 flex flex-col">

            <div className="flex justify-center">
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    width={200}
                    height={200}
                    className="object-contain h-[200px]"
                />
            </div>

            <div className="mt-4 flex-grow">

                <h2 className="text-lg font-bold text-gray-800 line-clamp-2">
                    {product.title}
                </h2>

                <p className="text-gray-600 mt-2">
                    ${product.price}
                </p>

            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-4">

                <Link href={`/product/${product.id}`} className="flex-1">

                    <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl transition cursor-pointer">
                        View Product
                    </button>

                </Link>

                {/* Day-5 Added: Add to cart button */}
                <button
                    onClick={() => addItem(product)}
                    className="flex-1 bg-sky-500 hover:bg-sky-600 text-white py-2 rounded-xl transition cursor-pointer"
                >
                    Add Cart
                </button>

            </div>
        </div>
    );
}