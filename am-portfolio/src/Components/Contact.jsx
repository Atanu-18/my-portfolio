import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { send } from "@emailjs/browser";

export default function Contact() {
  const form = useRef();
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    send(
      "your_service_id",      // <-- replace with real ID
      "your_template_id",     // <-- replace with real ID
      {
        from_name: form.current.name.value,
        from_email: form.current.email.value,
        message: form.current.message.value,
      },
      "your_public_key"       // <-- replace with your EmailJS public key
    )
      .then((result) => {
        setDone(true);
        setError(false);
        form.current.reset();
      })
      .catch((err) => {
        console.error(err);
        setError(true);
      });
  };

  return (
    <motion.div
      id="contact"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-emerald-900 to-gray-800 px-4 sm:px-6 py-16"
    >
      <div className="w-full max-w-2xl bg-white dark:bg-gray-900 shadow-2xl rounded-2xl p-8 sm:p-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-emerald-600 dark:text-emerald-400 mb-8">
          Contact Me
        </h2>

        <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-5">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="p-3 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="p-3 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            required
            className="p-3 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-md transition-all duration-300"
          >
            Send Message
          </motion.button>

          {done && (
            <p className="text-green-500 text-center font-medium">
              ✅ Message sent successfully!
            </p>
          )}
          {error && (
            <p className="text-red-500 text-center font-medium">
              ❌ Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </motion.div>
  );
}
