import { Link } from "react-router-dom";

function DecisionTree() {
  return (
    <section className="content">
      <p className="eyebrow">MACHINE LEARNING / SUPERVISED LEARNING</p>

      <h1>Decision Tree</h1>

      <p className="description">
        Explore Decision Tree models, their mathematical foundations,
        splitting criteria, implementations, and experiments.
      </p>

      <h2 className="section-title">Explore this project</h2>

      <div className="module-grid">
        <div className="module-card">
          <span>01 / THEORY</span>
          <h3>Mathematical Foundations</h3>
          <p>
            Learn about entropy, Gini impurity, information gain,
            and the mathematics behind decision tree splitting.
          </p>
          <Link to="/algorithms/decision-tree/foundations">
            Explore Foundations →
          </Link>
        </div>

        <div className="module-card">
          <span>02 / ALGORITHM</span>
          <h3>Decision Tree Algorithms</h3>
          <p>
            Study how decision trees select features and construct
            decision rules.
          </p>
        </div>

        <div className="module-card">
          <span>03 / EXPERIMENTS</span>
          <h3>Experiments</h3>
          <p>
            Explore model behavior through datasets and experiments.
          </p>
        </div>

        <div className="module-card">
          <span>04 / IMPLEMENTATION</span>
          <h3>Implementations</h3>
          <p>
            Build decision tree models and study their implementation.
          </p>
        </div>
      </div>
    </section>
  );
}

export default DecisionTree;
