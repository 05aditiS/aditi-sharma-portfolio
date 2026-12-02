import React from "react";
import { motion } from "framer-motion";
import { BookOpen, CheckCircle } from "lucide-react";
import styles from "./Research.module.css";

const researchPapers = [
  {
    title: "Explainable Multimodal Counterfeit Currency Detection using Computer Vision and OCR",
    type: "Research Project / Manuscript",
    summary: "Investigates a multimodal approach to counterfeit currency detection, fusing computer vision-based visual features with OCR-derived textual cues, supported by explainability methods for transparent classification decisions.",
    tags: ["Computer Vision", "OCR", "Image Processing", "Explainable AI", "OpenCV", "Python"],
    bullets: [
      "Image-processing pipeline design & dataset curation of currency notes",
      "Feature fusion strategies combining visual cues and OCR-derived textual details",
      "Experimental evaluation of performance across multiple model configurations",
      "Explainability methods integrated to support transparent, interpretable model decisions"
    ]
  },
  {
    title: "TrustFedAvg-v2: A Trust-Aware Federated Learning Framework for Parkinson's Disease Detection",
    type: "Research Project / Framework",
    summary: "Develops a trust-aware federated learning framework for privacy-preserving Parkinson's disease detection, combining trust-based client scoring with Median Absolute Deviation (MAD)-based outlier detection.",
    tags: ["Federated Learning", "Healthcare AI", "Security", "Byzantine Attacks", "Privacy-Preserving ML"],
    bullets: [
      "Combines client scoring with MAD outlier detection to secure aggregation against Byzantine updates",
      "Evaluated using 3 multimodal classifiers across 3 healthcare datasets",
      "Tested against 7 aggregation methods (FedAvg, FedProx, Krum, FLTrust, MAD-only, Trust-only, TrustFedAvg-v2)",
      "Validated under 4 Byzantine attack scenarios with 10-seed statistical validation"
    ]
  }
];

export const Research = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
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
    <section className={styles.container} id="research">
      <motion.h2 
        className={styles.title}
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Academic & Applied Research
      </motion.h2>

      <motion.div
        className={styles.grid}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {researchPapers.map((paper, index) => (
          <motion.div
            key={index}
            className={styles.card}
            variants={itemVariants}
            whileHover={{ y: -5 }}
          >
            <div className={styles.header}>
              <span className={styles.badge}>
                <BookOpen size={12} />
                <span>{paper.type}</span>
              </span>
              <h3>{paper.title}</h3>
            </div>
            <div className={styles.body}>
              <p className={styles.summary}>{paper.summary}</p>
              
              <h4 className={styles.sectionTitle}>Key Contributions:</h4>
              <ul className={styles.contributions}>
                {paper.bullets.map((bullet, id) => (
                  <li key={id} className={styles.bulletItem}>
                    <CheckCircle size={14} className={styles.bulletIcon} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.tags}>
                {paper.tags.map((tag, id) => (
                  <span key={id} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
