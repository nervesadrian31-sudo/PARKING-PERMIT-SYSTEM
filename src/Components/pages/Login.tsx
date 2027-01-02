import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

interface LoginResponse {
  token: string;
  user: {
    id: number;
    fullName: string;
    email: string;
    role: string;
    contactNumber?: string;
  };
  message?: string;
}

const cardVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const sectionTransition = {
  duration: 0.7,
  ease: "easeOut" as const,
};

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please enter your email and password.");
      return;
    }

    setIsLoading(true);
    setLoginSuccess(false);
    setLoginError(false);
    setErrorMessage("");

    try {
      const API_URL = import.meta.env.VITE_API_BASE_URL;

      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data: LoginResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid email or password.");
      }

      if (!data.token || !data.user) {
        throw new Error("Invalid login response from server.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setLoginSuccess(true);

      setTimeout(() => {
        const role = data.user.role.toLowerCase();

        if (role === "admin") {
          navigate("/admindashboard");
        } else if (role === "student") {
          navigate("/studentdashboard");
        } else {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setIsLoading(false);
          setLoginSuccess(false);
          setLoginError(true);
          setErrorMessage("Your account has an unrecognized role.");
        }
      }, 1500);

    } catch (error) {
      console.error("Login error:", error);

      setLoginSuccess(false);
      setLoginError(true);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to connect to the server."
      );

      setIsLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-3 py-5 sm:px-6 sm:py-8 lg:px-8">

      {/* Loading, Success and Error Screen */}
      <AnimatePresence>
        {(isLoading || loginError) && (
          <motion.div
            key="login-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center bg-blue-950/95 px-5 text-center text-white"
            role="status"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              {loginError ? (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center"
                >
                  <motion.div
                    initial={{ rotate: -90, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 180 }}
                    className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-red-500 shadow-lg"
                  >
                    <span className="text-5xl font-bold text-white">✕</span>
                  </motion.div>

                  <h2 className="text-xl font-bold sm:text-2xl">
                    Login Failed!
                  </h2>

                  <p className="mt-2 text-sm text-red-200">
                    {errorMessage}
                  </p>

                  <p className="mt-2 text-xs text-blue-200">
                    Please check your email and password.
                  </p>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setLoginError(false);
                      setErrorMessage("");
                    }}
                    className="mt-7 rounded-lg bg-white px-8 py-3 text-sm font-bold text-blue-950 transition hover:bg-blue-100"
                  >
                    Try Again
                  </motion.button>
                </motion.div>
              ) : loginSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 180 }}
                    className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-500 shadow-lg"
                  >
                    <span className="text-5xl font-bold text-white">✓</span>
                  </motion.div>

                  <h2 className="text-xl font-bold sm:text-2xl">
                    Login Successful!
                  </h2>

                  <p className="mt-2 text-sm text-blue-200">
                    Welcome to Valley High Academy.
                  </p>

                  <p className="mt-5 text-xs text-blue-300 sm:text-sm">
                    Redirecting to your Dashboard...
                  </p>

                  <div className="mt-6 h-8 w-8 animate-spin rounded-full border-4 border-blue-300 border-t-white" />
                </motion.div>
              ) : (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center"
                >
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
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Login Card */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="grid w-full max-w-5xl overflow-hidden rounded-xl bg-white shadow-2xl sm:rounded-2xl md:grid-cols-2"
      >

        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...sectionTransition, delay: 0.2 }}
          className="hidden flex-col justify-center bg-blue-950 p-8 text-white md:flex lg:p-10 xl:p-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mb-8"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-xl font-bold text-blue-950 lg:h-16 lg:w-16 lg:text-2xl">
              VHA
            </div>
          </motion.div>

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
        </motion.div>

        {/* Right Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...sectionTransition, delay: 0.3 }}
          className="flex min-w-0 items-center justify-center px-5 py-8 sm:px-8 sm:py-10 md:px-7 lg:px-10 xl:px-12"
        >
          <div className="w-full max-w-md">

            {/* Login Heading */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-7 sm:mb-8"
            >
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
            </motion.div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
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
              </motion.div>

              {/* Password */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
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
              </motion.div>

              {/* Forgot Password */}
              <div className="flex justify-end -mt-2">
                <motion.span
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-block"
                >
                  <Link
                    to="/forgotpassword"
                    className="text-sm font-semibold text-blue-800 transition hover:text-blue-600 hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </motion.span>
              </div>

              {/* Login Button */}
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="w-full rounded-lg bg-blue-950 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
              >
                {isLoading ? "Signing In..." : "Sign In"}
              </motion.button>

            </form>

            {/* Create Account Link */}
            <p className="mt-7 text-center text-xs leading-relaxed text-gray-500 sm:text-sm">
              Don't have an account?{" "}

              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block"
              >
                <Link
                  to="/createacc"
                  className="font-bold text-blue-800 hover:underline"
                >
                  Create Account
                </Link>
              </motion.span>
            </p>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-8 border-t border-gray-100 pt-5 text-center sm:mt-10"
            >
              <p className="text-xs text-gray-400">
                © 2026 Valley High Academy, Inc.
              </p>

              <p className="mt-1 text-xs text-gray-400">
                Motorcycle Parking Management System
              </p>
            </motion.div>

          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
