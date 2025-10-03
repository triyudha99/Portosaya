export default function ReminderList({ reminders, loading }) {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <svg className="animate-spin h-6 w-6 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
        </svg>
        <span className="ml-2 text-blue-600">Memuat data...</span>
      </div>
    );
  }

  if (!reminders || reminders.length === 0) {
    return <div className="text-center text-gray-500 py-4">Belum ada reminder.</div>;
  }

  return (
    <div className="overflow-x-auto max-h-[300px] overflow-y-auto rounded-lg mt-4">
      <table className="table-auto w-full text-sm bg-white/90 border rounded shadow-md">
        <thead className="sticky top-0 bg-blue-700 z-10">
          <tr>
            <th className="px-3 py-2 text-left text-white font-semibold">Email</th>
            <th className="px-3 py-2 text-left text-white font-semibold">Subject</th>
            <th className="px-3 py-2 text-left text-white font-semibold">Body</th>
            <th className="px-3 py-2 text-left text-white font-semibold">Waktu</th>
            <th className="px-3 py-2 text-left text-white font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {reminders.map((r, idx) => (
            <tr key={r.id} className={idx % 2 === 0 ? "bg-blue-50" : "bg-white"}>
              <td className="px-3 py-2 border-b text-gray-800 break-words">{r.email}</td>
              <td className="px-3 py-2 border-b text-gray-800 break-words">{r.subject}</td>
              <td className="px-3 py-2 border-b text-gray-800 break-words max-w-[150px]">{r.body}</td>
              <td className="px-3 py-2 border-b text-gray-800">{new Date(r.schedule_time).toLocaleString()}</td>
              <td className="px-3 py-2 border-b">
                {r.is_sent ? (
                  <span className="text-blue-700 font-semibold">Terkirim</span>
                ) : (
                  <span className="text-yellow-600 font-semibold">Belum</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
