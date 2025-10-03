import React, { useEffect, useState } from 'react';
import axios from 'axios';
import withAuth from '../withAuth';

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/booking', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBookings(res.data);
      } catch (err) {
        setError('Gagal memuat data booking');
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (!user || user.role !== 'admin') {
    return <div style={{textAlign:'center',marginTop:'2rem'}}>Hanya admin yang bisa mengakses dashboard ini.</div>;
  }

  return (
    <div className="auth-container">
      <h2>Dashboard Admin</h2>
      <p>Hi, {user.name}</p>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      <h3>Daftar Booking Lapangan</h3>
      <table style={{width:'100%',marginTop:'1rem',background:'#fff',borderRadius:'8px'}}>
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Jenis Lapangan</th>
            <th>Tanggal</th>
            <th>Jam</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(b => (
            <tr key={b._id}>
              <td>{b.user?.name}</td>
              <td>{b.user?.email}</td>
              <td>{b.fieldType}</td>
              <td>{b.date}</td>
              <td>{b.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {bookings.length === 0 && !loading && <p>Tidak ada data booking.</p>}
    </div>
  );
};

export default withAuth(AdminDashboard, ['admin']);
