import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthorizationContext';

const UserRoute = () => {
  const { isUser, isAdmin, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="loading">Проверка доступа...</div>;
  }
  
  console.log('UserRoute - isUser:', isUser, 'isAdmin:', isAdmin);
  
  return (isUser || isAdmin) ? <Outlet /> : <Navigate to="/" replace />;
};

export default UserRoute;