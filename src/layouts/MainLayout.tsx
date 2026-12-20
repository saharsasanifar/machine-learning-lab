
import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";

function MainLayout() {
  const location = useLocation();

  const isDecisionTreePage =
    location.pathname.startsWith("/algorithms/decision-tree");

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const [isDecisionTreeOpen, setIsDecisionTreeOpen] = useState(
    isDecisionTreePage
  );

  const pageTitles: Record<string, string> = {
    "/": "Overview",
    "/algorithms/decision-tree": "Decision Tree",
    "/algorithms/decision-tree/foundations":
      "Mathematical Foundations",
    "/algorithms/decision-tree/algorithms":
      "Decision Tree Algorithms",
    "/algorithms/decision-tree/implementations":
      "Implementations",
    "/algorithms/decision-tree/experiments":
      "Experiments",
  };

  const currentTitle = pageTitles[location.pathname] ?? "ML Lab";

  return (
    <div className={`app ${isSidebarOpen ? "" : "sidebar-collapsed"}`}>
      <aside className="sidebar">
        <button
          type="button"
          className="sidebar-toggle"
          onClick={() => setIsSidebarOpen(false)}
          aria-label="Collapse sidebar"
          title="Collapse sidebar"
        >
          <span className="chevron-icon"></span>
        </button>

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
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
            end
          >
            Overview
          </NavLink>

          <div className="nav-parent">
            <div className="nav-parent-row">
              <NavLink
                to="/algorithms/decision-tree"
                end
                className={({ isActive }) =>
                  isActive ? "nav-item active" : "nav-item"
                }
              >
                Decision Tree
              </NavLink>

              <button
                type="button"
                className={`dropdown-arrow ${
                  isDecisionTreeOpen ? "open" : ""
                }`}
                onClick={() =>
                  setIsDecisionTreeOpen((previous) => !previous)
                }
                aria-label="Toggle Decision Tree submenu"
                aria-expanded={isDecisionTreeOpen}
              >
                <span className="chevron-icon"></span>
              </button>
            </div>

            {isDecisionTreeOpen && (
              <div className="submenu">
                <NavLink
                  to="/algorithms/decision-tree/foundations"
                  className={({ isActive }) =>
                    isActive ? "nav-item active" : "nav-item"
                  }
                >
                  Mathematical Foundations
                </NavLink>

                <NavLink
                  to="/algorithms/decision-tree/algorithms"
                  className={({ isActive }) =>
                    isActive ? "nav-item active" : "nav-item"
                  }
                >
                  Decision Tree Algorithms
                </NavLink>

                <NavLink
                  to="/algorithms/decision-tree/implementations"
                  className={({ isActive }) =>
                    isActive ? "nav-item active" : "nav-item"
                  }
                >
                  Implementations
                </NavLink>

                <NavLink
                  to="/algorithms/decision-tree/experiments"
                  className={({ isActive }) =>
                    isActive ? "nav-item active" : "nav-item"
                  }
                >
                  Experiments
                </NavLink>
              </div>
            )}
          </div>
        </nav>

        <div className="sidebar-bottom">
          <p>ACTIVE PROJECT</p>
          <strong>Decision Tree Lab</strong>
          <small>Machine Learning Research</small>
        </div>
      </aside>

      {!isSidebarOpen && (
        <button
          type="button"
          className="sidebar-expand"
          onClick={() => setIsSidebarOpen(true)}
          aria-label="Expand sidebar"
          title="Open sidebar"
        >
          <span className="chevron-icon"></span>
        </button>
      )}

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
