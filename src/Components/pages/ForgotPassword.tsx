import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export default function ForgotPassword() {
  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");

  async function handleSendCode(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setIsLoading(true);
    setMessage("");
    setMessageType("");

    try {
      const response = await fetch(`${API_URL}/auth/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send reset code.");
      }

      setMessage(
        data.message || "If the account exists, a reset code will be sent to its registered email."
      );
      setMessageType("success");
      setStep(2);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to connect to the server."
      );
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleResetPassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    if (newPassword.length < 8) {
      setMessage("Your new password must contain at least 8 characters.");
      setMessageType("error");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match.");
      setMessageType("error");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          code: code.trim(),
          newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to reset password.");
      }

      setMessage(
        data.message || "Your password has been successfully reset."
      );
      setMessageType("success");
      setStep(3);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to connect to the server."
      );
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-4 py-8">

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 35, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="bg-blue-950 px-6 py-8 text-center text-white">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-xl font-bold text-blue-950"
          >
            VHA
          </motion.div>

          <p className="text-xs font-semibold uppercase tracking-widest text-blue-300">
            Valley High Academy, Inc.
          </p>

          <h1 className="mt-3 text-2xl font-bold">
            Forgot Password?
          </h1>

          <p className="mt-2 text-sm text-blue-200">
            Motorcycle Parking Registration System
          </p>
        </div>

        {/* Content */}
        <div className="px-6 py-8 sm:px-8">

          {/* Progress */}
          <div className="mb-7 flex items-center justify-center gap-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                    step >= item
                      ? "bg-blue-950 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {item === 3 && step === 3 ? "✓" : item}
                </div>

                {item !== 3 && (
                  <div
                    className={`h-1 w-10 rounded ${
                      step > item ? "bg-blue-950" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* STEP 1: EMAIL */}
            {step === 1 && (
              <motion.div
                key="email"
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-xl font-bold text-blue-950">
                  Reset Your Password
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  Enter the email address registered to your parking account.
                  We will send instructions if the account exists.
                </p>

                <form onSubmit={handleSendCode} className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Registered Email Address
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
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full rounded-lg bg-blue-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isLoading ? "Sending..." : "Send Reset Code"}
                  </button>
                </form>
              </motion.div>
            )}

            {/* STEP 2: VERIFICATION AND NEW PASSWORD */}
            {step === 2 && (
              <motion.div
                key="reset"
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-xl font-bold text-blue-950">
                  Create New Password
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  Enter the verification code sent to your registered email
                  and choose a new password.
                </p>

                <form
                  onSubmit={handleResetPassword}
                  className="mt-6 space-y-4"
                >
                  {/* Verification Code */}
                  <div>
                    <label
                      htmlFor="code"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Verification Code
                    </label>

                    <input
                      id="code"
                      type="text"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="Enter verification code"
                      required
                      disabled={isLoading}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {/* New Password */}
                  <div>
                    <label
                      htmlFor="newPassword"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      New Password
                    </label>

                    <div className="relative">
                      <input
                        id="newPassword"
                        type={showPassword ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Enter new password"
                        autoComplete="new-password"
                        required
                        disabled={isLoading}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-16 text-sm outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-100"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-blue-800"
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Confirm New Password
                    </label>

                    <div className="relative">
                      <input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) =>
                          setConfirmPassword(e.target.value)
                        }
                        placeholder="Confirm new password"
                        autoComplete="new-password"
                        required
                        disabled={isLoading}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-16 text-sm outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-100"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-blue-800"
                      >
                        {showConfirmPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full rounded-lg bg-blue-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isLoading ? "Resetting..." : "Reset Password"}
                  </button>
                </form>
              </motion.div>
            )}

            {/* STEP 3: SUCCESS */}
            {step === 3 && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="py-5 text-center"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">
                  ✓
                </div>

                <h2 className="mt-5 text-xl font-bold text-blue-950">
                  Password Reset Successful!
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-gray-500">
                  Your password has been updated. You can now sign in using
                  your new password.
                </p>

                <Link
                  to="/login"
                  className="mt-7 block w-full rounded-lg bg-blue-950 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-800"
                >
                  Back to Login
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Feedback Message */}
          {message && step !== 3 && (
            <div
              role="status"
              className={`mt-5 rounded-lg px-4 py-3 text-sm ${
                messageType === "success"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message}
            </div>
          )}

          {/* Back to Login */}
          {step !== 3 && (
            <div className="mt-7 border-t border-gray-100 pt-5 text-center">
              <Link
                to="/login"
                className="text-sm font-semibold text-blue-800 transition hover:text-blue-600 hover:underline"
              >
                ← Back to Login
              </Link>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
