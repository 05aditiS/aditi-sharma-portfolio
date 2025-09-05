import React from "react";
import styles from "./TechStack.module.css";

// Replace with your actual image imports
import html from "../../../assets/skills/html.png";
import css from "../../../assets/skills/css.png";
import express from "../../../assets/skills/express.png";
import figma from "../../../assets/skills/figma.png";
import java from "../../../assets/skills/java.png";
import js from "../../../assets/skills/js.png";
import node from "../../../assets/skills/node.png";
import postgre from "../../../assets/skills/postgre.png";
import react from "../../../assets/skills/react.png";
import github from "../../../assets/skills/github.png";
import Tailwind_CSS from "../../../assets/skills/Tailwind_CSS.png";

const techStack = [
  { name: "HTML", icon: html },
  { name: "CSS", icon: css },
  { name: "JavaScript", icon: js },
  { name: "React", icon: react },
  { name: "Node.js", icon: node },
  { name: "Git", icon: github },
  { name: "Figma", icon: figma },
  { name: "Express.js", icon: express },
  { name: "PostgreSQL", icon: postgre },
  { name: "Tailwind CSS", icon: Tailwind_CSS },
  { name: "Java", icon : java },
];

export const TechStack = () => {
  return (
    <section className={styles.container} id="techstack">
      <h2 className={styles.title}>Tech Stack</h2>
      <div className={styles.grid}>
        {techStack.map((tech, index) => (
          <div className={styles.card} key={index}>
            <img src={tech.icon} alt={tech.name} className={styles.icon} />
            <span>{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
