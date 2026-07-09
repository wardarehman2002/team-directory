import "./Section.css";

// Groups cards together under a named heading. Uses children prop.
function Section({ title, children }) {
  return (
    <section className="section">
      <h2 className="section-title">{title}</h2>
      <div className="content">{children}</div>
    </section>
  );
}

export default Section;
