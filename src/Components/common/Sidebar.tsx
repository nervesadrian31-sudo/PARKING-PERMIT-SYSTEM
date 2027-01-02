
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
  { id: "dashboard", icon: "▦", label: "Dashboard" },
  { id: "registration", icon: "▤", label: "Registration Management" },
  { id: "payment", icon: "₱", label: "Payment Management" },
  { id: "permit", icon: "▣", label: "Permit Management" },
  { id: "notification", icon: "✉", label: "SMS Notifications" },
  { id: "students", icon: "♙", label: "Student Records" },
  { id: "reports", icon: "▥", label: "Reports" },
];

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const logoutTransition = {
  duration: 0.7,
  ease: "easeOut" as const,
};

export default function Sidebar({
  activePage = "dashboard",
  setActivePage,
}: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  function handleNavigation(page: string) {
    setActivePage(page);
    setIsOpen(false);
  }

  function handleLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    setTimeout(() => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }, 2500);
  }

  return (
    <>
      {/* Logout Animation */}
      <AnimatePresence>
        {isLoggingOut && (
          <motion.div
            key="logout-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-5 text-center text-white"
            role="status"
            aria-live="polite"
          >
            {/* VHA Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 12,
              }}
              className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-white text-2xl font-extrabold text-blue-950 shadow-xl"
            >
              VHA
            </motion.div>

            {/* Logout Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...logoutTransition, delay: 0.2 }}
              className="text-2xl font-bold sm:text-3xl"
            >
              Logging Out...
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...logoutTransition, delay: 0.4 }}
              className="mt-3 text-sm text-blue-200"
            >
              Thank you for using Valley High Academy.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-2 text-xs text-blue-300"
            >
              See you again!
            </motion.p>

            {/* Motorcycle Road */}
            <div className="absolute bottom-28 left-0 h-2 w-full bg-gray-500/60">
              <div className="absolute left-0 top-1/2 w-full -translate-y-1/2 border-t-2 border-dashed border-white/80" />
            </div>

            {/* Moving Motorcycle */}
            <motion.div
              initial={{ x: "-20vw" }}
              animate={{ x: "120vw" }}
              transition={{
                duration: 2.2,
                ease: "linear",
                delay: 0.2,
              }}
              className="absolute bottom-[115px] left-0 text-5xl sm:text-7xl"
            >
              🏍️
            </motion.div>

            {/* Progress Bar */}
            <div className="absolute bottom-16 w-64 max-w-[75%]">
              <div className="h-2 overflow-hidden rounded-full bg-white/20">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: 2.2,
                    ease: "linear",
                  }}
                  className="h-full rounded-full bg-white"
                />
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-3 text-xs text-blue-200"
              >
                Securely ending your session...
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
      <AnimatePresence>
        {isOpen && (
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isOpen ? 0 : 0,
        }}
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
              <h1 className="text-lg font-bold">Valley High</h1>
              <p className="text-xs text-blue-300">Academy, Inc.</p>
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
                aria-current={
                  activePage === item.id ? "page" : undefined
                }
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

                <span className="min-w-0">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

      </motion.aside>
    </>
  );
}
