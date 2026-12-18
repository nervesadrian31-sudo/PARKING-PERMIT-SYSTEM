
import { useState } from "react";

export default function StudentRegistrationForm() {
  const [form, setForm] = useState({
    fullName: "",
    studentId: "",
    email: "",
    contactNumber: "",
    plateNumber: "",
    motorcycleModel: "",
    color: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setSubmitted(true);
    alert("Registration submitted successfully!");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-950">
        Motorcycle Registration
      </h1>

      <p className="text-gray-500 mt-2 mb-6">
        Submit your personal and motorcycle information.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow space-y-4"
      >
        <h2 className="font-bold text-lg">Student Information</h2>

        <input
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          placeholder="Full Name"
          required
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="studentId"
          value={form.studentId}
          onChange={handleChange}
          placeholder="Student ID"
          required
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email Address"
          required
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="contactNumber"
          value={form.contactNumber}
          onChange={handleChange}
          placeholder="Contact Number"
          required
          className="w-full border p-3 rounded-lg"
        />

        <h2 className="font-bold text-lg pt-3">
          Motorcycle Information
        </h2>

        <input
          name="plateNumber"
          value={form.plateNumber}
          onChange={handleChange}
          placeholder="Plate Number"
          required
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="motorcycleModel"
          value={form.motorcycleModel}
          onChange={handleChange}
          placeholder="Motorcycle Model"
          required
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="color"
          value={form.color}
          onChange={handleChange}
          placeholder="Motorcycle Color"
          required
          className="w-full border p-3 rounded-lg"
        />

        <button
          type="submit"
          className="bg-blue-950 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
        >
          Submit Registration
        </button>

        {submitted && (
          <p className="text-green-600 font-medium">
            Your registration has been submitted.
          </p>
        )}
      </form>
    </div>
  );
}
