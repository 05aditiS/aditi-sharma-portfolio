import React, { useRef, useState } from "react";
import { Github, ExternalLink, CheckCircle } from "lucide-react";
import styles from "./ProjectCard.module.css";

export const ProjectCard = ({
  project: { title, description, skills, features, demo, source },
}) => {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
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
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      ref={cardRef}
    >
      <div
        className={styles.cursorTrail}
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          opacity: hovered ? 1 : 0,
        }}
      />
      
      {/* High-tech header tab */}
      <div className={styles.visualHeader}>
        <div className={styles.innerHeader}>
          <span className={styles.dotIndicator} />
          <span className={styles.categoryBadge}>{skills[0] || "Code"} Project</span>
        </div>
      </div>

      <div className={styles.cardContent}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        
        {/* Core Features */}
        {features && features.length > 0 && (
          <ul className={styles.features}>
            {features.map((feat, id) => (
              <li key={id} className={styles.featureItem}>
                <CheckCircle size={13} className={styles.checkIcon} />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.skills}>
          {skills.map((skill, id) => (
            <span key={id} className={styles.skill}>
              {skill}
            </span>
          ))}
        </div>

        <div className={styles.links}>
          {demo && (
            <a href={demo} target="_blank" rel="noopener noreferrer" className={`${styles.link} ${styles.linkPrimary}`}>
              <ExternalLink size={15} />
              <span>Live Demo</span>
            </a>
          )}
          <a href={source} target="_blank" rel="noopener noreferrer" className={styles.link}>
            <Github size={15} />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
};
