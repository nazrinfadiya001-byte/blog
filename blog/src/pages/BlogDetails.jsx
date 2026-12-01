import { useParams, Link } from "react-router-dom";
import { blogs } from "./Blogs";
import { ArrowLeft } from "lucide-react";

function BlogDetails() {
  const { id } = useParams();
  const blog = blogs.find((item) => item.id === Number(id));

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#F8F7F2] flex flex-col justify-center items-center">
        <h2 className="text-3xl font-bold text-[#193B32]">
          Blog Not Found
        </h2>
        <Link to="/blogs" className="mt-5 text-[#C76B4A]">
          Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <section className="bg-[#F8F7F2] min-h-screen py-16 px-6">
      <article className="max-w-4xl mx-auto">
        <Link
          to="/blogs"
          className="flex items-center gap-2 text-[#C76B4A] font-semibold mb-8"
        >
          <ArrowLeft size={20} /> Back to Blogs
        </Link>

        <span className="text-[#C76B4A] font-bold uppercase tracking-widest">
          {blog.category}
        </span>

        <h1 className="text-4xl md:text-6xl font-bold text-[#193B32] mt-4 mb-6">
          {blog.title}
        </h1>

        <p className="text-gray-500 mb-8">
          By {blog.author} · {blog.date}
        </p>

        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-[450px] object-cover rounded-3xl"
        />

        <p className="text-xl text-gray-600 leading-9 mt-10">
          {blog.description}
        </p>

        <p className="text-lg text-gray-700 leading-9 mt-6">
          {blog.content}
        </p>
      </article>
    </section>
  );
}

export default BlogDetails;