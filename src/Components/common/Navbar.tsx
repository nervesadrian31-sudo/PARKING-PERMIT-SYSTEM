import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const notifications = [
    {
      id: 1,
      title: "New Registration",
      message: "A student has submitted a motorcycle parking registration.",
      time: "5 minutes ago",
    },
    {
      id: 2,
      title: "Payment Recorded",
      message: "A student's parking payment has been recorded.",
      time: "30 minutes ago",
    },
    {
      id: 3,
      title: "Document Submitted",
      message: "A student has uploaded their required documents.",
      time: "1 hour ago",
    },
  ];

  function handleSettings() {
    setShowProfileMenu(false);
    setShowNotifications(false);
    navigate("/settings");
  }

  function handleLogout() {
    if (isLoggingOut) return;

    setShowProfileMenu(false);
    setShowNotifications(false);
    setIsLoggingOut(true);

    // Redirect after the motorcycle passes.
    setTimeout(() => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }, 1900);
  }

  return (
    <>
      <nav className="relative z-40 flex min-h-20 w-full min-w-0 items-center justify-between gap-3 border-b border-gray-200 bg-white px-3 py-3 shadow-sm sm:px-5 md:px-6 lg:px-8">
        {/* Left Section */}
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-sm font-bold text-blue-950 sm:text-lg md:text-xl">
            Valley High Academy, Inc.
          </h1>

          <p className="mt-1 hidden text-xs text-gray-500 sm:block">
            Motorcycle Parking Permit Management System
          </p>

          <p className="mt-1 text-[10px] text-gray-500 sm:hidden">
            Motorcycle Parking System
          </p>
        </div>

        {/* Right Section */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4 md:gap-5">
          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfileMenu(false);
              }}
              className="relative rounded-lg p-2 text-xl text-gray-600 transition hover:bg-gray-100 hover:text-blue-700 sm:p-2.5 sm:text-2xl"
              aria-label="Toggle notifications"
              aria-expanded={showNotifications}
            >
              ♧

              <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {notifications.length}
              </span>
            </button>

            {/* Notification Popup */}
            <AnimatePresence>
              {showNotifications && (
                <>
                  <motion.button
                    type="button"
                    aria-label="Close notifications"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowNotifications(false)}
                    className="fixed inset-0 z-40 cursor-default bg-black/20 sm:bg-transparent"
                  />

                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-12 z-50 w-[min(20rem,calc(100vw-1.5rem))] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl sm:top-14"
                  >
                    <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">
                      <h2 className="font-bold text-blue-950">
                        Notifications
                      </h2>

                      <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-700">
                        {notifications.length} New
                      </span>
                    </div>

                    <div className="max-h-[60vh] overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className="border-b border-gray-100 px-4 py-4 transition hover:bg-gray-50"
                        >
                          <div className="flex gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                              🔔
                            </div>

                            <div className="min-w-0 flex-1">
                              <h3 className="break-words text-sm font-semibold text-gray-800">
                                {notification.title}
                              </h3>

                              <p className="mt-1 break-words text-xs leading-relaxed text-gray-500">
                                {notification.message}
                              </p>

                              <p className="mt-2 text-[11px] text-blue-600">
                                {notification.time}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-3 text-center">
                      <button
                        type="button"
                        onClick={() => setShowNotifications(false)}
                        className="text-sm font-semibold text-blue-700 transition hover:text-blue-900 hover:underline"
                      >
                        Close Notifications
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Admin Profile Dropdown */}
          <div className="relative border-l border-gray-200 pl-3 sm:pl-5">
            <button
              type="button"
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowNotifications(false);
              }}
              aria-label="Open administrator menu"
              aria-expanded={showProfileMenu}
              className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-gray-100 sm:gap-3 sm:p-2"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-950 text-sm font-bold text-white transition sm:h-10 sm:w-10">
                A
              </div>

              <div className="hidden text-left sm:block">
                <p className="text-sm font-semibold text-gray-800">
                  Administrator
                </p>

                <p className="text-xs text-gray-500">
                  System Admin
                </p>
              </div>

              <motion.span
                animate={{ rotate: showProfileMenu ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="hidden text-xs text-gray-500 sm:block"
              >
                ▼
              </motion.span>
            </button>

            {/* Profile Dropdown */}
            <AnimatePresence>
              {showProfileMenu && (
                <>
                  <motion.button
                    type="button"
                    aria-label="Close administrator menu"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowProfileMenu(false)}
                    className="fixed inset-0 z-40 cursor-default"
                  />

                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-14 z-50 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl"
                  >
                    {/* Profile Header */}
                    <div className="border-b border-gray-100 bg-gray-50 px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-950 font-bold text-white">
                          A
                        </div>

                        <div>
                          <p className="text-sm font-bold text-gray-800">
                            Administrator
                          </p>

                          <p className="text-xs text-gray-500">
                            System Admin
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Settings Button */}
                    <motion.button
                      type="button"
                      onClick={handleSettings}
                      whileHover={{
                        x: 4,
                        backgroundColor: "#eff6ff",
                      }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-gray-700"
                    >
                      <motion.span
                        className="text-lg"
                        whileHover={{ rotate: 90 }}
                        transition={{ duration: 0.3 }}
                      >
                        ⚙
                      </motion.span>

                      <span className="font-medium">Settings</span>

                      <motion.span
                        className="ml-auto text-gray-400"
                        initial={{ opacity: 0, x: -5 }}
                        whileHover={{ opacity: 1, x: 0 }}
                      >
                        →
                      </motion.span>
                    </motion.button>

                    <div className="border-t border-gray-100" />

                    {/* Logout Button */}
                    <motion.button
                      type="button"
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      whileHover={{
                        x: 4,
                        backgroundColor: "#fef2f2",
                      }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-gray-700 disabled:cursor-wait"
                    >
                      <motion.span
                        className="text-lg"
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        ↪
                      </motion.span>

                      <span className="font-semibold">Logout</span>

                      <motion.span
                        className="ml-auto text-gray-400"
                        initial={{ opacity: 0, x: -5 }}
                        whileHover={{ opacity: 1, x: 0 }}
                      >
                        →
                      </motion.span>
                    </motion.button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      {/* WHITE SCREEN MOTORCYCLE LOGOUT ANIMATION */}
      <AnimatePresence>
        {isLoggingOut && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[100] overflow-hidden bg-white"
          >
            {/* Motorcycle Passing RIGHT TO LEFT */}
            <motion.div
              initial={{ x: "110vw" }}
              animate={{ x: "-110vw" }}
              transition={{
                duration: 1.0,
                ease: "linear",
              }}
              className="absolute left-0 top-1/2 -translate-y-1/2 text-6xl sm:text-7xl"
            >
              🏍️
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
