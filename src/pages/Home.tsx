import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="content">
      <p className="eyebrow">MACHINE LEARNING / RESEARCH</p>

      <h1>Explore Machine Learning</h1>

      <p className="description">
        Understand the mathematics. Implement the algorithms.
        Run experiments. Analyze results.
      </p>

      <div className="featured">
        <div>
          <span className="tag">CURRENT RESEARCH PROJECT</span>

          <h2>Decision Tree Lab</h2>

          <p>
            From mathematical foundations to ensemble learning.
          </p>

          <Link
            to="/algorithms/decision-tree"
            className="primary-button"
            style={{ display: "inline-block", textDecoration: "none" }}
          >
            Explore Project →
          </Link>
        </div>

        <div className="tree-symbol">⑂</div>
      </div>
    </section>
  );
}

export default Home;
