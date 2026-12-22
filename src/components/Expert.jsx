import CaseStudyCard from "../pages/CaseStudyCard";

export default function Expert() {
  return (
    <section style={styles.section}>
      <h2 style={styles.header}>Professional Experience</h2>
      <p style={styles.subheader}>
        Practical experience in software delivery and IT operations.
      </p>

      <div style={styles.grid}>
        <CaseStudyCard
          title="International Product & Data Platform"
          role="Senior DevOps / Cloud Engineer"
          context="Engineering and operational support for international product and data teams."
          responsibilities={[
            "Development and maintenance of CI/CD pipelines",
            "Docker-based application environments",
            "Azure application delivery and Linux automation",
            "Technical support for development and data teams"
          ]}
          stack={[
            "Azure DevOps",
            "Docker",
            "Azure App Service and Container Registry",
            "Linux"
          ]}
        />

      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "70px 10% 110px",
    background: "#020617",
    color: "white"
  },
  header: {
    fontSize: 42,
    marginBottom: 12
  },
  subheader: {
    color: "#9ca3af",
    maxWidth: 720,
    marginBottom: 60
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: 40
  }
};
