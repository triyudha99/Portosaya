import React, { useEffect, useState } from "react";
import ReminderForm from "./components/ReminderForm";
import ReminderList from "./components/ReminderList";
import "./App.css";

function App() {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchReminders = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:8080/reminders");
      if (!res.ok) throw new Error("Gagal mengambil data reminder");
      const data = await res.json();
      setReminders(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, []);

  const handleAddReminder = async (reminder) => {
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const res = await fetch("http://localhost:8080/reminders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reminder),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menambah reminder");
      setSuccess("Reminder berhasil ditambahkan!");
      fetchReminders();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-start bg-gradient-to-r from-slate-900 to-blue-700 overflow-x-hidden pt-16">
      <div className="bg-gray-100 w-full max-w-lg p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-extrabold mb-6 text-center text-blue-700 drop-shadow">Email Reminder App</h1>
        {error && <div className="mb-2 p-2 bg-red-100 text-red-700 rounded text-center">{error}</div>}
        {success && <div className="mb-2 p-2 bg-green-100 text-green-700 rounded text-center">{success}</div>}
        <ReminderForm onAdd={handleAddReminder} loading={loading} />
      </div>
      <div className="bg-gray-100 w-full max-w-lg p-8 rounded-lg shadow-md mt-8">
        <ReminderList reminders={reminders} loading={loading} />
      </div>
    </div>
  );
}

export default App;
