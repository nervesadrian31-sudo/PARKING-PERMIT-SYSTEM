
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface RegisterResponse {
  message?: string;
  userId?: number;
}

export default function CreateAccount() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    Name: "",
    MiddleName: "",
    Surname: "",
    email: "",
    contactNumber: "",
    password: "",
    confirmPassword: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [registerSuccess, setRegisterSuccess] = useState(false);
  const [registerError, setRegisterError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  const passwordsMatch =
    form.confirmPassword.length > 0 &&
    form.password === form.confirmPassword;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setRegisterError(true);
      setErrorMessage("Passwords do not match.");
      return;
    }

    if (form.password.length < 8) {
      setRegisterError(true);
      setErrorMessage("Password must be at least 8 characters.");
      return;
    }

    setIsLoading(true);
    setRegisterSuccess(false);
    setRegisterError(false);
    setErrorMessage("");

    try {
      const API_URL = import.meta.env.VITE_API_BASE_URL;

      if (!API_URL) {
        throw new Error("API URL is not configured. Check your .env file.");
      }

      const fullName = [
        form.Name.trim(),
        form.MiddleName.trim(),
        form.Surname.trim(),
      ]
        .filter(Boolean)
        .join(" ");

      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: fullName,
          email: form.email.trim(),
          password: form.password,
          contactNumber: form.contactNumber.trim(),
        }),
      });

      const data: RegisterResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to create your account.");
      }

      setRegisterSuccess(true);

      // Redirect to login after successful registration
      setTimeout(() => {
        navigate("/login");
      }, 1800);

    } catch (error) {
      console.error("Registration error:", error);

      setRegisterSuccess(false);
      setRegisterError(true);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to connect to the server."
      );
      setIsLoading(false);
    }
  }

  const inputStyle =
    "block w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-100 disabled:opacity-60 sm:px-4";

  return (
    <div className="flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-3 py-5 sm:px-6 sm:py-8 lg:px-8">

      {/* Loading, Success and Error Screen */}
      {(isLoading || registerError) && (
        <div
          className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center bg-blue-950/95 px-5 text-center text-white"
          role="status"
          aria-live="polite"
        >
          {registerError ? (
            <>
              {/* Red X */}
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-red-500 shadow-lg">
                <span className="text-5xl font-bold text-white">
                  ✕
                </span>
              </div>

              <h2 className="text-xl font-bold sm:text-2xl">
                Registration Failed!
              </h2>

              <p className="mt-2 text-sm text-red-200">
                {errorMessage}
              </p>

              <p className="mt-2 text-xs text-blue-200">
                Please check your information and try again.
              </p>

              <button
                type="button"
                onClick={() => {
                  setRegisterError(false);
                  setErrorMessage("");
                }}
                className="mt-7 rounded-lg bg-white px-8 py-3 text-sm font-bold text-blue-950 transition hover:bg-blue-100"
              >
                Try Again
              </button>
            </>
          ) : registerSuccess ? (
            <>
              {/* Green Check */}
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-500 shadow-lg">
                <span className="text-5xl font-bold text-white">
                  ✓
                </span>
              </div>

              <h2 className="text-xl font-bold sm:text-2xl">
                Account Created Successfully!
              </h2>

              <p className="mt-2 text-sm text-blue-200">
                Welcome to Valley High Academy.
              </p>

              <p className="mt-5 text-xs text-blue-300 sm:text-sm">
                Redirecting to Login Page...
              </p>

              <div className="mt-6 h-8 w-8 animate-spin rounded-full border-4 border-blue-300 border-t-white" />
            </>
          ) : (
            <>
              {/* Loading Animation */}
              <div className="mb-6 h-14 w-14 animate-spin rounded-full border-4 border-blue-300 border-t-white sm:h-16 sm:w-16" />

              <h2 className="text-lg font-bold sm:text-xl">
                Creating Account...
              </h2>

              <p className="mt-2 text-sm text-blue-200">
                Please wait while we register your information.
              </p>
            </>
          )}
        </div>
      )}

      {/* Main Card */}
      <div className="w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-2xl sm:rounded-2xl">

        {/* Header */}
        <div className="bg-blue-950 px-4 py-7 text-center text-white sm:px-6 sm:py-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-white text-xl font-bold text-blue-950 sm:h-16 sm:w-16 sm:text-2xl">
            VHA
          </div>

          <h1 className="text-xl font-bold sm:text-2xl">
            Create Your Account
          </h1>

          <p className="mt-2 text-xs text-blue-200 sm:text-sm">
            Valley High Academy, Inc.
          </p>
        </div>

        {/* Form Content */}
        <div className="p-4 sm:p-7 md:p-10">

          <div className="mb-6 sm:mb-7">
            <h2 className="text-lg font-bold text-blue-950 sm:text-xl">
              Student Account Registration
            </h2>

            <p className="mt-2 text-xs leading-relaxed text-gray-500 sm:text-sm">
              Fill in your information to create your parking account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name Fields */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">

              {/* First Name */}
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  First Name
                </label>

                <input
                  type="text"
                  name="Name"
                  value={form.Name}
                  onChange={handleChange}
                  placeholder="First name"
                  required
                  disabled={isLoading}
                  className={inputStyle}
                />
              </div>

              {/* Middle Name */}
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Middle Name
                </label>

                <input
                  type="text"
                  name="MiddleName"
                  value={form.MiddleName}
                  onChange={handleChange}
                  placeholder="Middle name"
                  disabled={isLoading}
                  className={inputStyle}
                />
              </div>

              {/* Surname */}
              <div className="min-w-0 sm:col-span-2 lg:col-span-1">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Surname
                </label>

                <input
                  type="text"
                  name="Surname"
                  value={form.Surname}
                  onChange={handleChange}
                  placeholder="Surname"
                  required
                  disabled={isLoading}
                  className={inputStyle}
                />
              </div>

            </div>

            {/* Email and Contact */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

              <div className="min-w-0">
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
                  disabled={isLoading}
                  className={inputStyle}
                />
              </div>

              <div className="min-w-0">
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
                  disabled={isLoading}
                  className={inputStyle}
                />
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
                disabled={isLoading}
                className={inputStyle}
              />

              <p className="mt-1 text-xs text-gray-400">
                Password must be at least 8 characters.
              </p>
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
                disabled={isLoading}
                className={`${inputStyle} ${
                  form.confirmPassword.length > 0
                    ? passwordsMatch
                      ? "border-green-500 focus:border-green-500 focus:ring-green-100"
                      : "border-red-500 focus:border-red-500 focus:ring-red-100"
                    : ""
                }`}
              />

              {form.confirmPassword.length > 0 && (
                <p
                  className={`mt-2 text-xs font-semibold ${
                    passwordsMatch
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {passwordsMatch
                    ? "✓ Passwords match"
                    : "✕ Passwords do not match"}
                </p>
              )}
            </div>

            {/* Create Account Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-blue-950 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </button>

            {/* Back to Login Button */}
            <button
              type="button"
              onClick={() => navigate("/login")}
              disabled={isLoading}
              className="w-full rounded-lg border border-blue-950 bg-white px-4 py-3 text-sm font-semibold text-blue-950 transition hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-60 sm:text-base"
            >
              ← Back to Login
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
