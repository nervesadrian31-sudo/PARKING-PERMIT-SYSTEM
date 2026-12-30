
import { useState } from "react";

interface Payment {
  id: number;
  studentId: string;
  studentName: string;
  referenceNumber: string;
  paymentDate: string;
  amount: number;
  paymentMethod: string;
  status: "Paid" | "Pending" | "Rejected";
}

export default function PaymentHistory() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // Sample payment records
  const [payments] = useState<Payment[]>([
    {
      id: 1,
      studentId: "VHA-2026-001",
      studentName: "Adrian Nerves",
      referenceNumber: "PAY-2026-001",
      paymentDate: "2026-12-01",
      amount: 500,
      paymentMethod: "Cash",
      status: "Paid",
    },
    {
      id: 2,
      studentId: "VHA-2026-002",
      studentName: "John Michael Cruz",
      referenceNumber: "PAY-2026-002",
      paymentDate: "2026-12-05",
      amount: 500,
      paymentMethod: "Cash",
      status: "Pending",
    },
    {
      id: 3,
      studentId: "VHA-2026-003",
      studentName: "Mark Anthony Santos",
      referenceNumber: "PAY-2026-003",
      paymentDate: "2026-12-08",
      amount: 500,
      paymentMethod: "Cash",
      status: "Paid",
    },
    {
      id: 4,
      studentId: "VHA-2026-004",
      studentName: "Kevin Reyes",
      referenceNumber: "PAY-2026-004",
      paymentDate: "2026-12-10",
      amount: 500,
      paymentMethod: "Cash",
      status: "Rejected",
    },
  ]);

  // Search and filter
  const filteredPayments = payments.filter((payment) => {
    const searchTerm = search.toLowerCase();

    const matchesSearch =
      payment.studentName.toLowerCase().includes(searchTerm) ||
      payment.studentId.toLowerCase().includes(searchTerm) ||
      payment.referenceNumber.toLowerCase().includes(searchTerm);

    const matchesStatus =
      filterStatus === "All" || payment.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // Payment totals
  const totalPayments = payments.length;

  const paidPayments = payments.filter(
    (payment) => payment.status === "Paid"
  );

  const pendingPayments = payments.filter(
    (payment) => payment.status === "Pending"
  );

  const rejectedPayments = payments.filter(
    (payment) => payment.status === "Rejected"
  );

  const totalCollected = paidPayments.reduce(
    (total, payment) => total + payment.amount,
    0
  );

  function getStatusStyle(status: Payment["status"]) {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-700";
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-100 p-3 sm:p-5 md:p-6 lg:p-8">

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-blue-950 sm:text-2xl">
          Payment History
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          View and monitor all student motorcycle parking payments.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="min-w-0 rounded-xl bg-white p-4 shadow-sm sm:p-5">
          <p className="text-sm text-gray-500">Total Payments</p>
          <h2 className="mt-2 text-2xl font-bold text-blue-950">
            {totalPayments}
          </h2>
        </div>

        <div className="min-w-0 rounded-xl bg-white p-4 shadow-sm sm:p-5">
          <p className="text-sm text-gray-500">Total Collected</p>
          <h2 className="mt-2 break-words text-2xl font-bold text-green-600">
            ₱{totalCollected.toLocaleString("en-PH")}
          </h2>
        </div>

        <div className="min-w-0 rounded-xl bg-white p-4 shadow-sm sm:p-5">
          <p className="text-sm text-gray-500">Pending Payments</p>
          <h2 className="mt-2 text-2xl font-bold text-yellow-600">
            {pendingPayments.length}
          </h2>
        </div>

        <div className="min-w-0 rounded-xl bg-white p-4 shadow-sm sm:p-5">
          <p className="text-sm text-gray-500">Rejected Payments</p>
          <h2 className="mt-2 text-2xl font-bold text-red-600">
            {rejectedPayments.length}
          </h2>
        </div>

      </div>

      {/* Payment History Table */}
      <div className="w-full min-w-0 overflow-hidden rounded-xl bg-white shadow-sm">

        {/* Search and Filter */}
        <div className="flex flex-col gap-4 border-b border-gray-200 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">

          <div className="min-w-0">
            <h2 className="font-bold text-blue-950">
              Student Transactions
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Complete records of student payments.
            </p>
          </div>

          <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row lg:w-auto">

            <input
              type="text"
              placeholder="Search student or reference..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full min-w-0 rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-100 sm:flex-1 lg:w-64"
            />

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-100 sm:w-40"
            >
              <option value="All">All Status</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>

          </div>
        </div>

        {/* Responsive Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">

            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="whitespace-nowrap px-5 py-4">Student</th>
                <th className="whitespace-nowrap px-5 py-4">Reference No.</th>
                <th className="whitespace-nowrap px-5 py-4">Payment Date</th>
                <th className="whitespace-nowrap px-5 py-4">Amount</th>
                <th className="whitespace-nowrap px-5 py-4">Method</th>
                <th className="whitespace-nowrap px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredPayments.length > 0 ? (
                filteredPayments.map((payment) => (
                  <tr
                    key={payment.id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <p className="whitespace-nowrap font-semibold text-gray-800">
                        {payment.studentName}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {payment.studentId}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-600">
                      {payment.referenceNumber}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {new Date(payment.paymentDate).toLocaleDateString(
                        "en-PH",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          timeZone: "UTC",
                        }
                      )}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-800">
                      ₱{payment.amount.toLocaleString("en-PH")}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {payment.paymentMethod}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          payment.status
                        )}`}
                      >
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-gray-400"
                  >
                    No payment records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Scroll Hint */}
        <div className="border-t border-gray-100 px-4 py-2 sm:hidden">
          <p className="text-center text-xs text-gray-400">
            Swipe left or right to view all columns.
          </p>
        </div>

        {/* Table Footer */}
        <div className="border-t border-gray-200 px-4 py-4 sm:px-5">
          <p className="text-xs text-gray-500">
            Showing {filteredPayments.length} of {totalPayments} payment records
          </p>
        </div>

      </div>
    </div>
  );
}
