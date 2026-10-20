import { Navigate } from "react-router-dom";

const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch (_) {
    return null;
  }
};

const ProtectedRoute = ({ children }) => {
  const user = readUser();

  if (!user?.access_token) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
