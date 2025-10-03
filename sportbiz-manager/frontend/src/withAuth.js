import React from 'react';
import { Redirect } from 'react-router-dom';

// HOC untuk proteksi halaman, menerima komponen dan role yang diizinkan
const withAuth = (Component, allowedRoles = []) => {
  return function AuthWrapper(props) {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
      return <Redirect to="/login" />;
    }
    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
      return <div style={{textAlign:'center',marginTop:'2rem'}}>Akses ditolak.</div>;
    }
    return <Component {...props} user={user} />;
  };
};

export default withAuth;
