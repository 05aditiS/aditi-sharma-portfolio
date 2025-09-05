import React from "react";

import styles from "./Hero.module.css";
import heroImage from "../../../assets/hero/heroImage.png"; // Adjust path as needed

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>Hi, I'm Aditi</h2>
        <p className={styles.description}>
          I'm a full-stack developer skilled in React,Node.js, Express, PostgreSQL,
          and UI/UX design with Figma.Experienced in building dynamic web apps with 
          secure authentication, animationsand responsive designs!
        </p>
        <a href="mailto:aaditisharmaworkk@gmail.com" className={styles.contactBtn}>
          Contact Me
        </a>
      </div>
       <img
        src={heroImage}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};