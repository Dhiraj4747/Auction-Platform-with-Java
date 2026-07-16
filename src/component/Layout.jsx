import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import {
  LineChart, Gavel, ClipboardList, BarChart3,
  Menu, Bell, Search, User, Settings, LogOut,
} from "lucide-react";

import { COLORS } from "../colors";

const NAV_ITEMS = [
  { key: "market", label: "Market Watch", icon: LineChart, path: "/dashboard" },
  { key: "floor", label: "Auction Floor", icon: Gavel, path: "/auction-floor" },
  { key: "orders", label: "Order Entry", icon: ClipboardList, path: "/order-entry" },
  { key: "reports", label: "Reports", icon: BarChart3, path: "/reports" },
];

const SIDEBAR_WIDTH = 232;

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  // Controls whether the sidebar is shown at all. Persisted so it stays
  // the way the user left it as they move between pages.
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    const saved = localStorage.getItem("sidebarOpen");
    return saved === null ? true : saved === "true";
  });

  useEffect(() => {
    localStorage.setItem("sidebarOpen", String(sidebarOpen));
  }, [sidebarOpen]);

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setShowProfileMenu(false);
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    navigate("/login");
  };

  const menuItemStyle = {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "12px 16px",
    cursor: "pointer",
    color: COLORS.parchment,
    fontSize: 14,
    transition: "background 0.2s ease",
  };

  const activeKey = NAV_ITEMS.find((item) => location.pathname.startsWith(item.path))?.key;

  return (
    <div style={{
      display: "flex", minHeight: "100vh", width: "100%",
      background: COLORS.ink, color: COLORS.parchment, fontFamily: "Inter, sans-serif",
    }}>
      {/* Sidebar — mounted once here, present on every route rendered through <Outlet /> */}
      <aside style={{
        width: sidebarOpen ? SIDEBAR_WIDTH : 0,
        flexShrink: 0,
        background: COLORS.ink2,
        borderRight: sidebarOpen ? `1px solid ${COLORS.hairline}` : "none",
        overflow: "hidden",
        transition: "width .18s ease",
      }}>
        <div style={{ width: SIDEBAR_WIDTH, display: "flex", flexDirection: "column", height: "100%" }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "22px 20px", borderBottom: `1px solid ${COLORS.hairline}`,
          }}>
            <span style={{ width: 11, height: 11, background: COLORS.brass, transform: "rotate(45deg)", flexShrink: 0 }} />
            <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 19 }}>Auctra</span>
          </div>

          <nav style={{ padding: "16px 12px", display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeKey === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => navigate(item.path)}
                  title={item.label}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "12px 14px",
                    background: isActive ? COLORS.ink3 : "transparent",
                    borderLeft: isActive ? `2px solid ${COLORS.brass}` : "2px solid transparent",
                    color: isActive ? COLORS.parchment : COLORS.stone,
                    border: "none", borderLeftWidth: 2,
                    fontSize: 14, fontFamily: "Inter, sans-serif",
                    cursor: "pointer", textAlign: "left", width: "100%",
                    transition: "background .15s ease, color .15s ease",
                  }}
                >
                  <Icon size={17} strokeWidth={1.75} style={{ flexShrink: 0 }} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Topbar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "16px 28px", borderBottom: `1px solid ${COLORS.hairline}`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* Open/close toggle — always visible, works from any page */}
            <button
              onClick={() => setSidebarOpen((v) => !v)}
              title={sidebarOpen ? "Close sidebar" : "Open sidebar"}
              style={{
                background: COLORS.ink2, border: `1px solid ${COLORS.hairline}`,
                color: COLORS.parchment, width: 36, height: 36, borderRadius: 2,
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", flexShrink: 0,
              }}
            >
              <Menu size={17} />
            </button>

            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              background: COLORS.ink2, border: `1px solid ${COLORS.hairline}`,
              padding: "8px 14px", borderRadius: 2, width: 280,
            }}>
              <Search size={15} color={COLORS.stoneDim} />
              <input
                placeholder="Search lots, orders, clients…"
                style={{ background: "transparent", border: "none", outline: "none", color: COLORS.parchment, fontSize: 13.5, width: "100%" }}
              />
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Bell size={18} color={COLORS.stone} />
            <div ref={menuRef} style={{ position: "relative" }}>
              <div
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                style={{
                  width: 36, height: 36, borderRadius: "50%", background: COLORS.brass,
                  color: COLORS.ink, display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 600, cursor: "pointer", userSelect: "none",
                }}
              >
                TP
              </div>

              {showProfileMenu && (
                <div style={{
                  position: "absolute", top: 45, right: 0, width: 220,
                  background: COLORS.ink2, border: `1px solid ${COLORS.hairline}`,
                  borderRadius: 8, overflow: "hidden",
                  boxShadow: "0 10px 30px rgba(0,0,0,.35)", zIndex: 1000,
                }}>
                  <div style={{ padding: "14px", borderBottom: `1px solid ${COLORS.hairline}` }}>
                    <div style={{ color: COLORS.parchment, fontWeight: 600 }}>Tushar Patil</div>
                    <div style={{ color: COLORS.stoneDim, fontSize: 13 }}>Admin</div>
                  </div>
                  <div style={menuItemStyle}><User size={16} />My Profile</div>
                  <div style={menuItemStyle}><Settings size={16} />Settings</div>
                  <div onClick={handleLogout} style={{ ...menuItemStyle, color: "#ef4444" }}>
                    <LogOut size={16} />Logout
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Routed page content renders here — sidebar above never unmounts */}
        <div style={{ padding: 32, overflowY: "auto", flex: 1 }}>
          <Outlet />
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        input::placeholder { color: ${COLORS.stoneDim}; }
        input:focus, select:focus { border-color: ${COLORS.brassDim} !important; }
      `}</style>
    </div>
  );
}