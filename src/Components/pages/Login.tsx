
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please enter your email and password.");
      return;
    }

    setIsLoading(true);
    setLoginSuccess(false);

    // Demo login animation only.
    // Replace this with your actual backend authentication.
    setTimeout(() => {
      setLoginSuccess(true);

      setTimeout(() => {
        navigate("/studentdashboard");
      }, 1500);
    }, 1000);
  }

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-3 py-5 sm:px-6 sm:py-8 lg:px-8">

      {/* Loading and Success Screen */}
      {isLoading && (
        <div
          className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center bg-blue-950/95 px-5 text-center text-white"
          role="status"
          aria-live="polite"
        >
          {loginSuccess ? (
            <>
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 shadow-lg sm:h-20 sm:w-20">
                <span className="text-4xl font-bold text-white sm:text-5xl">
                  ✓
                </span>
              </div>

              <h2 className="text-xl font-bold sm:text-2xl">
                Login Successful!
              </h2>

              <p className="mt-2 text-sm text-blue-200">
                Welcome to Valley High Academy.
              </p>

              <p className="mt-5 text-xs text-blue-300 sm:text-sm">
                Redirecting to Student Dashboard...
              </p>

              <div className="mt-6 h-8 w-8 animate-spin rounded-full border-4 border-blue-300 border-t-white" />
            </>
          ) : (
            <>
              <div className="mb-6 h-14 w-14 animate-spin rounded-full border-4 border-blue-300 border-t-white sm:h-16 sm:w-16" />

              <h2 className="text-lg font-bold sm:text-xl">
                Signing In...
              </h2>

              <p className="mt-2 text-sm text-blue-200">
                Welcome to Valley High Academy.
              </p>

              <p className="mt-5 text-xs text-blue-300 sm:text-sm">
                Please wait a moment.
              </p>
            </>
          )}
        </div>
      )}

      {/* Main Login Card */}
      <div className="grid w-full max-w-5xl overflow-hidden rounded-xl bg-white shadow-2xl sm:rounded-2xl md:grid-cols-2">

        {/* Left Section - Desktop and Tablet */}
        <div className="hidden flex-col justify-center bg-blue-950 p-8 text-white md:flex lg:p-10 xl:p-12">

          <div className="mb-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-xl font-bold text-blue-950 lg:h-16 lg:w-16 lg:text-2xl">
              VHA
            </div>
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-300 lg:text-sm">
            Valley High Academy, Inc.
          </p>

          <h1 className="text-2xl font-bold leading-tight lg:text-3xl xl:text-4xl">
            Motorcycle Parking Registration System
          </h1>

          <p className="mt-5 text-sm leading-relaxed text-blue-200 lg:text-base">
            Register your motorcycle, manage your parking permit, and receive
            important updates through SMS notifications.
          </p>

          <div className="mt-8 border-t border-blue-800 pt-6 lg:mt-10">
            <p className="text-xs text-blue-300 lg:text-sm">
              Discipline • Excellence • Service
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex min-w-0 items-center justify-center px-5 py-8 sm:px-8 sm:py-10 md:px-7 lg:px-10 xl:px-12">
          <div className="w-full max-w-md">

            {/* Login Heading */}
            <div className="mb-7 sm:mb-8">

              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-950 text-sm font-bold text-white md:hidden">
                VHA
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 md:hidden sm:text-sm">
                Valley High Academy, Inc.
              </p>

              <h2 className="mt-2 text-2xl font-bold text-blue-950 sm:text-3xl">
                Welcome Back!
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Sign in to access your parking account.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  autoComplete="email"
                  required
                  disabled={isLoading}
                  className="block w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-100 disabled:opacity-60 sm:px-4"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    disabled={isLoading}
                    className="block w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 pr-16 text-sm outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-100 disabled:opacity-60 sm:px-4 sm:pr-20"
                  />

                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-blue-800 hover:text-blue-600 disabled:opacity-50 sm:right-4"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-lg bg-blue-950 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
              >
                {isLoading ? "Signing In..." : "Sign In"}
              </button>

            </form>

            {/* Create Account Link */}
            <p className="mt-7 text-center text-xs leading-relaxed text-gray-500 sm:text-sm">
              Don't have an account?{" "}
              <Link
                to="/createacc"
                className="font-bold text-blue-800 hover:underline"
              >
                Create Account
              </Link>
            </p>

            {/* Footer */}
            <div className="mt-8 border-t border-gray-100 pt-5 text-center sm:mt-10">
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
    </div>
  );
}
