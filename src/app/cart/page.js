"use client";

import useCartStore from "../store/cartstore";
// import Image from "next/image";

export default function CartPage() {

    const cartItems = useCartStore(
        (state) => state.cartItems
    );

    const removeItem = useCartStore(
        (state) => state.removeItem
    );

    // Total Price
    const totalPrice = cartItems.reduce(
        (total, item) =>
            total + item.price * (item.quantity || 1),
        0
    );

    return (

        <div className="max-w-6xl mx-auto px-4 py-10">

            <h1 className="text-3xl md:text-4xl font-bold mb-10">

                Shopping Cart

            </h1>

            {cartItems.length === 0 ? (

                <div className="text-center py-20">

                    <h2 className="text-2xl font-semibold text-gray-500">

                        Your Cart is Empty

                    </h2>

                </div>

            ) : (

                <>
                    <div className="space-y-6">

                        {cartItems.map((item, index) => (

                            <div
                                key={index}
                                className="flex flex-col md:flex-row items-center justify-between gap-6 border rounded-2xl p-5 shadow-sm"
                            >

                                {/* Image */}
                                <div className="flex justify-center">

                                    <img
                                        src={item.thumbnail}
                                        alt={item.title}
                                        width={120}
                                        height={120}
                                        className="object-contain"
                                    />

                                </div>

                                {/* Details */}
                                <div className="flex-1 text-center md:text-left">

                                    <h2 className="text-xl font-bold">

                                        {item.title}

                                    </h2>

                                    <p className="text-gray-600 mt-2">

                                        ${item.price}

                                    </p>

                                    <p className="mt-1">

                                        Quantity: {item.quantity || 1}

                                    </p>

                                </div>

                                {/* Remove Button */}
                                <button
                                    onClick={() => removeItem(item.id)}
                                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl transition cursor-pointer"
                                >

                                    Remove

                                </button>

                            </div>
                        ))}
                    </div>

                    {/* Total */}
                    <div className="mt-10 flex justify-end">

                        <div className="bg-sky-100 px-6 py-4 rounded-2xl shadow-md">

                            <h2 className="text-2xl font-bold">

                                Total: ${totalPrice.toFixed(2)}

                            </h2>

                        </div>

                    </div>
                </>
            )}
        </div>
    );
}