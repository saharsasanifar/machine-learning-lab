
import { useMemo, useState } from "react";
import "./DecisionTreeExplorer.css";

type Prediction = {
  className: string;
  probabilityA: number;
  probabilityB: number;
  countA: number;
  countB: number;
  totalSamples: number;
  path: string[];
  leaf: string;
};

function createPrediction(
  countA: number,
  countB: number,
  path: string[],
  leaf: string
): Prediction {
  const totalSamples = countA + countB;

  const probabilityA = (countA / totalSamples) * 100;
  const probabilityB = (countB / totalSamples) * 100;

  return {
    className: countA >= countB ? "Class A" : "Class B",
    probabilityA,
    probabilityB,
    countA,
    countB,
    totalSamples,
    path,
    leaf,
  };
}

// Illustrative training-sample distributions for each leaf.
function predict(x1: number, x2: number): Prediction {
  if (x1 <= 5) {
    if (x2 <= 4) {
      return createPrediction(
        90,
        10,
        ["Feature 1 ≤ 5", "Feature 2 ≤ 4"],
        "Leaf 1"
      );
    }

    return createPrediction(
      20,
      80,
      ["Feature 1 ≤ 5", "Feature 2 > 4"],
      "Leaf 2"
    );
  }

  if (x2 <= 6) {
    return createPrediction(
      15,
      85,
      ["Feature 1 > 5", "Feature 2 ≤ 6"],
      "Leaf 3"
    );
  }

  return createPrediction(
    80,
    20,
    ["Feature 1 > 5", "Feature 2 > 6"],
    "Leaf 4"
  );
}

