
export default function Navbar() {
  return (
    <nav className="h-20 bg-white border-b border-gray-200 px-6 flex items-center justify-between shadow-sm">

      {/* Left Section */}
      <div>
        <h1 className="text-lg md:text-xl font-bold text-blue-950">
          Valley High Academy, Inc.
        </h1>

        <p className="text-xs text-gray-500">
          Motorcycle Parking Permit Management System
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">

        {/* Notification */}
        <button className="relative text-gray-600 hover:text-blue-700 text-2xl">
          ♧
          <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
            3
          </span>
        </button>

        {/* Admin Profile */}
        <div className="flex items-center gap-3 border-l pl-5">
          <div className="w-10 h-10 rounded-full bg-blue-950 text-white flex items-center justify-center font-bold">
            A
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
              Administrator
            </p>

            <p className="text-xs text-gray-500">
              System Admin
            </p>
          </div>
        </div>

      </div>
    </nav>
  );
}
