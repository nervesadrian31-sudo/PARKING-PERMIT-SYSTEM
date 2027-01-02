
import { useEffect, useState, type FormEvent } from "react";
import axios from "axios";
import api from "../../Services/api";

interface Student {
  id: number;
  fullName: string;
  contactNumber: string | null;
}

interface Notification {
  id: number;
  studentId: number;
  studentName: string;
  phoneNumber: string;
  message: string;
  status: string;
  createdAt: string;
}

export default function NotificationManagement() {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<Notification[]>([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    setError("");

    try {
      const [studentsResponse, historyResponse] = await Promise.all([
        api.get<Student[]>("/notifications/students"),
        api.get<Notification[]>("/notifications"),
      ]);

      setStudents(studentsResponse.data);
      setHistory(historyResponse.data);
    } catch (err: unknown) {
      console.error("Failed to load notifications:", err);

      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          (err.code === "ERR_NETWORK"
            ? "Cannot connect to the backend. Make sure your ASP.NET Core API is running."
            : "Unable to load notification data.")
        );
      } else {
        setError("An unexpected error occurred while loading notifications.");
      }
    } finally {
      setLoading(false);
    }
  }

  const selectedStudent = students.find(
    (student) => student.id === Number(selectedStudentId)
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!selectedStudentId || !message.trim()) {
      alert("Please select a student and enter a message.");
      return;
    }

    if (!selectedStudent?.contactNumber) {
      alert("The selected student has no registered contact number.");
      return;
    }

    if (message.trim().length > 500) {
      alert("Message cannot exceed 500 characters.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await api.post("/notifications", {
        studentId: Number(selectedStudentId),
        message: message.trim(),
      });

      alert(response.data.message || "Notification processed!");

      setSelectedStudentId("");
      setMessage("");

      await loadHistory();

    } catch (err: unknown) {
      console.error("Notification error:", err);

      if (axios.isAxiosError(err)) {
        alert(
          err.response?.data?.message ||
          (err.code === "ERR_NETWORK"
            ? "Cannot connect to the backend. Check whether your API is running."
            : "Unable to process notification. Please try again.")
        );
      } else {
        alert("An unexpected error occurred.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function loadHistory() {
    try {
      const response = await api.get<Notification[]>("/notifications");
      setHistory(response.data);
    } catch (err) {
      console.error("Failed to refresh notification history:", err);
      setError("Notification was processed, but history could not be refreshed.");
    }
  }

  function getStatusStyle(status: string) {
    switch (status.toLowerCase()) {
      case "sent":
        return "bg-green-100 text-green-700";
      case "failed":
        return "bg-red-100 text-red-700";
      case "queued":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-100 p-3 sm:p-5 md:p-6 lg:p-8">

      <div className="mb-6">
        <h1 className="text-xl font-bold text-blue-950 sm:text-2xl">
          SMS Notifications
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Prepare and manage SMS notifications for registered students.
        </p>
      </div>

      <div className="w-full max-w-3xl rounded-xl bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-5 border-b border-gray-100 pb-4">
          <h2 className="text-lg font-bold text-blue-950">
            Create SMS Notification
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Select a registered student and enter your notification message.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Student Name
            </label>

            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              required
              disabled={loading}
              className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
            >
              <option value="">Select a registered student</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.fullName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Contact Number
            </label>

            <input
              type="tel"
              value={selectedStudent?.contactNumber || ""}
              readOnly
              placeholder="Student contact number will appear here"
              className="w-full rounded-lg border border-gray-300 bg-gray-50 p-3 text-sm text-gray-600 outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Message
            </label>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter SMS message"
              rows={5}
              maxLength={500}
              required
              className="w-full resize-y rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-100"
            />

            <p className="mt-1 text-right text-xs text-gray-400">
              {message.length}/500 characters
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              disabled={submitting}
              onClick={() => {
                setSelectedStudentId("");
                setMessage("");
              }}
              className="w-full rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-100 disabled:opacity-50 sm:w-auto"
            >
              Clear Form
            </button>

            <button
              type="submit"
              disabled={submitting || loading}
              className="w-full rounded-lg bg-blue-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {submitting ? "Processing..." : "Prepare Notification"}
            </button>
          </div>
        </form>
      </div>

      <div className="mt-6 w-full min-w-0 overflow-hidden rounded-xl bg-white p-4 shadow-sm sm:p-6">

        <div className="mb-5 flex flex-col gap-2 border-b border-gray-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-blue-950">
              Notification History
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Previously processed SMS notifications.
            </p>
          </div>

          <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
            {history.length} Notifications
          </span>
        </div>

        {loading ? (
          <div className="py-10 text-center text-sm text-gray-500">
            Loading notifications...
          </div>
        ) : error ? (
          <div className="py-10 text-center">
            <p className="text-sm text-red-600">{error}</p>
            <button
              onClick={loadData}
              className="mt-3 rounded-lg bg-blue-950 px-5 py-2 text-sm text-white hover:bg-blue-800"
            >
              Try Again
            </button>
          </div>
        ) : history.length === 0 ? (
          <div className="py-10 text-center">
            <p className="font-medium text-gray-500">
              No notifications found.
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Processed notifications will appear here.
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

                  <span
                    className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(item.status)}`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="mt-3 rounded-lg bg-gray-50 p-3">
                  <p className="break-words text-sm leading-relaxed text-gray-700">
                    {item.message}
                  </p>
                </div>

                <p className="mt-3 text-xs text-gray-400">
                  Prepared: {new Date(item.createdAt).toLocaleString("en-PH")}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
