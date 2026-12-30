
import { useState } from "react";
import StatusBadge from "../common/StatusBadge";

interface Payment {
  id: number;
  name: string;
  amount: number;
  status: string;
}

export default function PaymentManagement() {
  const [payments, setPayments] = useState<Payment[]>([
    {
      id: 1,
      name: "Juan Dela Cruz",
      amount: 200,
      status: "Paid",
    },
    {
      id: 2,
      name: "Pedro Santos",
      amount: 200,
      status: "Paid",
    },
    {
      id: 3,
      name: "Mark Reyes",
      amount: 200,
      status: "Paid",
    },
    {
      id: 4,
      name: "Maria Santos",
      amount: 200,
      status: "Paid",
    },
    {
      id: 5,
      name: "Ana Reyes",
      amount: 200,
      status: "Paid",
    },
  ]);

  const [search, setSearch] = useState("");

  function recordPayment(id: number) {
    setPayments((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status: "Paid" } : item
      )
    );
  }

  const filteredPayments = payments.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const paidCount = payments.filter(
    (item) => item.status === "Paid"
  ).length;

  const unpaidCount = payments.filter(
    (item) => item.status === "Unpaid"
  ).length;

  const totalCollected = payments
    .filter((item) => item.status === "Paid")
    .reduce((total, item) => total + item.amount, 0);

  return (
    <div className="w-full min-w-0 space-y-5 overflow-x-hidden sm:space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
          Payment Management
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-gray-500 sm:text-base">
          Monitor and record student motorcycle parking fee payments.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        {/* Total Collected */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
          <p className="text-sm text-gray-500">
            Total Collected
          </p>

          <h2 className="mt-2 text-2xl font-bold text-blue-950 sm:text-3xl">
            ₱{totalCollected.toLocaleString("en-PH", {
              minimumFractionDigits: 2,
            })}
          </h2>
        </div>

        {/* Paid Payments */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
          <p className="text-sm text-gray-500">
            Paid Payments
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {paidCount}
          </h2>
        </div>

        {/* Unpaid Payments */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:col-span-2 sm:p-5 xl:col-span-1">
          <p className="text-sm text-gray-500">
            Unpaid Payments
          </p>

          <h2 className="mt-2 text-3xl font-bold text-red-600">
            {unpaidCount}
          </h2>
        </div>

      </div>

      {/* Search */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">

        <label
          htmlFor="paymentSearch"
          className="mb-2 block text-sm font-semibold text-gray-700"
        >
          Search Student Payment
        </label>

        <input
          id="paymentSearch"
          type="text"
          placeholder="Search student name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full min-w-0 rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <p className="mt-2 text-xs text-gray-400">
          Showing {filteredPayments.length} of {payments.length} payment records.
        </p>

      </div>

      {/* Payment Table */}
      <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="border-b border-gray-200 p-4 sm:p-5">
          <h2 className="text-base font-bold text-blue-950 sm:text-lg">
            Student Payment Records
          </h2>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            View and manage student parking fee payments.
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
                  Amount
                </th>

                <th className="whitespace-nowrap px-4 py-4 font-semibold">
                  Payment Status
                </th>

                <th className="whitespace-nowrap px-4 py-4 font-semibold">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredPayments.length > 0 ? (
                filteredPayments.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-100 transition hover:bg-gray-50"
                  >
                    <td className="whitespace-nowrap px-4 py-4 font-medium text-gray-800">
                      {item.name}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                      ₱{item.amount.toFixed(2)}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4">
                      <StatusBadge status={item.status} />
                    </td>

                    <td className="whitespace-nowrap px-4 py-4">
                      {item.status === "Unpaid" ? (
                        <button
                          onClick={() => recordPayment(item.id)}
                          className="rounded-lg bg-blue-950 px-3 py-2 text-xs font-medium text-white transition hover:bg-blue-800 sm:text-sm"
                        >
                          Record Payment
                        </button>
                      ) : (
                        <span className="font-semibold text-green-600">
                          Recorded
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-10 text-center text-sm text-gray-500"
                  >
                    No payment records found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Mobile Scroll Hint */}
        <div className="border-t border-gray-100 bg-gray-50 px-4 py-3 sm:hidden">
          <p className="text-center text-xs text-gray-500">
            Swipe left or right to view all table columns.
          </p>
        </div>

      </div>
    </div>
  );
}
