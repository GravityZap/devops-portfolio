/* eslint-disable-next-line no-unused-vars */
import { motion } from "framer-motion";

const items = [
  { title: "CI/CD Engineering", desc: "Azure DevOps, GitHub Actions and reliable software delivery." },
  { title: "Containerization", desc: "Docker and repeatable application environments." },
  { title: "IT Automation", desc: "Linux automation, deployment and technical troubleshooting." }
];

export default function WhatIDo() {
  return (
    <section style={styles.section}>
      <h2 style={styles.header}>What I do</h2>

      <div style={styles.grid}>
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            viewport={{ once: true }}
            style={styles.card}
          >
            <h3>{item.title}</h3>
            <p style={styles.desc}>{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "120px 10%",
    background: "#020617"
  },
  header: {
    fontSize: 36,
    marginBottom: 40,
    textAlign: "center"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))",
    gap: 30
  },
  card: {
    background: "#0b0f19",
    padding: 28,
    borderRadius: 18,
    border: "1px solid #111827"
  },
  desc: {
    marginTop: 20,
    color: "#9ca3af",
    lineHeight: 1.6
  }
};
