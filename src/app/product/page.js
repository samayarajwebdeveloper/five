"use client";

import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

export async function getProducts() {

    try {

        const response = await fetch(
            "https://dummyjson.com/products"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        return data.products;

    } catch (error) {

        console.log(error);
        throw error;
    }
}

export default function ProductList() {

    const [products, setProducts] = useState([]);

    // Search State
    const [search, setSearch] = useState("");

    // Loading State
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function fetchProducts() {

            try {

                const data = await getProducts();

                setProducts(data);

            } catch (error) {

                console.log(error);

            } finally {

                setLoading(false);
            }
        }

        fetchProducts();

    }, []);

    // Search Filter
    const filteredProducts = products.filter((product) => {

        return (
            product.title
                .toLowerCase()
                .includes(search.toLowerCase()) ||

            product.category
                .toLowerCase()
                .includes(search.toLowerCase()) ||

            product.brand
                ?.toLowerCase()
                .includes(search.toLowerCase())
        );
    });

    if (loading) {

        return (
            <div className="flex justify-center items-center h-screen">
                <p className="text-xl font-semibold">
                    Loading Products...
                </p>
            </div>
        );
    }

    return (

        <div className="max-w-7xl mx-auto px-4 py-10">

            {/* Heading */}
            <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">
                Product List
            </h1>

            {/* Search Input */}
            <div className="flex justify-center mb-10">

                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full max-w-lg border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-sky-400"
                />

            </div>

            {/* Product Count */}
            <div className="mb-6 text-gray-600 font-medium">
                Total Products: {filteredProducts.length}
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 ? (

                <div className="text-center py-20">

                    <h2 className="text-2xl font-bold text-red-500">
                        No Products Found
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Try searching another product.
                    </p>

                </div>

            ) : (

                /* Product Grid */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                    {filteredProducts.map((product) => (

                        <ProductCard
                            key={product.id}
                            product={product}
                        />

                    ))}

                </div>
            )}
        </div>
    );
}