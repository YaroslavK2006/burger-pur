
import React from 'react';
import { Routes, Route, Navigate } from "react-router-dom";
import { MAIN_ROUTE } from './path';
import { publicRoutes, guestRoutes, userRoutes, adminRoutes } from './router';
import { useAuth } from '../context/AuthorizationContext';
import AdminRoute from './AdminRoute';
import UserRoute from './UserRoute';
import GuestRoute from './GuestRoute';

function AppRouter() {
  const { isAdmin, isUser, isGuest, isLoading, user } = useAuth(); 

  if (isLoading) {
    return <div className="loading">Загрузка...</div>;
  }
  
  return (
    <Routes>
      {publicRoutes.map(({ path, Component }) => (
        <Route key={path} path={path} element={<Component />} />
      ))}
      <Route element={<UserRoute />}>
        {userRoutes.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Route>
      <Route element={<AdminRoute />}>
        {adminRoutes.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Route>
      <Route path="*" element={<Navigate to={MAIN_ROUTE} replace />} />
    </Routes>
  );
}

export default AppRouter;