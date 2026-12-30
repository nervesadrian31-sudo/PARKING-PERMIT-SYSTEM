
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

  const activePermits = permits.filter(
    (permit) => permit.status === "Active"
  ).length;

  const expiredPermits = permits.filter(
    (permit) => permit.status === "Expired"
  ).length;

  return (
    <div className="min-w-0 w-full space-y-5 overflow-x-hidden sm:space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
          Permit Management
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-gray-500 sm:text-base">
          Manage student motorcycle parking permits and validity.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
          <p className="text-sm text-gray-500">Total Permits</p>

          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            {permits.length}
          </h2>

          <p className="mt-1 text-xs text-gray-400">
            All registered permits
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
          <p className="text-sm text-gray-500">Active Permits</p>

          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {activePermits}
          </h2>

          <p className="mt-1 text-xs text-gray-400">
            Currently active permits
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:col-span-2 sm:p-5 xl:col-span-1">
          <p className="text-sm text-gray-500">Expired Permits</p>

          <h2 className="mt-2 text-3xl font-bold text-red-600">
            {expiredPermits}
          </h2>

          <p className="mt-1 text-xs text-gray-400">
            Permits marked as expired
          </p>
        </div>

      </div>

      {/* Search */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
        <label
          htmlFor="permitSearch"
          className="mb-2 block text-sm font-semibold text-gray-700"
        >
          Search Permits
        </label>

        <input
          id="permitSearch"
          type="text"
          placeholder="Search student name, student ID, or plate number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full min-w-0 rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <p className="mt-2 text-xs text-gray-400">
          Showing {filteredPermits.length} of {permits.length} permit records.
        </p>
      </div>

      {/* Permit Table */}
      <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="border-b border-gray-200 p-4 sm:p-5">
          <h2 className="text-base font-bold text-blue-950 sm:text-lg">
            Student Permit Records
          </h2>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            View and manage motorcycle parking permit statuses.
          </p>
        </div>

        {/* Horizontal scrolling on smaller screens */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">

            <thead className="bg-blue-950 text-white">
              <tr>
                <th className="whitespace-nowrap px-4 py-4 font-semibold">
                  Student Name
                </th>

                <th className="whitespace-nowrap px-4 py-4 font-semibold">
                  Student ID
                </th>

                <th className="whitespace-nowrap px-4 py-4 font-semibold">
                  Plate Number
                </th>

                <th className="whitespace-nowrap px-4 py-4 font-semibold">
                  Motorcycle
                </th>

                <th className="whitespace-nowrap px-4 py-4 font-semibold">
                  Issue Date
                </th>

                <th className="whitespace-nowrap px-4 py-4 font-semibold">
                  Expiration Date
                </th>

                <th className="whitespace-nowrap px-4 py-4 font-semibold">
                  Status
                </th>

                <th className="whitespace-nowrap px-4 py-4 font-semibold">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredPermits.length > 0 ? (
                filteredPermits.map((permit) => (
                  <tr
                    key={permit.id}
                    className="border-b border-gray-100 transition hover:bg-gray-50"
                  >
                    <td className="whitespace-nowrap px-4 py-4 font-medium text-gray-800">
                      {permit.studentName}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                      {permit.studentId}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                      {permit.plateNumber}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                      {permit.motorcycleModel}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                      {permit.issueDate}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                      {permit.expirationDate}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4">
                      <StatusBadge status={permit.status} />
                    </td>

                    <td className="whitespace-nowrap px-4 py-4">
                      <button
                        onClick={() =>
                          updatePermitStatus(
                            permit.id,
                            permit.status === "Active"
                              ? "Expired"
                              : "Active"
                          )
                        }
                        className="rounded-lg bg-blue-950 px-3 py-2 text-xs font-medium text-white transition hover:bg-blue-800 sm:text-sm"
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
                    className="px-4 py-10 text-center text-sm text-gray-500"
                  >
                    No permit records found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Mobile scroll hint */}
        <div className="border-t border-gray-100 bg-gray-50 px-4 py-3 sm:hidden">
          <p className="text-center text-xs text-gray-500">
            Swipe left or right to view all table columns.
          </p>
        </div>

      </div>
    </div>
  );
}
