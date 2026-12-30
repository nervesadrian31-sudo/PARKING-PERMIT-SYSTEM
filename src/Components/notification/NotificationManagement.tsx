import { useState } from "react";

interface Notification {
  id: number;
  studentName: string;
  phoneNumber: string;
  message: string;
  status: "Prepared - Not Sent";
  date: string;
}

export default function NotificationManagement() {
  const [studentName, setStudentName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<Notification[]>([]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!studentName.trim() || !phoneNumber.trim() || !message.trim()) {
      alert("Please complete all fields.");
      return;
    }

    const newNotification: Notification = {
      id: Date.now(),
      studentName: studentName.trim(),
      phoneNumber: phoneNumber.trim(),
      message: message.trim(),
      status: "Prepared - Not Sent",
      date: new Date().toLocaleString("en-PH"),
    };

    setHistory((previous) => [newNotification, ...previous]);

    setStudentName("");
    setPhoneNumber("");
    setMessage("");

    alert("Notification successfully prepared!");
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-100 p-3 sm:p-5 md:p-6 lg:p-8">

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-blue-950 sm:text-2xl">
          SMS Notifications
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Prepare notification messages for registered students.
        </p>
      </div>

      {/* Notification Form */}
      <div className="w-full max-w-3xl rounded-xl bg-white p-4 shadow-sm sm:p-6">

        <div className="mb-5 border-b border-gray-100 pb-4">
          <h2 className="text-lg font-bold text-blue-950">
            Create SMS Notification
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Enter the student's details and notification message.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Student Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Student Name
            </label>

            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Enter student name"
              required
              className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Contact Number */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Contact Number
            </label>

            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Enter contact number"
              required
              className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Message */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Message
            </label>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter SMS message"
              rows={5}
              required
              className="w-full resize-y rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-100"
            />

            <p className="mt-1 text-right text-xs text-gray-400">
              {message.length} characters
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => {
                setStudentName("");
                setPhoneNumber("");
                setMessage("");
              }}
              className="w-full rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-100 sm:w-auto"
            >
              Clear Form
            </button>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 sm:w-auto"
            >
              Prepare Notification
            </button>
          </div>

        </form>
      </div>

      {/* Notification History */}
      <div className="mt-6 w-full min-w-0 overflow-hidden rounded-xl bg-white p-4 shadow-sm sm:p-6">

        <div className="mb-5 flex flex-col gap-2 border-b border-gray-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-blue-950">
              Notification History
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Previously prepared SMS notifications.
            </p>
          </div>

          <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
            {history.length} Notifications
          </span>
        </div>

        {history.length === 0 ? (
          <div className="py-10 text-center">
            <p className="font-medium text-gray-500">
              No notifications prepared yet.
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Prepared notifications will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <div
                key={item.id}
                className="min-w-0 rounded-lg border border-gray-200 p-4 transition hover:bg-gray-50"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

                  <div className="min-w-0">
                    <h3 className="break-words font-semibold text-gray-800">
                      {item.studentName}
                    </h3>

                    <p className="mt-1 break-all text-xs text-gray-500">
                      {item.phoneNumber}
                    </p>
                  </div>

                  <span className="w-fit shrink-0 rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                    {item.status}
                  </span>

                </div>

                <div className="mt-3 rounded-lg bg-gray-50 p-3">
                  <p className="break-words text-sm leading-relaxed text-gray-700">
                    {item.message}
                  </p>
                </div>

                <p className="mt-3 text-xs text-gray-400">
                  Prepared: {item.date}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
