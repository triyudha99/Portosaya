import React, { useState } from 'react';
import axios from 'axios';
import withAuth from '../withAuth';

const fieldOptions = [
  { value: 'badminton', label: 'Badminton' },
  { value: 'futsal', label: 'Futsal' },
  { value: 'basket', label: 'Basket' },
];

const Booking = ({ user }) => {
  const [fieldType, setFieldType] = useState('badminton');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('/api/booking', { fieldType, date, time }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess(`Booking lapangan ${res.data.fieldType} untuk ${res.data.date} jam ${res.data.time} berhasil!`);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking gagal');
    }
  };

  return (
    <div className="auth-container">
      <h2>Booking Lapangan</h2>
      <form onSubmit={handleSubmit}>
        <label>Jenis Lapangan</label>
        <select value={fieldType} onChange={e => setFieldType(e.target.value)}>
          {fieldOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
        <label>Tanggal</label>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
        <label>Jam</label>
        <input type="time" value={time} onChange={e => setTime(e.target.value)} required />
        <button type="submit">Booking</button>
        {success && <p className="success">{success}</p>}
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
};

export default withAuth(Booking, ['admin', 'user']);
