
import { useState } from "react";

export default function Navbar() {
  const [showNotifications, setShowNotifications] = useState(false);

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

  return (
    <nav className="h-20 bg-white border-b border-gray-200 px-6 flex items-center justify-between shadow-sm">

      {/* Left Section */}
      <div>
        <h1 className="text-lg md:text-xl font-bold text-blue-950">
          Valley High Academy, Inc.
        </h1>

        <p className="text-xs text-gray-500">
          Motorcycle Parking Permit Management System
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">

        {/* Notification Container */}
        <div className="relative">

          {/* Notification Button */}
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative text-gray-600 hover:text-blue-700 text-2xl p-2 rounded-lg hover:bg-gray-100 transition"
            aria-label="Toggle notifications"
            aria-expanded={showNotifications}
          >
            ♧

            <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
              3
            </span>
          </button>

          {/* Notification Popup */}
          {showNotifications && (
            <div className="absolute right-0 top-14 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden">

              {/* Popup Header */}
              <div className="px-4 py-4 border-b flex items-center justify-between">
                <h2 className="font-bold text-blue-950">
                  Notifications
                </h2>

                <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">
                  3 New
                </span>
              </div>

              {/* Notification List */}
              <div className="max-h-80 overflow-y-auto">

                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className="px-4 py-4 border-b hover:bg-gray-50 transition cursor-pointer"
                  >
                    <div className="flex gap-3">

                      <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center">
                        🔔
                      </div>

                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-gray-800">
                          {notification.title}
                        </h3>

                        <p className="text-xs text-gray-500 mt-1">
                          {notification.message}
                        </p>

                        <p className="text-[11px] text-blue-600 mt-2">
                          {notification.time}
                        </p>
                      </div>

                    </div>
                  </div>
                ))}

              </div>

              {/* Popup Footer */}
              <div className="p-3 text-center">
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-sm text-blue-700 font-semibold hover:underline"
                >
                  Close Notifications
                </button>
              </div>

            </div>
          )}

        </div>

        {/* Admin Profile */}
        <div className="flex items-center gap-3 border-l pl-5">
          <div className="w-10 h-10 rounded-full bg-blue-950 text-white flex items-center justify-center font-bold">
            A
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
              Administrator
            </p>

            <p className="text-xs text-gray-500">
              System Admin
            </p>
          </div>
        </div>

      </div>
    </nav>
  );
}
