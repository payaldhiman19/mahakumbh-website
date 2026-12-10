
"use client";
import { useState } from "react";
import type { ChangeEvent, ComponentType, FormEvent } from "react";
import { motion, type Variants } from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  CheckCircle,
} from "lucide-react";
import { toast } from "sonner";
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};


type contact={
  icon: ComponentType<{ size?: number; strokeWidth?: number }>;
  title: string;
  detail: string;
}
const contactDetails: contact[] = [
  {
    icon: MapPin,
    title: "Our Location",
    detail: "Nasik , India",
  },
  {
    icon: Mail,
    title: "Email Us",
    detail: "info@mahakumbh.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    detail: "+91 1800 000 0000",
  },
  {
    icon: Clock,
    title: "Availability",
    detail: "Monday – Saturday, 9 AM – 6 PM",
  },
];

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
const [loading, setLoading] = useState(false);
const [submitted, setSubmitted] = useState(false);
  const handleChange = (
  e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  try {
    setLoading(true);

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    toast.success("Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  } catch (error: unknown) {
    console.error("Error submitting form:", error);

    const message =
      error instanceof Error
        ? error.message
        : "An error occurred while sending the message.";

    toast.error(message);
  } finally {
    setLoading(false);
  }
};
  return (
    <main className="bg-[#faf7f0]">

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.p
              variants={itemVariants}
              className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#a16b48]"
            >
              Contact Information
            </motion.p>

            <motion.h2
              variants={itemVariants}
              className="font-serif text-4xl font-bold leading-tight text-[#65432f] md:text-5xl"
            >
              Let{"'"}s Start a
              <br />
              Conversation
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-md text-base leading-6 text-[#786b5b]"
            >
              Whether you{"'"}re planning your visit or looking for
              information about the sacred gathering, reach out to us.
              We{"'"}re happy to assist.
            </motion.p>

            <div className="mt-10 space-y-7">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    variants={itemVariants}
                    key={item.title}
                    className="flex items-center gap-5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eee3d2] text-[#956044]">
                      <Icon size={21} strokeWidth={1.6} />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-[#65432f]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#857563]">
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl border border-[#e9dfcf] bg-white/70 p-7 shadow-[0_10px_40px_rgba(101,67,47,0.06)] md:p-10"
          >
            <h2 className="font-serif text-3xl text-[#65432f]">
              Send Us a Message
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#857563]">
              Fill out the form below and we{"'"}ll get back to you.
            </p>

      {submitted ? (
  <div className="mt-8 flex min-h-[350px] flex-col items-center justify-center text-center">
    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#e8f2e8]">
      <CheckCircle size={34} className="text-green-700" />
    </div>

    <h3 className="font-serif text-2xl font-semibold text-[#65432f]">
      Thank You!
    </h3>

    <p className="mt-3 max-w-sm text-sm leading-7 text-[#857563]">
      Your message has been received successfully.
      Our team will get back to you soon.
    </p>

    <p className="mt-5 text-xs text-[#a16b48]">
      You can send another message shortly.
    </p>
  </div>
) : (
  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#65432f]">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-lg border border-[#e5d9c8] bg-[#faf7f0] px-4 py-3 text-sm text-[#51483e] outline-none transition focus:border-[#a16b48] focus:ring-2 focus:ring-[#a16b48]/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#65432f]">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-lg border border-[#e5d9c8] bg-[#faf7f0] px-4 py-3 text-sm text-[#51483e] outline-none transition focus:border-[#a16b48] focus:ring-2 focus:ring-[#a16b48]/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#65432f]">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  required
                  className="w-full rounded-lg border border-[#e5d9c8] bg-[#faf7f0] px-4 py-3 text-sm text-[#51483e] outline-none transition focus:border-[#a16b48] focus:ring-2 focus:ring-[#a16b48]/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#65432f]">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={5}
                  required
                  className="w-full resize-none rounded-lg border border-[#e5d9c8] bg-[#faf7f0] px-4 py-3 text-sm text-[#51483e] outline-none transition focus:border-[#a16b48] focus:ring-2 focus:ring-[#a16b48]/10"
                />
              </div>

              <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#8f4329] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#71351f] disabled:cursor-not-allowed disabled:opacity-60">            
               {loading ? "Sending..." : "Send Message"}
               <Send size={16} />
             </button>
            </form>
)}
          </motion.div>
        </div>
      </section>

    </main>
  );
}
