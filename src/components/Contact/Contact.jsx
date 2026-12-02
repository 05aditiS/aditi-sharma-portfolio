import React, { useState } from "react";
import { Mail, Linkedin, Github, FileText, Send } from "lucide-react";
import styles from "./Contact.module.css";

export const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.content}>
        <div className={styles.left}>
          <h2 className={styles.title}>Get In Touch</h2>
          <p className={styles.subtitle}>
            Have a project in mind, want to discuss AI research, or looking to collaborate? Drop me a message.
          </p>

          <ul className={styles.links}>
            <li className={styles.linkItem}>
              <a href="mailto:05aditisharma04@gmail.com" className={styles.link}>
                <span className={styles.iconWrapper}><Mail size={18} /></span>
                <span>05aditisharma04@gmail.com</span>
              </a>
            </li>
            <li className={styles.linkItem}>
              <a href="https://www.linkedin.com/in/aditi-sharma-532729293/" target="_blank" rel="noopener noreferrer" className={styles.link}>
                <span className={styles.iconWrapper}><Linkedin size={18} /></span>
                <span>linkedin.com/in/aditi-sharma</span>
              </a>
            </li>
            <li className={styles.linkItem}>
              <a href="https://github.com/05aditiS" target="_blank" rel="noopener noreferrer" className={styles.link}>
                <span className={styles.iconWrapper}><Github size={18} /></span>
                <span>github.com/05aditiS</span>
              </a>
            </li>
            <li className={styles.linkItem}>
              <a href="/Aditi_Sharma_Resume.pdf" download="Aditi_Sharma_Resume.pdf" className={styles.link}>
                <span className={styles.iconWrapper}><FileText size={18} /></span>
                <span>Download Resume</span>
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.right}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Tell me about your project or research..."
              />
            </div>
            <button type="submit" className={styles.submitBtn} disabled={submitted}>
              {submitted ? (
                <span>Sent Successfully!</span>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={14} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
      
      <div className={styles.footerBottom}>
        <p>© 2026 Aditi Sharma. Built with React and Framer Motion.</p>
      </div>
    </footer>
  );
};