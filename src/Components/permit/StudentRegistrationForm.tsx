
import { useState } from "react";
import api from "../../Services/api";

type RegistrationFormData = {
  fullName: string;
  studentId: string;
  email: string;
  contactNumber: string;
  plateNumber: string;
  motorcycleBrand: string;
  motorcycleModel: string;
  color: string;
  idImage: File | null;
  licenseImage: File | null;
};

const initialForm: RegistrationFormData = {
  fullName: "",
  studentId: "",
  email: "",
  contactNumber: "",
  plateNumber: "",
  motorcycleBrand: "",
  motorcycleModel: "",
  color: "",
  idImage: null,
  licenseImage: null,
};

export default function StudentRegistrationForm() {
  const [form, setForm] = useState<RegistrationFormData>(initialForm);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("error");

  const inputStyle =
    "block w-full min-w-0 rounded-lg border border-gray-300 bg-gray-50 px-3 sm:px-4 py-3 text-sm outline-none transition focus:border-blue-800 focus:bg-white focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60";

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

  async function uploadDocument(
    registrationId: number,
    file: File,
    documentType: string
  ) {
    const data = new FormData();

    data.append("file", file);
    data.append("documentType", documentType);

    await api.post(
      `/documents/${registrationId}/upload`,
      data
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!form.idImage || !form.licenseImage) {
      setMessage("Please upload your School ID and Driver's License.");
      setMessageType("error");
      return;
    }

    if (
      !form.plateNumber.trim() ||
      !form.motorcycleBrand.trim() ||
      !form.motorcycleModel.trim() ||
      !form.color.trim()
    ) {
      setMessage("Please complete all motorcycle information.");
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      // 1. Save motorcycle registration in the database.
      const response = await api.post("/registrations", {
        plateNumber: form.plateNumber.trim(),
        motorcycleBrand: form.motorcycleBrand.trim(),
        motorcycleModel: form.motorcycleModel.trim(),
        motorcycleColor: form.color.trim(),
        engineNumber: null,
        chassisNumber: null,
      });

      const registrationId = response.data?.id;

      if (!registrationId) {
        throw new Error("Registration ID was not returned by the API.");
      }

      // 2. Upload School ID.
      await uploadDocument(
        registrationId,
        form.idImage,
        "School ID"
      );

      // 3. Upload Driver's License.
      await uploadDocument(
        registrationId,
        form.licenseImage,
        "Driver's License"
      );

      // 4. Reset form after all requests succeed.
      setForm(initialForm);
      setMessageType("success");
      setSubmitted(true);

    } catch (error: any) {
      console.error("Registration error:", error);

      const serverMessage =
        error?.response?.data?.message ||
        error?.response?.data?.title;

      setMessage(
        serverMessage ||
        "Unable to complete registration. Please check your connection and try again."
      );

      setMessageType("error");

    } finally {
      setLoading(false);
    }
  }

  function handleClear(e: React.MouseEvent<HTMLButtonElement>) {
    setForm(initialForm);
    setMessage("");
    setMessageType("error");

    e.currentTarget.form?.reset();
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-3 py-5 sm:px-5 sm:py-8 lg:px-8">

      {/* Loading Screen */}
      {loading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-blue-950/95 px-4 text-center text-white">
          <div className="mb-6 h-14 w-14 animate-spin rounded-full border-4 border-blue-300 border-t-white sm:h-16 sm:w-16" />

          <h2 className="text-lg font-bold sm:text-xl">
            Submitting Registration...
          </h2>

          <p className="mt-3 max-w-sm text-sm text-blue-200">
            Please wait while we process your application.
          </p>
        </div>
      )}

      {/* Success Screen */}
      {submitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-blue-950/95 p-3 sm:p-5">
          <div className="my-auto w-full max-w-md rounded-2xl bg-white p-5 text-center shadow-2xl sm:p-8">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 sm:mb-6 sm:h-20 sm:w-20">
              <span className="text-4xl font-bold text-green-600 sm:text-5xl">
                ✓
              </span>
            </div>

            <h2 className="text-xl font-bold leading-tight text-blue-950 sm:text-2xl">
              Registration Successfully Sent!
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              Your motorcycle parking registration and required documents
              have been submitted successfully.
            </p>

            <div className="mt-5 rounded-lg border border-yellow-200 bg-yellow-50 p-3 text-left sm:mt-6 sm:p-4">
              <p className="text-sm font-bold text-yellow-800 sm:text-base">
                ⏳ Waiting for Approval
              </p>

              <p className="mt-2 text-xs leading-relaxed text-yellow-700 sm:text-sm">
                Please wait for the school administrator to review and verify
                your submitted information and documents.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-6 w-full rounded-lg bg-blue-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 sm:mt-7"
            >
              Continue
            </button>

            <p className="mt-4 text-xs text-gray-400">
              Valley High Academy, Inc.
            </p>
          </div>
        </div>
      )}

      <div className="mx-auto w-full max-w-4xl">

        {/* Header */}
        <div className="mb-6 sm:mb-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-200 sm:text-sm">
            Valley High Academy, Inc.
          </p>

          <h1 className="mt-2 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Motorcycle Registration
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
            Complete the form below to register your motorcycle for school
            parking.
          </p>
        </div>

        {/* Registration Form */}
        <form
          onSubmit={handleSubmit}
          encType="multipart/form-data"
          className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl sm:rounded-2xl"
        >

          {/* Card Header */}
          <div className="bg-blue-950 px-4 py-5 text-white sm:px-6 sm:py-5">
            <h2 className="text-base font-bold sm:text-lg">
              Student Parking Application
            </h2>

            <p className="mt-1 text-xs leading-relaxed text-blue-200 sm:text-sm">
              Please provide accurate and complete information.
            </p>
          </div>

          <div className="space-y-6 p-4 sm:space-y-8 sm:p-6 md:p-8">

            {/* Student Information */}
            <section>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-900 sm:h-10 sm:w-10">
                  01
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-gray-900 sm:text-base">
                    Student Information
                  </h3>

                  <p className="text-xs text-gray-500">
                    Personal and contact details
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">

                <div className="min-w-0">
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

                <div className="min-w-0">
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

                <div className="min-w-0">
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

                <div className="min-w-0">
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
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-900 sm:h-10 sm:w-10">
                  02
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-gray-900 sm:text-base">
                    Motorcycle Information
                  </h3>

                  <p className="text-xs text-gray-500">
                    Details of the motorcycle to be registered
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">

                <div className="min-w-0">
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

                <div className="min-w-0">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Motorcycle Brand
                  </label>

                  <input
                    name="motorcycleBrand"
                    value={form.motorcycleBrand}
                    onChange={handleChange}
                    placeholder="e.g. Honda, Yamaha, Suzuki"
                    required
                    disabled={loading}
                    className={inputStyle}
                  />
                </div>

                <div className="min-w-0">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Motorcycle Model
                  </label>

                  <input
                    name="motorcycleModel"
                    value={form.motorcycleModel}
                    onChange={handleChange}
                    placeholder="e.g. Click 125"
                    required
                    disabled={loading}
                    className={inputStyle}
                  />
                </div>

                <div className="min-w-0">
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
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-900 sm:h-10 sm:w-10">
                  03
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-gray-900 sm:text-base">
                    Required Documents
                  </h3>

                  <p className="text-xs leading-relaxed text-gray-500">
                    Upload clear JPG or PNG images, up to 5MB each.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">

                <div className="min-w-0">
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
                    className={`${inputStyle} cursor-pointer text-xs file:mr-2 file:rounded-md file:border-0 file:bg-blue-100 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-blue-900 sm:text-sm`}
                  />

                  {form.idImage && (
                    <p className="mt-2 break-all text-xs text-green-700">
                      Selected: {form.idImage.name}
                    </p>
                  )}
                </div>

                <div className="min-w-0">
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
                    className={`${inputStyle} cursor-pointer text-xs file:mr-2 file:rounded-md file:border-0 file:bg-blue-100 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-blue-900 sm:text-sm`}
                  />

                  {form.licenseImage && (
                    <p className="mt-2 break-all text-xs text-green-700">
                      Selected: {form.licenseImage.name}
                    </p>
                  )}
                </div>

              </div>
            </section>

            {/* Notice */}
            <div className="rounded-lg border border-blue-100 bg-blue-50 p-3 sm:p-4">
              <p className="text-sm font-semibold text-blue-950">
                Important Reminder
              </p>

              <p className="mt-1 text-xs leading-relaxed text-blue-800 sm:text-sm">
                Please review your information before submitting. Your
                registration and documents will need to be verified by the
                school administrator.
              </p>
            </div>

            {/* Message */}
            {message && (
              <div
                className={`break-words rounded-lg p-3 text-sm font-medium sm:p-4 ${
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
            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end sm:pt-6">

              <button
                type="button"
                onClick={handleClear}
                disabled={loading}
                className="w-full rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:opacity-50 sm:w-auto"
              >
                Clear Form
              </button>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-blue-950 px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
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
