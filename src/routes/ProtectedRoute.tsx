import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { useGetMeQuery } from "@/features/auth/authApi";
import type { RootState } from "@/store";
import Loader from "@/components/Loader";

const ProtectedRoute: React.FC = () => {
  const { isLoading, error } = useGetMeQuery();
  const isAuthenticated = useSelector(
    (state: RootState) => !!state.auth.userId
  );

  console.log(
    "ProtectedRoute - isLoading:",
    isLoading,
    "isAuthenticated:",
    isAuthenticated,
    "error:",
    error
  );

  // Show loading spinner while checking authentication
  if (isLoading) {
    return <Loader />;
  }

  // If there's an error or user is not authenticated, redirect to login
  if (error || !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // User is authenticated, show protected content
  return <Outlet />;
};

export default ProtectedRoute;
