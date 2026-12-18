
import StatusBadge from "../common/StatusBadge";

export default function MyPermit() {
  const permit = {
    studentName: "Juan Dela Cruz",
    studentId: "2026-001",
    plateNumber: "ABC-1234",
    motorcycle: "Honda Click 125",
    status: "Active",
    issuanceDate: "December 18, 2026",
    expirationDate: "March 18, 2027",
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-950">
        My Motorcycle Parking Permit
      </h1>

      <p className="text-gray-500 mt-2 mb-6">
        View your motorcycle parking permit information.
      </p>

      <div className="bg-white rounded-xl shadow p-6 max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-blue-950">
            Parking Permit
          </h2>

          <StatusBadge status={permit.status} />
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-gray-500 text-sm">Student Name</p>
            <p className="font-semibold">{permit.studentName}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Student ID</p>
            <p className="font-semibold">{permit.studentId}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Plate Number</p>
            <p className="font-semibold">{permit.plateNumber}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Motorcycle Model</p>
            <p className="font-semibold">{permit.motorcycle}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Issuance Date</p>
            <p className="font-semibold">{permit.issuanceDate}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Expiration Date</p>
            <p className="font-semibold">{permit.expirationDate}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
