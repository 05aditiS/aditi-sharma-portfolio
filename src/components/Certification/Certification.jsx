import React from "react";
import styles from "./Certification.module.css";

const certifications = [
  {
    title: "Fullstack development bootcamp",
    org: "Udemy",
    year: "2025",
    link: "https://www.udemy.com/certificate/UC-88cada0a-3bb4-4fc9-a23f-f73dc1388560/",
  },
  {
    title: "React with AI",
    org: "Internshala",
    year: "2025",
    link: "https://trainings.internshala.com/s/v/3769015/82131fed",
  },
  
];

export const Certification = () => {
  return (
    <section className={styles.container} id="certifications">
      <h2 className={styles.title}>Certifications</h2>
      <div className={styles.timeline}>
        {certifications.map((cert, index) => (
          <div
            key={index}
            className={`${styles.card} ${
              index % 2 === 0 ? styles.left : styles.right
            }`}
          >
            <div className={styles.content}>
              <span className={styles.year}>{cert.year}</span>
              <h3>{cert.title}</h3>
              <p>{cert.org}</p>
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.viewBtn}
              >
                View Certificate
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
