
import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import DecisionTree from "./pages/DecisionTree";
import MathematicalFoundations from "./pages/MathematicalFoundations";
import DecisionTreeAlgorithms from "./pages/DecisionTreeAlgorithms";
import GiniImpurity from "./pages/GiniImpurity";
import Entropy from "./pages/Entropy";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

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

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
