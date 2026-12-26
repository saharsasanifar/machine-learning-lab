import { Link } from "react-router-dom";

function DecisionTreeImplementation() {
  return (
    <section className="workspace-page">
      <header className="workspace-header">
        <span className="workspace-label">Implementation / Decision Tree</span>
        <h1>Decision Tree Implementation</h1>
        <p>
          Python implementations of the Decision Tree algorithm,
          from scratch and using Scikit-learn.
        </p>
      </header>

      <div className="workspace-card">
        <h2>Coming Soon</h2>
        <p>Implementation content will be added here.</p>
      </div>

      <Link to="/implementation">← Back to Implementation</Link>
    </section>
  );
}

export default DecisionTreeImplementation;