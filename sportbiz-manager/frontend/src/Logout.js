import React from 'react';
import { useHistory } from 'react-router-dom';

const Logout = () => {
  const history = useHistory();
  React.useEffect(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    history.push('/login');
  }, [history]);
  return <div>Logging out...</div>;
};

export default Logout;
