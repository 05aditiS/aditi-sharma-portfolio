import React from "react";

import styles from "./Contact.module.css";
import github from "../../../assets/contact/github.png"
import linkedin from "../../../assets/contact/linkedin.png"
import mail from "../../../assets/contact/mail.png"
export const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.text}>
        <h2>Contact</h2>
        <p>Feel free to reach out!</p>
      </div>
      <ul className={styles.links}>
        <li className={styles.link}>
          <img src={mail} alt="Email icon" />
          <a href="mailto:aaditisharmaworkk@gmail.com">aaditisharmaworkk@gmail.com</a>
        </li>
        <li className={styles.link}>
          <img
            src={linkedin}
            alt="LinkedIn icon"
          />
          <a href="www.linkedin.com/in/aditi-sharma-532729293">linkedin.com/aditi-sharma</a>
        </li>
        <li className={styles.link}>
          <img src={github} alt="Github icon" />
          <a href="https://github.com/05aditiS">github.com/aditi-sharma</a>
        </li>
      </ul>
    </footer>
  );
};