import React from "react";
import styles from "./BackgroundMesh.module.css";

export const BackgroundMesh = () => {
  return (
    <div className={styles.meshContainer}>
      <div className={`${styles.blob} ${styles.blob1}`}></div>
      <div className={`${styles.blob} ${styles.blob2}`}></div>
      <div className={`${styles.blob} ${styles.blob3}`}></div>
      <div className={styles.gridOverlay}></div>
    </div>
  );
};
