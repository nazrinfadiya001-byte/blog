import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

function Hero() {
  return (
    <section className="bg-[#0B0F0B] px-6 py-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <div>
          <span className="inline-flex items-center gap-2 bg-[#39FF14]/10 text-[#39FF14] px-4 py-2 rounded-full text-sm mb-6">
            <Sparkles size={16} />
            Welcome to The Daily Edit
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
           
            <span className="block text-white"> Stories That</span>
            <span className="block text-[#39FF14]">Inspire Your</span>
            <span className="block text-white">Everyday Life. </span>
          </h1>

          <p className="text-gray-400 text-lg mt-6 leading-8">
            Discover fresh ideas, lifestyle inspiration, technology,
            creativity and stories that make every day meaningful.
          </p>

          <div className="flex gap-4 mt-8 flex-wrap">
            <Link
              to="/blogs"
              className="bg-[#39FF14] text-black px-7 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-[#B6FF9C] transition"
            >
              Explore Articles <ArrowRight size={20} />
            </Link>

            <Link
              to="/about"
              className="border border-[#39FF14] text-[#39FF14] px-7 py-4 rounded-full hover:bg-[#39FF14] hover:text-black transition"
            >
              About Us
            </Link>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1000"
            alt="Creative workspace"
            className="w-full h-[450px] object-cover rounded-3xl border border-[#39FF14]/30"
          />

          <div className="absolute -bottom-6 -left-4 bg-[#39FF14] text-black p-5 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-extrabold">100+</h3>
            <p className="font-semibold">Ideas to Explore</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;