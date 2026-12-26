
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentRegistrationForm from "../permit/StudentRegistrationForm";
import MyPermit from "../permit/MyPermit";

export default function StudentDashboard() {
  const [activePage, setActivePage] = useState("registration");
  const navigate = useNavigate();

  function handleLogout() {
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-blue-950 text-white p-5 flex items-center justify-between shadow-md">
        <div>
          <h1 className="font-bold text-lg">
            Valley High Academy
          </h1>
          <p className="text-xs text-blue-200">
            Motorcycle Parking Management System
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Logout
        </button>
      </nav>

      {/* Dashboard Layout */}
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="w-64 shrink-0 bg-white p-5 shadow-md">
          <h2 className="mb-6 text-lg font-bold text-blue-950">
            Student Menu
          </h2>

          <div className="space-y-3">

            {/* Registration Button */}
            <button
              onClick={() => setActivePage("registration")}
              className={`block w-full rounded-lg p-3 text-left text-sm font-semibold transition ${
                activePage === "registration"
                  ? "bg-blue-950 text-white"
                  : "text-gray-700 hover:bg-blue-100"
              }`}
            >
              Motorcycle Registration
            </button>

            {/* My Permit Button */}
            <button
              onClick={() => setActivePage("permit")}
              className={`block w-full rounded-lg p-3 text-left text-sm font-semibold transition ${
                activePage === "permit"
                  ? "bg-blue-950 text-white"
                  : "text-gray-700 hover:bg-blue-100"
              }`}
            >
              My Permit
            </button>

          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-4 md:p-6">

          {activePage === "registration" && (
            <StudentRegistrationForm />
          )}

          {activePage === "permit" && (
            <MyPermit />
          )}

        </main>

      </div>
    </div>
  );
}
