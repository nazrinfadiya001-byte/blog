import { Leaf, Heart, BookOpen } from "lucide-react";

function About() {
  return (
    <section className="bg-[#F8F7F2] min-h-screen">
      <div className="bg-[#193B32] text-white text-center py-24 px-6">
        <p className="text-[#D99A75] font-bold uppercase tracking-widest">
          Get to Know Us
        </p>

        <h1 className="text-5xl md:text-6xl font-bold mt-4">
          About The Daily Edit
        </h1>

        <p className="text-gray-300 max-w-2xl mx-auto mt-6 leading-8">
          A creative space where stories, ideas and inspiration come together.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <img
          src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900"
          alt="Writing"
          className="w-full h-96 object-cover rounded-3xl"
        />

        <div>
          <p className="text-[#C76B4A] font-bold uppercase tracking-widest">
            Our Story
          </p>

          <h2 className="text-4xl font-bold text-[#193B32] mt-3">
            A little inspiration for every day.
          </h2>

          <p className="text-gray-600 leading-8 mt-6">
            The Daily Edit is a blog platform created to share interesting
            stories, lifestyle ideas, travel experiences and useful knowledge.
            Our goal is to inspire readers through simple and meaningful content.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-3 gap-8">
        {[
          { icon: Leaf, title: "Our Mission", text: "To inspire everyday living through meaningful stories." },
          { icon: Heart, title: "Our Passion", text: "To share creativity, ideas and positive experiences." },
          { icon: BookOpen, title: "Our Vision", text: "To create a community of curious and inspired readers." }
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="bg-[#E9EDE4] p-8 rounded-3xl text-center">
              <Icon size={38} className="text-[#C76B4A] mx-auto" />
              <h3 className="text-2xl font-bold text-[#193B32] mt-5">
                {item.title}
              </h3>
              <p className="text-gray-600 mt-3 leading-7">{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default About;