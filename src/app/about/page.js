export default function AboutPage() {

    return (
        <div className="max-w-6xl mx-auto px-4 py-16">

            <div className="grid md:grid-cols-2 gap-10 items-center">

                <div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        About Our Store
                    </h1>

                    <p className="text-gray-600 leading-8 text-lg">
                        We provide high quality gadgets, fashion products,
                        accessories and smart electronics with modern designs.
                        Our goal is to deliver premium products with affordable prices.
                    </p>

                    <button className="mt-6 bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-xl transition">
                        Explore Products
                    </button>
                </div>

                <div>
                    <img
                        src="/headset.png"
                        alt="about"
                        className="w-full max-w-md mx-auto"
                    />
                </div>

            </div>
        </div>
    );
}