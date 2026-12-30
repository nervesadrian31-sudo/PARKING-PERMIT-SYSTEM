 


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

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
       />

      {/* Main Content */}
      <div className="flex-1">

        {/* Navbar */}
        <Navbar />

        <main className="p-6">

          {activePage === "dashboard" && (
            <div>
              <h1 className="text-2xl font-bold text-blue-950">
                Admin Dashboard
              </h1>

              <p className="text-gray-500 mt-2">
                Welcome to Valley High Academy Motorcycle
                Parking Permit Management System.
              </p>
            </div>
          )}

          {activePage === "registration" && (
            <RegistrationManagement />
          )}

          {activePage === "payment" && (
            <PaymentManagement />
          )}

          {activePage === "notification" && (
            <NotificationManagement />
          )}

          {activePage === "permit" && (
           <PermitManagement />
          )}
        
          {activePage === "students" && <StudentRecords />}
        
          {activePage === "reports" && <Reports />}

          {activePage === "settings" && <Settings />}

          

        </main>
      </div>
    </div>
  );
}
