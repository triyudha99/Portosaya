import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Home = () => {
  const [bookings, setBookings] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Ambil semua booking
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/booking', {
          headers: { Authorization: `Bearer ${token}` }
        });
        // Filter approved jika ada status, urutkan
        let approved = res.data.filter(b => b.status === 'approved' || b.status === true || b.status === undefined);
        approved = approved.sort((a, b) => {
          if (a.date !== b.date) return new Date(a.date) - new Date(b.date);
          if (a.day && b.day && a.day !== b.day) return a.day.localeCompare(b.day);
          return a.time.localeCompare(b.time);
        });
        setBookings(approved);
        // Ambil semua member (user role user)
        const res2 = await axios.get('/api/auth/members', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMembers(res2.data.filter(m => m.status === 'approved' || m.status === true || m.status === undefined));
      } catch (err) {
        setError('Gagal memuat data ringkasan');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="auth-container">
      <h2>Ringkasan Booking Disetujui</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      <ul>
        {bookings.map(b => (
          <li key={b._id}>{b.date} {b.day ? `(${b.day})` : ''} - {b.time} | {b.user?.name}</li>
        ))}
      </ul>
      <h2>Daftar Member Disetujui</h2>
      <ul>
        {members.map(m => (
          <li key={m._id}>{m.name} ({m.email})</li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
