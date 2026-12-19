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

      {/* Introduction */}
      <section className="theory-section">
        <p className="eyebrow">01 / INTRODUCTION</p>
        <h2>What is a Decision Tree?</h2>

        <div className="intro-layout">
          <div className="intro-copy">
            <p>
              A Decision Tree is a <strong>supervised learning</strong>{" "}
              algorithm used for both classification and regression tasks.
              It has a hierarchical tree structure consisting of a root node,
              branches, internal nodes, and leaf nodes.
            </p>

            <p>
              It works like a flowchart that helps in making step-by-step
              decisions, where each part of the tree has a specific role.
            </p>

            <div className="tree-components">
              <div className="tree-component">
                <span className="component-number">01</span>
                <div>
                  <h3>Root Node</h3>
                  <p>
                    The starting point of the tree, representing the entire
                    dataset before any split is made.
                  </p>
                </div>
              </div>

              <div className="tree-component">
                <span className="component-number">02</span>
                <div>
                  <h3>Internal Nodes</h3>
                  <p>
                    Represent tests or decisions based on selected attributes
                    or features.
                  </p>
                </div>
              </div>

              <div className="tree-component">
                <span className="component-number">03</span>
                <div>
                  <h3>Branches</h3>
                  <p>
                    Represent the possible outcomes or values of an attribute
                    test and connect the nodes.
                  </p>
                </div>
              </div>

              <div className="tree-component">
                <span className="component-number">04</span>
                <div>
                  <h3>Leaf Nodes</h3>
                  <p>
                    Represent the final decisions or predictions produced
                    by the tree.
                  </p>
                </div>
              </div>
            </div>

            <p>
              Decision Trees are widely used because of their interpretability,
              flexibility, and relatively low preprocessing requirements.
            </p>
          </div>

          <figure className="intro-figure">
            <img
              src="/images/decision-tree-structure.png"
              alt="Decision Tree structure showing root, internal nodes, branches and leaf nodes"
            />
            <figcaption>
              Figure 1. Basic structure of a Decision Tree
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Project Modules */}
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
