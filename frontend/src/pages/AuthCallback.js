import React, { useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const AuthCallback = () => {
  const { login } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const token = query.get('token');

    if (token) {
      login(token);
      navigate('/tasks');
    } else {
      navigate('/login');
    }
  }, [location, login, navigate]);

  return <div>Loading...</div>;
};

export default AuthCallback;
