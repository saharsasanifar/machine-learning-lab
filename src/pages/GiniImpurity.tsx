
import { useState } from "react";

function GiniImpurity() {
  const [classA, setClassA] = useState(8);
  const [classB, setClassB] = useState(2);

  const total = classA + classB;

  const probabilityA = total > 0 ? classA / total : 0;
  const probabilityB = total > 0 ? classB / total : 0;

  const gini =
    total > 0
      ? 1 - probabilityA ** 2 - probabilityB ** 2
      : 0;

  const percentageA = total > 0 ? probabilityA * 100 : 0;
  const percentageB = total > 0 ? probabilityB * 100 : 0;

  const parentGini = 0.5;
  const leftGini = 1 - 0.8 ** 2 - 0.2 ** 2;
  const rightGini = 1 - 0.2 ** 2 - 0.8 ** 2;

  const weightedGini =
    (10 / 20) * leftGini + (10 / 20) * rightGini;

  const giniReduction = parentGini - weightedGini;

  const format = (value: number) => value.toFixed(3);

  return (
    <section className="content gini-page">
      <p className="eyebrow">MACHINE LEARNING / DECISION TREE / IMPURITY</p>

      <h1>Gini Impurity</h1>

      <p className="description">
        Understand how Decision Trees measure node impurity and use
        Gini Impurity to find effective splits during training.
      </p>

      {/* INTRODUCTION */}
      <section className="gini-section">
        <span className="gini-section-number">01 / INTRODUCTION</span>
        <h2>What Is Gini Impurity?</h2>

        <p>
          Gini Impurity measures how mixed the classes are within a
          decision tree node. It estimates the probability of incorrectly
          classifying a randomly selected sample if its label were
          assigned according to the class distribution of that node.
        </p>

        <p>
          In simpler terms, it tells us how pure or impure a node is.
          A node containing samples from only one class is completely
          pure, while a node containing a mixture of different classes
          has a higher impurity.
        </p>

        <div className="gini-note">
          <strong>Key idea</strong>
          <p>
            Lower Gini Impurity means a purer node. Decision Trees
            generally prefer splits that produce children with lower
            weighted impurity.
          </p>
        </div>
      </section>

      {/* FORMULA */}
      <section className="gini-section">
        <span className="gini-section-number">02 / MATHEMATICAL FOUNDATION</span>
        <h2>The Gini Impurity Formula</h2>

        <div className="gini-formula">
          <span>GINI IMPURITY</span>
          <div className="gini-equation">
            Gini(D) = 1 − ∑ pᵢ²
          </div>
          <p>
            The summation is calculated over all classes in the node.
          </p>
        </div>

        <h3>Understanding the variables</h3>

        <ul className="gini-list">
          <li>
            <strong>D:</strong> The dataset or collection of samples
            inside the current node.
          </li>
          <li>
            <strong>pᵢ:</strong> The proportion of samples belonging
            to class i.
          </li>
          <li>
            <strong>∑ pᵢ²:</strong> The sum of squared class
            probabilities.
          </li>
        </ul>

        <p>
          We square each class probability, add the results, and
          subtract their sum from 1. This gives us a measure of
          class impurity.
        </p>
      </section>

      {/* INTERPRETATION */}
      <section className="gini-section">
        <span className="gini-section-number">03 / INTERPRETATION</span>
        <h2>How Should We Interpret Gini Values?</h2>

        <div className="gini-value-grid">
          <article className="gini-value-card">
            <span>GINI = 0</span>
            <h3>Pure Node</h3>
            <p>
              All samples belong to the same class. There is no
              class mixture.
            </p>
          </article>

          <article className="gini-value-card">
            <span>GINI = 0.5</span>
            <h3>Maximum Impurity</h3>
            <p>
              In a binary classification problem, both classes
              have equal proportions.
            </p>
          </article>
        </div>

        <p>
          For binary classification, the Gini value ranges from 0 to
          0.5. For problems with more classes, the maximum value
          depends on the number of classes.
        </p>
      </section>

      {/* NUMERICAL EXAMPLE */}
      <section className="gini-section">
        <span className="gini-section-number">04 / NUMERICAL EXAMPLE</span>
        <h2>A Step-by-Step Example</h2>

        <p>
          Imagine a node containing 10 samples: 8 belong to Class A
          and 2 belong to Class B.
        </p>

        <div className="gini-example">
          <div className="gini-example-distribution">
            <div className="gini-class-row">
              <span>Class A</span>
              <strong>8 samples (80%)</strong>
            </div>
            <div className="gini-bar">
              <div className="gini-bar-a" style={{ width: "80%" }} />
            </div>

            <div className="gini-class-row">
              <span>Class B</span>
              <strong>2 samples (20%)</strong>
            </div>
            <div className="gini-bar">
              <div className="gini-bar-b" style={{ width: "20%" }} />
            </div>
          </div>

          <div className="gini-calculation">
            <span>STEP 1 — CLASS PROBABILITIES</span>
            <p>p(A) = 8 / 10 = 0.8</p>
            <p>p(B) = 2 / 10 = 0.2</p>

            <span>STEP 2 — APPLY THE FORMULA</span>
            <p>Gini = 1 − (0.8² + 0.2²)</p>
            <p>Gini = 1 − (0.64 + 0.04)</p>

            <div className="gini-result">
              <span>FINAL GINI IMPURITY</span>
              <strong>0.320</strong>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE EXPLORER */}
      <section className="gini-section">
        <span className="gini-section-number">05 / INTERACTIVE EXPERIMENT</span>
        <h2>Explore Gini Impurity</h2>

        <p>
          Change the number of samples in each class and observe how
          the class distribution affects the impurity of the node.
        </p>

        <div className="gini-explorer">
          <div className="gini-controls">
            <h3>Class Distribution</h3>

            <label>
              <span>Class A</span>
              <input
                type="number"
                min="0"
                max="1000"
                value={classA}
                onChange={(event) =>
                  setClassA(Math.max(0, Math.min(1000, Number(event.target.value) || 0)))
                }
              />
            </label>

            <label>
              <span>Class B</span>
              <input
                type="number"
                min="0"
                max="1000"
                value={classB}
                onChange={(event) =>
                  setClassB(Math.max(0, Math.min(1000, Number(event.target.value) || 0)))
                }
              />
            </label>

            <p className="gini-total">
              Total samples: <strong>{total}</strong>
            </p>

            <button
              className="gini-reset"
              onClick={() => {
                setClassA(8);
                setClassB(2);
              }}
            >
              Reset example
            </button>
          </div>

          <div className="gini-live-result">
            <h3>Live Distribution</h3>

            <div className="gini-live-bar">
              <div
                className="gini-bar-a"
                style={{ width: `${percentageA}%` }}
              />
              <div
                className="gini-bar-b"
                style={{ width: `${percentageB}%` }}
              />
            </div>

            <div className="gini-live-legend">
              <span>Class A: {percentageA.toFixed(1)}%</span>
              <span>Class B: {percentageB.toFixed(1)}%</span>
            </div>

            <div className="gini-live-value">
              <span>Current Gini Impurity</span>
              <strong>{total > 0 ? format(gini) : "N/A"}</strong>
            </div>

            <p>
              {total === 0
                ? "Add at least one sample to calculate Gini Impurity."
                : gini === 0
                  ? "This node is completely pure."
                  : "The node contains samples from both classes. Try changing their proportions."}
            </p>
          </div>
        </div>
      </section>

      {/* SPLIT SELECTION */}
      <section className="gini-section">
        <span className="gini-section-number">06 / SPLIT SELECTION</span>
        <h2>How Is Gini Used to Choose a Split?</h2>

        <p>
          A Decision Tree evaluates candidate splits and calculates
          the weighted average impurity of their child nodes.
          The preferred split is the one with the lowest weighted
          Gini Impurity.
        </p>

        <div className="gini-formula">
          <span>WEIGHTED CHILD IMPURITY</span>
          <div className="gini-equation">
            Gini<sub>split</sub> =
            ∑ (Nⱼ / N) × Gini(Dⱼ)
          </div>
          <p>
            Each child node's impurity is weighted by its proportion
            of the total samples.
          </p>
        </div>

        <h3>Example: Comparing a split</h3>

        <p>
          Suppose a parent node contains 20 samples, with 10 from
          each class. Its Gini Impurity is 0.5.
        </p>

        <div className="gini-split-grid">
          <article className="gini-value-card">
            <span>PARENT NODE</span>
            <h3>20 samples</h3>
            <p>10 Class A, 10 Class B</p>
            <strong>Gini = {format(parentGini)}</strong>
          </article>

          <article className="gini-value-card">
            <span>LEFT CHILD</span>
            <h3>10 samples</h3>
            <p>8 Class A, 2 Class B</p>
            <strong>Gini = {format(leftGini)}</strong>
          </article>

          <article className="gini-value-card">
            <span>RIGHT CHILD</span>
            <h3>10 samples</h3>
            <p>2 Class A, 8 Class B</p>
            <strong>Gini = {format(rightGini)}</strong>
          </article>
        </div>

        <div className="gini-result gini-split-result">
          <span>WEIGHTED GINI AFTER THE SPLIT</span>
          <strong>{format(weightedGini)}</strong>
          <p>
            Gini reduction = {format(parentGini)} − {format(weightedGini)}
            {" = "}
            {format(giniReduction)}
          </p>
        </div>

        <p>
          The split reduces impurity from 0.5 to 0.32.
          This means the resulting child nodes are purer than
          the original parent node.
        </p>
      </section>

      {/* SUMMARY */}
      <section className="gini-section gini-summary">
        <span className="gini-section-number">07 / KEY TAKEAWAYS</span>
        <h2>What Should You Remember?</h2>

        <ul className="gini-list">
          <li>Gini Impurity measures class mixture within a node.</li>
          <li>A value of zero indicates a completely pure node.</li>
          <li>For binary classification, the maximum is 0.5.</li>
          <li>Lower weighted child impurity indicates a better split.</li>
          <li>Gini is one of the common splitting criteria used in Decision Trees.</li>
        </ul>

        <div className="gini-note">
          <strong>Important distinction</strong>
          <p>
            Gini Impurity is a measure of node impurity, not a direct
            measure of prediction accuracy. A lower value indicates
            a more homogeneous class distribution in that node.
          </p>
        </div>
      </section>
    </section>
  );
}

export default GiniImpurity;
