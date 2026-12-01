import { useState, useEffect } from "react";
import BlogCard from "../components/BlogCard";
import Pagination from "../components/Pagination";

export const blogs = [
  {
    id: 1,
    category: "Lifestyle",
    title: "The Art of Slow Living",
    description: "Discover how slowing down can make your everyday life more meaningful and peaceful.",
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900",
    date: "December 01, 2026",
    author: "Admin",
    content: "Slow living is about enjoying the present moment and creating a balanced lifestyle."
  },
  {
    id: 2,
    category: "Travel",
    title: "Beautiful Places to Explore",
    description: "Explore beautiful destinations and discover new experiences around the world.",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=900",
    date: "November 28, 2026",
    author: "Admin",
    content: "Travel gives us the opportunity to explore new cultures and create unforgettable memories."
  },
  {
    id: 3,
    category: "Food",
    title: "A Taste of Simple Cooking",
    description: "Enjoy simple cooking ideas and delicious meals that bring happiness.",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900",
    date: "November 25, 2026",
    author: "Admin",
    content: "Cooking at home can be a relaxing and creative experience."
  },
  {
    id: 4,
    category: "Technology",
    title: "Technology in Everyday Life",
    description: "Learn how modern technology is changing the way we live and work.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900",
    date: "November 20, 2026",
    author: "Admin",
    content: "Technology helps us communicate, learn and work more efficiently."
  },
  {
    id: 5,
    category: "Lifestyle",
    title: "Creating Your Perfect Morning",
    description: "Build a morning routine that helps you feel fresh, focused and positive.",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900",
    date: "November 18, 2026",
    author: "Admin",
    content: "A good morning routine can help you start your day with energy."
  },
  {
    id: 6,
    category: "Travel",
    title: "Finding Beauty in Nature",
    description: "Take a break from busy life and enjoy the beauty of the natural world.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900",
    date: "November 15, 2026",
    author: "Admin",
    content: "Nature gives us space to relax and reconnect with ourselves."
  },
  {
    id: 7,
    category: "Food",
    title: "Healthy Food, Happy Life",
    description: "Discover delicious and healthy food ideas for your everyday lifestyle.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900",
    date: "November 12, 2026",
    author: "Admin",
    content: "Healthy eating is an important part of maintaining a balanced lifestyle."
  },
  {
    id: 8,
    category: "Technology",
    title: "The Future of Artificial Intelligence",
    description: "Explore how artificial intelligence is transforming the modern world.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900",
    date: "November 10, 2026",
    author: "Admin",
    content: "Artificial intelligence is changing the way people work and solve problems."
  },
  {
    id: 9,
    category: "Lifestyle",
    title: "Simple Ways to Stay Happy",
    description: "Small everyday habits that can bring more happiness into your life.",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900",
    date: "November 08, 2026",
    author: "Admin",
    content: "Happiness often comes from appreciating simple moments."
  },
  {
    id: 10,
    category: "Travel",
    title: "A Weekend Getaway",
    description: "Plan a relaxing weekend trip and explore beautiful destinations.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    date: "November 05, 2026",
    author: "Admin",
    content: "A short trip can refresh your mind and give you wonderful memories."
  },
  {
    id: 11,
    category: "Food",
    title: "The Magic of Homemade Desserts",
    description: "Explore sweet recipes and enjoy the magic of homemade desserts.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900",
    date: "November 02, 2026",
    author: "Admin",
    content: "Homemade desserts are a wonderful way to enjoy creativity in the kitchen."
  },
  {
    id: 12,
    category: "Technology",
    title: "Digital Skills for the Future",
    description: "Discover the important digital skills that can help shape your future.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
    date: "October 30, 2026",
    author: "Admin",
    content: "Digital skills are becoming increasingly important in modern careers."
  },
  {
  id: 13,
  category: "Lifestyle",
  title: "The Beauty of Minimal Living",
  description: "Learn how simple choices and less clutter can create a peaceful lifestyle.",
  image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
  date: "October 28, 2026",
  author: "Admin",
  content: "Minimal living is about focusing on what matters and creating more meaningful spaces."
},
{
  id: 14,
  category: "Travel",
  title: "Exploring the Mountains",
  description: "Discover breathtaking mountain destinations and peaceful natural views.",
  image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
  date: "October 25, 2026",
  author: "Admin",
  content: "Mountain adventures offer beautiful views, fresh air and unforgettable experiences."
},
{
  id: 15,
  category: "Food",
  title: "Fresh Flavours of Summer",
  description: "Enjoy refreshing recipes filled with fresh fruits and colourful ingredients.",
  image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=900",
  date: "October 22, 2026",
  author: "Admin",
  content: "Fresh seasonal ingredients make simple meals colourful and delicious."
},
{
  id: 16,
  category: "Technology",
  title: "The World of Web Development",
  description: "Discover how websites are designed and developed using modern technologies.",
  image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=900",
  date: "October 20, 2026",
  author: "Admin",
  content: "Web development combines creativity and programming to build amazing digital experiences."
},
{
  id: 17,
  category: "Lifestyle",
  title: "Self Care Is Important",
  description: "Discover simple self-care habits to improve your everyday routine.",
  image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900",
  date: "October 18, 2026",
  author: "Admin",
  content: "Taking time for yourself can help create a healthier and more balanced routine."
},
{
  id: 18,
  category: "Travel",
  title: "A Journey Through Europe",
  description: "Explore beautiful cities, historic streets and unforgettable destinations.",
  image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=900",
  date: "October 15, 2026",
  author: "Admin",
  content: "Every European city offers unique architecture, culture and memorable experiences."
},
{
  id: 19,
  category: "Food",
  title: "The Perfect Breakfast Ideas",
  description: "Start your day with delicious breakfast ideas and fresh ingredients.",
  image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=900",
  date: "October 12, 2026",
  author: "Admin",
  content: "A delicious breakfast can make your morning more enjoyable."
},
{
  id: 20,
  category: "Technology",
  title: "How Social Media Connects Us",
  description: "Understand how social media changes communication around the world.",
  image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=900",
  date: "October 10, 2026",
  author: "Admin",
  content: "Social media allows people to share ideas, communicate and discover new communities."
},
{
  id: 21,
  category: "Lifestyle",
  title: "Finding Your Daily Motivation",
  description: "Small habits and positive thinking can help you reach your goals.",
  image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
  date: "October 08, 2026",
  author: "Admin",
  content: "Motivation grows through consistency, clear goals and small daily achievements."
},
{
  id: 22,
  category: "Travel",
  title: "Discover the Beauty of Beaches",
  description: "Explore peaceful beaches and enjoy relaxing coastal experiences.",
  image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900",
  date: "October 05, 2026",
  author: "Admin",
  content: "Beaches offer a peaceful escape where you can enjoy nature and beautiful sunsets."
},
{
  id: 23,
  category: "Food",
  title: "Delicious Italian Cuisine",
  description: "Explore popular Italian dishes and the flavours behind them.",
  image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900",
  date: "October 02, 2026",
  author: "Admin",
  content: "Italian cuisine is famous for its fresh ingredients and wonderful flavours."
},
{
  id: 24,
  category: "Technology",
  title: "Creative Ideas for Digital Design",
  description: "Explore modern design inspiration for beautiful digital experiences.",
  image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=900",
  date: "September 28, 2026",
  author: "Admin",
  content: "Digital design combines creativity, usability and visual storytelling."
}
];

