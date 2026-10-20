import logo from "./logo.svg";
import "./App.css";
import SignUp from "./components/SignUp.jsx";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./components/Login.jsx";
import { NotificationProvider } from "./components/NotificationContext.jsx";
import Home from "./components/Home.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import PublicRoute from "./components/PublicRoute.jsx";
import ProfileSettings from "./components/UserComponents/ProfileSettings.jsx";
import DashBoard from "./components/UserComponents/DashBoard.jsx";
import ComplaintsComponent from "./components/UserComponents/ComplaintsComponent.jsx";
import ViewComplaints from "./components/UserComponents/ViewComplaints.jsx";
import CreateOfficer from "./components/AdminComponents/CreateOfficer.jsx";
import OfficerComponent from "./components/AdminComponents/OfficerComponent.jsx";
import ContactComponent from "./components/ContactComponent.jsx";
import ForgotPass from "./components/ForgotPass.jsx";
import Feedback from "./components/UserComponents/Feedback.jsx";
import LoginLogs from "./components/AdminComponents/LoginLogs.jsx";
import ComplaintStatusLog from "./components/AdminComponents/ComplaintStatusLog.jsx";

const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch (_) {
    return null;
  }
};

function App() {
  const RoleBasedRoute = ({ children, allowedRoles }) => {
    const userData = readUser();
    if (!userData) return <Navigate to="/login" />;
    if (!allowedRoles.includes(Number(userData?.role_id))) {
      return <Navigate to="/" />;
    }

    return children;
  };

  return (
    <div className="App">
      {/* <SignUp /> */}
      <NotificationProvider>
        <Router>
          <Routes>
            {/* <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} /> */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashBoard />} />
              <Route path="profile-settings" element={<ProfileSettings />} />
              <Route path="complaints" element={<ComplaintsComponent />} />
              <Route path="contact" element={<ContactComponent />} />
              <Route path="feedback" element={<Feedback />} />
              <Route path="loginLogs" element={<LoginLogs />} />
              <Route path="complaint-status-log" element={<ComplaintStatusLog />} />
              {/* <Route path="all-complaints" element={<ViewComplaints />} /> */}
              <Route
                path="create-officer"
                element={
                  <RoleBasedRoute allowedRoles={[3]}>
                    <CreateOfficer />
                  </RoleBasedRoute>
                }
              />
              <Route
                path="all-complaints"
                element={
                  <RoleBasedRoute allowedRoles={[2]}>
                    <ViewComplaints />
                  </RoleBasedRoute>
                }
              />
               <Route
                path="manage-users"
                element={
                  <RoleBasedRoute allowedRoles={[3]}>
                    <OfficerComponent />
                  </RoleBasedRoute>
                }
              />
            </Route>
            <Route
              path="/signup"
              element={
                <PublicRoute>
                  <SignUp />
                </PublicRoute>
              }
            />
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              }
            />
            <Route path="/profile-settings" element={<ProfileSettings />} />
            <Route path="/forgot-password" element={<ForgotPass />} />
          </Routes>
        </Router>
      </NotificationProvider>
    </div>
  );
}

export default App;
