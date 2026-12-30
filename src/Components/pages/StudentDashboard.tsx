
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentRegistrationForm from "../permit/StudentRegistrationForm";
import MyPermit from "../permit/MyPermit";

export default function StudentDashboard() {
  const [activePage, setActivePage] = useState("registration");
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const navigate = useNavigate();

  function handleLogout() {
    setIsLoggingOut(true);

    setTimeout(() => {
      navigate("/");
    }, 1500);
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-100">

      {/* Logout Loading Screen */}
      {isLoggingOut && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-blue-950/95 px-4 text-center text-white">
          <div className="mb-6 h-14 w-14 animate-spin rounded-full border-4 border-blue-300 border-t-white sm:h-16 sm:w-16" />

          <h2 className="text-lg font-bold sm:text-xl">
            Logging Out...
          </h2>

          <p className="mt-2 text-sm text-blue-200">
            Thank you for using Valley High Academy.
          </p>

          <p className="mt-5 text-xs text-blue-300 sm:text-sm">
            Please wait a moment.
          </p>
        </div>
      )}

      {/* Navbar */}
      <nav className="sticky top-0 z-40 flex w-full flex-wrap items-center justify-between gap-3 bg-blue-950 px-4 py-4 text-white shadow-md sm:px-6 sm:py-5">

        {/* School Branding */}
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-base font-bold sm:text-lg md:text-xl">
            Valley High Academy
          </h1>

          <p className="text-[10px] leading-relaxed text-blue-200 sm:text-xs">
            Motorcycle Parking Management System
          </p>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="shrink-0 rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 sm:px-5 sm:text-sm"
        >
          {isLoggingOut ? "Logging Out..." : "Logout"}
        </button>
      </nav>

      {/* Dashboard Layout */}
      <div className="flex min-h-[calc(100vh-72px)] flex-col md:flex-row">

        {/* Sidebar / Mobile Menu */}
        <aside className="w-full shrink-0 border-b border-gray-200 bg-white p-3 shadow-sm sm:p-4 md:min-h-[calc(100vh-72px)] md:w-56 md:border-b-0 md:border-r md:p-5 lg:w-64">

          <h2 className="mb-3 px-2 text-sm font-bold text-blue-950 sm:text-base md:mb-6">
            Student Menu
          </h2>

          <div className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:gap-3 md:overflow-visible md:pb-0">

            {/* Registration Button */}
            <button
              onClick={() => setActivePage("registration")}
              className={`min-w-max flex-1 rounded-lg px-4 py-3 text-left text-xs font-semibold transition sm:text-sm md:w-full md:flex-none ${
                activePage === "registration"
                  ? "bg-blue-950 text-white shadow-sm"
                  : "text-gray-700 hover:bg-blue-100"
              }`}
            >
              Motorcycle Registration
            </button>

            {/* My Permit Button */}
            <button
              onClick={() => setActivePage("permit")}
              className={`min-w-max flex-1 rounded-lg px-4 py-3 text-left text-xs font-semibold transition sm:text-sm md:w-full md:flex-none ${
                activePage === "permit"
                  ? "bg-blue-950 text-white shadow-sm"
                  : "text-gray-700 hover:bg-blue-100"
              }`}
            >
              My Permit
            </button>

          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-3 sm:p-5 md:p-6 lg:p-8">

          <div className="mx-auto w-full max-w-7xl">

            {activePage === "registration" && (
              <StudentRegistrationForm />
            )}

            {activePage === "permit" && (
              <MyPermit />
            )}

          </div>

        </main>

      </div>
    </div>
  );
}
