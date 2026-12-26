import { useLocation } from "react-router-dom";
import { navigation } from "../config/navigation";

function AlgorithmPage() {
  const location = useLocation();

  const category = navigation.find((group) =>
    group.children?.some(
      (item) => item.path === location.pathname
    )
  );

  const algorithm = category?.children?.find(
    (item) => item.path === location.pathname
  );

  return (
    <section className="algorithm-placeholder">
      <p className="algorithm-category">
        {category?.label}
      </p>

      <h1>{algorithm?.label ?? "Algorithm"}</h1>

      <p className="algorithm-description">
        This algorithm is currently under development.
      </p>

      <span className="development-status">
        ● In Development
      </span>
    </section>
  );
}

export default AlgorithmPage;