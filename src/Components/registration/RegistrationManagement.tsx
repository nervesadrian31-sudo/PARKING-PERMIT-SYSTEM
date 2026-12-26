
import { useState } from "react";
import StatusBadge from "../common/StatusBadge";

export default function RegistrationManagement() {
  const [registrations, setRegistrations] = useState([
    {
      id: 1,
      name: "Juan Dela Cruz",
      plateNumber: "ABC-1234",
      status: "Pending",
    },
    {
      id: 2,
      name: "Pedro Santos",
      plateNumber: "XYZ-5678",
      status: "Approved",
    },
    {
      id: 3,
      name: "Mark Reyes",
      plateNumber: "DEF-9012",
      status: "Pending",
    },
    {
      id: 4,
      name: "Maria Lopez",
      plateNumber: "DEF-9012",
      status: "Pending",
    },
    {
      id: 5,
      name: "Anna Reyes",
      plateNumber: "DEF-9012",
      status: "Pending",
    },
  ]);

  function updateStatus(id: number, status: string) {
    setRegistrations((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-950">
        Registration Management
      </h1>
      <p className="text-gray-500 mt-2 mb-6">
        Manage and verify student motorcycle registrations.
      </p>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Student Name</th>
              <th className="p-4">Plate Number</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {registrations.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="p-4">{item.name}</td>
                <td className="p-4">{item.plateNumber}</td>
                <td className="p-4">
                  <StatusBadge status={item.status} />
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateStatus(item.id, "Approved")}
                      className="bg-green-600 text-white px-3 py-2 rounded-lg text-sm"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => updateStatus(item.id, "Rejected")}
                      className="bg-red-600 text-white px-3 py-2 rounded-lg text-sm"
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
