
import { useState } from "react";
import StatusBadge from "../common/StatusBadge";

interface Permit {
  id: number;
  studentName: string;
  studentId: string;
  plateNumber: string;
  motorcycleModel: string;
  issueDate: string;
  expirationDate: string;
  status: string;
}

export default function PermitManagement() {
  const [permits, setPermits] = useState<Permit[]>([
    {
      id: 1,
      studentName: "Juan Dela Cruz",
      studentId: "2026-001",
      plateNumber: "ABC-1234",
      motorcycleModel: "Honda Click 125",
      issueDate: "2026-12-01",
      expirationDate: "2027-12-01",
      status: "Active",
    },
    {
      id: 2,
      studentName: "Pedro Santos",
      studentId: "2026-002",
      plateNumber: "XYZ-5678",
      motorcycleModel: "Yamaha Mio",
      issueDate: "2025-11-01",
      expirationDate: "2027-12-01",
      status: "Expired",
    },
    {
      id: 3,
      studentName: "Mark Reyes",
      studentId: "2026-003",
      plateNumber: "DEF-9012",
      motorcycleModel: "Suzuki VZ80",
      issueDate: "2026-01-15",
      expirationDate: "2027-12-01",
      status: "Expired",
    },
    {
      id: 4,
      studentName: "Ana Reyes",
      studentId: "2026-004",
      plateNumber: "GHI-3456",
      motorcycleModel: "Honda Vario",
      issueDate: "2026-02-01",
      expirationDate: "2027-12-01",
      status: "Expired",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredPermits = permits.filter((permit) =>
    permit.studentName.toLowerCase().includes(search.toLowerCase()) ||
    permit.plateNumber.toLowerCase().includes(search.toLowerCase()) ||
    permit.studentId.toLowerCase().includes(search.toLowerCase())
  );

  function updatePermitStatus(id: number, status: string) {
    setPermits((previous) =>
      previous.map((permit) =>
        permit.id === id ? { ...permit, status } : permit
      )
    );
  }

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-blue-950">
          Permit Management
        </h1>
        <p className="text-gray-500 mt-1">
          Manage student motorcycle parking permits and validity.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Total Permits</p>
          <h2 className="text-3xl font-bold text-blue-950 mt-2">
            {permits.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Active Permits</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {permits.filter((p) => p.status === "Active").length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Expired Permits</p>
          <h2 className="text-3xl font-bold text-red-600 mt-2">
            {permits.filter((p) => p.status === "Expired").length}
          </h2>
        </div>

      </div>

      {/* Search */}
      <div className="bg-white p-5 rounded-xl shadow">
        <input
          type="text"
          placeholder="Search student name, student ID, or plate number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Permit Table */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">

        <table className="w-full text-left">
          <thead className="bg-blue-950 text-white">
            <tr>
              <th className="p-4">Student Name</th>
              <th className="p-4">Student ID</th>
              <th className="p-4">Plate Number</th>
              <th className="p-4">Motorcycle</th>
              <th className="p-4">Issue Date</th>
              <th className="p-4">Expiration Date</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredPermits.length > 0 ? (
              filteredPermits.map((permit) => (
                <tr key={permit.id} className="border-b hover:bg-gray-50">

                  <td className="p-4 font-medium">
                    {permit.studentName}
                  </td>

                  <td className="p-4">{permit.studentId}</td>

                  <td className="p-4">{permit.plateNumber}</td>

                  <td className="p-4">{permit.motorcycleModel}</td>

                  <td className="p-4">{permit.issueDate}</td>

                  <td className="p-4">{permit.expirationDate}</td>

                  <td className="p-4">
                    <StatusBadge status={permit.status} />
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() =>
                        updatePermitStatus(
                          permit.id,
                          permit.status === "Active"
                            ? "Expired"
                            : "Active"
                        )
                      }
                      className="bg-blue-950 text-white px-3 py-2 rounded-lg text-sm hover:bg-blue-800"
                    >
                      Change Status
                    </button>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={8}
                  className="p-6 text-center text-gray-500"
                >
                  No permit records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}
