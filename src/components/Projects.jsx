import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    { id: 1, title: "Job Board App", image: "project1.png" },
    { id: 2, title: "Portfolio Website", image: "project2.png" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      {projects.map((proj) => (
        <motion.div
          key={proj.id}
          className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img src={proj.image} alt={proj.title} className="rounded-lg mb-4" />
          <h3 className="text-xl font-bold">{proj.title}</h3>
        </motion.div>
      ))}
    </div>
  );
}
