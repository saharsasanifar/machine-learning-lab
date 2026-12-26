import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import AlgorithmPage from "./pages/AlgorithmPage";

import { navigation } from "./config/navigation";

// Decision Tree
import DecisionTree from "./pages/DecisionTree";
import MathematicalFoundations from "./pages/MathematicalFoundations";
import DecisionTreeAlgorithms from "./pages/DecisionTreeAlgorithms";
import GiniImpurity from "./pages/GiniImpurity";
import Entropy from "./pages/Entropy";

// Random Forest
import RandomForest from "./pages/RandomForest";
import RandomForestFoundations from "./pages/RandomForestFoundations";
import RandomForestAlgorithms from "./pages/RandomForestAlgorithms";
import RandomForestImplementations from "./pages/RandomForestImplementations";
import RandomForestExperiments from "./pages/RandomForestExperiments";

// Central Workspaces
import Implementation from "./pages/Implementation";
import Experiments from "./pages/Experiments";

// Decision Tree Workspaces
import DecisionTreeImplementation from "./pages/DecisionTreeImplementation";
import DecisionTreeExperiments from "./pages/DecisionTreeExperiments";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Decision Tree */}
        <Route
          path="/algorithms/decision-tree"
          element={<DecisionTree />}
        />

        <Route
          path="/algorithms/decision-tree/foundations"
          element={<MathematicalFoundations />}
        />

        <Route
          path="/algorithms/decision-tree/algorithms"
          element={<DecisionTreeAlgorithms />}
        />

        <Route
          path="/algorithms/decision-tree/gini-impurity"
          element={<GiniImpurity />}
        />

        <Route
          path="/algorithms/decision-tree/entropy"
          element={<Entropy />}
        />

        {/* Random Forest */}
        <Route
          path="/algorithms/random-forest"
          element={<RandomForest />}
        />

        <Route
          path="/algorithms/random-forest/foundations"
          element={<RandomForestFoundations />}
        />

        <Route
          path="/algorithms/random-forest/algorithms"
          element={<RandomForestAlgorithms />}
        />

        {/* Central Implementation */}
        <Route
          path="/implementation"
          element={<Implementation />}
        />

        <Route
          path="/implementation/decision-tree"
          element={<DecisionTreeImplementation />}
        />

        <Route
          path="/implementation/random-forest"
          element={<RandomForestImplementations />}
        />

        {/* Central Experiments */}
        <Route
          path="/experiments"
          element={<Experiments />}
        />

        <Route
          path="/experiments/decision-tree"
          element={<DecisionTreeExperiments />}
        />

        <Route
          path="/experiments/random-forest"
          element={<RandomForestExperiments />}
        />

        {/* Other Algorithms */}
        {navigation.flatMap((category) =>
          (category.children ?? [])
            .filter(
              (item) =>
                item.path?.startsWith("/algorithms/") &&
                item.path !== "/algorithms/decision-tree" &&
                item.path !== "/algorithms/random-forest"
            )
            .map((item) => (
              <Route
                key={item.path}
                path={item.path}
                element={<AlgorithmPage />}
              />
            ))
        )}

        {/* Legacy Routes */}
        <Route
          path="/algorithms/random-forest/implementations"
          element={
            <Navigate to="/implementation/random-forest" replace />
          }
        />

        <Route
          path="/algorithms/random-forest/experiments"
          element={
            <Navigate to="/experiments/random-forest" replace />
          }
        />

        {/* Fallback */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Route>
    </Routes>
  );
}

export default App;