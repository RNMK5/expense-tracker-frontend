import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: "▣" },
  { to: "/transactions", label: "Transactions", icon: "⇅" },
  { to: "/reports", label: "Reports", icon: "◫" },
  { to: "/insights", label: "Insights", icon: "◎" },
  { to: "/profile", label: "Profile", icon: "◉" },
];

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div>
        <div className="brand-card">
          <div className="brand-badge">₹</div>
          <div>
            <h1>SpendWise</h1>
            <p>Personal Finance Tracker</p>
          </div>
        </div>

        <nav className="nav-links">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link-active" : "nav-link"
              }
            >
              <span>{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="upgrade-card">
        <p className="eyebrow">Monthly Report</p>
        <h3>Stay ahead of your spending.</h3>
        <p>Track trends, spot overspending, and review your savings every month.</p>
      </div>
    </aside>
  );
};

export default Sidebar;