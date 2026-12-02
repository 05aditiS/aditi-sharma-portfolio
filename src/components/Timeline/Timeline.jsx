import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Award, Zap } from "lucide-react";
import styles from "./Timeline.module.css";

const timelineItems = [
  {
    year: "2026",
    title: "DTU Research & Publications",
    subtitle: "Research Intern / Researcher",
    icon: <Briefcase size={16} />,
    description: "Conducting academic AI research at Delhi Technological University. Engineered counterfeit detection systems using computer vision/OCR and developed the TrustFedAvg-v2 privacy-preserving federated learning aggregation framework.",
  },
  {
    year: "2025",
    title: "Microsoft Internship & National Hackathon",
    subtitle: "Generative AI Intern / Hackathon Lead",
    icon: <Award size={16} />,
    description: "Trained molecular drug discovery model using a 21k compound dataset during Microsoft AICTE Internship. Secured 11th position at the National Hackathon, BITS Goa, leading the development team.",
  },
  {
    year: "2024",
    title: "VTopia Fest & GeeksforGeeks Organize",
    subtitle: "Sponsorship Outreach & GFG Campus Member",
    icon: <Zap size={16} />,
    description: "Handled outreach and partnership collaborations for event sponsorship at VIT-AP VTopia Fest. Assisted in organizing campus coding contests and programming culture via GeeksforGeeks Campus Body.",
  }
];

export const Timeline = () => {
  return (
    <section className={styles.container} id="timeline">
      <motion.h2 
        className={styles.title}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Milestones & Experience
      </motion.h2>

      <div className={styles.timelineWrapper}>
        <div className={styles.line} />
        
        {timelineItems.map((item, index) => (
          <div key={index} className={styles.timelineItem}>
            <div className={styles.timelineIconWrapper}>
              <motion.div 
                className={styles.iconCircle}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              >
                {item.icon}
              </motion.div>
            </div>
            
            <motion.div 
              className={styles.contentCard}
              initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{ y: -5 }}
            >
              <span className={styles.year}>{item.year}</span>
              <h3>{item.title}</h3>
              <p className={styles.subtitle}>{item.subtitle}</p>
              <p className={styles.description}>{item.description}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
};
