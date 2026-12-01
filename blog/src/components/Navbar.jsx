import { Link } from "react-router-dom";
import { Menu, X, Leaf } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-[#111811] border-b border-[#39FF14]/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        <Link to="/" className="flex items-center gap-2">
          <Leaf size={30} className="text-[#39FF14]" />
          <h1 className="text-2xl font-extrabold text-white">
            The<span className="text-[#39FF14]">Daily</span>Edit
          </h1>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="hover:text-[#39FF14]">Home</Link>
          <Link to="/blogs" className="hover:text-[#39FF14]">Blogs</Link>
          <Link to="/about" className="hover:text-[#39FF14]">About</Link>
          <Link to="/contact" className="hover:text-[#39FF14]">Contact</Link>

          <Link
            to="/blogs"
            className="bg-[#39FF14] text-black px-5 py-2 rounded-full font-bold hover:bg-[#B6FF9C]"
          >
            Explore Blogs
          </Link>
        </div>

        <button
          className="md:hidden text-[#39FF14]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#111811] px-6 pb-6 flex flex-col gap-5">
          <Link onClick={() => setMenuOpen(false)} to="/">Home</Link>
          <Link onClick={() => setMenuOpen(false)} to="/blogs">Blogs</Link>
          <Link onClick={() => setMenuOpen(false)} to="/about">About</Link>
          <Link onClick={() => setMenuOpen(false)} to="/contact">Contact</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;