import { useScrollView } from "../libs/hooks";
import { Title } from "../components/main";
import {
  FaPaperPlane,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
} from "react-icons/fa6";
import { motion } from "framer-motion";
import { ChangeEvent, FormEvent, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { sendCustomEmail } from "../libs/send-custom-email";

const ContactMe = () => {
  const { ref } = useScrollView("Contact", 0.3);

  const msgSent = () =>
    toast.success("Message sent, will get back to you soon", {
      position: "top-center",
      closeOnClick: true,
    });

  const msgEmpty = () =>
    toast.error("One or more fields is empty", {
      position: "top-center",
      closeOnClick: true,
    });

  const userDetails = {
    name: "",
    email: "",
    message: "",
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (details.name === "" || details.email === "" || details.message === "") {
      msgEmpty();
      return;
    }
    sendCustomEmail(details);
    setDetails(userDetails);
    msgSent();
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setDetails((prevDetails) => ({ ...prevDetails, [name]: value }));
  };

  const [details, setDetails] = useState(userDetails);

  return (
    <div
      ref={ref}
      className="w-[90%] scroll-mt-28 sm:w-3/4 lg:w-1/2"
      id="contact"
    >
      <ToastContainer />
      <Title title="Contact Me" />

      {/* Quick Links */}
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        <a
          href="mailto:jabrahamjohns@gmail.com"
          className="flex items-center gap-2 text-sm bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-all hover:scale-105 dark:text-white/80"
        >
          <FaEnvelope className="text-cyan-600 dark:text-cyan-400" />
          jabrahamjohns@gmail.com
        </a>
        <a
          href="https://www.linkedin.com/in/Jabrahamjohns"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-all hover:scale-105 dark:text-white/80"
        >
          <FaLinkedin className="text-blue-600" />
          LinkedIn
        </a>
        <a
          href="https://www.github.com/Jabrahamjohn"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm bg-white dark:bg-white/5 border border-black/[0.08] dark:border-white/10 rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-all hover:scale-105 dark:text-white/80"
        >
          <FaGithub />
          GitHub
        </a>
      </div>

      <p className="text-center mt-5 text-gray-500 dark:text-white/50 dark:font-[200]">
        or send me a message:
      </p>

      <motion.form
        initial={{ opacity: 0.2 }}
        whileInView={{ opacity: 1 }}
        transition={{
          delay: 0.5,
        }}
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col mx-auto w-[min(100%,38rem)]"
      >
        <label
          htmlFor="name"
          className="border-2 border-gray-300 dark:border-gray-600 rounded-lg relative h-14 px-6 pt-3 mb-8 bg-white/50 dark:bg-white/5 focus-within:border-cyan-500 dark:focus-within:border-cyan-600 transition-colors"
        >
          <p className="absolute -top-3 left-5 text-sm px-2 bg-gray-100 dark:bg-gray-900 rounded text-gray-500 dark:text-gray-400">
            Name
          </p>
          <input
            type="text"
            name="name"
            id="name"
            value={details.name}
            onChange={handleChange}
            required
            className="w-full h-full bg-transparent text-lg dark:text-white/80 dark:font-[200] focus:outline-none"
          />
        </label>

        <label
          htmlFor="email"
          className="border-2 border-gray-300 dark:border-gray-600 rounded-lg relative h-14 px-6 pt-3 mb-8 bg-white/50 dark:bg-white/5 focus-within:border-cyan-500 dark:focus-within:border-cyan-600 transition-colors"
        >
          <p className="absolute -top-3 left-5 text-sm px-2 bg-gray-100 dark:bg-gray-900 rounded text-gray-500 dark:text-gray-400">
            Email
          </p>
          <input
            type="email"
            name="email"
            id="email"
            value={details.email}
            onChange={handleChange}
            required
            className="w-full h-full bg-transparent text-lg dark:text-white/80 dark:font-[200] focus:outline-none"
          />
        </label>

        <label
          htmlFor="message"
          className="border-2 border-gray-300 dark:border-gray-600 rounded-lg relative h-fit px-6 pt-5 bg-white/50 dark:bg-white/5 focus-within:border-cyan-500 dark:focus-within:border-cyan-600 transition-colors"
        >
          <p className="absolute -top-3 left-5 text-sm px-2 bg-gray-100 dark:bg-gray-900 rounded text-gray-500 dark:text-gray-400">
            Message
          </p>
          <textarea
            name="message"
            id="message"
            value={details.message}
            onChange={handleChange}
            required
            rows={6}
            className="resize-none w-full h-full bg-transparent text-lg dark:text-white/80 dark:font-[200] focus:outline-none"
          />
        </label>

        <button
          type="submit"
          className="group flex items-center gap-3 mt-8 text-lg bg-cyan-700 w-fit px-6 py-2 rounded-full text-white transition-all hover:bg-cyan-800 hover:scale-105 active:scale-100 dark:bg-cyan-600 dark:hover:bg-cyan-700"
        >
          Send message{" "}
          <FaPaperPlane className="text-sm text-white/60 group-hover:-translate-y-1 transition-all" />
        </button>
      </motion.form>
    </div>
  );
};
export default ContactMe;
