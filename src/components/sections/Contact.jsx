import { RevealOnScroll } from "../RevealScroll";
import { useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const TemplateId = "template_uufebfj";
  const ServiceId = "service_mhrz20y";
  const PuplicApi = "45hZrUMp5OcawNVjr";

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(ServiceId, TemplateId, e.target, PuplicApi)
      .then(() => {
        alert("Message Sent!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch(() => alert("Oops Something Went Wrong. Please try again"));
  };

  return (
    <section className="min-h-screen flex justify-center items-center relative">
      <RevealOnScroll>
        <div className="px-4 w-full min-w-[300px] md:w-[500px] sm:w-2/3 p-6">
          <h2 className="text-3xl text-center font-bold  bg-linear-to-r from-orange-600 to-amber-300 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <form className=" space-y-7" onSubmit={handleSubmit}>
            <div className="relative">
              <input
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                }}
                value={formData.name}
                required
                type="text"
                name="name"
                placeholder="Name..."
                className="rounded w-full focus:outline-none focus:border-orange-500 focus:bg-orange-500/5 bg-white/5 border border-white/1 mt-10 px-4 py-2 "
              />
            </div>
            <div className="relative">
              <input
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                }}
                value={formData.email}
                required
                type="text"
                name="email"
                placeholder="example@gmail.com"
                className="rounded w-full focus:outline-none focus:border-orange-500 focus:bg-orange-500/5 bg-white/5 border border-white/1 px-4 py-2 "
              />
            </div>
            <div>
              <textarea
                onChange={(e) => {
                  setFormData({ ...formData, message: e.target.value });
                }}
                value={formData.message}
                required
                type="text"
                name="message"
                placeholder="Your Message..."
                className="rounded w-full focus:outline-none focus:border-orange-500 focus:bg-orange-500/5 bg-white/5 border border-white/1  px-4 py-2 "
              />
            </div>
            <div dir="rtl">
              <button
                type="submit"
                className=" px-4 py-2 bg-orange-600 text-white rounded transtion hover:-translate-y-1 duration-200 cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </RevealOnScroll>
    </section>
  );
}
