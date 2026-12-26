import { Link } from "react-router-dom";

function DecisionTreeExperiments() {
  return (
    <section className="workspace-page">
      <header className="workspace-header">
        <span className="workspace-label">Experiments / Decision Tree</span>
        <h1>Decision Tree Experiments</h1>
        <p>
          Model evaluation, hyperparameter analysis,
          and experimental results.
        </p>
      </header>

      <div className="workspace-card">
        <h2>Coming Soon</h2>
        <p>Experimental results will be added here.</p>
      </div>

      <Link to="/experiments">← Back to Experiments</Link>
    </section>
  );
}

export default DecisionTreeExperiments;