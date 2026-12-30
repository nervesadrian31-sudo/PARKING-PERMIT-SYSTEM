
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

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    setIsLoading(true);
    setLoginSuccess(false);

    // Show loading first
    setTimeout(() => {
      setLoginSuccess(true);

      // Redirect after showing success message
      setTimeout(() => {
        navigate("/studentdashboard");
      }, 1500);

    }, 1000);
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 p-5">

      {/* Loading and Success Screen */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-blue-950/95 text-white">

          {loginSuccess ? (
            <>
              {/* Success Icon */}
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500 shadow-lg">
                <span className="text-5xl font-bold text-white">
                  ✓
                </span>
              </div>

              <h2 className="text-2xl font-bold">
                Login Successful!
              </h2>

              <p className="mt-2 text-sm text-blue-200">
                Welcome to Valley High Academy.
              </p>

              <p className="mt-5 text-xs text-blue-300">
                Redirecting to Student Dashboard...
              </p>

              <div className="mt-6 h-8 w-8 animate-spin rounded-full border-4 border-blue-300 border-t-white"></div>
            </>
          ) : (
            <>
              {/* Loading Spinner */}
              <div className="mb-6 h-16 w-16 animate-spin rounded-full border-4 border-blue-300 border-t-white"></div>

              <h2 className="text-xl font-bold">
                Signing In...
              </h2>

              <p className="mt-2 text-sm text-blue-200">
                Welcome to Valley High Academy.
              </p>

              <p className="mt-5 text-xs text-blue-300">
                Please wait a moment.
              </p>
            </>
          )}

        </div>
      )}

      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden flex-col justify-center bg-blue-950 p-12 text-white md:flex">
          <div className="mb-8">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white text-2xl font-bold text-blue-950">
              VHA
            </div>
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-300">
            Valley High Academy, Inc.
          </p>

          <h1 className="text-4xl font-bold leading-tight">
            Motorcycle Parking Registration System
          </h1>

          <p className="mt-5 leading-relaxed text-blue-200">
            Register your motorcycle, manage your parking permit, and receive
            important updates through SMS notifications.
          </p>

          <div className="mt-10 border-t border-blue-800 pt-6">
            <p className="text-sm text-blue-300">
              Discipline • Excellence • Service
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center justify-center p-7 sm:p-12">
          <div className="w-full max-w-md">

            <div className="mb-8">
              <p className="text-sm font-semibold text-blue-700 md:hidden">
                VALLEY HIGH ACADEMY, INC.
              </p>

              <h2 className="mt-2 text-3xl font-bold text-blue-950">
                Welcome Back!
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Sign in to access your parking account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  disabled={isLoading}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    disabled={isLoading}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-20 text-sm outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-blue-800"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-lg bg-blue-950 py-3 font-semibold text-white shadow-md transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? "Signing In..." : "Sign In"}
              </button>

            </form>

            {/* Create Account Link */}
            <p className="mt-7 text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <Link
                to="/createacc"
                className="font-bold text-blue-800 hover:underline"
              >
                Create Account
              </Link>
            </p>

            <div className="mt-10 border-t border-gray-100 pt-5 text-center">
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
