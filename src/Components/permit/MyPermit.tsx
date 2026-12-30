
import StatusBadge from "../common/StatusBadge";

export default function MyPermit() {
  const permit = {
    studentName: "Juan Dela Cruz",
    studentId: "2026-001",
    plateNumber: "ABC-1234",
    motorcycle: "Honda Click 125",
    status: "Active",
    issuanceDate: "March 18, 2026",
    expirationDate: "March 18, 2027",
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-100 px-3 py-5 sm:px-5 sm:py-6 lg:px-8 lg:py-8">

      {/* Header */}
      <div className="mb-5 sm:mb-8">
        <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
          My Motorcycle Parking Permit
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-gray-500 sm:text-base">
          View your motorcycle parking permit information.
        </p>
      </div>

      {/* Permit Card */}
      <div className="w-full max-w-3xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Permit Header */}
        <div className="flex flex-col gap-3 border-b border-gray-200 bg-blue-950 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-blue-200">
              Valley High Academy, Inc.
            </p>

            <h2 className="mt-1 text-lg font-bold text-white sm:text-xl">
              Motorcycle Parking Permit
            </h2>
          </div>

          <div className="self-start sm:self-center">
            <StatusBadge status={permit.status} />
          </div>
        </div>

        {/* Permit Information */}
        <div className="p-4 sm:p-6 md:p-8">

          <div className="mb-6">
            <h3 className="text-base font-bold text-blue-950 sm:text-lg">
              Permit Information
            </h3>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Student and motorcycle registration details.
            </p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">

            <div className="min-w-0 border-b border-gray-100 pb-3">
              <p className="mb-1 text-xs font-medium text-gray-500 sm:text-sm">
                Student Name
              </p>

              <p className="break-words text-sm font-semibold text-gray-800 sm:text-base">
                {permit.studentName}
              </p>
            </div>

            <div className="min-w-0 border-b border-gray-100 pb-3">
              <p className="mb-1 text-xs font-medium text-gray-500 sm:text-sm">
                Student ID
              </p>

              <p className="break-words text-sm font-semibold text-gray-800 sm:text-base">
                {permit.studentId}
              </p>
            </div>

            <div className="min-w-0 border-b border-gray-100 pb-3">
              <p className="mb-1 text-xs font-medium text-gray-500 sm:text-sm">
                Plate Number
              </p>

              <p className="break-words text-sm font-semibold text-gray-800 sm:text-base">
                {permit.plateNumber}
              </p>
            </div>

            <div className="min-w-0 border-b border-gray-100 pb-3">
              <p className="mb-1 text-xs font-medium text-gray-500 sm:text-sm">
                Motorcycle Model
              </p>

              <p className="break-words text-sm font-semibold text-gray-800 sm:text-base">
                {permit.motorcycle}
              </p>
            </div>

            <div className="min-w-0 border-b border-gray-100 pb-3">
              <p className="mb-1 text-xs font-medium text-gray-500 sm:text-sm">
                Issuance Date
              </p>

              <p className="break-words text-sm font-semibold text-gray-800 sm:text-base">
                {permit.issuanceDate}
              </p>
            </div>

            <div className="min-w-0 border-b border-gray-100 pb-3">
              <p className="mb-1 text-xs font-medium text-gray-500 sm:text-sm">
                Expiration Date
              </p>

              <p className="break-words text-sm font-semibold text-gray-800 sm:text-base">
                {permit.expirationDate}
              </p>
            </div>

          </div>

          {/* Permit Status Notice */}
          <div className="mt-6 rounded-lg border border-blue-100 bg-blue-50 p-4">
            <h3 className="text-sm font-semibold text-blue-950">
              Permit Reminder
            </h3>

            <p className="mt-1 text-xs leading-relaxed text-blue-800 sm:text-sm">
              Please keep your motorcycle parking permit information
              updated and check its expiration date.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
