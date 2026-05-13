import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthorizationContext';

const AdminRoute = () => {
  const { isAdmin, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="loading">Проверка доступа...</div>;
  }
  
  console.log('AdminRoute - isAdmin:', isAdmin);
  
  return isAdmin ? <Outlet /> : <Navigate to="/" replace />;
};

export default AdminRoute;