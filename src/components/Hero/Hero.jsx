import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./Hero.module.css";
import heroImage from "../../../assets/hero/heroImage.png";

const roles = ["Software Engineer", "AI Researcher", "Full Stack Developer"];

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const activeRole = roles[roleIndex];
    let timer;

    if (!isDeleting && displayText === activeRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const nextChar = isDeleting
        ? activeRole.substring(0, displayText.length - 1)
        : activeRole.substring(0, displayText.length + 1);

      timer = setTimeout(() => {
        setDisplayText(nextChar);
        setTypingSpeed(isDeleting ? 40 : 80);
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed]);

  return (
    <section className={styles.container} id="hero">
      <div className={styles.content}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className={styles.name}>Aditi Sharma</h1>
        </motion.div>

        <motion.div
          className={styles.roleContainer}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <span className={styles.roleText}>{displayText}</span>
          <span className={styles.cursor}>|</span>
        </motion.div>

        <motion.p
          className={styles.description}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Building intelligent systems through Software Engineering, Artificial Intelligence, Machine Learning and Research.
        </motion.p>

        <motion.div
          className={styles.actions}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <a
            href="/Aditi_Sharma_Resume.pdf"
            download="Aditi_Sharma_Resume.pdf"
            className={`${styles.btn} ${styles.btnPrimary}`}
          >
            Download Resume
          </a>
          <a href="#projects" className={`${styles.btn} ${styles.btnSecondary}`}>
            View Projects
          </a>
          <a href="#contact" className={`${styles.btn} ${styles.btnOutline}`}>
            Contact Me
          </a>
        </motion.div>
      </div>

      <motion.div
        className={styles.imageContainer}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
      >
        <div className={styles.glowRing} />
        <div className={styles.imageWrapper}>
          <img src={heroImage} alt="Aditi Sharma" className={styles.heroImg} />
        </div>
      </motion.div>

      <div className={styles.scrollIndicator}>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className={styles.scrollDot}
        />
      </div>
    </section>
  );
};