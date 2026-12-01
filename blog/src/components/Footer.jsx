import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#111811] border-t border-[#39FF14]/20 px-6 pt-14 pb-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-2xl font-extrabold text-white">
            The<span className="text-[#39FF14]">Daily</span>Edit
          </h2>

          <p className="text-gray-400 mt-5 leading-7">
            Explore ideas, discover stories and get inspired every single day.
          </p>
        </div>

        <div>
          <h3 className="text-[#39FF14] font-bold text-lg mb-5">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-gray-400">
            <Link to="/" className="hover:text-[#39FF14]">Home</Link>
            <Link to="/blogs" className="hover:text-[#39FF14]">Blogs</Link>
            <Link to="/about" className="hover:text-[#39FF14]">About</Link>
            <Link to="/contact" className="hover:text-[#39FF14]">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="text-[#39FF14] font-bold text-lg mb-5">
            Follow Us
          </h3>

          <div className="flex gap-4">
            {["Instagram", "Facebook", "Twitter"].map((name) => (
              <span
                key={name}
                className="bg-[#182218] text-[#39FF14] px-4 py-3 rounded-xl border border-[#39FF14]/20"
              >
                {name}
              </span>
            ))}
          </div>
        </div>

      </div>

      <div className="border-t border-[#39FF14]/20 mt-12 pt-6 text-center text-gray-500 text-sm">
        © 2026 The Daily Edit. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;