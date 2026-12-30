
import { useState } from "react";

export default function Navbar() {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    {
      id: 1,
      title: "New Registration",
      message:
        "A student has submitted a motorcycle parking registration.",
      time: "5 minutes ago",
    },
    {
      id: 2,
      title: "Payment Recorded",
      message:
        "A student's parking payment has been recorded.",
      time: "30 minutes ago",
    },
    {
      id: 3,
      title: "Document Submitted",
      message:
        "A student has uploaded their required documents.",
      time: "1 hour ago",
    },
  ];

  return (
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

        {/* Notification Container */}
        <div className="relative">

          {/* Notification Button */}
          <button
            type="button"
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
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
          {showNotifications && (
            <>
              {/* Mobile Outside Click Overlay */}
              <button
                type="button"
                aria-label="Close notifications"
                onClick={() => setShowNotifications(false)}
                className="fixed inset-0 z-40 cursor-default bg-black/20 sm:bg-transparent"
              />

              <div className="absolute right-0 top-12 z-50 w-[min(20rem,calc(100vw-1.5rem))] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl sm:top-14">

                {/* Popup Header */}
                <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">
                  <h2 className="font-bold text-blue-950">
                    Notifications
                  </h2>

                  <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-700">
                    {notifications.length} New
                  </span>
                </div>

                {/* Notification List */}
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

                {/* Popup Footer */}
                <div className="p-3 text-center">
                  <button
                    type="button"
                    onClick={() => setShowNotifications(false)}
                    className="text-sm font-semibold text-blue-700 transition hover:text-blue-900 hover:underline"
                  >
                    Close Notifications
                  </button>
                </div>

              </div>
            </>
          )}

        </div>

        {/* Admin Profile */}
        <div className="flex shrink-0 items-center gap-2 border-l border-gray-200 pl-3 sm:gap-3 sm:pl-5">

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-950 text-sm font-bold text-white sm:h-10 sm:w-10">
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
