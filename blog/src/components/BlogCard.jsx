import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarDays } from "lucide-react";

function BlogCard({ blog }) {
  if (!blog) return null;

  return (
    <article className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">

      {/* Image */}
      <div className="relative h-64 overflow-hidden">

        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
        />

        <span className="absolute top-5 left-5 bg-white text-[#C76B4A] px-4 py-2 rounded-full text-xs font-extrabold uppercase shadow">
          {blog.category}
        </span>

      </div>

      {/* Content */}
      <div className="p-7">

        <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
          <CalendarDays size={16} />
          {blog.date}
        </div>

        <h3 className="text-2xl font-extrabold text-[#193B32] leading-snug group-hover:text-[#C76B4A] transition">
          {blog.title}
        </h3>

        <p className="text-gray-500 leading-7 mt-4 line-clamp-3">
          {blog.description}
        </p>

        <div className="border-t border-gray-100 mt-6 pt-5 flex justify-between items-center">

          <span className="text-sm font-semibold text-gray-500">
            By {blog.author}
          </span>

          <Link
            to={`/blog/${blog.id}`}
            className="flex items-center gap-2 text-[#C76B4A] font-bold hover:gap-4 transition-all"
          >
            Read More
            <ArrowUpRight size={19} />
          </Link>

        </div>

      </div>

    </article>
  );
}

export default BlogCard;