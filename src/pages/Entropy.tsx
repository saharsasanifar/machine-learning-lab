
import { useState } from "react";

function calculateEntropy(classA: number, classB: number) {
  const total = classA + classB;

  if (total === 0) return 0;

  const probabilities = [classA / total, classB / total];

  return probabilities.reduce((entropy, probability) => {
    if (probability === 0) return entropy;
    return entropy - probability * Math.log2(probability);
  }, 0);
}

function Entropy() {
  const [classA, setClassA] = useState(8);
  const [classB, setClassB] = useState(2);

  const total = classA + classB;
  const entropy = calculateEntropy(classA, classB);

  const percentageA = total > 0 ? (classA / total) * 100 : 0;
  const percentageB = total > 0 ? (classB / total) * 100 : 0;

  const updateCount = (
    value: string,
    setter: (value: number) => void
  ) => {
    if (value === "") {
      setter(0);
      return;
    }

    const parsed = Number(value);

    if (Number.isFinite(parsed)) {
      setter(Math.max(0, Math.floor(parsed)));
    }
  };

  return (
    <section className="content gini-page">
      <p className="eyebrow">
        MACHINE LEARNING / DECISION TREE / SPLITTING CRITERIA
      </p>

      <h1>Entropy</h1>

      <p className="description">
        Understand how Entropy measures uncertainty in a dataset and how
        Information Gain uses it to evaluate candidate splits in a Decision
        Tree.
      </p>

      {/* 01 — Introduction */}
      <section className="gini-section">
        <span className="gini-section-number">01 / INTRODUCTION</span>
        <h2>What Is Entropy?</h2>

        <p>
          Entropy is a measure of uncertainty in a dataset. In classification
          problems, it describes how mixed the class labels are within a
          group of samples.
        </p>

        <p>
          A node containing samples from only one class has zero entropy:
          there is no uncertainty about the class of a randomly selected
          sample. As the classes become more evenly distributed, entropy
          increases.
        </p>

        <div className="gini-value-grid">
          <div className="gini-value-card">
            <span>PURE NODE</span>
            <h3>0 bits</h3>
            <p>
              All samples belong to the same class. There is no uncertainty
              about the class label.
            </p>
            <strong>100% Class A</strong>
          </div>

          <div className="gini-value-card">
            <span>MAXIMUM BINARY ENTROPY</span>
            <h3>1 bit</h3>
            <p>
              Both classes are equally represented, producing maximum
              uncertainty for a binary classification problem.
            </p>
            <strong>50% Class A / 50% Class B</strong>
          </div>
        </div>

        <div className="gini-note">
          <strong>Important distinction</strong>
          <p>
            Entropy measures uncertainty in the class distribution. It is
            not the probability that a prediction will be wrong.
          </p>
        </div>
      </section>

      {/* 02 — Information Theory */}
      <section className="gini-section">
        <span className="gini-section-number">02 / INFORMATION THEORY</span>
        <h2>Connection to Information Theory</h2>

        <p>
          Entropy comes from Information Theory, where it measures the
          average uncertainty associated with a random variable.
        </p>

        <p>
          Imagine selecting one sample at random from a dataset. If almost
          every sample belongs to the same class, its label is relatively
          predictable. If the classes are evenly distributed, the label
          becomes more uncertain.
        </p>

        <p>
          Entropy expresses this uncertainty in <strong>bits</strong> when
          logarithms are calculated using base 2.
        </p>

        <div className="gini-note">
          <strong>Why do we use logarithms?</strong>
          <p>
            The logarithmic term assigns more information to less probable
            outcomes. Entropy combines these information values, weighted
            by their probabilities, to measure average uncertainty.
          </p>
        </div>
      </section>

      {/* 03 — Mathematical Definition */}
      <section className="gini-section">
        <span className="gini-section-number">03 / MATHEMATICAL FOUNDATION</span>
        <h2>Mathematical Definition</h2>

        <p>
          For a dataset or decision-tree node D containing C classes,
          entropy is defined as:
        </p>

        <div className="gini-formula">
          <span>ENTROPY</span>
          <div className="gini-equation">
            H(D) = − Σ pᵢ log₂(pᵢ)
          </div>
          <p>
            The summation is calculated over all classes, where pᵢ is the
            proportion of samples belonging to class i.
          </p>
        </div>

        <ul className="gini-list">
          <li>
            <strong>H(D):</strong> Entropy of the dataset or node.
          </li>
          <li>
            <strong>pᵢ:</strong> Proportion of samples belonging to class i.
          </li>
          <li>
            <strong>log₂:</strong> Logarithm with base 2.
          </li>
          <li>
            <strong>C:</strong> Number of distinct classes.
          </li>
        </ul>

        <p>
          By convention, a term with pᵢ = 0 contributes zero to the sum:
          0 log₂(0) is treated as 0.
        </p>

        <h3>Binary Classification</h3>

        <p>
          For a problem with two classes, the general formula becomes:
        </p>

        <div className="gini-formula">
          <span>BINARY ENTROPY</span>
          <div className="gini-equation">
            H(p) = −p log₂(p) − (1 − p) log₂(1 − p)
          </div>
          <p>
            Here, p is the proportion of one class, and 1 − p is the
            proportion of the other class.
          </p>
        </div>

        <h3>Understanding Entropy Values</h3>

        <div className="gini-value-grid">
          <div className="gini-value-card">
            <span>MINIMUM</span>
            <h3>H = 0</h3>
            <p>
              The node is completely pure. Every sample belongs to the
              same class.
            </p>
            <strong>0% / 100%</strong>
          </div>

          <div className="gini-value-card">
            <span>MAXIMUM — BINARY</span>
            <h3>H = 1 bit</h3>
            <p>
              Both classes have equal probabilities. Uncertainty is at
              its maximum.
            </p>
            <strong>50% / 50%</strong>
          </div>
        </div>

        <div className="gini-note">
          <strong>General maximum entropy</strong>
          <p>
            For C possible classes, entropy reaches its maximum value of
            log₂(C) when all classes have equal probabilities. Therefore,
            one bit is the maximum only for binary classification.
          </p>
        </div>
      </section>

      {/* 04 — Numerical Example */}
      <section className="gini-section">
        <span className="gini-section-number">04 / NUMERICAL EXAMPLE</span>
        <h2>Calculating Entropy Step by Step</h2>

        <p>
          Suppose a node contains 10 samples: 8 belong to Class A and 2
          belong to Class B.
        </p>

        <div className="gini-example">
          <div>
            <h3>Class Distribution</h3>

            <div className="gini-class-row">
              <span>Class A</span>
              <strong>8 samples (80%)</strong>
            </div>
            <div className="gini-bar">
              <div
                className="gini-bar-a"
                style={{ width: "80%" }}
              />
            </div>

            <div className="gini-class-row">
              <span>Class B</span>
              <strong>2 samples (20%)</strong>
            </div>
            <div className="gini-bar">
              <div
                className="gini-bar-b"
                style={{ width: "20%" }}
              />
            </div>
          </div>

          <div>
            <h3>Entropy Calculation</h3>

            <div className="gini-calculation">
              <span>STEP 1 — PROBABILITIES</span>
              <p>P(A) = 8 / 10 = 0.8</p>
              <p>P(B) = 2 / 10 = 0.2</p>

              <span>STEP 2 — SUBSTITUTE</span>
              <p>H(D) = −0.8 log₂(0.8)</p>
              <p>−0.2 log₂(0.2)</p>

              <span>STEP 3 — RESULT</span>
              <p>H(D) ≈ 0.7219 bits</p>
            </div>

            <div className="gini-result">
              <span>CALCULATED ENTROPY</span>
              <strong>0.7219 bits</strong>
              <p>
                The node is not pure, but its entropy is lower than the
                maximum binary entropy of one bit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — Interactive Explorer */}
      <section className="gini-section">
        <span className="gini-section-number">05 / INTERACTIVE EXPLORER</span>
        <h2>Explore Entropy</h2>

        <p>
          Change the number of samples in each class and observe how the
          class distribution affects entropy.
        </p>

        <div className="gini-explorer">
          <div className="gini-controls">
            <h3>Class Distribution</h3>

            <label>
              <span>Class A</span>
              <input
                type="number"
                min="0"
                step="1"
                value={classA}
                onChange={(event) =>
                  updateCount(event.target.value, setClassA)
                }
              />
            </label>

            <label>
              <span>Class B</span>
              <input
                type="number"
                min="0"
                step="1"
                value={classB}
                onChange={(event) =>
                  updateCount(event.target.value, setClassB)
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
            <h3>Live Entropy Result</h3>

            <div className="gini-live-bar">
              {total > 0 && (
                <>
                  <div
                    className="gini-bar-a"
                    style={{ width: `${percentageA}%` }}
                  />
                  <div
                    className="gini-bar-b"
                    style={{ width: `${percentageB}%` }}
                  />
                </>
              )}
            </div>

            <div className="gini-live-legend">
              <span>Class A: {percentageA.toFixed(1)}%</span>
              <span>Class B: {percentageB.toFixed(1)}%</span>
            </div>

            <div className="gini-live-value">
              <span>Calculated Entropy</span>
              <strong>
                {total > 0 ? `${entropy.toFixed(4)} bits` : "N/A"}
              </strong>
            </div>

            <p>
              {total === 0
                ? "Enter at least one sample to calculate entropy."
                : entropy === 0
                  ? "Pure node — all samples belong to one class."
                  : Math.abs(entropy - 1) < 0.000001
                    ? "Maximum uncertainty — both classes are equally represented."
                    : "Mixed node — both classes are present."}
            </p>
          </div>
        </div>

        <div className="gini-note">
          <strong>Experiment with the distribution</strong>
          <p>
            Try changing the values to 10 and 0, then 5 and 5. Notice how
            entropy increases as the distribution moves from a pure node
            toward an equal class distribution.
          </p>
        </div>
      </section>

      {/* 06 — Entropy in Decision Trees */}
      <section className="gini-section">
        <span className="gini-section-number">06 / DECISION TREE SPLITTING</span>
        <h2>Entropy in Decision Trees</h2>

        <p>
          A Decision Tree can use entropy to evaluate how effectively a
          feature divides training data into more homogeneous groups.
        </p>

        <p>
          For each candidate split, the algorithm calculates the entropy
          of the resulting child nodes and combines those values according
          to the proportion of samples in each child.
        </p>

        <p>
          A useful split generally produces child nodes with lower weighted
          entropy than the parent node.
        </p>

        <div className="gini-formula">
          <span>WEIGHTED CHILD ENTROPY</span>
          <div className="gini-equation">
            H after split = Σ (|Dᵥ| / |D|) H(Dᵥ)
          </div>
          <p>
            Each child node's entropy is weighted by its fraction of the
            original samples.
          </p>
        </div>

        <ul className="gini-list">
          <li>
            <strong>D:</strong> Original dataset or parent node.
          </li>
          <li>
            <strong>Dᵥ:</strong> A child subset created by the split.
          </li>
          <li>
            <strong>|Dᵥ| / |D|:</strong> Proportion of samples assigned to
            that child.
          </li>
        </ul>
      </section>

      {/* 07 — Information Gain */}
      <section className="gini-section">
        <span className="gini-section-number">07 / INFORMATION GAIN</span>
        <h2>Information Gain</h2>

        <p>
          Information Gain measures how much uncertainty is reduced by a
          split. It is calculated as the entropy before splitting minus
          the weighted entropy after splitting.
        </p>

        <div className="gini-formula">
          <span>INFORMATION GAIN</span>
          <div className="gini-equation">
            IG(D, A) = H(D) − Σ (|Dᵥ| / |D|) H(Dᵥ)
          </div>
          <p>
            A is the feature used for splitting, and Dᵥ represents each
            resulting child subset.
          </p>
        </div>

        <h3>Worked Example</h3>

        <p>
          Imagine a parent node with 10 samples: 5 from Class A and 5 from
          Class B. Its entropy is 1 bit.
        </p>

        <p>
          A candidate split creates two equally sized child nodes:
        </p>

        <div className="gini-split-grid">
          <div className="gini-value-card">
            <span>PARENT NODE</span>
            <h3>5A / 5B</h3>
            <p>Entropy = 1 bit</p>
          </div>

          <div className="gini-value-card">
            <span>CHILD NODE 1</span>
            <h3>8A / 2B</h3>
            <p>Entropy ≈ 0.7219 bits</p>
          </div>

          <div className="gini-value-card">
            <span>CHILD NODE 2</span>
            <h3>2A / 8B</h3>
            <p>Entropy ≈ 0.7219 bits</p>
          </div>
        </div>

        <p>
          Both children have the same size and entropy. Therefore, their
          weighted entropy is also approximately 0.7219 bits.
        </p>

        <div className="gini-calculation">
          <span>WEIGHTED CHILD ENTROPY</span>
          <p>
            H after split = 0.5 × 0.7219 + 0.5 × 0.7219
          </p>

          <span>INFORMATION GAIN</span>
          <p>IG = 1 − 0.7219</p>
        </div>

        <div className="gini-result gini-split-result">
          <span>INFORMATION GAIN</span>
          <strong>0.2781 bits</strong>
          <p>
            The split reduces uncertainty by approximately 0.2781 bits.
            When comparing candidate splits, a larger Information Gain
            indicates a greater reduction in entropy.
          </p>
        </div>

        <div className="gini-note">
          <strong>Entropy vs. Information Gain</strong>
          <p>
            Entropy measures uncertainty at a node. Information Gain
            measures how much that uncertainty decreases after a split.
            They are related, but they are not the same quantity.
          </p>
        </div>
      </section>

      {/* 08 — Comparison */}
      <section className="gini-section">
        <span className="gini-section-number">08 / COMPARISON</span>
        <h2>Entropy vs. Gini Impurity</h2>

        <p>
          Entropy and Gini Impurity are both measures of class impurity
          used in classification trees. They often favor similar splits,
          although their mathematical definitions and interpretations differ.
        </p>

        <div className="gini-value-grid">
          <div className="gini-value-card">
            <span>ENTROPY</span>
            <h3>−Σ pᵢ log₂(pᵢ)</h3>
            <p>
              Measures uncertainty in the class distribution. It uses
              logarithms and is expressed in bits.
            </p>
            <strong>Binary maximum: 1 bit</strong>
          </div>

          <div className="gini-value-card">
            <span>GINI IMPURITY</span>
            <h3>1 − Σ pᵢ²</h3>
            <p>
              Measures class impurity using the squared class probabilities.
            </p>
            <strong>Binary maximum: 0.5</strong>
          </div>
        </div>

        <ul className="gini-list">
          <li>Both measures equal zero for a pure node.</li>
          <li>Both reach their maximum when classes are equally distributed.</li>
          <li>Both can be used to evaluate candidate classification splits.</li>
          <li>
            Entropy is commonly associated with ID3 and C4.5 splitting
            strategies; CART commonly uses Gini Impurity for classification.
          </li>
        </ul>

        <div className="gini-note">
          <strong>Algorithmic context</strong>
          <p>
            ID3 uses Information Gain based on entropy. C4.5 uses Gain
            Ratio, which adjusts Information Gain. CART commonly uses
            Gini Impurity for classification, although some implementations
            also support entropy-based criteria.
          </p>
        </div>
      </section>

      {/* 09 — Summary */}
      <section className="gini-section">
        <span className="gini-section-number">09 / SUMMARY</span>
        <h2>Key Takeaways</h2>

        <div className="gini-summary">
          <ul className="gini-list">
            <li>Entropy measures uncertainty in a class distribution.</li>
            <li>A pure node has zero entropy.</li>
            <li>
              For binary classification, maximum entropy is one bit.
            </li>
            <li>
              For C equally probable classes, maximum entropy is log₂(C).
            </li>
            <li>
              Information Gain measures the reduction in entropy after a split.
            </li>
            <li>
              Decision Tree algorithms can use these measures to compare
              candidate splits.
            </li>
          </ul>
        </div>
      </section>
    </section>
  );
}

export default Entropy;
