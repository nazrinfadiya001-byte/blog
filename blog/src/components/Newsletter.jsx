import { useState } from "react";
import { Send } from "lucide-react";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setMessage("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <section className="px-6 py-20 bg-[#111811]">
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-4xl font-extrabold text-white">
          Stay Updated with
          <span className="text-[#39FF14]"> Daily Stories</span>
        </h2>

        <p className="text-gray-400 mt-4">
          Subscribe to receive our latest articles and updates.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mt-8 max-w-xl mx-auto">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="flex-1 px-5 py-4 rounded-full bg-[#182218] border border-[#39FF14]/30 text-white outline-none focus:border-[#39FF14]"
          />

          <button className="bg-[#39FF14] text-black px-7 py-4 rounded-full font-bold hover:bg-[#B6FF9C] flex items-center justify-center gap-2">
            Subscribe <Send size={18} />
          </button>
        </form>

        {message && (
          <p className="text-[#39FF14] mt-4">{message}</p>
        )}

      </div>
    </section>
  );
}

export default Newsletter;