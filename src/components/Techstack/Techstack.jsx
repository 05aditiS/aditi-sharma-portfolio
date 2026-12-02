import React from "react";
import { motion } from "framer-motion";
import { Code, Database, Layout, Cpu, Terminal } from "lucide-react";
import styles from "./TechStack.module.css";

const skillCategories = [
  {
    title: "Programming",
    icon: <Code size={20} />,
    skills: ["Java", "Python", "C++", "C", "JavaScript", "SQL", "Bash"],
  },
  {
    title: "Backend & DB",
    icon: <Database size={20} />,
    skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "MySQL", "Flask", "PERN Stack"],
  },
  {
    title: "Frontend",
    icon: <Layout size={20} />,
    skills: ["React JS", "Tailwind CSS", "HTML", "CSS", "SCSS"],
  },
  {
    title: "AI / ML",
    icon: <Cpu size={20} />,
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "OpenCV", "OCR"],
  },
  {
    title: "Systems & Tools",
    icon: <Terminal size={20} />,
    skills: ["Linux", "Docker", "Git", "Kubernetes", "AWS"],
  },
];

export const TechStack = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className={styles.container} id="skills">
      <motion.h2
        className={styles.title}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Skills & Technologies
      </motion.h2>

      <motion.div
        className={styles.grid}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            className={styles.card}
            variants={cardVariants}
            whileHover={{ y: -5, borderColor: "var(--color-accent-violet)" }}
          >
            <div className={styles.categoryHeader}>
              <span className={styles.iconWrapper}>{category.icon}</span>
              <h3>{category.title}</h3>
            </div>
            <div className={styles.skillsList}>
              {category.skills.map((skill, id) => (
                <span key={id} className={styles.skillBadge}>
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
