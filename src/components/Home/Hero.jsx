
import { useState } from "react";

const Hero = () => {
  const [search, setSearch] = useState("");
  const [slide, setSlide] = useState(0);

  const slides = [
    {
      title: "Your Favorite Food,\nDelivered Fast",
      subtitle: "Order from thousands of restaurants and get it delivered to your doorstep"
    },
    {
      title: "Delicious Food,\nJust a Click Away",
      subtitle: "Discover amazing restaurants and enjoy your favorite meals"
    },
    {
      title: "Good Food,\nGood Mood",
      subtitle: "Explore delicious dishes and order your favorites today"
    }
  ];

  const nextSlide = () => {
    setSlide((slide + 1) % slides.length);
  };

  const prevSlide = () => {
    setSlide((slide - 1 + slides.length) % slides.length);
  };

  return (
    <div
      className="w-full h-[416px] bg-cover bg-center relative flex justify-center"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600')"
      }}
    >

      <div className="absolute inset-0 bg-black/55"></div>

      <button
        onClick={prevSlide}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/25 text-white w-7 h-7 rounded-full text-2xl z-10"
      >
        ‹
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/25 text-white w-7 h-7 rounded-full text-2xl z-10"
      >
        ›
      </button>

      <div className="relative z-10 text-center text-white pt-[108px] px-4">

        <h1 className="text-3xl font-bold leading-tight whitespace-pre-line">
          {slides[slide].title}
        </h1>

        <p className="text-sm mt-2 mb-5">
          {slides[slide].subtitle}
        </p>

        <div className="flex justify-center gap-3 mb-5">

          <button className="bg-orange-700 text-white px-5 py-2 rounded-md text-sm font-semibold">
            Sign Up
          </button>

          <button className="bg-white text-gray-800 px-5 py-2 rounded-md text-sm font-semibold">
            Order Now
          </button>

        </div>

        <div className="w-[min(606px,85vw)] h-[34px] bg-white rounded-md flex items-center px-3 gap-3 mx-auto">

          <span className="text-gray-700">⌕</span>

          <input
            type="text"
            placeholder="Search restaurants or dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none text-gray-700 text-xs bg-transparent"
          />

        </div>

      </div>

      <div className="absolute bottom-2 flex gap-2 z-10">

        {slides.map((item, index) => (
          <button
            key={index}
            onClick={() => setSlide(index)}
            className={`h-1.5 rounded-full ${
              slide === index
                ? "w-5 bg-white"
                : "w-1.5 bg-white/50"
            }`}
          ></button>
        ))}

      </div>

    </div>
  );
};

export default Hero;
