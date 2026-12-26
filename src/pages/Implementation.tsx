import { Link } from "react-router-dom";

function Implementation() {
  return (
    <section className="workspace-page">
      <header className="workspace-header">
        <span className="workspace-label">ML LAB / Practical</span>
        <h1>Implementation</h1>
        <p>
          Explore algorithm implementations, source code,
          and practical programming examples.
        </p>
      </header>

      <div className="workspace-grid">
        <Link
          to="/implementation/decision-tree"
          className="workspace-card"
        >
          <h2>Decision Tree</h2>
          <p>Implement decision trees from scratch and with Scikit-learn.</p>
          <span>Explore implementation →</span>
        </Link>

        <Link
          to="/implementation/random-forest"
          className="workspace-card"
        >
          <h2>Random Forest</h2>
          <p>Explore ensemble learning and random forest implementation.</p>
          <span>Explore implementation →</span>
        </Link>
      </div>
    </section>
  );
}

export default Implementation;