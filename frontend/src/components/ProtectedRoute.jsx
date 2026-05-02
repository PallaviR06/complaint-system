import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  console.log(user, "user");

  if (!user?.access_token) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
