
import { useState } from "react";
import api from "../../Services/api";

export default function StudentRegistrationForm() {
  const [form, setForm] = useState({
    fullName: "",
    studentId: "",
    email: "",
    contactNumber: "",
    plateNumber: "",
    motorcycleModel: "",
    color: "",
    idImage: null as File | null,
    licenseImage: null as File | null,
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const inputStyle =
    "w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-blue-800 focus:bg-white focus:ring-2 focus:ring-blue-100";

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, files } = e.target;
    const file = files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setMessage("Please upload a JPG or PNG image.");
      setMessageType("error");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must not exceed 5MB.");
      setMessageType("error");
      e.target.value = "";
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: file,
    }));

    setMessage("");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!form.idImage || !form.licenseImage) {
      setMessage("Please upload your School ID and Driver's License.");
      setMessageType("error");
      return;
    }

    const formData = new FormData();

    formData.append("fullName", form.fullName);
    formData.append("studentId", form.studentId);
    formData.append("email", form.email);
    formData.append("contactNumber", form.contactNumber);
    formData.append("plateNumber", form.plateNumber);
    formData.append("motorcycleModel", form.motorcycleModel);
    formData.append("color", form.color);
    formData.append("idImage", form.idImage);
    formData.append("licenseImage", form.licenseImage);

    try {
      setLoading(true);
      setMessage("");

      await api.post("/registrations", formData);

      setSubmitted(true);

      setForm({
        fullName: "",
        studentId: "",
        email: "",
        contactNumber: "",
        plateNumber: "",
        motorcycleModel: "",
        color: "",
        idImage: null,
        licenseImage: null,
      });

      e.currentTarget.reset();

    } catch (error) {
      console.error("Registration error:", error);

      setMessage(
        "Unable to submit registration. Please check your connection and try again."
      );
      setMessageType("error");

    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setForm({
      fullName: "",
      studentId: "",
      email: "",
      contactNumber: "",
      plateNumber: "",
      motorcycleModel: "",
      color: "",
      idImage: null,
      licenseImage: null,
    });

    setMessage("");
    setMessageType("");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 p-4 md:p-8">

      {/* Loading Screen */}
      {loading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-blue-950/95 text-white">
          <div className="mb-6 h-16 w-16 animate-spin rounded-full border-4 border-blue-300 border-t-white" />

          <h2 className="text-xl font-bold">
            Submitting Registration...
          </h2>

          <p className="mt-3 text-sm text-blue-200">
            Please wait while we process your application.
          </p>
        </div>
      )}

      {/* Successful Submission Screen */}
      {submitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/95 p-5">
          <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl">

            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <span className="text-5xl font-bold text-green-600">
                ✓
              </span>
            </div>

            <h2 className="text-2xl font-bold text-blue-950">
              Registration Successfully Sent!
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              Your motorcycle parking registration has been submitted successfully.
            </p>

            <div className="mt-6 rounded-lg border border-yellow-200 bg-yellow-50 p-4">
              <p className="font-bold text-yellow-800">
                <span className="mr-2">⏳</span>
                Waiting for Approval
              </p>

              <p className="mt-2 text-sm text-yellow-700">
                Please wait for the school administrator to review and verify your submitted information and documents.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-7 w-full rounded-lg bg-blue-950 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              Continue
            </button>

            <p className="mt-4 text-xs text-gray-400">
              Valley High Academy, Inc.
            </p>

          </div>
        </div>
      )}

      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-7">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
            Valley High Academy, Inc.
          </p>

          <h1 className="mt-2 text-3xl font-bold text-white">
            Motorcycle Registration
          </h1>

          <p className="mt-2 text-white">
            Complete the form below to register your motorcycle for school parking.
          </p>
        </div>

        {/* Registration Form */}
        <form
          onSubmit={handleSubmit}
          encType="multipart/form-data"
          className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
        >

          {/* Card Header */}
          <div className="bg-blue-950 px-6 py-5 text-white">
            <h2 className="text-lg font-bold">
              Student Parking Application
            </h2>

            <p className="mt-1 text-sm text-blue-200">
              Please provide accurate and complete information.
            </p>
          </div>

          <div className="space-y-8 p-6 md:p-8">

            {/* Student Information */}
            <section>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 font-bold text-blue-900">
                  01
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    Student Information
                  </h3>
                  <p className="text-xs text-gray-500">
                    Personal and contact details
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    disabled={loading}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Student ID
                  </label>
                  <input
                    name="studentId"
                    value={form.studentId}
                    onChange={handleChange}
                    placeholder="Enter student ID"
                    required
                    disabled={loading}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    required
                    disabled={loading}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Contact Number
                  </label>
                  <input
                    type="tel"
                    name="contactNumber"
                    value={form.contactNumber}
                    onChange={handleChange}
                    placeholder="Enter contact number"
                    required
                    disabled={loading}
                    className={inputStyle}
                  />
                </div>
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* Motorcycle Information */}
            <section>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 font-bold text-blue-900">
                  02
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    Motorcycle Information
                  </h3>
                  <p className="text-xs text-gray-500">
                    Details of the motorcycle to be registered
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Plate Number
                  </label>
                  <input
                    name="plateNumber"
                    value={form.plateNumber}
                    onChange={handleChange}
                    placeholder="Enter plate number"
                    required
                    disabled={loading}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Motorcycle Model
                  </label>
                  <input
                    name="motorcycleModel"
                    value={form.motorcycleModel}
                    onChange={handleChange}
                    placeholder="e.g. Honda Click 125"
                    required
                    disabled={loading}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Motorcycle Color
                  </label>
                  <input
                    name="color"
                    value={form.color}
                    onChange={handleChange}
                    placeholder="Enter motorcycle color"
                    required
                    disabled={loading}
                    className={inputStyle}
                  />
                </div>
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* Required Documents */}
            <section>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 font-bold text-blue-900">
                  03
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    Required Documents
                  </h3>
                  <p className="text-xs text-gray-500">
                    Upload clear JPG or PNG images, up to 5MB each.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    School ID Image
                  </label>
                  <input
                    type="file"
                    name="idImage"
                    accept="image/png,image/jpeg"
                    onChange={handleFileChange}
                    required
                    disabled={loading}
                    className={inputStyle}
                  />

                  {form.idImage && (
                    <p className="mt-2 text-xs text-green-700">
                      Selected: {form.idImage.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Student Driver's License Image
                  </label>
                  <input
                    type="file"
                    name="licenseImage"
                    accept="image/png,image/jpeg"
                    onChange={handleFileChange}
                    required
                    disabled={loading}
                    className={inputStyle}
                  />

                  {form.licenseImage && (
                    <p className="mt-2 text-xs text-green-700">
                      Selected: {form.licenseImage.name}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Notice */}
            <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
              <p className="text-sm font-semibold text-blue-950">
                Important Reminder
              </p>

              <p className="mt-1 text-sm text-blue-800">
                Please review your information before submitting. Your
                registration and documents will need to be verified by
                the school administrator.
              </p>
            </div>

            {/* Error Message */}
            {message && (
              <div
                className={`rounded-lg p-4 text-sm font-medium ${
                  messageType === "success"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
                role="status"
              >
                {message}
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleClear}
                disabled={loading}
                className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:opacity-50"
              >
                Clear Form
              </button>

              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-blue-950 px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit Registration"}
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}
