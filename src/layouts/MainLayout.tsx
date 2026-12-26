
import { useState } from "react";
import {
  NavLink,
  Outlet,
  useLocation,
} from "react-router-dom";

import { navigation } from "../config/navigation";
import type { NavItem } from "../config/navigation";

function MainLayout() {
  const location = useLocation();

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const [openMenus, setOpenMenus] = useState<
    Record<string, boolean>
  >({
    "Supervised Learning": true,
    "Decision Tree":
      location.pathname.startsWith(
        "/algorithms/decision-tree"
      ),
    "Random Forest":
      location.pathname.startsWith(
        "/algorithms/random-forest"
      ),
  });

  function toggleMenu(label: string) {
    setOpenMenus((previous) => ({
      ...previous,
      [label]: !previous[label],
    }));
  }

  function findCurrentPage(items: NavItem[]): string {
    for (const item of items) {
      if (item.path === location.pathname) {
        return item.label;
      }

      if (item.children) {
        const result = findCurrentPage(item.children);

        if (result) return result;
      }
    }

    return "";
  }

  const currentTitle =
    location.pathname === "/"
      ? "Overview"
      : findCurrentPage(navigation) || "ML Lab";

  function renderMenuItem(item: NavItem, depth = 0) {
    const hasChildren = Boolean(item.children?.length);
    const isOpen = Boolean(openMenus[item.label]);

    return (
      <div
        key={item.label}
        className={
          depth === 0 ? "nav-category" : "nav-parent"
        }
      >
        <div className="nav-parent-row">
          {item.path ? (
            <NavLink
              to={item.path}
              end
              className={({ isActive }) =>
                isActive
                  ? "nav-item active"
                  : "nav-item"
              }
            >
              {item.label}
            </NavLink>
          ) : (
            <button
              type="button"
              className="category-toggle"
              onClick={() => toggleMenu(item.label)}
              aria-expanded={isOpen}
            >
              {item.label}
            </button>
          )}

          {hasChildren && (
            <button
              type="button"
              className={`dropdown-arrow ${
                isOpen ? "open" : ""
              }`}
              onClick={() => toggleMenu(item.label)}
              aria-label={`Toggle ${item.label} submenu`}
              aria-expanded={isOpen}
            >
              <span className="chevron-icon"></span>
            </button>
          )}
        </div>

        {hasChildren && isOpen && (
          <div
            className={
              depth === 0
                ? "category-children"
                : "submenu"
            }
          >
            {item.children?.map((child) =>
              renderMenuItem(child, depth + 1)
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`app ${
        isSidebarOpen ? "" : "sidebar-collapsed"
      }`}
    >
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

        <nav className="workspace-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? "nav-item active"
                : "nav-item"
            }
          >
            Overview
          </NavLink>

          {navigation.map((item) =>
            renderMenuItem(item)
          )}
        </nav>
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
          <span>
            Machine Learning Lab / {currentTitle}
          </span>

          <span className="status">
            ● Research Mode
          </span>
        </header>

        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
