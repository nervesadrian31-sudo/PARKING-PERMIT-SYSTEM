
import { useState } from "react";
import StatusBadge from "../common/StatusBadge";

export default function PaymentManagement() {
  const [payments, setPayments] = useState([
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

  function recordPayment(id: number) {
    setPayments((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status: "Paid" } : item
      )
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-950">
        Payment Management
      </h1>

      <p className="text-gray-500 mt-2 mb-6">
        Monitor and record student parking fee payments.
      </p>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Student Name</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Payment Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="p-4">{item.name}</td>
                <td className="p-4">
                  ₱{item.amount.toFixed(2)}
                </td>
                <td className="p-4">
                  <StatusBadge status={item.status} />
                </td>
                <td className="p-4">
                  {item.status === "Unpaid" ? (
                    <button
                      onClick={() => recordPayment(item.id)}
                      className="bg-blue-950 text-white px-3 py-2 rounded-lg text-sm"
                    >
                      Record Payment
                    </button>
                  ) : (
                    <span className="text-green-600 font-semibold text-sm">
                      Recorded
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
