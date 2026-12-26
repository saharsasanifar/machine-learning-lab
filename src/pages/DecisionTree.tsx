
import { Link } from "react-router-dom";
import DecisionTreeExplorer from "../components/DecisionTreeExplorer";

function DecisionTree() {
  return (
    <section className="content">
      <p className="eyebrow">
        MACHINE LEARNING / SUPERVISED LEARNING
      </p>

      <h1>Decision Tree</h1>

      <p className="description">
        Explore Decision Tree models, their mathematical foundations,
        splitting criteria, implementations, and experiments.
      </p>

      {/* 01 / INTRODUCTION */}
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

      {/* 01.4 / CLASSIFICATION VS REGRESSION */}
      <section className="theory-section comparison-section">
        <p className="eyebrow">01.4 / TREE TYPES</p>
        <h2>Classification vs. Regression Trees</h2>

        <p className="section-description">
          Decision Trees can solve two major types of supervised learning
          problems: classification and regression. The main difference
          lies in the type of target variable and the prediction produced
          by the model.
        </p>

        <div className="comparison-grid">
          <article className="comparison-card">
            <span className="comparison-label">CLASSIFICATION</span>
            <h3>Classification Trees</h3>

            <p>
              Classification Trees are used when the target variable
              consists of discrete categories or class labels.
              Their goal is to assign each observation to a predefined class.
            </p>

            <div className="comparison-example">
              <span>EXAMPLE</span>
              <strong>Email Spam Detection</strong>
              <p>
                Predict whether an email belongs to the Spam or Not Spam
                category.
              </p>
            </div>

            <h4>Common splitting criteria</h4>
            <ul>
              <li>Gini Impurity</li>
              <li>Entropy</li>
              <li>Information Gain</li>
            </ul>

            <div className="prediction-result">
              <span>OUTPUT</span>
              <strong>Spam / Not Spam</strong>
            </div>
          </article>

          <article className="comparison-card">
            <span className="comparison-label">REGRESSION</span>
            <h3>Regression Trees</h3>

            <p>
              Regression Trees are used when the target variable is numerical.
              Their goal is to predict a numerical value based on the input
              features.
            </p>

            <div className="comparison-example">
              <span>EXAMPLE</span>
              <strong>House Price Prediction</strong>
              <p>
                Estimate the price of a house based on its size,
                location, and number of rooms.
              </p>
            </div>

            <h4>Common splitting criteria</h4>
            <ul>
              <li>Mean Squared Error (MSE)</li>
              <li>Variance Reduction</li>
              <li>Mean Absolute Error (MAE), in some implementations</li>
            </ul>

            <div className="prediction-result">
              <span>OUTPUT</span>
              <strong>$250,000</strong>
            </div>
          </article>
        </div>

        <div className="comparison-explanation">
          <h3>How do their predictions differ?</h3>

          <p>
            In a Classification Tree, each leaf node typically predicts
            the majority class among the training samples that reach it.
            Some implementations can also provide class probabilities
            based on the class distribution within the leaf.
          </p>

          <p>
            In a Regression Tree, each leaf node typically predicts
            the mean target value of the training samples within that leaf
            when squared-error loss is used. Other prediction strategies,
            such as the median, may be used with different objectives,
            such as absolute-error loss.
          </p>
        </div>

        <div className="comparison-table-wrapper">
          <h3>Key Differences</h3>

          <table className="comparison-table">
            <thead>
              <tr>
                <th>Aspect</th>
                <th>Classification Tree</th>
                <th>Regression Tree</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Target Variable</td>
                <td>Categorical</td>
                <td>Numerical</td>
              </tr>
              <tr>
                <td>Prediction</td>
                <td>Class label</td>
                <td>Numerical value</td>
              </tr>
              <tr>
                <td>Splitting Criteria</td>
                <td>Gini, Entropy</td>
                <td>MSE, Variance Reduction</td>
              </tr>
              <tr>
                <td>Leaf Output</td>
                <td>Majority class</td>
                <td>Usually mean value</td>
              </tr>
              <tr>
                <td>Example</td>
                <td>Spam Detection</td>
                <td>House Price Prediction</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="important-note">
          <strong>Important Concept</strong>
          <p>
            The choice between Classification and Regression depends
            on the nature of the target variable, not the input features.
            Both models share the same hierarchical tree structure,
            but use different splitting criteria and prediction methods.
          </p>
        </div>
      </section>

      {/* 01.5 / SPLITTING MECHANISM */}
      <section className="theory-section split-section">
        <p className="eyebrow">01.5 / SPLITTING MECHANISM</p>
        <h2>How Does a Decision Tree Choose Its Questions?</h2>

        <p className="section-description">
          A Decision Tree does not choose its questions randomly.
          During training, it evaluates different features and possible
          splitting conditions to find the one that best separates
          the training data. This process is called feature selection
          for splitting.
        </p>

        {/* 1. BASIC IDEA */}
        <div className="split-content">
          <h3>1. The Basic Idea</h3>

          <p>
            Imagine building a model to predict whether a person will
            play tennis based on weather conditions. The dataset contains
            features such as Outlook, Temperature, Humidity, and Wind,
            while the target variable is Play Tennis (Yes or No).
          </p>

          <p>
            The tree must decide which feature should be used in the
            root node. Should it ask whether the weather is Sunny,
            whether the temperature is above 25°C, or whether the
            humidity is high?
          </p>

          <p>
            The algorithm evaluates these possible questions and
            selects the one that produces the most useful separation
            of the data according to its splitting criterion.
          </p>
        </div>

        {/* 2. NODE PURITY */}
        <div className="split-content">
          <h3>2. What Makes a Question Good?</h3>

          <p>
            A good question divides the dataset into smaller groups
            that are more homogeneous. Ideally, each resulting group
            contains observations belonging to the same target class.
          </p>

          <div className="purity-comparison">
            <div className="purity-card">
              <span className="purity-label">BEFORE SPLITTING</span>
              <h4>Mixed Node</h4>

              <div className="class-distribution">
                <div className="class-bar yes-bar">
                  <strong>5</strong>
                  <span>Yes</span>
                </div>
                <div className="class-bar no-bar">
                  <strong>5</strong>
                  <span>No</span>
                </div>
              </div>

              <p>10 observations in one mixed group.</p>
            </div>

            <div className="purity-card">
              <span className="purity-label">AFTER A GOOD SPLIT</span>
              <h4>Pure Child Nodes</h4>

              <div className="pure-groups">
                <div className="pure-group yes-group">
                  <strong>5</strong>
                  <span>Yes</span>
                  <small>Pure group</small>
                </div>

                <div className="pure-group no-group">
                  <strong>5</strong>
                  <span>No</span>
                  <small>Pure group</small>
                </div>
              </div>

              <p>Each group contains only one class.</p>
            </div>
          </div>

          <p>
            This property is called <strong>Node Purity</strong>.
            In classification, a node is pure when all observations
            within it belong to the same target class.
          </p>

          <p>
            In regression, node quality is usually measured through
            the variation of numerical target values rather than
            class purity.
          </p>
        </div>

        {/* 3. SPLITTING CRITERIA */}
        <div className="split-content">
          <h3>3. How Does the Algorithm Measure Split Quality?</h3>

          <p>
            The algorithm needs a mathematical way to compare
            different questions. For Classification Trees, two
            widely used impurity measures are Gini Impurity and Entropy.
          </p>

          <div className="criteria-grid">
            <div className="criteria-card">
              <span>01</span>
              <h4>
                <Link to="/algorithms/decision-tree/gini-impurity">
                  Gini Impurity
                </Link>
              </h4>
              <p>
                Measures the probability of incorrectly classifying
                a randomly selected sample if it were labeled
                according to the class distribution of the node.
              </p>
            </div>

            <div className="criteria-card">
              <span>02</span>
              <h4>
                <Link to="/algorithms/decision-tree/entropy">
                  Entropy
                </Link>
              </h4>
              <p>
                Measures the uncertainty or disorder in the
                distribution of classes within a node.
              </p>
            </div>
          </div>

          <p>
            The algorithm evaluates impurity before and after
            a split. Information Gain measures the reduction
            in entropy:
          </p>

          <div className="formula-block">
            <span className="formula-label">INFORMATION GAIN</span>
            <p className="equation">
              IG = H(parent) − Σ
              <sub>j=1</sub>
              <sup>k</sup>
              (N<sub>j</sub> / N) H(child<sub>j</sub>)
            </p>
          </div>

          <p>
            Here, H(parent) is the entropy of the parent node,
            H(child<sub>j</sub>) is the entropy of child node j,
            N is the total number of samples, and N<sub>j</sub>
            is the number of samples in child j.
          </p>

          <p>
            The algorithm prefers the candidate question with
            the highest Information Gain when Information Gain
            is the selected splitting criterion.
          </p>

          <p>
            For Regression Trees, split quality is commonly evaluated
            through the reduction in squared prediction error or
            variance, rather than Gini Impurity or Entropy.
          </p>
        </div>

        {/* 4. CANDIDATE QUESTIONS */}
        <div className="split-content">
          <h3>4. How Are Candidate Questions Generated?</h3>

          <p>
            The type of feature determines what questions the
            tree can ask.
          </p>

          <div className="candidate-grid">
            <div className="candidate-card">
              <span className="candidate-type">CATEGORICAL FEATURES</span>
              <h4>Category-based Splitting</h4>

              <p>
                The algorithm can split observations based on
                their category values.
              </p>

              <div className="code-example">
                Is Outlook = Sunny?
                <div>├── Yes</div>
                <div>└── No</div>
              </div>

              <p>
                Some algorithms can also create a separate branch
                for each category value.
              </p>
            </div>

            <div className="candidate-card">
              <span className="candidate-type">NUMERICAL FEATURES</span>
              <h4>Threshold-based Splitting</h4>

              <p>
                The algorithm considers possible threshold values
                and divides observations using numerical comparisons.
              </p>

              <div className="code-example">
                Is Temperature ≤ 25°C?
                <div>├── Yes</div>
                <div>└── No</div>
              </div>

              <p>
                Candidate thresholds are commonly generated between
                consecutive sorted feature values.
              </p>
            </div>
          </div>
        </div>

        {/* 5. TRAINING PROCESS */}
        <div className="split-content">
          <h3>5. The Decision-Making Process</h3>

          <p>
            The training process follows a sequence of steps
            that is repeated recursively:
          </p>

          <div className="training-steps">
            <div className="training-step">
              <span>01</span>
              <div>
                <h4>Start with the Training Dataset</h4>
                <p>
                  All training observations are placed in the root node.
                </p>
              </div>
            </div>

            <div className="training-step">
              <span>02</span>
              <div>
                <h4>Generate Candidate Splits</h4>
                <p>
                  Consider available features and their possible
                  splitting conditions.
                </p>
              </div>
            </div>

            <div className="training-step">
              <span>03</span>
              <div>
                <h4>Evaluate Each Candidate</h4>
                <p>
                  Calculate impurity or prediction error after
                  each possible split.
                </p>
              </div>
            </div>

            <div className="training-step">
              <span>04</span>
              <div>
                <h4>Select the Best Split</h4>
                <p>
                  Choose the feature and condition that optimize
                  the selected splitting criterion.
                </p>
              </div>
            </div>

            <div className="training-step">
              <span>05</span>
              <div>
                <h4>Create Child Nodes</h4>
                <p>
                  Divide the observations according to the
                  selected condition.
                </p>
              </div>
            </div>

            <div className="training-step">
              <span>06</span>
              <div>
                <h4>Repeat Recursively</h4>
                <p>
                  Apply the same process to each child node
                  until a stopping condition is reached.
                </p>
              </div>
            </div>
          </div>

          <div className="important-note">
            <strong>Recursive Partitioning</strong>
            <p>
              This repeated process of dividing the dataset into
              smaller regions is called Recursive Partitioning.
            </p>
          </div>
        </div>

        {/* 6. STOPPING CONDITIONS */}
        <div className="split-content">
          <h3>6. Does the Tree Always Continue Splitting?</h3>

          <p>
            No. A Decision Tree uses stopping conditions and
            split constraints to control its growth and reduce
            the risk of overfitting.
          </p>

          <div className="stopping-grid">
            <div className="stopping-card">
              <h4>Maximum Depth</h4>
              <p>
                Stop when the tree reaches a predefined depth.
              </p>
            </div>

            <div className="stopping-card">
              <h4>Minimum Samples Split</h4>
              <p>
                A node must contain at least a specified number
                of samples before it can be split.
              </p>
            </div>

            <div className="stopping-card">
              <h4>Minimum Samples per Leaf</h4>
              <p>
                Require each resulting leaf to contain a minimum
                number of observations. Splits that violate this
                constraint are not allowed.
              </p>
            </div>

            <div className="stopping-card">
              <h4>Minimum Impurity Decrease</h4>
              <p>
                Only perform a split if it improves the objective
                by at least a specified amount.
              </p>
            </div>

            <div className="stopping-card">
              <h4>Pure Node</h4>
              <p>
                In classification, stop when all observations
                belong to the same target class.
              </p>
            </div>

            <div className="stopping-card">
              <h4>Pruning</h4>
              <p>
                Remove unnecessary branches from a tree to
                reduce complexity and improve generalization.
              </p>
            </div>
          </div>

          <div className="important-note">
            <strong>Pre-pruning vs. Post-pruning</strong>
            <p>
              Pre-pruning restricts tree growth while the tree
              is being constructed, using conditions such as
              maximum depth or minimum samples per leaf.
              Post-pruning removes branches from an already
              grown tree when they do not contribute enough
              to predictive performance.
            </p>
          </div>
        </div>

        {/* 7. GREEDY SEARCH */}
        <div className="split-content">
          <h3>7. An Important Limitation: Greedy Search</h3>

          <p>
            Most standard Decision Tree algorithms use a greedy
            approach. At each node, the algorithm chooses the
            best split according to the current splitting criterion,
            without searching through every possible complete tree.
          </p>

          <p>
            Therefore, a locally optimal split does not necessarily
            lead to the globally optimal tree. This is one reason
            why Decision Trees can be sensitive to small changes
            in the training data.
          </p>
        </div>

        {/* 8. ALGORITHM COMPARISON */}
        <div className="split-content">
          <h3>8. Different Algorithms, Different Splitting Strategies</h3>

          <p>
            Different Decision Tree algorithms use different
            splitting criteria and strategies.
          </p>

          <div className="comparison-table-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Algorithm</th>
                  <th>Main Splitting Strategy</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>ID3</td>
                  <td>Information Gain (Entropy)</td>
                </tr>
                <tr>
                  <td>C4.5</td>
                  <td>Gain Ratio</td>
                </tr>
                <tr>
                  <td>CART</td>
                  <td>
                    Gini for classification; squared-error criteria
                    for regression
                  </td>
                </tr>
                <tr>
                  <td>CHAID</td>
                  <td>Chi-square-based statistical tests</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 01.6 / CLASS PROBABILITIES */}
      <section className="theory-section probability-section">
        <p className="eyebrow">01.6 / CLASS PROBABILITIES</p>

        <h2>Class Probabilities in Decision Trees</h2>

        <p className="section-description">
          Classification Trees can produce probability estimates
          in addition to predicting class labels. These estimates
          describe the distribution of training samples among
          the classes within a prediction leaf.
        </p>

        <div className="split-content">
          <h3>1. From Class Labels to Probabilities</h3>

          <p>
            When a sample reaches a leaf node, a classification tree
            can estimate the probability of each class by examining
            the training samples that reached that same leaf.
          </p>

          <p>
            For example, suppose a leaf contains 100 training samples:
          </p>

          <ul>
            <li>80 positive examples</li>
            <li>20 negative examples</li>
          </ul>

          <p>
            The estimated probability of each class is calculated
            using the proportion of samples belonging to that class.
          </p>
        </div>

        <div className="split-content">
          <h3>2. How Are Class Probabilities Calculated?</h3>

          <p>
            The probability estimate for a class is the number of
            training samples belonging to that class divided by
            the total number of training samples in the leaf.
          </p>

          <div className="formula-block">
            <span className="formula-label">CLASS PROBABILITY</span>

            <p className="equation">
              P(Class | Leaf) = N<sub>class</sub> / N<sub>leaf</sub>
            </p>
          </div>

          <p>For our example:</p>

          <div className="formula-block">
            <span className="formula-label">POSITIVE CLASS</span>
            <p className="equation">
              P(Positive | Leaf) = 80 / 100 = 0.8 = 80%
            </p>

            <span className="formula-label">NEGATIVE CLASS</span>
            <p className="equation">
              P(Negative | Leaf) = 20 / 100 = 0.2 = 20%
            </p>
          </div>
        </div>

        <div className="split-content">
          <h3>3. Understanding the Leaf Distribution</h3>

          <p>
            The following example illustrates how the training samples
            are distributed between the two classes inside one leaf.
          </p>

          <div className="probability-example">
            <div className="probability-example-header">
              <strong>Example Leaf Distribution</strong>
              <span>100 training samples</span>
            </div>

            <div className="probability-example-row">
              <span>Positive</span>
              <strong>80% (80 samples)</strong>
            </div>

            <div className="probability-example-track">
              <div className="positive-fill" />
            </div>

            <div className="probability-example-row">
              <span>Negative</span>
              <strong>20% (20 samples)</strong>
            </div>

            <div className="probability-example-track">
              <div className="negative-fill" />
            </div>

            <div className="probability-example-result">
              <span>Predicted Class</span>
              <strong>Positive</strong>
            </div>
          </div>

          <p>
            Since Positive has the highest proportion of samples
            in this leaf, the predicted class is Positive.
            Its estimated class probability is 0.8.
          </p>
        </div>

        <div className="split-content">
          <h3>4. Predicted Class vs. Class Probability</h3>

          <p>
            These two concepts are related, but they are not the same:
          </p>

          <ul>
            <li>
              <strong>Predicted Class:</strong> The class selected
              by the model, typically the class with the highest
              estimated probability.
            </li>
            <li>
              <strong>Class Probability:</strong> The estimated
              proportion of samples belonging to each class
              within the reached leaf.
            </li>
          </ul>

          <p>
            In our example, the predicted class is Positive,
            while the estimated probabilities are 80% Positive
            and 20% Negative.
          </p>
        </div>

        <div className="important-note">
          <strong>Important Consideration</strong>
          <p>
            These probabilities are estimates based on the training
            samples within a leaf. They do not automatically mean
            that the model will be correct in exactly 80% of future
            predictions. Probability calibration and generalization
            are separate considerations.
          </p>
        </div>
      </section>

      {/* 01.7 / INTERACTIVE EXPERIMENT */}
      <section className="theory-section">
        <p className="eyebrow">01.7 / INTERACTIVE EXPERIMENT</p>

        <h2>Explore How a Decision Tree Makes Predictions</h2>

        <p className="section-description">
          Experiment with different input values and observe how
          a Decision Tree follows its decision rules, reaches a
          prediction leaf, and estimates class probabilities.
        </p>

        <DecisionTreeExplorer />
      </section>

      {/* PROJECT MODULES */}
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
            Study how decision tree algorithms select features,
            evaluate splitting criteria, and construct decision rules.
          </p>
          <Link to="/algorithms/decision-tree/algorithms">
            Explore Algorithms →
          </Link>
        </div>

        <div className="module-card">
          <span>03 / EXPERIMENTS</span>
          <h3>Experiments</h3>
          <p>
            Explore model behavior through datasets, visualizations,
            and practical experiments.
          </p>
          <Link to="/experiments/decision-tree">
            Explore Experiments →
          </Link>
        </div>

        <div className="module-card">
          <span>04 / IMPLEMENTATION</span>
          <h3>Implementation</h3>
          <p>
            Build Decision Tree models from scratch and explore
            practical implementations using machine learning libraries.
          </p>
          <Link to="/implementation/decision-tree">
            Explore Implementation →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default DecisionTree;