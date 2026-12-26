import { Link } from "react-router-dom";

function Experiments() {
  return (
    <section className="workspace-page">
      <header className="workspace-header">
        <span className="workspace-label">ML LAB / Research</span>
        <h1>Experiments</h1>
        <p>
          Explore model training, evaluation, datasets,
          and comparative experiments.
        </p>
      </header>

      <div className="workspace-grid">
        <Link
          to="/experiments/decision-tree"
          className="workspace-card"
        >
          <h2>Decision Tree</h2>
          <p>Evaluate model performance and analyze tree depth.</p>
          <span>Explore experiments →</span>
        </Link>

        <Link
          to="/experiments/random-forest"
          className="workspace-card"
        >
          <h2>Random Forest</h2>
          <p>Analyze ensemble performance and hyperparameter effects.</p>
          <span>Explore experiments →</span>
        </Link>
      </div>
    </section>
  );
}

export default Experiments;