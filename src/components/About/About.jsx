import React from "react";
import { motion } from "framer-motion";
import styles from "./About.module.css";
import cursorIcon from "../../../assets/about/cursorIcon.png";
import serverIcon from "../../../assets/about/serverIcon.png";

export const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className={styles.container} id="about">
      <motion.h2 
        className={styles.title}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        About Me
      </motion.h2>

      <motion.div
        className={styles.content}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Left Column: Academic Spotlight */}
        <motion.div className={styles.academicCard} variants={itemVariants}>
          <div className={styles.academicHeader}>
            <span className={styles.badge}>Education</span>
            <h3>Vellore Institute of Technology</h3>
            <p className={styles.location}>Andhra Pradesh, India</p>
          </div>
          <div className={styles.academicBody}>
            <div className={styles.degreeRow}>
              <span className={styles.degree}>B.Tech in Computer Science & Engineering</span>
              <span className={styles.period}>2023 - Present</span>
            </div>
            <div className={styles.statsRow}>
              <div className={styles.statBox}>
                <span className={styles.statVal}>8.58</span>
                <span className={styles.statLabel}>CGPA</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statVal}>Final Year</span>
                <span className={styles.statLabel}>Status</span>
              </div>
            </div>
            <p className={styles.aboutGoal}>
              I enjoy building scalable systems and conducting applied AI research. My academic focus combines deep theoretical foundations with hands-on systems implementation.
            </p>
          </div>
        </motion.div>

        {/* Right Column: Focus Areas */}
        <div className={styles.aboutItems}>
          <motion.div className={styles.aboutItem} variants={itemVariants} whileHover={{ y: -5 }}>
            <div className={styles.iconContainer}>
              <img src={cursorIcon} alt="Cursor icon" className={styles.icon} />
            </div>
            <div className={styles.aboutItemText}>
              <h3>Software Engineering</h3>
              <p>
                Building reliable, high-performance backends, secure APIs, and responsive user interfaces with clean architectures.
              </p>
            </div>
          </motion.div>

          <motion.div className={styles.aboutItem} variants={itemVariants} whileHover={{ y: -5 }}>
            <div className={styles.iconContainer}>
              <img src={serverIcon} alt="Server icon" className={styles.icon} />
            </div>
            <div className={styles.aboutItemText}>
              <h3>AI & Machine Learning</h3>
              <p>
                Developing generative models, computer vision pipelines, and privacy-preserving federated learning systems.
              </p>
            </div>
          </motion.div>

          <motion.div className={styles.aboutItem} variants={itemVariants} whileHover={{ y: -5 }}>
            <div className={styles.iconContainer}>
              <img src={cursorIcon} alt="Systems icon" className={styles.icon} />
            </div>
            <div className={styles.aboutItemText}>
              <h3>Systems Programming & Research</h3>
              <p>
                Conducting academic research in Explainable AI and engineering custom boot environments from source in C and Linux.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};