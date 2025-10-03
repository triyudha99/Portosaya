import React from 'react';
import { Link, useHistory } from 'react-router-dom';

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const history = useHistory();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    history.push('/login');
  };

  return (
    <nav>
      <Link to="/" style={{ color: '#fff', margin: '0 1rem' }}>Home</Link>
      <Link to="/booking" style={{ color: '#fff', margin: '0 1rem' }}>Booking</Link>
      <Link to="/members" style={{ color: '#fff', margin: '0 1rem' }}>Member</Link>
      {user && user.role === 'admin' && (
        <Link to="/admin" style={{ color: '#fff', margin: '0 1rem' }}>Admin</Link>
      )}
      {!user && <Link to="/login" style={{ color: '#fff', margin: '0 1rem' }}>Login</Link>}
      {!user && <Link to="/register" style={{ color: '#fff', margin: '0 1rem' }}>Register</Link>}
      {user && <span style={{ color: '#fff', margin: '0 1rem' }}>Hi, {user.name} ({user.role})</span>}
      {user && <Link to="/logout" style={{ color: '#fff', margin: '0 1rem' }}>Logout</Link>}
    </nav>
  );
};

export default Navbar;
