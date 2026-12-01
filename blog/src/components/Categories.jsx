function Categories() {
  const categories = [
    "Technology",
    "Lifestyle",
    "Travel",
    "Fashion",
    "Business",
    "Creativity",
  ];

  return (
    <section className="bg-[#0B0F0B] py-16 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl font-extrabold text-white mb-8">
          Explore <span className="text-[#39FF14]">Categories</span>
        </h2>

        <div className="flex flex-wrap gap-4">
          {categories.map((category, index) => (
            <div
              key={index}
              className="border border-[#39FF14]/30 bg-[#182218] text-white px-7 py-4 rounded-full hover:bg-[#39FF14] hover:text-black hover:border-[#39FF14] transition cursor-pointer font-semibold"
            >
              {category}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Categories;