function Blogs() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const blogsPerPage = 6;

  const categories = [
    "All",
    ...new Set(blogs.map((blog) => blog.category))
  ];

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || blog.category === category;

    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

  const startIndex = (currentPage - 1) * blogsPerPage;

  const currentBlogs = filteredBlogs.slice(
    startIndex,
    startIndex + blogsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, category]);

  return (
    <section className="min-h-screen bg-[#F8F7F2]">

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-[#193B32] py-24 px-6 text-center">

        <div className="absolute -top-20 -left-20 w-72 h-72 bg-[#C76B4A]/20 rounded-full blur-3xl"></div>

        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-green-400/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-3xl mx-auto">

          <span className="inline-block bg-white/10 text-[#F0B99E] px-5 py-2 rounded-full text-sm font-bold tracking-widest uppercase">
            ✦ Welcome to The Daily Edit
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-7 leading-tight">
            Stories That
            <span className="block text-[#C76B4A]">
              Inspire Your Everyday
            </span>
          </h1>

          <p className="text-gray-300 text-lg mt-6 leading-8">
            Explore lifestyle, travel, food and technology.
            Discover new ideas and find inspiration every day.
          </p>

          <button
            onClick={() =>
              document.getElementById("blog-list")?.scrollIntoView({
                behavior: "smooth"
              })
            }
            className="mt-8 bg-[#C76B4A] text-white px-9 py-4 rounded-full font-bold hover:bg-white hover:text-[#193B32] transition duration-300"
          >
            Explore Articles →
          </button>

        </div>
      </div>

      {/* Blog Section */}
      <div id="blog-list" className="max-w-7xl mx-auto px-6 py-20">

        {/* Heading */}
        <div className="text-center mb-12">

          <p className="text-[#C76B4A] font-bold uppercase tracking-widest">
            Our Journal
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold text-[#193B32] mt-3">
            Explore Our Blogs
          </h2>

          <p className="text-gray-500 mt-4">
            Discover stories, ideas and inspiration.
          </p>

        </div>

        {/* Search */}
        <div className="max-w-xl mx-auto mb-8">

          <input
            type="text"
            placeholder="🔍  Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-7 py-4 rounded-full bg-white border border-gray-200 shadow-sm outline-none focus:ring-2 focus:ring-[#193B32] transition"
          />

        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">

          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-7 py-3 rounded-full font-bold transition duration-300 ${
                category === item
                  ? "bg-[#193B32] text-white shadow-lg"
                  : "bg-[#E9EDE4] text-[#193B32] hover:bg-[#193B32] hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

        {/* Blog Count */}
        <div className="flex justify-between items-center mb-7">

          <h3 className="text-xl font-bold text-[#193B32]">
            Latest Articles
          </h3>

          <span className="text-sm text-gray-500">
            {filteredBlogs.length} Articles Found
          </span>

        </div>

        {/* Blog Cards */}
        {currentBlogs.length > 0 ? (

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {currentBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}

          </div>

        ) : (

          <div className="text-center py-20 bg-white rounded-3xl">
            <h3 className="text-2xl font-bold text-[#193B32]">
              No Articles Found
            </h3>

            <p className="text-gray-500 mt-3">
              Try searching with another keyword.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              className="mt-6 bg-[#193B32] text-white px-7 py-3 rounded-full"
            >
              Clear Filters
            </button>
          </div>

        )}

        {/* Pagination */}
        {totalPages > 1 && (

          <div className="mt-16 flex justify-center">

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />

          </div>

        )}

      </div>

    </section>
  );
}

export default Blogs;