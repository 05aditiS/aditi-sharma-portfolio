import React from "react";
import { motion } from "framer-motion";
import { Trophy, Users, Award } from "lucide-react";
import styles from "./Achievements.module.css";

const achievementsList = [
  {
    title: "11th Position, National Hackathon",
    org: "BITS Goa (2025)",
    icon: <Trophy size={22} />,
    description: "Led the team as a full-stack developer in a highly competitive national hackathon, designing and deploying robust interfaces and schemas.",
  },
  {
    title: "Sponsorship Outreach & Leadership",
    org: "VTopia Fest, VIT-AP (2024)",
    icon: <Users size={22} />,
    description: "Handled outreach and partnership collaborations, successfully negotiating event sponsorships with key corporate sponsors.",
  },
  {
    title: "Advanced Research Milestones",
    org: "DTU & Healthcare AI (2026)",
    icon: <Award size={22} />,
    description: "Published research contributions in Explainable AI (currency verification) and designed the TrustFedAvg-v2 federated learning aggregation framework.",
  }
];

export const Achievements = () => {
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
    <section className={styles.container} id="achievements">
      <motion.h2 
        className={styles.title}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Achievements & Leadership
      </motion.h2>

      <motion.div 
        className={styles.grid}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {achievementsList.map((item, index) => (
          <motion.div 
            key={index} 
            className={styles.card}
            variants={cardVariants}
            whileHover={{ y: -5, borderColor: "var(--color-accent-violet)" }}
          >
            <div className={styles.iconWrapper}>
              {item.icon}
            </div>
            <div className={styles.content}>
              <h3>{item.title}</h3>
              <p className={styles.org}>{item.org}</p>
              <p className={styles.description}>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
