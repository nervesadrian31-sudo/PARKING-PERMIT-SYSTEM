
import { useState } from "react";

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
    "w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500";

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-blue-950">
          Settings
        </h1>
        <p className="text-gray-500 mt-2">
          Manage your school information, administrator account,
          security, and system notifications.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">

        {/* Tabs */}
        <div className="flex flex-wrap border-b border-gray-200 px-4 md:px-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSaved(false);
              }}
              className={`px-4 py-4 text-sm font-medium border-b-2 transition ${
                activeTab === tab.id
                  ? "border-blue-700 text-blue-700"
                  : "border-transparent text-gray-500 hover:text-blue-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-5 md:p-8">

          {/* GENERAL SETTINGS */}
          {activeTab === "general" && (
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                School Information
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                Update the basic information of your school.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-medium mb-2">
                    School Name
                  </label>
                  <input
                    name="schoolName"
                    value={settings.schoolName}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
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

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Contact Number
                  </label>
                  <input
                    name="schoolContact"
                    value={settings.schoolContact}
                    onChange={handleChange}
                    placeholder="Enter contact number"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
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
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                Administrator Profile
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                Manage your administrator account information.
              </p>

              <div className="space-y-5 max-w-2xl">

                <div>
                  <label className="block text-sm font-medium mb-2">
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
                  <label className="block text-sm font-medium mb-2">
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
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                Security Settings
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                Update your administrator password.
              </p>

              <div className="space-y-5 max-w-2xl">

                <div>
                  <label className="block text-sm font-medium mb-2">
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
                  <label className="block text-sm font-medium mb-2">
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
                  <label className="block text-sm font-medium mb-2">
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
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                Notification Preferences
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                Manage which system notifications are enabled.
              </p>

              <div className="space-y-5">

                {[
                  {
                    key: "registration",
                    title: "Registration Updates",
                    description: "Receive updates about student registrations.",
                  },
                  {
                    key: "payment",
                    title: "Payment Updates",
                    description: "Receive notifications about parking payments.",
                  },
                  {
                    key: "permit",
                    title: "Permit Updates",
                    description: "Receive notifications about permit status.",
                  },
                  {
                    key: "sms",
                    title: "SMS Notifications",
                    description: "Enable SMS notification preferences.",
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-4 border-b pb-4"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500">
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
                      className="w-5 h-5 accent-blue-700 cursor-pointer"
                    />
                  </div>
                ))}

              </div>
            </div>
          )}

          {/* SAVE BUTTON */}
          <div className="mt-8 pt-6 border-t flex flex-col sm:flex-row justify-end gap-3">

            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="px-6 py-3 bg-blue-950 text-white rounded-lg hover:bg-blue-800 transition"
            >
              Save Changes
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}
