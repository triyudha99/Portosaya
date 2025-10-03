import React, { useState, useEffect } from 'react';
import axios from 'axios';
import withAuth from '../withAuth';

const MemberManagement = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const [form, setForm] = useState({ name: '', price: '', duration: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    axios.get('/api/member-packages').then(res => setPackages(res.data));
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/member-packages', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('Paket member berhasil dibuat!');
      setForm({ name: '', price: '', duration: '' });
      // Refresh list
      const res = await axios.get('/api/member-packages');
      setPackages(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal membuat paket');
    }
  };

  if (!user) {
    return <div style={{textAlign:'center',marginTop:'2rem'}}>Silakan login untuk mengelola member gym.</div>;
  }
  return (
    <div className="auth-container">
      <h2>Buat Paket Member</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Nama Paket" value={form.name} onChange={handleChange} required />
        <input name="price" placeholder="Harga" type="number" value={form.price} onChange={handleChange} required />
        <input name="duration" placeholder="Durasi (bulan)" type="number" value={form.duration} onChange={handleChange} required />
        <button type="submit">Buat Paket</button>
        {success && <p className="success">{success}</p>}
        {error && <p className="error">{error}</p>}
      </form>
      <h3>Daftar Paket Member</h3>
      <ul>
        {packages.map(pkg => (
          <li key={pkg._id}>{pkg.name} - Rp{pkg.price} / {pkg.duration} bulan</li>
        ))}
      </ul>
    </div>
  );
};

export default withAuth(MemberManagement, ['admin', 'user']);
