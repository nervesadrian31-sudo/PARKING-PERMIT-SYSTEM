
import { useState } from "react";

export default function CreateAccount() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    contactNumber: "",
    password: "",
    confirmPassword: "",
    idImage: null as File | null,
    licenseImage: null as File | null,
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    setForm((prev) => ({
      ...prev,
      [e.target.name]: file,
    }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!form.idImage || !form.licenseImage) {
      alert("Please upload your School ID and Driver's License.");
      return;
    }

    alert("Account form completed! Connect your backend to create the account.");
  }

  const inputStyle =
    "w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 p-5">
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="bg-blue-950 px-6 py-8 text-center text-white">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-white text-2xl font-bold text-blue-950">
            VHA
          </div>

          <h1 className="text-2xl font-bold">
            Create Your Account
          </h1>

          <p className="mt-2 text-sm text-blue-200">
            Valley High Academy, Inc.
          </p>
        </div>

        {/* Form */}
        <div className="p-6 sm:p-10">
          <div className="mb-7">
            <h2 className="text-xl font-bold text-blue-950">
              Student Account Registration
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Fill in your information to create your parking account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Full Name
              </label>

              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className={inputStyle}
              />
            </div>

            {/* Email and Contact */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  required
                  className={inputStyle}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Contact Number
                </label>

                <input
                  type="tel"
                  name="contactNumber"
                  value={form.contactNumber}
                  onChange={handleChange}
                  placeholder="Enter contact number"
                  required
                  className={inputStyle}
                />
              </div>
            </div>

            {/* Required Documents */}
            <div className="space-y-4 rounded-xl border border-gray-200 p-5">
              <div>
                <h3 className="font-bold text-blue-950">
                  Required Documents
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Upload clear images of your documents (JPG or PNG).
                </p>
              </div>

              {/* School ID */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  School ID
                </label>

                <input
                  type="file"
                  name="idImage"
                  accept="image/png, image/jpeg"
                  onChange={handleFileChange}
                  required
                  className={inputStyle}
                />

                {form.idImage && (
                  <p className="mt-2 text-xs text-green-700">
                    ✓ School ID selected: {form.idImage.name}
                  </p>
                )}
              </div>

              {/* Driver's License */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Driver's License
                </label>

                <input
                  type="file"
                  name="licenseImage"
                  accept="image/png, image/jpeg"
                  onChange={handleFileChange}
                  required
                  className={inputStyle}
                />

                {form.licenseImage && (
                  <p className="mt-2 text-xs text-green-700">
                    ✓ Driver's License selected: {form.licenseImage.name}
                  </p>
                )}
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create a password"
                minLength={8}
                required
                className={inputStyle}
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                minLength={8}
                required
                className={inputStyle}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-950 py-3 font-semibold text-white shadow-md transition hover:bg-blue-800"
            >
              Create Account
            </button>
          </form>

          {/* Footer */}
          <div className="mt-7 border-t border-gray-100 pt-5 text-center">
            <p className="text-xs text-gray-400">
              © 2026 Valley High Academy, Inc.
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Motorcycle Parking Management System
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
