
import { useState } from "react";

const menuItems = [
  { id: "dashboard", icon: "▦", label: "Dashboard" },
  { id: "registration", icon: "▤", label: "Registration Management" },
  { id: "payment", icon: "₱", label: "Payment Management" },
  { id: "permit", icon: "▣", label: "Permit Management" },
  { id: "notification", icon: "✉", label: "SMS Notifications" },
  { id: "students", icon: "♙", label: "Student Records" },
  { id: "reports", icon: "▥", label: "Reports" },
  { id: "settings", icon: "⚙", label: "Settings" },
];

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export default function Sidebar({
  activePage = "dashboard",
  setActivePage,
}: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  function handleNavigation(page: string) {
    setActivePage(page);
    setIsOpen(false);
  }

  function handleLogout() {
    window.location.href = "/login";
  }

  return (
    <>
      {/* Mobile Header */}
      <div className="sticky top-0 z-50 flex w-full items-center justify-between bg-blue-950 px-4 py-3 text-white shadow-md md:hidden">

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-sm font-bold text-blue-950">
            VHA
          </div>

          <div>
            <h1 className="text-sm font-bold">Valley High Academy</h1>
            <p className="text-xs text-blue-300">Admin Dashboard</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          className="rounded-lg border border-blue-800 px-3 py-2 text-xl transition hover:bg-blue-900"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex min-h-screen w-72 max-w-[85vw] flex-col
          bg-blue-950 text-white shadow-xl
          transition-transform duration-300
          md:sticky md:top-0 md:z-30 md:w-64 md:max-w-none
          md:translate-x-0
          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >
        {/* Logo and School Name */}
        <div className="border-b border-blue-900 p-6">
          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-xl font-bold text-blue-950">
              VHA
            </div>

            <div className="min-w-0">
              <h1 className="text-lg font-bold">
                Valley High
              </h1>

              <p className="text-xs text-blue-300">
                Academy, Inc.
              </p>
            </div>

          </div>
        </div>

        {/* Menu */}
        <div className="flex-1 overflow-y-auto px-4 py-6">

          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-blue-300">
            Main Menu
          </p>

          <div className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigation(item.id)}
                aria-current={activePage === item.id ? "page" : undefined}
                className={`
                  flex w-full items-center gap-3 rounded-lg
                  px-4 py-3 text-left text-sm
                  transition-all duration-200
                  ${
                    activePage === item.id
                      ? "bg-white font-bold text-blue-950 shadow-md"
                      : "text-blue-100 hover:bg-blue-900"
                  }
                `}
              >
                <span className="w-6 shrink-0 text-center text-lg">
                  {item.icon}
                </span>

                <span className="min-w-0">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Logout */}
        <div className="border-t border-blue-900 p-4">

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm text-red-300 transition hover:bg-blue-900"
          >
            <span className="text-lg">↪</span>
            Logout
          </button>

          <p className="mt-4 text-center text-xs text-blue-400">
            Motorcycle Parking System
          </p>
        </div>
      </aside>
    </>
  );
}
