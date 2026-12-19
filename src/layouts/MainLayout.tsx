import { NavLink, Outlet, useLocation } from "react-router-dom";

function MainLayout() {
  const location = useLocation();

  const pageTitles: Record<string, string> = {
    "/": "Overview",
    "/algorithms/decision-tree": "Decision Tree",
    "/algorithms/decision-tree/foundations": "Mathematical Foundations",
  };

  const currentTitle = pageTitles[location.pathname] ?? "ML Lab";

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">◈</span>
          <div>
            <h2>ML LAB</h2>
            <small>Research Workspace</small>
          </div>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <nav>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            Overview
          </NavLink>

          <NavLink
            to="/algorithms/decision-tree"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            Decision Tree
          </NavLink>

          <NavLink
            to="/algorithms/decision-tree/foundations"
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            Mathematical Foundations
          </NavLink>
        </nav>

        <div className="sidebar-bottom">
          <p>ACTIVE PROJECT</p>
          <strong>Decision Tree Lab</strong>
          <small>Machine Learning Research</small>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <span>Machine Learning Lab / {currentTitle}</span>
          <span className="status">● Research Mode</span>
        </header>

        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
