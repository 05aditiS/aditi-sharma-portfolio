import React from "react";
import { Award, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./Certification.module.css";

const certifications = [
  {
    title: "Oracle Certified Professional – OCI Generative AI",
    org: "Oracle",
    year: "2025",
    link: "https://drive.google.com/file/d/1cNpnDMjwfl-q2NeBzhLFLqga7w0XBuau/view?usp=sharing",
  },
  {
    title: "Hedera Hashgraph Developer Certification",
    org: "Hedera Hashgraph",
    year: "2026",
    link: "https://github.com/05aditiS",
  },
  {
    title: "React with AI Training",
    org: "Internshala",
    year: "2025",
    link: "https://trainings.internshala.com/s/v/3769015/82131fed",
  },
  {
    title: "Full-Stack Web Development Bootcamp",
    org: "Udemy",
    year: "2024 - 2025",
    link: "https://www.udemy.com/certificate/UC-88cada0a-3bb4-4fc9-a23f-f73dc1388560/",
  }
];

export const Certification = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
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
    <section className={styles.container} id="certifications">
      <motion.h2 
        className={styles.title}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Certifications
      </motion.h2>

      <motion.div 
        className={styles.grid}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {certifications.map((cert, index) => (
          <motion.div 
            key={index} 
            className={styles.card}
            variants={cardVariants}
            whileHover={{ y: -5, borderColor: "var(--color-accent-violet)" }}
          >
            <div className={styles.iconWrapper}>
              <Award size={24} />
            </div>
            <div className={styles.content}>
              <span className={styles.year}>{cert.year}</span>
              <h3>{cert.title}</h3>
              <p className={styles.org}>{cert.org}</p>
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.viewBtn}
                >
                  <span>Verify Credential</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
