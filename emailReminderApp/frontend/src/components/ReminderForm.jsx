import React, { useState } from "react";

const initialState = {
  email: "",
  subject: "",
  body: "",
  schedule_time: "",
};

export default function ReminderForm({ onAdd, loading }) {
  const [form, setForm] = useState(initialState);
  const [formError, setFormError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) return "Email tidak valid";
    if (!form.subject) return "Subject wajib diisi";
    if (!form.body) return "Body wajib diisi";
    if (!form.schedule_time) return "Waktu pengiriman wajib diisi";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setFormError(err);
      return;
    }
    setFormError("");
    // Convert schedule_time to ISO string for backend
    onAdd({ ...form, schedule_time: new Date(form.schedule_time).toISOString() });
    setForm(initialState);
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div>
        <label className="block text-sm font-semibold mb-1 text-blue-900">Email</label>
        <input
          type="email"
          name="email"
          className="w-full border border-blue-200 bg-blue-50 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 shadow-sm transition"
          value={form.email}
          onChange={handleChange}
          disabled={loading}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1 text-blue-900">Subject</label>
        <input
          type="text"
          name="subject"
          className="w-full border border-blue-200 bg-blue-50 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 shadow-sm transition"
          value={form.subject}
          onChange={handleChange}
          disabled={loading}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1 text-blue-900">Body</label>
        <textarea
          name="body"
          className="w-full border border-blue-200 bg-blue-50 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 shadow-sm transition"
          value={form.body}
          onChange={handleChange}
          disabled={loading}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1 text-blue-900">Waktu Pengiriman</label>
        <input
          type="datetime-local"
          name="schedule_time"
          className="w-full border border-blue-200 bg-blue-50 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 shadow-sm transition"
          value={form.schedule_time}
          onChange={handleChange}
          disabled={loading}
          required
        />
      </div>
      {formError && <div className="text-red-600 text-sm text-center">{formError}</div>}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 shadow-md"
        disabled={loading}
      >
        {loading ? "Menyimpan..." : "Tambah Reminder"}
      </button>
    </form>
  );
} 