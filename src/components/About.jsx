import { motion } from "framer-motion";
export default function About() {
  return (
    <section className="py-16 bg-gray-100 dark:bg-gray-800">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
        
        {/* Image */}
        <motion.img
          src="/assets/profile.jpg"
          alt="About Me"
          className="w-60 h-60 rounded-full object-cover shadow-lg mb-6 md:mb-0 md:mr-10"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        />
        
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-center md:text-left"
        >
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            I’m a passionate Full Stack Developer with expertise in 
            <span className="text-blue-500 font-semibold"> React, Tailwind CSS, TypeScript, and modern web technologies.</span>  
            I love building responsive, interactive, and visually stunning web apps.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
            My goal is to create scalable and high-performing solutions while 
            providing great user experiences.
          </p>
          <a
            href="/contact"
            className="btn btn-primary px-6 py-2 rounded-lg"
          >
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
}
