
import { useMemo, useState } from "react";

interface ReportRecord {
  id: number;
  studentName: string;
  studentId: string;
  plateNumber: string;
  registrationDate: string;
  registrationStatus: "Approved" | "Pending" | "Rejected";
  paymentStatus: "Paid" | "Unpaid";
  amount: number;
}

export default function Reports() {
  const [filter, setFilter] = useState("All");

  // Sample report data
  const [records] = useState<ReportRecord[]>([
    {
      id: 1,
      studentName: "Juan Dela Cruz",
      studentId: "2026-001",
      plateNumber: "ABC-1234",
      registrationDate: "2026-01-10",
      registrationStatus: "Approved",
      paymentStatus: "Paid",
      amount: 200,
    },
    {
      id: 2,
      studentName: "Maria Santos",
      studentId: "2026-002",
      plateNumber: "XYZ-5678",
      registrationDate: "2026-02-15",
      registrationStatus: "Pending",
      paymentStatus: "Unpaid",
      amount: 200,
    },
    {
      id: 3,
      studentName: "Pedro Lopez",
      studentId: "2026-003",
      plateNumber: "DEF-9012",
      registrationDate: "2026-03-05",
      registrationStatus: "Approved",
      paymentStatus: "Paid",
      amount: 200,
    },
    {
      id: 4,
      studentName: "Ana Reyes",
      studentId: "2026-004",
      plateNumber: "GHI-3456",
      registrationDate: "2026-04-12",
      registrationStatus: "Rejected",
      paymentStatus: "Unpaid",
      amount: 200,
    },
  ]);

  const filteredRecords = useMemo(() => {
    if (filter === "All") return records;

    return records.filter(
      (record) => record.registrationStatus === filter
    );
  }, [records, filter]);

  const totalStudents = records.length;

  const approved = records.filter(
    (record) => record.registrationStatus === "Approved"
  ).length;

  const pending = records.filter(
    (record) => record.registrationStatus === "Pending"
  ).length;

  const rejected = records.filter(
    (record) => record.registrationStatus === "Rejected"
  ).length;

  const totalPaid = records
    .filter((record) => record.paymentStatus === "Paid")
    .reduce((total, record) => total + record.amount, 0);

  const unpaidCount = records.filter(
    (record) => record.paymentStatus === "Unpaid"
  ).length;

  // Export report as CSV
  function exportCSV() {
    const headers = [
      "Student ID",
      "Student Name",
      "Plate Number",
      "Registration Date",
      "Registration Status",
      "Payment Status",
      "Amount Paid",
    ];

    const rows = filteredRecords.map((record) => [
      record.studentId,
      record.studentName,
      record.plateNumber,
      record.registrationDate,
      record.registrationStatus,
      record.paymentStatus,
      record.amount,
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Valley-High-Academy-Report.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="w-full min-w-0 space-y-6">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-blue-950">
            Reports
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View registration and payment reports.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          Export CSV
        </button>
      </div>

      {/* Registration Summary */}
      <div>
        <h2 className="mb-3 text-lg font-bold text-blue-950">
          Registration Summary
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <SummaryCard
            title="Total Students"
            value={totalStudents}
            color="text-blue-950"
          />

          <SummaryCard
            title="Approved"
            value={approved}
            color="text-green-600"
          />

          <SummaryCard
            title="Pending"
            value={pending}
            color="text-yellow-600"
          />

          <SummaryCard
            title="Rejected"
            value={rejected}
            color="text-red-600"
          />

        </div>
      </div>

      {/* Payment Summary */}
      <div>
        <h2 className="mb-3 text-lg font-bold text-blue-950">
          Payment Summary
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Total Payments Recorded
            </p>

            <h2 className="mt-2 text-3xl font-bold text-green-600">
              ₱{totalPaid.toLocaleString("en-PH")}
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Based on paid student records
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Unpaid Registrations
            </p>

            <h2 className="mt-2 text-3xl font-bold text-red-600">
              {unpaidCount}
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Students with unpaid records
            </p>
          </div>

        </div>
      </div>

      {/* Detailed Report */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm">

        <div className="flex flex-col gap-3 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="text-lg font-bold text-blue-950">
              Student Registration Report
            </h2>

            <p className="text-sm text-gray-500">
              Detailed student registration and payment information.
            </p>
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-600"
          >
            <option value="All">All Registrations</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
          </select>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[950px] text-left text-sm">

            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Student ID</th>
                <th className="px-5 py-4">Student Name</th>
                <th className="px-5 py-4">Plate Number</th>
                <th className="px-5 py-4">Date Registered</th>
                <th className="px-5 py-4">Registration</th>
                <th className="px-5 py-4">Payment</th>
                <th className="px-5 py-4">Amount</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {filteredRecords.length > 0 ? (
                filteredRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50">

                    <td className="whitespace-nowrap px-5 py-4">
                      {record.studentId}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-800">
                      {record.studentName}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      {record.plateNumber}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      {record.registrationDate}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <StatusBadge status={record.registrationStatus} />
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <StatusBadge status={record.paymentStatus} />
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-semibold">
                      ₱{record.amount.toLocaleString("en-PH")}
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No report records found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>

        </div>

        <div className="border-t border-gray-200 px-5 py-4 text-sm text-gray-500">
          Showing {filteredRecords.length} of {totalStudents} records
        </div>

      </div>

    </div>
  );
}

// Summary Card Component
interface SummaryCardProps {
  title: string;
  value: number;
  color: string;
}

function SummaryCard({ title, value, color }: SummaryCardProps) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>

      <h2 className={`mt-2 text-3xl font-bold ${color}`}>
        {value}
      </h2>
    </div>
  );
}

// Status Badge Component
interface StatusBadgeProps {
  status: string;
}

function StatusBadge({ status }: StatusBadgeProps) {
  const styles: Record<string, string> = {
    Approved: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Rejected: "bg-red-100 text-red-700",
    Paid: "bg-green-100 text-green-700",
    Unpaid: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] || "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}
