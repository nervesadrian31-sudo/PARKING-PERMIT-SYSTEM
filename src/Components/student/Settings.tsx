
import { useState } from "react";

interface SettingsForm {
  schoolName: string;
  schoolEmail: string;
  schoolContact: string;
  schoolAddress: string;
  adminName: string;
  adminEmail: string;
}

interface PasswordForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface NotificationSettings {
  registrationUpdates: boolean;
  paymentUpdates: boolean;
  permitUpdates: boolean;
  smsNotifications: boolean;
}

type SettingsTab = "general" | "profile" | "security" | "notifications";

export default function Settings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("general");

  const [settings, setSettings] = useState<SettingsForm>({
    schoolName: "Valley High Academy, Inc.",
    schoolEmail: "valleyhighacademy@gmail.com",
    schoolContact: "09123456789",
    schoolAddress: "Rodriguez, Rizal, Philippines",
    adminName: "Administrator",
    adminEmail: "admin@valleyhighacademy.com",
  });

  const [passwords, setPasswords] = useState<PasswordForm>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [notifications, setNotifications] =
    useState<NotificationSettings>({
      registrationUpdates: true,
      paymentUpdates: true,
      permitUpdates: true,
      smsNotifications: true,
    });

  const [message, setMessage] = useState("");

  // Handle School and Admin Information
  function handleSettingsChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Handle Password Inputs
  function handlePasswordChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = e.target;

    setPasswords((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Handle Notification Toggle
  function handleNotificationChange(
    name: keyof NotificationSettings,
    checked: boolean
  ) {
    setNotifications((prev) => ({
      ...prev,
      [name]: checked,
    }));
  }

  // Save Settings
  function handleSaveSettings() {
    setMessage("Settings updated successfully!");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  }

  // Change Password Validation
  function handleChangePassword() {
    if (
      !passwords.currentPassword ||
      !passwords.newPassword ||
      !passwords.confirmPassword
    ) {
      setMessage("Please complete all password fields.");
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setMessage("New passwords do not match.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      setMessage("New password must be at least 8 characters.");
      return;
    }

    setMessage(
      "Password validated. Connect your backend to securely update your password."
    );

    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  }

  const tabs: { id: SettingsTab; label: string }[] = [
    { id: "general", label: "General Settings" },
    { id: "profile", label: "Admin Profile" },
    { id: "security", label: "Security" },
    { id: "notifications", label: "Notifications" },
  ];

  return (
    <div className="w-full min-w-0 space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-blue-950">
          Settings
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your school system and administrator preferences.
        </p>
      </div>

      {/* Message */}
      {message && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
          {message}
        </div>
      )}

      {/* Settings Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">

        {/* Sidebar Tabs */}
        <div className="h-fit rounded-xl bg-white p-3 shadow-sm">
          <div className="flex gap-2 overflow-x-auto lg:flex-col">

            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                  activeTab === tab.id
                    ? "bg-blue-950 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab.label}
              </button>
            ))}

          </div>
        </div>

        {/* Settings Content */}
        <div className="min-w-0 rounded-xl bg-white p-5 shadow-sm sm:p-7">

          {/* GENERAL SETTINGS */}
          {activeTab === "general" && (
            <div className="space-y-6">

              <div>
                <h2 className="text-lg font-bold text-blue-950">
                  General Settings
                </h2>

                <p className="text-sm text-gray-500">
                  Update your school's information.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <FormInput
                  label="School Name"
                  name="schoolName"
                  value={settings.schoolName}
                  onChange={handleSettingsChange}
                />

                <FormInput
                  label="School Email"
                  name="schoolEmail"
                  type="email"
                  value={settings.schoolEmail}
                  onChange={handleSettingsChange}
                />

                <FormInput
                  label="Contact Number"
                  name="schoolContact"
                  value={settings.schoolContact}
                  onChange={handleSettingsChange}
                />

                <FormInput
                  label="School Address"
                  name="schoolAddress"
                  value={settings.schoolAddress}
                  onChange={handleSettingsChange}
                />

              </div>

              <button
                type="button"
                onClick={handleSaveSettings}
                className="rounded-lg bg-blue-950 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Save Changes
              </button>

            </div>
          )}

          {/* ADMIN PROFILE */}
          {activeTab === "profile" && (
            <div className="space-y-6">

              <div>
                <h2 className="text-lg font-bold text-blue-950">
                  Admin Profile
                </h2>

                <p className="text-sm text-gray-500">
                  Manage administrator account information.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <FormInput
                  label="Administrator Name"
                  name="adminName"
                  value={settings.adminName}
                  onChange={handleSettingsChange}
                />

                <FormInput
                  label="Email Address"
                  name="adminEmail"
                  type="email"
                  value={settings.adminEmail}
                  onChange={handleSettingsChange}
                />

              </div>

              <button
                type="button"
                onClick={handleSaveSettings}
                className="rounded-lg bg-blue-950 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Update Profile
              </button>

            </div>
          )}

          {/* SECURITY */}
          {activeTab === "security" && (
            <div className="max-w-xl space-y-6">

              <div>
                <h2 className="text-lg font-bold text-blue-950">
                  Security Settings
                </h2>

                <p className="text-sm text-gray-500">
                  Change your administrator account password.
                </p>
              </div>

              <FormInput
                label="Current Password"
                name="currentPassword"
                type="password"
                value={passwords.currentPassword}
                onChange={handlePasswordChange}
              />

              <FormInput
                label="New Password"
                name="newPassword"
                type="password"
                value={passwords.newPassword}
                onChange={handlePasswordChange}
              />

              <FormInput
                label="Confirm New Password"
                name="confirmPassword"
                type="password"
                value={passwords.confirmPassword}
                onChange={handlePasswordChange}
              />

              <button
                type="button"
                onClick={handleChangePassword}
                className="rounded-lg bg-blue-950 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Change Password
              </button>

            </div>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <div className="space-y-6">

              <div>
                <h2 className="text-lg font-bold text-blue-950">
                  Notification Preferences
                </h2>

                <p className="text-sm text-gray-500">
                  Choose which system notifications you want enabled.
                </p>
              </div>

              <div className="space-y-4">

                <NotificationOption
                  title="Registration Updates"
                  description="Notifications about new and updated student registrations."
                  checked={notifications.registrationUpdates}
                  onChange={(checked) =>
                    handleNotificationChange("registrationUpdates", checked)
                  }
                />

                <NotificationOption
                  title="Payment Updates"
                  description="Notifications about student payment records."
                  checked={notifications.paymentUpdates}
                  onChange={(checked) =>
                    handleNotificationChange("paymentUpdates", checked)
                  }
                />

                <NotificationOption
                  title="Permit Updates"
                  description="Notifications about permit approval and expiration."
                  checked={notifications.permitUpdates}
                  onChange={(checked) =>
                    handleNotificationChange("permitUpdates", checked)
                  }
                />

                <NotificationOption
                  title="SMS Notifications"
                  description="Enable or disable system SMS notification preferences."
                  checked={notifications.smsNotifications}
                  onChange={(checked) =>
                    handleNotificationChange("smsNotifications", checked)
                  }
                />

              </div>

              <button
                type="button"
                onClick={handleSaveSettings}
                className="rounded-lg bg-blue-950 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Save Preferences
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

// Reusable Input Component
interface FormInputProps {
  label: string;
  name: string;
  value: string;
  type?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function FormInput({
  label,
  name,
  value,
  type = "text",
  onChange,
}: FormInputProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700"
      >
        {label}
      </label>

      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
}

// Reusable Notification Component
interface NotificationOptionProps {
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function NotificationOption({
  title,
  description,
  checked,
  onChange,
}: NotificationOptionProps) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">

      <div>
        <h3 className="text-sm font-semibold text-gray-800">
          {title}
        </h3>

        <p className="mt-1 text-xs text-gray-500">
          {description}
        </p>
      </div>

      <label className="relative inline-flex cursor-pointer items-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
        />

        <div className="relative h-6 w-11 rounded-full bg-gray-300 transition peer-checked:bg-blue-950 after:absolute after:left-[3px] after:top-[3px] after:h-[18px] after:w-[18px] after:rounded-full after:bg-white after:transition-all peer-checked:after:translate-x-5" />
      </label>

    </div>
  );
}
