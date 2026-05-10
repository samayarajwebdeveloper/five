"use client";

import { useEffect, useState, use } from "react";
import BackButton from "@/app/components/Button";
import { getProducts } from "../page";
import useCartStore from "@/app/store/cartstore";

export default function ProductPage({ params }) {

    // Correct way in latest Next.js
    const { id } = use(params);

    const [product, setProduct] = useState(null);

    // Zustand
    const addItem = useCartStore(
        (state) => state.addItem
    );

    useEffect(() => {

        async function fetchProduct() {

            try {

                const data = await getProducts();

                const singleProduct = data.find(
                    (item) => item.id === Number(id)
                );

                setProduct(singleProduct);

            } catch (error) {

                console.log(error);
            }
        }

        fetchProduct();

    }, [id]);

    if (!product) {

        return (
            <div className="flex justify-center items-center h-screen">
                <p className="text-xl font-semibold">
                    Loading Product...
                </p>
            </div>
        );
    }

    return (
        <>
            <BackButton />

            <div className="max-w-6xl mx-auto px-4 py-10">

                <div className="grid md:grid-cols-2 gap-10 items-center bg-white shadow-lg rounded-2xl p-6">

                    {/* Product Image */}
                    <div className="flex justify-center">

                        <img
                            src={product.thumbnail}
                            alt={product.title}
                            width={400}
                            height={400}
                            className="object-contain rounded-xl"
                        />

                    </div>

                    {/* Product Details */}
                    <div>

                        <h1 className="text-3xl font-bold mb-4">
                            {product.title}
                        </h1>

                        <p className="text-2xl text-green-600 font-semibold mb-4">
                            ${product.price}
                        </p>

                        <p className="text-gray-600 leading-7">
                            {product.description}
                        </p>

                        <div className="mt-6 space-y-2">

                            <p>
                                <strong>Brand:</strong> {product.brand}
                            </p>

                            <p>
                                <strong>Category:</strong> {product.category}
                            </p>

                            <p>
                                <strong>Rating:</strong> {product.rating}
                            </p>

                        </div>

                        {/* Add Cart Button */}
                        <button
                            onClick={() => addItem(product)}
                            className="mt-6 bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-xl transition cursor-pointer"
                        >
                            Add To Cart
                        </button>

                    </div>
                </div>
            </div>
        </>
    );
}