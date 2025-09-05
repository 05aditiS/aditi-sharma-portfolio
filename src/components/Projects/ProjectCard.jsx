import React, { useRef, useState } from "react";
import styles from "./ProjectCard.module.css";
import project from "../../../assets/projects/project.png";

export const ProjectCard = ({
  project: { title, imageSrc, description, skills, demo, source },
}) => {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      className={styles.container}
      onMouseMove={handleMouseMove}
      ref={cardRef}
    >
      <div
        className={styles.cursorTrail}
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
      />
      <img
        src={project}
        alt={`Image of ${title}`}
        className={styles.image}
      />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <ul className={styles.skills}>
        {skills.map((skill, id) => (
          <li key={id} className={styles.skill}>
            {skill}
          </li>
        ))}
      </ul>
      <div className={styles.links}>
        <a href={demo} className={styles.link}>
          Demo
        </a>
        <a href={source} className={styles.link}>
          Source
        </a>
      </div>
    </div>
  );
};
