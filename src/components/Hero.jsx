import { m, motion } from "framer-motion";
import profile from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section className="text-center py-16">
      <motion.img
        src={profile}
        alt="Profile"
        className="w-40 h-40 rounded-full mx-auto mb-4 border-4 border-blue-500"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      />
      <motion.h1
        className="text-4xl font-bold"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Hi, I'm Surafel Mengist
      </motion.h1>
      <motion.p
        className="text-lg text-gray-500 mt-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Full Stack Developer | React | Tailwind | TypeScript
      </motion.p>
      <motion.a
        href="/projects"
        className="btn btn-primary mt-6"
        whileHover={{ scale: 1.1 }}
      >
        View My Work
      </motion.a>
    </section>
  );
}
