
interface StatusBadgeProps {
  status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const badgeStyles: Record<string, string> = {
    // Registration Status
    Approved: "bg-green-100 text-green-700 ring-green-200",
    Pending: "bg-yellow-100 text-yellow-700 ring-yellow-200",
    Rejected: "bg-red-100 text-red-700 ring-red-200",

    // Payment Status
    Paid: "bg-green-100 text-green-700 ring-green-200",
    Unpaid: "bg-red-100 text-red-700 ring-red-200",

    // Document Status
    Verified: "bg-blue-100 text-blue-700 ring-blue-200",

    // Permit Status
    Active: "bg-green-100 text-green-700 ring-green-200",
    Expired: "bg-gray-100 text-gray-700 ring-gray-200",
    Inactive: "bg-gray-100 text-gray-700 ring-gray-200",

    // Notification Status
    Sent: "bg-blue-100 text-blue-700 ring-blue-200",
    Failed: "bg-red-100 text-red-700 ring-red-200",
    "Prepared - Not Sent":
      "bg-yellow-100 text-yellow-700 ring-yellow-200",
  };

  const style =
    badgeStyles[status] || "bg-gray-100 text-gray-700 ring-gray-200";

  return (
    <span
      className={`
        inline-flex
        max-w-full
        items-center
        justify-center
        whitespace-nowrap
        rounded-full
        px-3
        py-1
        text-[11px]
        font-semibold
        ring-1
        ring-inset
        sm:text-xs
        ${style}
      `}
    >
      {status}
    </span>
  );
}
