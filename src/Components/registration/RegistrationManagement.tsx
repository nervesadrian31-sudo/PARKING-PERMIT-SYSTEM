
import { useState } from "react";
import StatusBadge from "../common/StatusBadge";

interface Registration {
  id: number;
  name: string;
  plateNumber: string;
  status: string;
}

export default function RegistrationManagement() {
  const [registrations, setRegistrations] = useState<Registration[]>([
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

  const [search, setSearch] = useState("");

  function updateStatus(id: number, status: string) {
    setRegistrations((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  }

  const filteredRegistrations = registrations.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.plateNumber.toLowerCase().includes(search.toLowerCase())
  );

  const pendingCount = registrations.filter(
    (item) => item.status === "Pending"
  ).length;

  const approvedCount = registrations.filter(
    (item) => item.status === "Approved"
  ).length;

  const rejectedCount = registrations.filter(
    (item) => item.status === "Rejected"
  ).length;

  return (
    <div className="w-full min-w-0 space-y-5 overflow-x-hidden sm:space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
          Registration Management
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-gray-500 sm:text-base">
          Manage and verify student motorcycle registrations.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
          <p className="text-sm text-gray-500">
            Total Registrations
          </p>

          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            {registrations.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
          <p className="text-sm text-gray-500">
            Pending Registrations
          </p>

          <h2 className="mt-2 text-3xl font-bold text-yellow-600">
            {pendingCount}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:col-span-2 sm:p-5 xl:col-span-1">
          <p className="text-sm text-gray-500">
            Approved Registrations
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {approvedCount}
          </h2>
        </div>

      </div>

      {/* Search */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
        <label
          htmlFor="registrationSearch"
          className="mb-2 block text-sm font-semibold text-gray-700"
        >
          Search Registration
        </label>

        <input
          id="registrationSearch"
          type="text"
          placeholder="Search student name or plate number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full min-w-0 rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <p className="mt-2 text-xs text-gray-400">
          Showing {filteredRegistrations.length} of {registrations.length} records.
        </p>
      </div>

      {/* Registration Table */}
      <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="border-b border-gray-200 p-4 sm:p-5">
          <h2 className="text-base font-bold text-blue-950 sm:text-lg">
            Student Registration Records
          </h2>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            Review student applications and update their registration status.
          </p>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">

            <thead className="bg-blue-950 text-white">
              <tr>
                <th className="whitespace-nowrap px-4 py-4 font-semibold">
                  Student Name
                </th>

                <th className="whitespace-nowrap px-4 py-4 font-semibold">
                  Plate Number
                </th>

                <th className="whitespace-nowrap px-4 py-4 font-semibold">
                  Status
                </th>

                <th className="whitespace-nowrap px-4 py-4 font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredRegistrations.length > 0 ? (
                filteredRegistrations.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-100 transition hover:bg-gray-50"
                  >
                    <td className="whitespace-nowrap px-4 py-4 font-medium text-gray-800">
                      {item.name}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                      {item.plateNumber}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4">
                      <StatusBadge status={item.status} />
                    </td>

                    <td className="whitespace-nowrap px-4 py-4">
                      <div className="flex gap-2">

                        <button
                          onClick={() =>
                            updateStatus(item.id, "Approved")
                          }
                          disabled={item.status === "Approved"}
                          className="rounded-lg bg-green-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(item.id, "Rejected")
                          }
                          disabled={item.status === "Rejected"}
                          className="rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                        >
                          Reject
                        </button>

                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-10 text-center text-sm text-gray-500"
                  >
                    No registration records found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="border-t border-gray-100 bg-gray-50 px-4 py-3 sm:hidden">
          <p className="text-center text-xs text-gray-500">
            Swipe left or right to view all table columns.
          </p>
        </div>

      </div>

      {/* Rejected Summary */}
      <div className="rounded-xl border border-red-100 bg-red-50 p-4 sm:p-5">
        <p className="text-sm font-medium text-red-800">
          Rejected Registrations
        </p>

        <h2 className="mt-1 text-2xl font-bold text-red-600">
          {rejectedCount}
        </h2>
      </div>

    </div>
  );
}
