
import { useState } from "react";

import Sidebar from "../common/Sidebar";
import Navbar from "../common/Navbar";
import RegistrationManagement from "../registration/RegistrationManagement";
import PaymentManagement from "../payment/PaymentManagement";
import NotificationManagement from "../notification/NotificationManagement";
import PermitManagement from "../permit/PermitManagement";
import StudentRecords from "../admincontents/StudentRecord";
import Reports from "../admincontents/Reports";
import Settings from "../admincontents/Settings";


export default function AdminDashboard() {
  const [activePage, setActivePage] = useState("dashboard");

  function renderActivePage() {
    switch (activePage) {
      case "registration":
        return <RegistrationManagement />;

      case "payment":
        return <PaymentManagement />;

      case "notification":
        return <NotificationManagement />;

      case "permit":
        return <PermitManagement />;

      case "students":
        return <StudentRecords />;

      case "reports":
        return <Reports />;

      case "settings":
        return <Settings />;

      case "dashboard":
      default:
        return (
          <div className="w-full min-w-0">
            {/* Dashboard Header */}
            <div className="mb-6">
              <h1 className="text-xl font-bold text-blue-950 sm:text-2xl lg:text-3xl">
                Admin Dashboard
              </h1>

              <p className="mt-2 text-sm leading-relaxed text-gray-500 sm:text-base">
                Welcome to Valley High Academy Motorcycle
                Parking Permit Management System.
              </p>
            </div>

            {/* Welcome Card */}
            <div className="rounded-xl bg-white p-5 shadow-sm sm:p-6 lg:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-blue-950 sm:text-xl">
                    Welcome, Administrator!
                  </h2>

                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-500">
                    Manage student motorcycle registrations,
                    monitor parking payments, manage permits,
                    and prepare SMS notifications through
                    your administration dashboard.
                  </p>
                </div>

                <div className="flex h-16 w-16 shrink-0 items-center justify-center self-start rounded-xl bg-blue-100 text-3xl text-blue-950 sm:self-center">
                  ▦
                </div>
              </div>
            </div>

            {/* Quick Access */}
            <div className="mt-6">
              <h2 className="mb-4 text-lg font-bold text-blue-950">
                Management Sections
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                <button
                  type="button"
                  onClick={() => setActivePage("registration")}
                  className="rounded-xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-xl text-blue-800">
                    ▤
                  </div>

                  <h3 className="font-bold text-blue-950">
                    Registration Management
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Review and manage student registrations.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActivePage("payment")}
                  className="rounded-xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-green-100 text-xl text-green-700">
                    ₱
                  </div>

                  <h3 className="font-bold text-blue-950">
                    Payment Management
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Monitor and record student payments.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActivePage("permit")}
                  className="rounded-xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-purple-100 text-xl text-purple-700">
                    ▣
                  </div>

                  <h3 className="font-bold text-blue-950">
                    Permit Management
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Manage student parking permits.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActivePage("notification")}
                  className="rounded-xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-yellow-100 text-xl text-yellow-700">
                    ✉
                  </div>

                  <h3 className="font-bold text-blue-950">
                    SMS Notifications
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Prepare student notification messages.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActivePage("students")}
                  className="rounded-xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-100 text-xl text-indigo-700">
                    ♙
                  </div>

                  <h3 className="font-bold text-blue-950">
                    Student Records
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    View and manage student information.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActivePage("reports")}
                  className="rounded-xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-orange-100 text-xl text-orange-700">
                    ▥
                  </div>

                  <h3 className="font-bold text-blue-950">
                    Reports
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Review parking management reports.
                  </p>
                </button>

              </div>
            </div>
          </div>
        );
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-100 md:flex-row">

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* Main Content */}
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="min-w-0 flex-1 overflow-x-hidden p-3 sm:p-5 md:p-6 lg:p-8">
          {renderActivePage()}
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white px-4 py-4 text-center">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Valley High Academy, Inc.
            Motorcycle Parking Registration System.
          </p>
        </footer>

      </div>
    </div>
  );
}
