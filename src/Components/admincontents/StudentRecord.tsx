
import { useState } from "react";

interface Student {
  id: number;
  studentId: string;
  firstName: string;
  middleName: string;
  surname: string;
  email: string;
  contactNumber: string;
  plateNumber: string;
  registrationStatus: "Approved" | "Pending" | "Rejected";
}

export default function StudentRecord() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [students] = useState<Student[]>([
    {
      id: 1,
      studentId: "2026-001",
      firstName: "Juan",
      middleName: "Santos",
      surname: "Dela Cruz",
      email: "juan@gmail.com",
      contactNumber: "09123456789",
      plateNumber: "ABC-1234",
      registrationStatus: "Approved",
    },
    {
      id: 2,
      studentId: "2026-002",
      firstName: "Maria",
      middleName: "Reyes",
      surname: "Santos",
      email: "maria@gmail.com",
      contactNumber: "09234567890",
      plateNumber: "XYZ-5678",
      registrationStatus: "Pending",
    },
    {
      id: 3,
      studentId: "2026-003",
      firstName: "Pedro",
      middleName: "Garcia",
      surname: "Lopez",
      email: "pedro@gmail.com",
      contactNumber: "09345678901",
      plateNumber: "DEF-9012",
      registrationStatus: "Rejected",
    },
    {
      id: 4,
      studentId: "2026-003",
      firstName: "Ana",
      middleName: "Santos",
      surname: "Reyes",
      email: "anna@gmail.com",
      contactNumber: "09345678901",
      plateNumber: "DEF-9012",
      registrationStatus: "Rejected",
    },
    
  ]);

  const filteredStudents = students.filter((student) => {
    const fullName =
      `${student.firstName} ${student.middleName} ${student.surname}`;

    const matchesSearch =
      fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.plateNumber.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      student.registrationStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalStudents = students.length;

  const approvedStudents = students.filter(
    (student) => student.registrationStatus === "Approved"
  ).length;

  const pendingStudents = students.filter(
    (student) => student.registrationStatus === "Pending"
  ).length;

  const rejectedStudents = students.filter(
    (student) => student.registrationStatus === "Rejected"
  ).length;

  const getStatusStyle = (status: Student["registrationStatus"]) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="w-full min-w-0 space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-blue-950">
          Student Records
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage and view registered student information.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Students</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            {totalStudents}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Approved</p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {approvedStudents}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Pending</p>
          <h2 className="mt-2 text-3xl font-bold text-yellow-600">
            {pendingStudents}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Rejected</p>
          <h2 className="mt-2 text-3xl font-bold text-red-600">
            {rejectedStudents}
          </h2>
        </div>

      </div>

      {/* Student Records Table */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm">

        {/* Search and Filter */}
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 md:flex-row md:items-center md:justify-between">

          <h2 className="text-lg font-bold text-blue-950">
            Registered Students
          </h2>

          <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">

            <input
              type="text"
              placeholder="Search student..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-600 sm:w-64"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-600 sm:w-40"
            >
              <option value="All">All Status</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>

          </div>
        </div>

        {/* Responsive Table */}
        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[900px] text-left text-sm">

            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Student ID</th>
                <th className="px-5 py-4">Student Name</th>
                <th className="px-5 py-4">Email</th>
                <th className="px-5 py-4">Contact Number</th>
                <th className="px-5 py-4">Plate Number</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">

                    <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-700">
                      {student.studentId}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-800">
                      {student.firstName} {student.middleName} {student.surname}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {student.email}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {student.contactNumber}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {student.plateNumber}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          student.registrationStatus
                        )}`}
                      >
                        {student.registrationStatus}
                      </span>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No student records found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>

        </div>

        <div className="border-t border-gray-200 px-5 py-4 text-sm text-gray-500">
          Showing {filteredStudents.length} of {totalStudents} students
        </div>

      </div>
    </div>
  );
}
