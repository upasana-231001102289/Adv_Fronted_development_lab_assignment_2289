
import { Download, Menu, CalendarDays } from "lucide-react";

function Header({
  exportCSV,
  menuOpen,
  setMenuOpen,
  selectedMonth,
  setSelectedMonth
}) {
  return (
    <>
      <header className="topbar">
        <div className="header-left">

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu />
          </button>

          <div>
            <p className="welcome-text">WELCOME BACK</p>
            <h1>Financial Overview</h1>
          </div>

        </div>

        <button className="export-btn" onClick={exportCSV}>
          <Download size={17} />
          Export CSV
        </button>
      </header>

      <div className="month-selector">
        <div>
          <CalendarDays size={18} />
          <span>Monthly Overview</span>
        </div>

        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        />
      </div>
    </>
  );
}

export default Header;
