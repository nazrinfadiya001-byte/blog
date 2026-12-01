import Hero from "../components/Hero";
import Categories from "../components/Categories";
import BlogCard from "../components/BlogCard";
import Newsletter from "../components/Newsletter";

function Home() {
  const blogs = [
    {
      id: 1,
      title: "The Future of Artificial Intelligence",
      category: "Technology",
      description: "Discover how AI is transforming our everyday lives and changing the future.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
    },
    {
      id: 2,
      title: "Simple Ways to Improve Your Lifestyle",
      category: "Lifestyle",
      description: "Small daily habits that can make your life happier and healthier.",
      image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800",
    },
    {
      id: 3,
      title: "Explore the Beauty of Travel",
      category: "Travel",
      description: "Get inspired to explore beautiful destinations and new experiences.",
      image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800",
    },
  ];

  return (
    <main>
      <Hero />
      <Categories />

      <section className="bg-[#0B0F0B] px-6 py-20">
        <div className="max-w-7xl mx-auto">

          <div className="flex justify-between items-center mb-10">
            <div>
              <p className="text-[#39FF14] font-bold">OUR LATEST STORIES</p>
              <h2 className="text-4xl font-extrabold mt-2">
                <span className="text-white">Featured</span>

                <span className="text-[#39FF14]">Articles</span>
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>

        </div>
      </section>

      <Newsletter />
    </main>
  );
}

export default Home;