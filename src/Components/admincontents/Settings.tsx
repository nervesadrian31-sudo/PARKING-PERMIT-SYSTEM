import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

interface SettingsForm {
  schoolName: string;
  schoolEmail: string;
  schoolContact: string;
  schoolAddress: string;
  adminName: string;
  adminEmail: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export default function Settings() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("general");
  const [saved, setSaved] = useState(false);

  const [settings, setSettings] = useState<SettingsForm>({
    schoolName: "Valley High Academy, Inc.",
    schoolEmail: "valleyhighacademy@gmail.com",
    schoolContact: "",
    schoolAddress: "",
    adminName: "Administrator",
    adminEmail: "admin@gmail.com",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [notifications, setNotifications] = useState({
    registration: true,
    payment: true,
    permit: true,
    sms: true,
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
    setSaved(false);
  }

  function handleSave() {
    if (activeTab === "security") {
      if (
        settings.newPassword &&
        settings.newPassword !== settings.confirmPassword
      ) {
        alert("New password and confirm password do not match.");
        return;
      }
    }

    setSaved(true);
    alert("Settings saved successfully!");
  }

  const tabs = [
    { id: "general", label: "General Settings" },
    { id: "profile", label: "Admin Profile" },
    { id: "security", label: "Security" },
    { id: "notifications", label: "Notifications" },
  ];

  const inputStyle =
    "block w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4";

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-100 px-3 py-5 sm:px-5 sm:py-6 lg:px-8 lg:py-8">

      {/* Header */}
      <div className="mb-5 sm:mb-8">

        {/* Animated Back to Admin Dashboard */}
        <motion.button
          type="button"
          onClick={() => navigate("/admindashboard")}
          initial="initial"
          whileHover="hover"
          whileTap={{ scale: 0.97 }}
          className="group mb-4 inline-flex items-center gap-3 overflow-hidden rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition-colors hover:border-blue-700 hover:bg-blue-50 hover:text-blue-800"
        >
          {/* Motorcycle moves right to left */}
          <motion.span
            variants={{
              initial: { x: 8 },
              hover: { x: -8 },
            }}
            transition={{
              duration: 0.35,
              ease: "easeInOut",
            }}
            className="text-xl"
          >
            🏍️
          </motion.span>

          <span>Back to Dashboard</span>

          {/* Animated back arrow */}
          <motion.span
            variants={{
              initial: { x: 0, opacity: 0.5 },
              hover: { x: -4, opacity: 1 },
            }}
            transition={{ duration: 0.25 }}
          >
            ←
          </motion.span>
        </motion.button>

        <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
          Settings
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-500 sm:text-base">
          Manage your school information, administrator account,
          security, and system notifications.
        </p>
      </div>

      {/* Settings Container */}
      <div className="w-full min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Responsive Tabs */}
        <div className="w-full overflow-x-auto border-b border-gray-200">
          <div className="flex min-w-max px-2 sm:px-4 lg:px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setSaved(false);
                }}
                className={`shrink-0 border-b-2 px-3 py-4 text-xs font-medium transition sm:px-4 sm:text-sm ${
                  activeTab === tab.id
                    ? "border-blue-700 text-blue-700"
                    : "border-transparent text-gray-500 hover:text-blue-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 md:p-8">

          {/* GENERAL SETTINGS */}
          {activeTab === "general" && (
            <div>
              <h2 className="mb-2 text-lg font-bold text-gray-800 sm:text-xl">
                School Information
              </h2>

              <p className="mb-5 text-sm text-gray-500 sm:mb-6">
                Update the basic information of your school.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">

                <div className="min-w-0">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    School Name
                  </label>
                  <input
                    name="schoolName"
                    value={settings.schoolName}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </div>

                <div className="min-w-0">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    School Email
                  </label>
                  <input
                    name="schoolEmail"
                    type="email"
                    value={settings.schoolEmail}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </div>

                <div className="min-w-0">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Contact Number
                  </label>
                  <input
                    name="schoolContact"
                    type="tel"
                    value={settings.schoolContact}
                    onChange={handleChange}
                    placeholder="Enter contact number"
                    className={inputStyle}
                  />
                </div>

                <div className="min-w-0">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    School Address
                  </label>
                  <input
                    name="schoolAddress"
                    value={settings.schoolAddress}
                    onChange={handleChange}
                    placeholder="Enter school address"
                    className={inputStyle}
                  />
                </div>

              </div>
            </div>
          )}

          {/* ADMIN PROFILE */}
          {activeTab === "profile" && (
            <div>
              <h2 className="mb-2 text-lg font-bold text-gray-800 sm:text-xl">
                Administrator Profile
              </h2>

              <p className="mb-5 text-sm text-gray-500 sm:mb-6">
                Manage your administrator account information.
              </p>

              <div className="max-w-2xl space-y-5">

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Admin Name
                  </label>
                  <input
                    name="adminName"
                    value={settings.adminName}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Admin Email
                  </label>
                  <input
                    name="adminEmail"
                    type="email"
                    value={settings.adminEmail}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </div>

              </div>
            </div>
          )}

          {/* SECURITY */}
          {activeTab === "security" && (
            <div>
              <h2 className="mb-2 text-lg font-bold text-gray-800 sm:text-xl">
                Security Settings
              </h2>

              <p className="mb-5 text-sm text-gray-500 sm:mb-6">
                Update your administrator password.
              </p>

              <div className="max-w-2xl space-y-5">

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Current Password
                  </label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={settings.currentPassword}
                    onChange={handleChange}
                    placeholder="Enter current password"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    New Password
                  </label>
                  <input
                    type="password"
                    name="newPassword"
                    value={settings.newPassword}
                    onChange={handleChange}
                    placeholder="Enter new password"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={settings.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm new password"
                    className={inputStyle}
                  />
                </div>

              </div>
            </div>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <div>
              <h2 className="mb-2 text-lg font-bold text-gray-800 sm:text-xl">
                Notification Preferences
              </h2>

              <p className="mb-5 text-sm text-gray-500 sm:mb-6">
                Manage which system notifications are enabled.
              </p>

              <div className="space-y-4">

                {[
                  {
                    key: "registration",
                    title: "Registration Updates",
                    description:
                      "Receive updates about student registrations.",
                  },
                  {
                    key: "payment",
                    title: "Payment Updates",
                    description:
                      "Receive notifications about parking payments.",
                  },
                  {
                    key: "permit",
                    title: "Permit Updates",
                    description:
                      "Receive notifications about permit status.",
                  },
                  {
                    key: "sms",
                    title: "SMS Notifications",
                    description:
                      "Enable SMS notification preferences.",
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex flex-col gap-3 border-b border-gray-200 pb-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-gray-800 sm:text-base">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm">
                        {item.description}
                      </p>
                    </div>

                    <input
                      type="checkbox"
                      checked={
                        notifications[
                          item.key as keyof typeof notifications
                        ]
                      }
                      onChange={(e) => {
                        setNotifications({
                          ...notifications,
                          [item.key]: e.target.checked,
                        });
                        setSaved(false);
                      }}
                      className="h-5 w-5 shrink-0 cursor-pointer accent-blue-700"
                    />
                  </div>
                ))}

              </div>
            </div>
          )}

          {/* SAVE BUTTONS */}
          <div className="mt-7 flex flex-col gap-3 border-t border-gray-200 pt-5 sm:mt-8 sm:flex-row sm:justify-end sm:pt-6">

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-100 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="w-full rounded-lg bg-blue-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-800 sm:w-auto"
            >
              Save Changes
            </button>

          </div>

          {saved && (
            <p className="mt-4 text-right text-sm font-medium text-green-600">
              Settings saved successfully!
            </p>
          )}

        </div>
      </div>
    </div>
  );
}
