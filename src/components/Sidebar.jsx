
import {
  Wallet,
  LayoutDashboard,
  TrendingUp,
  Receipt,
  X
} from "lucide-react";

function Sidebar({ menuOpen, setMenuOpen }) {
  return (
    <>
      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="logo">
          <div className="logo-icon">
            <Wallet size={24} />
          </div>

          <span>
            FinTrack<span className="logo-dot">.</span>
          </span>

          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
          >
            <X />
          </button>
        </div>

        <div className="sidebar-label">MENU</div>

        <nav>
          <a
            href="#dashboard"
            className="nav-item active"
            onClick={() => setMenuOpen(false)}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </a>

          <a
            href="#transactions"
            className="nav-item"
            onClick={() => setMenuOpen(false)}
          >
            <Receipt size={19} />
            Transactions
          </a>

          <a
            href="#analytics"
            className="nav-item"
            onClick={() => setMenuOpen(false)}
          >
            <TrendingUp size={19} />
            Analytics
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">U</div>

          <div>
            <h4>My Account</h4>
            <p>Personal Finance</p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
