import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen mx-4 sm:mx-6 lg:mx-10 my-5 overflow-hidden">

      {/* Top Section */}
      <div className="flex flex-col lg:flex-row">

        <div className="mx-auto mt-[60px] lg:mt-[100px] text-center lg:text-left">

          <p className="text-lg sm:text-2xl flex justify-center lg:justify-start items-center">
            <img src="/grip.png" width={30} />
            Best Gadget & Fashion
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl leading-tight">
            30% Off <span className="text-orange-400">Summer Sale</span>
          </h1>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">
            Promo Code
          </h2>

        </div>

        <div className="mx-auto mt-[40px] lg:mt-[100px] text-center lg:text-left">

          <p className="w-full max-w-[300px] text-base sm:text-lg mx-auto lg:mx-0">
            This year, our new summer collection will shelter you from the harsh elements of a world that.
          </p>

          <Link href="/product">
            <button className="cursor-pointer p-2 px-4 mt-5 bg-red-400 hover:bg-red-500 transition rounded-xl text-white">
              Shop now
            </button>
          </Link>

        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col xl:flex-row gap-10 mt-[50px]">

        {/* Main Card */}
        <div className="w-full xl:w-[55%] min-h-[500px] ml-auto flex flex-col lg:flex-row bg-[#fdf5ed] rounded-xl p-5">

          <div className="mx-auto mt-5 text-center lg:text-left">

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Sequoia Inspiring <br /> Musico.
            </h1>

            <div className="flex flex-col sm:flex-row gap-3 mt-5 items-center lg:items-start">

              <p className="mt-2 sm:mt-8 flex items-center">
                <span className="font-semibold text-2xl sm:text-3xl border-2 rounded-full px-3 py-2">
                  01
                </span>

                <span className="text-lg sm:text-xl font-semibold ml-3">
                  ------------------
                </span>
              </p>

              <p className="text-center sm:text-left">
                <span className="text-lg sm:text-xl font-semibold">
                  Clear Sounds
                </span>

                <br />

                <span className="text-sm sm:text-base">
                  Making your dream music come true
                  <br />
                  stay with Sequios Sounds!
                </span>
              </p>
            </div>

            <Link href="/product">

              <div className="flex items-center justify-center lg:justify-start mt-[60px] lg:mt-[100px]">

                <div className="flex bg-lime-300 w-[190px] px-3 py-2 rounded-3xl font-semibold hover:bg-lime-400 transition">

                  <button className="cursor-pointer">
                    View All Products
                  </button>

                  <img
                    src="/right-up.png"
                    width={30}
                    className="border p-1 rounded-full ml-2"
                  />
                </div>
              </div>
            </Link>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-[40px] lg:mt-[50px] text-lg sm:text-xl">

              <p>Follow Us on:</p>

              <span className="border-2 p-2 rounded-full bg-white hover:scale-110 transition">
                <i className="fa fa-twitter"></i>
              </span>

              <span className="border-2 p-2 rounded-full bg-white hover:scale-110 transition">
                <i className="fa fa-instagram"></i>
              </span>

              <span className="border-2 p-2 rounded-full bg-white hover:scale-110 transition">
                <i className="fa fa-linkedin-square"></i>
              </span>

              <span className="border-2 p-2 rounded-full bg-white hover:scale-110 transition">
                &#x266B;
              </span>
            </div>
          </div>

          <div className="mx-auto flex items-center justify-center mt-10 lg:mt-0">

            <img
              src="/headset.png"
              width={280}
              className="w-[220px] sm:w-[280px] lg:w-[320px]"
            />
          </div>
        </div>

        {/* Side Card */}
        <div className="w-full sm:w-[70%] md:w-[50%] xl:w-[20%] h-auto xl:h-[500px] mr-auto bg-gray-300 rounded-2xl mx-auto">

          <img
            src="VR.jpg"
            className="rounded-tl-2xl rounded-tr-2xl w-full object-cover"
          />

          <p className="flex flex-col items-center text-center p-4">

            <span className="text-2xl sm:text-3xl">
              𝓛𝓲𝓰𝓱𝓽 𝓖𝓻𝓪𝔂 𝓢𝓾𝓻𝓯𝓪𝓬𝓮
            </span>

            <span className="text-xl sm:text-2xl">
              𝓗𝓮𝓪𝓭𝓟𝓱𝓸𝓷𝓮
            </span>

            <span className="text-lg sm:text-xl font-semibold">
              𝙱𝚘𝚘𝚜𝚝𝚎𝚍 𝚠𝚒𝚝𝚑 𝙶𝚕𝚊𝚜𝚜
            </span>

          </p>
        </div>
      </div>
    </div>
  );
}