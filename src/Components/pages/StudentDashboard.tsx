
import { useState } from "react";
import StudentRegistrationForm from "../permit/StudentRegistrationForm";
import MyPermit from "../permit/MyPermit";

export default function StudentDashboard() {
  const [activePage, setActivePage] = useState("registration");

  return (
    <div className="min-h-screen bg-gray-100">

      <nav className="bg-blue-950 text-white p-5 flex justify-between">
        <h1 className="font-bold text-lg">
          Valley High Academy
        </h1>

        <button
          onClick={() => {
            window.location.href = "/login";
          }}
        >
          Logout
        </button>
      </nav>

      <div className="flex min-h-screen">

        <aside className="w-64 bg-white shadow p-5">
          <h2 className="font-bold mb-5">Student Menu</h2>

          <div className="space-y-3">
            <button
              onClick={() => setActivePage("registration")}
              className="block w-full text-left p-3 rounded hover:bg-blue-100"
            >
              Motorcycle Registration
            </button>

            <button
              onClick={() => setActivePage("permit")}
              className="block w-full text-left p-3 rounded hover:bg-blue-100"
            >
              My Permit
            </button>
          </div>
        </aside>

        <main className="flex-1 p-6">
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
