

import { useState } from "react";

export default function NotificationManagement() {
  const [studentName, setStudentName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<string[]>([]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!studentName || !phoneNumber || !message) {
      alert("Please complete all fields.");
      return;
    }

    setHistory((previous) => [
      ...previous,
      `${studentName} - ${message}`,
    ]);

    setStudentName("");
    setPhoneNumber("");
    setMessage("");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-950">
        SMS Notifications
      </h1>

      <p className="text-gray-500 mt-2 mb-6">
        Prepare notification messages for registered students.
      </p>

      <div className="bg-white rounded-xl shadow p-6 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium mb-2">
              Student Name
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Enter student name"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Contact Number
            </label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Enter contact number"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter SMS message"
              rows={4}
              className="w-full border rounded-lg p-3"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-950 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
          >
            Prepare Notification
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow p-6 mt-6">
        <h2 className="font-bold text-lg mb-4">
          Notification History
        </h2>

        {history.length === 0 ? (
          <p className="text-gray-500">
            No notifications prepared yet.
          </p>
        ) : (
          history.map((item, index) => (
            <div key={index} className="border-b py-3">
              {item}
              <p className="text-xs text-yellow-600 mt-1">
                Prepared - Not Sent
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}



 