function DecisionTreeExplorer() {
  const [feature1, setFeature1] = useState(4);
  const [feature2, setFeature2] = useState(3);

  const prediction = useMemo(
    () => predict(feature1, feature2),
    [feature1, feature2]
  );

  const isClassA = prediction.className === "Class A";

  const plotX = 45 + feature1 * 30;
  const plotY = 255 - feature2 * 22;

  return (
    <section className="dt-explorer">
      <div className="dt-explorer-header">
        <div>
          <span className="dt-eyebrow">INTERACTIVE EXPERIMENT</span>
          <h2>Decision Tree Explorer</h2>
          <p>
            Change the input features and observe how the decision tree
            classifies a sample.
          </p>
        </div>

        <span className="dt-live-status">
          <span />
          Live Model
        </span>
      </div>

      <div className="dt-explorer-grid">
        {/* INPUT FEATURES */}
        <div className="dt-panel dt-input-panel">
          <div className="dt-panel-heading">
            <h3>Input Features</h3>
            <span>Adjust values</span>
          </div>

          <div className="dt-slider-group">
            <div className="dt-slider-label">
              <label htmlFor="feature1">Feature 1</label>
              <strong>{feature1.toFixed(1)}</strong>
            </div>

            <input
              id="feature1"
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={feature1}
              onChange={(event) =>
                setFeature1(Number(event.target.value))
              }
            />

            <div className="dt-range-labels">
              <span>0</span>
              <span>10</span>
            </div>
          </div>

          <div className="dt-slider-group">
            <div className="dt-slider-label">
              <label htmlFor="feature2">Feature 2</label>
              <strong>{feature2.toFixed(1)}</strong>
            </div>

            <input
              id="feature2"
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={feature2}
              onChange={(event) =>
                setFeature2(Number(event.target.value))
              }
            />

            <div className="dt-range-labels">
              <span>0</span>
              <span>10</span>
            </div>
          </div>

          <button
            className="dt-reset-button"
            onClick={() => {
              setFeature1(4);
              setFeature2(3);
            }}
          >
            Reset inputs
          </button>

          {/* LIVE INPUT AND PREDICTION RESULT */}
          <div className="selected-input">
            <div className="selected-input-details">
              <span className="selected-input-label">
                SELECTED INPUT
              </span>

              <strong>
                Feature 1: {feature1.toFixed(1)}
                <span className="input-separator"> | </span>
                Feature 2: {feature2.toFixed(1)}
              </strong>
            </div>

            <div className="selected-prediction">
              <span>PREDICTED CLASS</span>

              <strong className={isClassA ? "dt-class-a" : "dt-class-b"}>
                {prediction.className}
              </strong>
            </div>
          </div>
        </div>

        {/* DECISION SPACE */}
        <div className="dt-panel dt-plot-panel">
          <div className="dt-panel-heading">
            <h3>Decision Space</h3>
            <span>Feature distribution</span>
          </div>

          <div className="dt-plot">
            <svg
              viewBox="0 0 400 300"
              role="img"
              aria-label="Decision regions for a two-feature classification tree"
            >
              <rect
                x="45"
                y="35"
                width="150"
                height="88"
                className="region-b"
              />

              <rect
                x="45"
                y="123"
                width="150"
                height="132"
                className="region-a"
              />

              <rect
                x="195"
                y="35"
                width="160"
                height="123"
                className="region-a"
              />

              <rect
                x="195"
                y="158"
                width="160"
                height="97"
                className="region-b"
              />

              <g className="plot-grid">
                {[0, 2, 4, 6, 8, 10].map((value) => (
                  <line
                    key={`x-${value}`}
                    x1={45 + value * 30}
                    y1="35"
                    x2={45 + value * 30}
                    y2="255"
                  />
                ))}

                {[0, 2, 4, 6, 8, 10].map((value) => (
                  <line
                    key={`y-${value}`}
                    x1="45"
                    y1={255 - value * 22}
                    x2="355"
                    y2={255 - value * 22}
                  />
                ))}
              </g>

              {/* SPLITTING BOUNDARIES */}
              <line
                x1="195"
                y1="35"
                x2="195"
                y2="255"
                className="split-line"
              />

              <line
                x1="45"
                y1="167"
                x2="195"
                y2="167"
                className="split-line"
              />

              <line
                x1="195"
                y1="123"
                x2="355"
                y2="123"
                className="split-line"
              />

              {/* REGION LABELS */}
              <g className="region-labels">
                <text x="120" y="80">Class B</text>
                <text x="120" y="215">Class A</text>
                <text x="275" y="80">Class A</text>
                <text x="275" y="210">Class B</text>
              </g>

              {/* CURRENT SAMPLE */}
              <circle
                cx={plotX}
                cy={plotY}
                r="15"
                className="input-point-ring"
              />

              <circle
                cx={plotX}
                cy={plotY}
                r="9"
                className="input-point"
              />

              {/* AXES */}
              <line
                x1="45"
                y1="255"
                x2="355"
                y2="255"
                className="axis-line"
              />

              <line
                x1="45"
                y1="255"
                x2="45"
                y2="35"
                className="axis-line"
              />

              <text x="200" y="290" className="axis-label">
                Feature 1
              </text>

              <text
                x="13"
                y="145"
                className="axis-label"
                transform="rotate(-90 13 145)"
              >
                Feature 2
              </text>

              <text x="45" y="270" className="tick-label">
                0
              </text>

              <text x="189" y="270" className="tick-label">
                5
              </text>

              <text x="345" y="270" className="tick-label">
                10
              </text>
            </svg>
          </div>

          <div className="dt-plot-legend">
            <span>
              <i className="legend-a" /> Class A region
            </span>

            <span>
              <i className="legend-b" /> Class B region
            </span>

            <span>
              <i className="legend-point" /> Current sample
            </span>
          </div>
        </div>
      </div>

      {/* DECISION PATH */}
      <div className="dt-panel dt-path-panel">
        <div className="dt-panel-heading">
          <h3>Decision Path</h3>
          <span>Root to leaf</span>
        </div>

        <div className="dt-path">
          <div className="dt-path-node active">
            <span className="dt-node-type">ROOT NODE</span>

            <strong>Feature 1 ≤ 5?</strong>

            <span className="dt-node-answer">
              {feature1 <= 5 ? "Yes" : "No"}
            </span>
          </div>

          <span className="dt-path-arrow">↓</span>

          <div className="dt-path-node active">
            <span className="dt-node-type">DECISION NODE</span>

            <strong>{prediction.path[1]}</strong>

            <span className="dt-node-answer">
              {feature2 <= (feature1 <= 5 ? 4 : 6) ? "Yes" : "No"}
            </span>
          </div>

          <span className="dt-path-arrow">↓</span>

          <div className="dt-path-node dt-leaf-node">
            <span className="dt-node-type">PREDICTION LEAF</span>

            <strong>{prediction.leaf}</strong>

            <span className={isClassA ? "dt-class-a" : "dt-class-b"}>
              {prediction.className}
            </span>
          </div>
        </div>
      </div>

      {/* RESULTS */}
      <div className="dt-results-grid">
        <div className="dt-panel dt-prediction-panel">
          <span className="dt-result-label">PREDICTED CLASS</span>

          <h3 className={isClassA ? "dt-class-a" : "dt-class-b"}>
            {prediction.className}
          </h3>

          <p>
            The decision tree assigns the current sample to{" "}
            {prediction.className}.
          </p>
        </div>

        <div className="dt-panel dt-probability-panel">
          <span className="dt-result-label">CLASS PROBABILITIES</span>

          <div className="dt-probability-row">
            <span>
              Class A ({prediction.countA} samples)
            </span>
            <strong>{prediction.probabilityA.toFixed(0)}%</strong>
          </div>

          <div className="dt-probability-track">
            <div
              className="dt-probability-fill fill-a"
              style={{ width: `${prediction.probabilityA}%` }}
            />
          </div>

          <div className="dt-probability-row">
            <span>
              Class B ({prediction.countB} samples)
            </span>
            <strong>{prediction.probabilityB.toFixed(0)}%</strong>
          </div>

          <div className="dt-probability-track">
            <div
              className="dt-probability-fill fill-b"
              style={{ width: `${prediction.probabilityB}%` }}
            />
          </div>

          <div className="dt-sample-count">
            <span>Total samples in {prediction.leaf}</span>
            <strong>{prediction.totalSamples}</strong>
          </div>

          <p>
            Class probabilities are estimated from the distribution
            of training samples reaching the predicted leaf. Each
            probability is calculated by dividing the number of
            samples belonging to a class by the total number of
            samples in that leaf.
          </p>

          <p className="dt-probability-note">
            The sample counts in this demonstration are illustrative.
            They are used to show how a decision tree estimates class
            probabilities.
          </p>
        </div>
      </div>
    </section>
  );
}

export default DecisionTreeExplorer;
