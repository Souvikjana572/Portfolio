import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import TiltedCard from "../components/ui/TiltedCard";
import { CoconutCard, CoconutButton } from "../components/ui/CoconutUI";
import Astra from "../assets/Astra.png";
import { FaPaperPlane, FaCopy, FaCheck, FaEnvelope } from "react-icons/fa";
import { playUiSound } from "../utils/sound";

const SERVICE_ID = import.meta.env.VITE_SERVICE_ID || "service_souvik";
const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID || "template_xtbbifm";
const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY || "MxdypWlYRQaV1hlJj";

export default function Contact({ doomsdayMode = false }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);

  const emailAddress = "souvikj572@gmail.com";

  const handleCopyEmail = () => {
    playUiSound("click");
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validateForm = () => {
    const required = ["name", "email", "message"];
    const newErrors = {};
    required.forEach(
      (f) => !formData[f].trim() && (newErrors[f] = "This field is required")
    );
    setErrors(newErrors);
    return !Object.keys(newErrors).length;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    playUiSound("button");

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus("config_error");
      return;
    }

    setStatus("sending");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          reply_to: formData.email,
          message: formData.message,
        },
        PUBLIC_KEY
      );

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      playUiSound("toggle");
    } catch (err) {
      console.error("EmailJS Error:", err);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="w-full relative z-10 bg-transparent text-zinc-100 py-24 px-5 sm:px-8 border-t theme-divider"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          <TiltedCard maxTilt={10} scale={1.02} glareColor="rgba(255,255,255,0.1)" className="mb-6 rounded-2xl">
            <motion.img
              src={Astra}
              alt="Astra Astronaut Mascot"
              className="w-48 sm:w-64 rounded-2xl drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)] object-contain"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </TiltedCard>

          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-1.5">
            {doomsdayMode ? "Comms Link" : "Contact"}
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-white">
            {doomsdayMode ? "Open a channel" : "Get in touch"}
          </h2>

          <p className="mt-3 text-zinc-400 text-sm sm:text-base leading-relaxed">
            {doomsdayMode
              ? "Ready to collaborate on resilient systems, ambitious builds, or engineering roles before the next incursion."
              : "Open to collaborating on engineering projects, discussing distributed systems, or connecting directly."}
          </p>

          <div className="mt-6 p-3 rounded-xl theme-surface border flex items-center justify-between gap-3 w-full max-w-md">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-8 h-8 rounded-lg bg-zinc-950 border border-white/10 text-zinc-400 flex items-center justify-center shrink-0">
                <FaEnvelope className="text-xs" />
              </div>
              <span className="text-xs sm:text-sm font-mono text-zinc-200 truncate">
                {emailAddress}
              </span>
            </div>
            <button
              onClick={handleCopyEmail}
              className="px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-zinc-200 transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
              title="Copy to clipboard"
            >
              {copied ? (
                <>
                  <FaCheck className="text-emerald-400 text-xs" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <FaCopy className="text-xs" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <CoconutCard className="p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-white mb-1.5">
              Send a message
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mb-6">
              Drop a note below and I&apos;ll reply shortly.
            </p>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label className="mb-1.5 text-[11px] font-mono text-zinc-400">
                    NAME <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Alex Smith"
                    value={formData.name}
                    onChange={handleChange}
                    className={`px-3.5 py-2.5 rounded-xl bg-zinc-950/75 border ${
                      errors.name ? "border-rose-500" : "border-white/10 focus:border-white/30"
                    } text-zinc-100 placeholder-zinc-600 text-xs sm:text-sm focus:outline-none transition-colors`}
                  />
                  {errors.name && (
                    <p className="text-rose-400 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                <div className="flex flex-col">
                  <label className="mb-1.5 text-[11px] font-mono text-zinc-400">
                    EMAIL <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="email"
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={`px-3.5 py-2.5 rounded-xl bg-zinc-950/75 border ${
                      errors.email ? "border-rose-500" : "border-white/10 focus:border-white/30"
                    } text-zinc-100 placeholder-zinc-600 text-xs sm:text-sm focus:outline-none transition-colors`}
                  />
                  {errors.email && (
                    <p className="text-rose-400 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col">
                <label className="mb-1.5 text-[11px] font-mono text-zinc-400">
                  MESSAGE <span className="text-rose-400">*</span>
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Hi Souvik..."
                  value={formData.message}
                  onChange={handleChange}
                  className={`px-3.5 py-2.5 rounded-xl bg-zinc-950/75 border ${
                    errors.message ? "border-rose-500" : "border-white/10 focus:border-white/30"
                  } text-zinc-100 placeholder-zinc-600 text-xs sm:text-sm focus:outline-none transition-colors resize-none`}
                />
                {errors.message && (
                  <p className="text-rose-400 text-xs mt-1">{errors.message}</p>
                )}
              </div>

              {status && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3 rounded-xl text-xs font-medium ${
                    status === "success"
                      ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-300"
                      : status === "error" || status === "config_error"
                      ? "bg-rose-500/10 border border-rose-500/30 text-rose-300"
                      : "bg-zinc-800 border border-white/10 text-zinc-300"
                  }`}
                >
                  {status === "sending"
                    ? "Sending..."
                    : status === "success"
                    ? "Message sent. Thanks for reaching out."
                    : status === "config_error"
                    ? "Email service configuration pending."
                    : "Unable to send right now. Please email directly."}
                </motion.div>
              )}

              <CoconutButton
                disabled={status === "sending"}
                type="submit"
                variant="primary"
                className="mt-1 rounded-xl py-3"
                cursorText="Send"
              >
                <FaPaperPlane className="text-xs" />
                <span>
                  {status === "sending"
                    ? "Transmitting..."
                    : doomsdayMode
                    ? "Transmit Message"
                    : "Send Message"}
                </span>
              </CoconutButton>
            </form>
          </CoconutCard>
        </motion.div>
      </div>
    </section>
  );
}
