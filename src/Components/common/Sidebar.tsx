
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
  return (
    <aside className="w-64 min-h-screen bg-blue-950 text-white flex flex-col shadow-xl">

      {/* Logo and School Name */}
      <div className="p-6 border-b border-blue-900">
        <div className="flex items-center gap-3">

          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-950 font-bold text-xl">
            VHA
          </div>

          <div>
            <h1 className="font-bold text-lg">
              Valley High
            </h1>

            <p className="text-blue-300 text-xs">
              Academy, Inc.
            </p>
          </div>

        </div>
      </div>

      {/* Menu */}
      <div className="px-4 py-6 flex-1">

        <p className="text-blue-300 text-xs uppercase tracking-widest font-semibold mb-4 px-3">
          Main Menu
        </p>

        <div className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all ${
                activePage === item.id
                  ? "bg-white text-blue-950 font-bold shadow-md"
                  : "text-blue-100 hover:bg-blue-900"
              }`}
            >
              <span className="text-lg w-6 text-center">
                {item.icon}
              </span>

              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Logout */}
      <div className="p-4 border-t border-blue-900">
        <button
          onClick={() => {
            window.location.href = "/login";
          }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-red-300 hover:bg-blue-900 transition"
        >
          <span className="text-lg">↪</span>
          Logout
        </button>

        <p className="text-center text-blue-400 text-xs mt-4">
          Motorcycle Parking System
        </p>
      </div>

    </aside>
  );
}
