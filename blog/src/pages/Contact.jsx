import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been submitted.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="bg-[#F8F7F2] min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[#C76B4A] font-bold uppercase tracking-widest">
            Get In Touch
          </p>
          <h1 className="text-5xl font-bold text-[#193B32] mt-3">
            Contact Us
          </h1>
          <p className="text-gray-600 mt-4">
            Have a question or suggestion? We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-[#193B32] text-white p-10 rounded-3xl">
            <h2 className="text-3xl font-bold mb-8">Let's Talk</h2>

            <div className="flex gap-4 items-center mb-7">
              <Mail className="text-[#D99A75]" />
              <p>hello@thedailyedit.com</p>
            </div>

            <div className="flex gap-4 items-center mb-7">
              <Phone className="text-[#D99A75]" />
              <p>+91 98765 43210</p>
            </div>

            <div className="flex gap-4 items-center">
              <MapPin className="text-[#D99A75]" />
              <p>Kerala, India</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-sm">
            <label className="block text-[#193B32] font-semibold mb-2">
              Your Name
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter your name"
              className="w-full p-4 mb-5 border rounded-xl outline-none focus:border-[#193B32]"
            />

            <label className="block text-[#193B32] font-semibold mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Enter your email"
              className="w-full p-4 mb-5 border rounded-xl outline-none focus:border-[#193B32]"
            />

            <label className="block text-[#193B32] font-semibold mb-2">
              Message
            </label>
            <textarea
              required
              rows="5"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Write your message..."
              className="w-full p-4 mb-5 border rounded-xl outline-none focus:border-[#193B32]"
            />

            <button className="w-full bg-[#193B32] text-white py-4 rounded-xl font-bold hover:bg-[#C76B4A] transition">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;