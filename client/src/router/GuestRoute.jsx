import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthorizationContext';

const GuestRoute = () => {
  const { isGuest, isUser, isAdmin, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="loading">Проверка доступа...</div>;
  }
  
  console.log('GuestRoute - isGuest:', isGuest, 'isUser:', isUser, 'isAdmin:', isAdmin);

  return (isGuest || isUser || isAdmin) ? <Outlet /> : <Navigate to="/" replace />;
};

export default GuestRoute;